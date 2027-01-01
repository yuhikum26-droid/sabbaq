// حسابات المعلمين بالإيميل. تعمل فقط إن وُجد متغير البيئة DATABASE_URL (قاعدة Postgres).
// كلمة السر لا تُحفظ أبدًا، بل بصمتها فقط (scrypt مع ملح عشوائي).
import crypto from 'node:crypto';
import pg from 'pg';

const URL_ = process.env.DATABASE_URL || '', DAY = 864e5;
const pool = URL_ ? new pg.Pool({connectionString: URL_, max: 4, connectionTimeoutMillis: 15000}) : null;
pool?.on('error', e => console.error('db', e.message));
const sql = (t, v) => pool.query(t, v).then(r => r.rows);
let users = null, secret = ''; // users: id ← {id, email, v}
export const on = () => !!users;

const boot = async () => {
  try {
    await sql('create table if not exists sabbaq_users (id text primary key, email text unique not null, pass text not null, v int not null default 1, data text, rev int not null default 0, made timestamptz not null default now())');
    await sql('create table if not exists sabbaq_keys (name text primary key, val text not null)');
    await sql("insert into sabbaq_keys values ('sign', $1) on conflict do nothing", [crypto.randomBytes(32).toString('hex')]);
    secret = (await sql("select val from sabbaq_keys where name = 'sign'"))[0].val;
    users = new Map((await sql('select id, email, v, made from sabbaq_users')).map(u => [u.id, u]));
    console.log('accounts ready');
  } catch (e) { console.error('db', e.message); setTimeout(boot, 20000).unref(); }
};
if (pool) boot();

// بصمة واحدة في كل مرة حتى لا تمتلئ ذاكرة الخادم الصغير
let line = Promise.resolve();
const scrypt = (p, salt) => { const r = line.then(() => new Promise((ok, no) => crypto.scrypt(p, salt, 32, {N: 32768, r: 8, p: 1, maxmem: 64e6}, (e, k) => e ? no(e) : ok(k)))); line = r.catch(() => {}); return r; };
const lock = async p => { const s = crypto.randomBytes(16); return s.toString('hex') + ':' + (await scrypt(p, s)).toString('hex'); };
const fits = async (p, h) => { const [s, k] = (h || '00:' + '0'.repeat(64)).split(':'); return crypto.timingSafeEqual(await scrypt(p, Buffer.from(s, 'hex')), Buffer.from(k, 'hex')) && !!h; };

const mac = (...a) => crypto.createHmac('sha256', secret).update(a.join('.')).digest('hex');
const token = (kind, u, ms) => { const exp = Date.now() + ms; return [u.id, exp, mac(kind, u.id, exp, u.v)].join('.'); };
const check = (kind, t) => { const [id, exp, m] = String(t || '').split('.'), u = users?.get(id); if (!u || !m || !(+exp > Date.now())) return null; const a = Buffer.from(m), b = Buffer.from(mac(kind, id, exp, u.v)); return a.length === b.length && crypto.timingSafeEqual(a, b) ? u : null; };
export const session = u => token('sid', u, 30 * DAY);
export const who = t => check('sid', t);

const mail = e => String(e ?? '').trim().toLowerCase();
const okMail = e => e.length <= 120 && /^[^\s@<>"',;:\\]+@[^\s@<>"',;:\\]+\.[a-z\u0080-\uffff]{2,}$/.test(e);
const okPass = p => typeof p === 'string' && p.length >= 8 && p.length <= 200;

export const signup = async (e, p) => {
  e = mail(e); if (!okMail(e)) return 'mail'; if (!okPass(p)) return 'pass';
  const id = 'u' + crypto.randomBytes(8).toString('hex');
  const [u] = await sql('insert into sabbaq_users (id, email, pass) values ($1, $2, $3) on conflict (email) do nothing returning id, email, v, made', [id, e, await lock(p)]);
  if (!u) return 'taken'; users.set(u.id, u); return u;
};
export const login = async (e, p) => { const [r] = await sql('select id, pass from sabbaq_users where email = $1', [mail(e)]); return await fits(String(p ?? '').slice(0, 200), r?.pass) ? users.get(r.id) : null; };
const owns = async (u, p) => fits(String(p ?? '').slice(0, 200), (await sql('select pass from sabbaq_users where id = $1', [u.id]))[0]?.pass);
const change = async (u, p) => { const [r] = await sql('update sabbaq_users set pass = $2, v = v + 1 where id = $1 returning id, email, v, made', [u.id, await lock(p)]); users.set(r.id, r); return r; };
export const newPass = async (u, old, p) => !okPass(p) ? 'pass' : await owns(u, old) ? change(u, p) : 'wrong';
export const remove = async (u, p) => { if (!await owns(u, p)) return false; await sql('delete from sabbaq_users where id = $1', [u.id]); users.delete(u.id); return true; };

// مدير الموقع يصنع رابطًا لمن نسي كلمة السر. يعمل مرة واحدة ولمدة يوم.
export const list = () => [...users.values()].sort((a, b) => b.made - a.made).map(u => ({id: u.id, email: u.email, made: +u.made}));
export const resetKey = id => users.has(id) ? token('reset', users.get(id), DAY) : null;
export const reset = async (t, p) => { const u = check('reset', t); return !u ? 'old' : !okPass(p) ? 'pass' : change(u, p); };

// بيانات المعلم: مسابقاته وطلابه ونتائجه. rev يمنع جهازًا قديمًا من مسح ما حفظه جهاز آخر.
export const load = async u => { const [r] = await sql('select data, rev from sabbaq_users where id = $1', [u.id]); return {rev: r?.rev ?? 0, data: r?.data ? JSON.parse(r.data) : null}; };
export const store = async (u, rev, data) => { const [r] = await sql('update sabbaq_users set data = $3, rev = rev + 1 where id = $1 and rev = $2 returning rev', [u.id, rev | 0, JSON.stringify(data)]); return r ? {rev: r.rev} : null; };
