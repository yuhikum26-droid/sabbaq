// سبّاق: خادم صغير يوصل المضيف باللاعبين. لا يحفظ أي شيء على القرص.
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import {WebSocketServer} from 'ws';

const PORT = process.env.PORT || 3000;
const here = f => path.join(import.meta.dirname, f);
const read = (f, type) => { const body = fs.readFileSync(here(f)); return {body, type, gz: type.startsWith('font') ? null : zlib.gzipSync(body)}; };
const files = {'/index.html': read('index.html', 'text/html; charset=utf-8'), '/qrcode.js': read('node_modules/qrcode-generator/qrcode.js', 'text/javascript; charset=utf-8')};
for (const [k, w] of [['amiri', 400], ['lalezar', 400], ['readex-pro', 400], ['readex-pro', 600]]) for (const s of ['arabic', 'latin']) {
  if (k === 'amiri' && s === 'latin') continue;
  const n = `${k}-${s}-${w}-normal.woff2`;
  files['/' + n] = read(`node_modules/@fontsource/${k}/files/${n}`, 'font/woff2');
}
for (const n of ['animals.js', 'scenes.js', 'lang.js']) files['/' + n] = read(n, 'text/javascript; charset=utf-8');
for (const n of ['three.module.min.js', 'three.core.min.js']) files['/' + n] = {...read('node_modules/three/build/' + n, 'text/javascript; charset=utf-8'), keep: true};
files['/style.css'] = read('style.css', 'text/css; charset=utf-8');
for (const n of ['icon.png', 'share.png']) if (fs.existsSync(here(n))) files['/' + n] = {body: fs.readFileSync(here(n)), type: 'image/png', keep: true};
files['/manifest.json'] = {type: 'application/manifest+json', body: JSON.stringify({name: 'سبّاق', short_name: 'سبّاق', start_url: '/', display: 'standalone', background_color: '#ffc533', theme_color: '#ffc533', icons: [{src: '/icon.png', sizes: '512x512', type: 'image/png', purpose: 'any'}]})};
const lan = () => Object.values(os.networkInterfaces()).flat().find(a => a.family === 'IPv4' && !a.internal)?.address;

// حساب المعلم: اسم المستخدم وكلمة السر من متغيرات البيئة ADMIN_USER و ADMIN_PASSWORD. بلا كلمة سر تبقى صفحة المعلم مفتوحة.
const USER = process.env.ADMIN_USER || 'admin', PASS = process.env.ADMIN_PASSWORD || '', DAYS = 30;
const hash = s => crypto.createHash('sha256').update(String(s)).digest(), same = (a, b) => crypto.timingSafeEqual(hash(a), hash(b));
const sign = exp => crypto.createHmac('sha256', hash('sabbaq:' + PASS)).update(String(exp)).digest('hex');
const inside = req => { if (!PASS) return true; const [exp, mac] = (/(?:^|; )sid=([^;]+)/.exec(req.headers.cookie || '')?.[1] || '').split('.'); return !!mac && +exp > Date.now() && same(mac, sign(exp)); };
const ours = req => { try { return new URL(req.headers.origin).host === req.headers.host; } catch { return false; } };
let fails = []; // أوقات المحاولات الخاطئة: [الوقت، العنوان]
const account = (req, res, p) => {
  const json = (code, o) => { res.statusCode = code; res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(o)); };
  const cookie = (v, age) => res.setHeader('Set-Cookie', `sid=${v}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${age}${req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : ''}`);
  if (p === '/me') return json(200, {lock: !!PASS, in: inside(req)});
  if (req.method !== 'POST' || !ours(req)) return json(403, {});
  if (p === '/logout') { cookie('', 0); return json(200, {}); }
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress).split(',')[0].trim(); fails = fails.filter(f => Date.now() - f[0] < 6e5);
  if (fails.length >= 200 || fails.filter(f => f[1] === ip).length >= 8) return json(429, {});
  let body = ''; req.on('data', d => { body += d; if (body.length > 2000) req.destroy(); });
  req.on('end', () => { let m; try { m = JSON.parse(body); } catch { return json(400, {}); } const ok = PASS && same(String(m?.u).toLowerCase(), USER.toLowerCase()) & same(m?.p, PASS); if (!ok) { fails.push([Date.now(), ip]); return json(401, {}); } const exp = Date.now() + DAYS * 864e5; cookie(exp + '.' + sign(exp), DAYS * 86400); json(200, {}); });
};

const server = http.createServer((req, res) => {
  const p = req.url.split('?')[0];
  if (p === '/me' || p === '/login' || p === '/logout') return account(req, res, p);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  if (p === '/lan') return res.end(lan() ? `http://${lan()}:${PORT}` : '');
  const f = p === '/' || p === '/host' ? files['/index.html'] : Object.hasOwn(files, p) ? files[p] : null;
  if (!f) { res.statusCode = 404; return res.end('404'); }
  res.setHeader('Content-Type', f.type);
  res.setHeader('Cache-Control', f.keep || f.type.startsWith('font') ? 'public, max-age=604800' : 'no-cache');
  if (f.gz && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) { res.setHeader('Content-Encoding', 'gzip'); res.setHeader('Vary', 'Accept-Encoding'); return res.end(f.gz); }
  res.end(f.body);
});

// غرفة = {key, host, players, gone}. اللاعب لا يرى بيانات غيره من اللاعبين: كل شيء يمر عبر المضيف.
const rooms = new Map();
const MAX_ROOMS = 500, MAX_PLAYERS = 60, KEEP = 30 * 60e3;
let next = 0;
const send = (ws, m) => { if (ws?.readyState === 1) ws.send(JSON.stringify(m)); };

// بعض الاستضافات تؤخّر إشارة الإغلاق، فنرسل السبب رسالةً عادية قبلها
const no = (ws, code) => { send(ws, {t: 'no', code}); ws.close(code); };

const wss = new WebSocketServer({server, path: '/ws', maxPayload: 16384});
wss.on('connection', (ws, req) => {
  let room = null, host = false, n = 0;
  const peer = 'p' + (++next), budget = setInterval(() => { n = 0; }, 1000);
  const hello = setTimeout(() => { if (!room) ws.close(); }, 10000);
  ws.alive = true;
  ws.on('error', () => {});
  ws.on('message', raw => {
    ws.alive = true;
    if (++n > 40) return no(ws, 4429);
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m || typeof m !== 'object') return;
    if (!room) {
      const code = String(m.code);
      if (m.t !== 'join' || !/^\d{6}$/.test(code)) return no(ws, 4400);
      let r = rooms.get(code);
      if (m.host) {
        if (!inside(req) || (PASS && !ours(req))) return no(ws, 4401);
        const key = String(m.host).slice(0, 80);
        if (r && r.key !== key) { if (r.host || (r.key && Date.now() - r.gone < 60e3)) return no(ws, 4409); r.key = key; }
        if (!r) { if (rooms.size >= MAX_ROOMS) return no(ws, 4503); rooms.set(code, r = {key, host: null, players: new Map(), gone: 0}); }
        const old = r.host; r.host = {ws, peer, p: {}}; r.gone = 0; host = true;
        if (old) { r.players.forEach(x => send(x.ws, {t: 'bye', peer: old.peer})); no(old.ws, 4410); }
      } else {
        if (!r) { if (!m.wait || rooms.size >= MAX_ROOMS) return no(ws, 4404); rooms.set(code, r = {key: null, host: null, players: new Map(), gone: Date.now()}); }
        if (r.players.size >= MAX_PLAYERS) return no(ws, 4403);
        r.players.set(peer, {ws, peer, p: {}});
      }
      room = r; send(ws, {t: 'in', peer});
      if (host) r.players.forEach(x => send(ws, {t: 'p', peer: x.peer, p: x.p}));
      else if (r.host) send(ws, {t: 'p', peer: r.host.peer, p: r.host.p});
      return;
    }
    if (m.t === 'bye') { left(); return ws.terminate(); }
    if (m.t !== 'p' || !m.p || typeof m.p !== 'object') return;
    if (host) {
      if (room.host?.ws !== ws) return;
      room.host.p = {st: m.p.st};
      room.players.forEach(x => send(x.ws, {t: 'p', peer, p: room.host.p}));
    } else {
      const me = room.players.get(peer); if (!me) return;
      me.p = {p: m.p.p, ans: m.p.ans};
      send(room.host?.ws, {t: 'p', peer, p: me.p});
    }
  });
  ws.on('pong', () => { ws.alive = true; });
  let out = false;
  const left = () => {
    clearInterval(budget); clearTimeout(hello);
    if (!room || out) return; out = true;
    if (host) { if (room.host?.ws === ws) { room.host = null; room.gone = Date.now(); room.players.forEach(x => send(x.ws, {t: 'bye', peer})); } }
    else if (room.players.delete(peer)) send(room.host?.ws, {t: 'bye', peer});
  };
  ws.on('close', left);
});
setInterval(() => {
  for (const ws of wss.clients) { if (!ws.alive) ws.terminate(); else { ws.alive = false; ws.ping(); } }
  for (const [c, r] of rooms) if (r.gone && Date.now() - r.gone > KEEP) { r.players.forEach(x => no(x.ws, 4404)); rooms.delete(c); }
}, 15000);

server.listen(PORT, () => console.log(`سبّاق يعمل:\n  المعلم:  http://localhost:${PORT}/host\n  الطلاب:  ${lan() ? `http://${lan()}:${PORT}` : ''}`));
