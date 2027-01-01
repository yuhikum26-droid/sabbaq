// سبّاق: خادم صغير يوصل المضيف باللاعبين. لا يحفظ أي شيء على القرص.
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import {WebSocketServer} from 'ws';
import * as ACC from './accounts.js';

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
files['/logo.svg'] = read('logo.svg', 'image/svg+xml');
for (const n of ['icon.png', 'share.png']) if (fs.existsSync(here(n))) files['/' + n] = {body: fs.readFileSync(here(n)), type: 'image/png', keep: true};
for (const n of fs.readdirSync(here('.'))) if (/^[a-z0-9-]+\.webp$/.test(n)) files['/' + n] = {body: fs.readFileSync(here(n)), type: 'image/webp', keep: true};
files['/manifest.json'] = {type: 'application/manifest+json', body: JSON.stringify({name: 'سبّاق', short_name: 'سبّاق', start_url: '/', display: 'standalone', background_color: '#ffc533', theme_color: '#ffc533', icons: [{src: '/icon.png', sizes: '512x512', type: 'image/png', purpose: 'any'}]})};
const lan = () => Object.values(os.networkInterfaces()).flat().find(a => a.family === 'IPv4' && !a.internal)?.address;

// المدير يدخل بـ ADMIN_USER و ADMIN_PASSWORD من متغيرات البيئة، وبقية المعلمين بحساب إيميل (accounts.js). بلا كلمة سر للمدير تبقى الصفحة مفتوحة.
const USER = process.env.ADMIN_USER || 'admin', PASS = process.env.ADMIN_PASSWORD || '', DAYS = 30, ADMIN = {id: 'admin', admin: true};
const hash = s => crypto.createHash('sha256').update(String(s)).digest(), same = (a, b) => crypto.timingSafeEqual(hash(a), hash(b));
const sign = exp => crypto.createHmac('sha256', hash('sabbaq:' + PASS)).update(String(exp)).digest('hex');
const inside = req => { if (!PASS) return ADMIN; const sid = /(?:^|; )sid=([^;]+)/.exec(req.headers.cookie || '')?.[1] || ''; if (sid.startsWith('u')) return ACC.who(sid); const [exp, mac] = sid.split('.'); return mac && +exp > Date.now() && same(mac, sign(exp)) ? ADMIN : null; };
const ours = req => { try { return new URL(req.headers.origin).host === req.headers.host; } catch { return false; } };
const body = (req, max) => new Promise((ok, no) => { const a = []; let n = 0; req.on('data', d => { n += d.length; if (n > max) { no(Error('big')); req.destroy(); } else a.push(d); }); req.on('end', () => { try { const m = JSON.parse(Buffer.concat(a)); m && typeof m === 'object' ? ok(m) : no(Error('json')); } catch (e) { no(e); } }); req.on('error', no); });
// عدّاد محاولات: [الوقت، العنوان]
const meter = (ms, each, all) => { let t = []; return {full: ip => { t = t.filter(f => Date.now() - f[0] < ms); return t.length >= all || t.filter(f => f[1] === ip).length >= each; }, add: ip => t.push([Date.now(), ip])}; };
const fails = meter(6e5, 8, 200), joins = meter(36e5, 5, 100);
const account = async (req, res, p) => {
  const json = (code, o = {}) => { if (res.headersSent) return; res.statusCode = code; res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(o)); };
  const cookie = (v, age) => res.setHeader('Set-Cookie', `sid=${v}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${age}${req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : ''}`);
  const me = inside(req), tell = (u = me) => ({lock: !!PASS, in: !!u, mail: u?.email, id: u?.id, admin: !!u?.admin, acc: !!PASS && ACC.on()});
  const enter = u => { u.admin ? (x => cookie(x + '.' + sign(x), DAYS * 86400))(Date.now() + DAYS * 864e5) : cookie(ACC.session(u), DAYS * 86400); json(200, tell(u)); };
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress).split(',')[0].trim();
  if (p === '/me') return json(200, tell());
  if (p === '/data' && req.method === 'GET') return me && !me.admin ? json(200, await ACC.load(me)) : json(401);
  if (p === '/users' && req.method === 'GET') return me?.admin && ACC.on() ? json(200, ACC.list()) : json(401);
  if (!['POST', 'PUT'].includes(req.method) || !ours(req)) return json(403);
  if (p === '/logout') { cookie('', 0); return json(200); }
  if (p === '/data') { if (!me || me.admin) return json(401); const m = await body(req, 3e6); if (!m.data || typeof m.data !== 'object') return json(400); const r = await ACC.store(me, m.rev, m.data); return r ? json(200, r) : json(409, await ACC.load(me)); }
  const m = await body(req, 2000);
  if (p === '/login') {
    if (fails.full(ip)) return json(429);
    if (PASS && same(String(m.u).toLowerCase(), USER.toLowerCase()) & same(m.p, PASS)) return enter(ADMIN);
    const u = ACC.on() && String(m.u).includes('@') ? await ACC.login(m.u, m.p) : null;
    if (u) return enter(u); fails.add(ip); return json(401);
  }
  if (!ACC.on() || !PASS) return json(503);
  if (p === '/signup') { if (joins.full(ip)) return json(429); const u = await ACC.signup(m.u, m.p); if (typeof u === 'string') return json(u === 'taken' ? 409 : 400, {why: u}); joins.add(ip); return enter(u); }
  if (p === '/reset') { if (fails.full(ip)) return json(429); const u = await ACC.reset(m.t, m.p); if (typeof u !== 'string') return enter(u); fails.add(ip); return json(400, {why: u}); }
  if (p === '/reset-key') { const t = me?.admin && ACC.resetKey(String(m.id)); return t ? json(200, {t}) : json(401); }
  if (!me || me.admin) return json(401);
  if (fails.full(ip)) return json(429);
  if (p === '/password') { const u = await ACC.newPass(me, m.old, m.p); if (typeof u !== 'string') return enter(u); if (u === 'wrong') fails.add(ip); return json(400, {why: u}); }
  if (p === '/remove') { if (await ACC.remove(me, m.p)) { cookie('', 0); return json(200); } fails.add(ip); return json(400, {why: 'wrong'}); }
};
const API = ['/me', '/login', '/logout', '/signup', '/reset', '/reset-key', '/password', '/remove', '/data', '/users'];

const server = http.createServer((req, res) => {
  const p = req.url.split('?')[0];
  if (API.includes(p)) return account(req, res, p).catch(e => { console.error(p, e.message); if (!res.headersSent && !res.destroyed) { res.statusCode = 500; res.end('{}'); } });
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  if (p === '/lan') return res.end(lan() ? `http://${lan()}:${PORT}` : '');
  const f = p === '/' || p === '/host' ? files['/index.html'] : Object.hasOwn(files, p) ? files[p] : null;
  if (!f) { if (/text\/html/.test(req.headers.accept || '')) { res.statusCode = 302; res.setHeader('Location', '/'); return res.end(); } res.statusCode = 404; return res.end('404'); }
  res.setHeader('Content-Type', f.type);
  res.setHeader('Cache-Control', f.keep || f.type.startsWith('font') ? 'public, max-age=604800' : 'no-cache');
  if (f.gz && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) { res.setHeader('Content-Encoding', 'gzip'); res.setHeader('Vary', 'Accept-Encoding'); return res.end(f.gz); }
  res.end(f.body);
});

// غرفة = {key, host, players, gone}. اللاعب لا يرى بيانات غيره من اللاعبين: كل شيء يمر عبر المضيف.
const rooms = new Map();
const FIXED = ['472915', '583026']; // رموز مسابقتي الصلاة الثابتة، لمدير الموقع فقط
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
        const by = inside(req); if (!by || (PASS && !ours(req))) return no(ws, 4401);
        if (!by.admin && (FIXED.includes(code) || [...rooms].filter(([c, x]) => x.by === by.id && c !== code && x.host).length >= 3)) return no(ws, 4409);
        const key = String(m.host).slice(0, 80);
        if (r && r.key !== key) { if (r.host || (r.key && Date.now() - r.gone < 60e3)) return no(ws, 4409); r.key = key; }
        if (!r) { if (rooms.size >= MAX_ROOMS) return no(ws, 4503); rooms.set(code, r = {key, host: null, players: new Map(), gone: 0}); }
        r.by = by.id; const old = r.host; r.host = {ws, peer, p: {}}; r.gone = 0; host = true;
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
