// نماذج الحيوانات الثلاثية الأبعاد. كل نموذج مبني من أشكال بسيطة، وينظر إلى اليسار (-x).
import * as T from './three.module.min.js';

const BALL = new T.SphereGeometry(1, 30, 22), CONE = new T.ConeGeometry(1, 1, 24), mats = {};
const mat = (c, rough = .72) => mats[c + rough] ??= new T.MeshStandardMaterial({color: c, roughness: rough});
const V = (x, y, z = 0) => new T.Vector3(x, y, z);

const kit = () => {
  const root = new T.Group(), legs = [], wings = [], ears = [], p = {};
  let cur = root;
  const put = (m, to = cur) => (to.add(m), m);
  // جزء يتحرك حول مفصل: كل ما يُرسم داخله يتبعه
  const part = (name, [x, y, z = 0], f) => { const g = new T.Group(), i = new T.Group(), old = cur; g.position.set(x, y, z); i.position.set(-x, -y, -z); put(g); g.add(i); cur = i; f(); cur = old; p[name] = g; };
  // كرة ممطوطة
  const ball = (c, x, y, z, rx, ry, rz, tilt = 0, p) => { const m = put(new T.Mesh(BALL, mat(c)), p); m.position.set(x, y, z); m.scale.set(rx, ry, rz); m.rotation.z = tilt; return m; };
  // أنبوب ناعم يمر بنقاط، ويضيق من r1 إلى r2
  const tube = (c, pts, r1, r2 = r1, p) => {
    const curve = new T.CatmullRomCurve3(pts.map(a => V(...a))), n = 22, g = new T.TubeGeometry(curve, n, 1, 14), pos = g.attributes.position, v = V(0, 0), o = V(0, 0);
    for (let i = 0; i <= n; i++) { curve.getPointAt(i / n, o); const r = r1 + (r2 - r1) * i / n; for (let j = 0; j <= 14; j++) { const k = i * 15 + j; v.fromBufferAttribute(pos, k).sub(o).multiplyScalar(r).add(o); pos.setXYZ(k, v.x, v.y, v.z); } }
    g.computeVertexNormals(); put(new T.Mesh(g, mat(c)), p);
    const a = pts[0], b = pts.at(-1); ball(c, a[0], a[1], a[2] || 0, r1, r1, r1, 0, p); ball(c, b[0], b[1], b[2] || 0, r2, r2, r2, 0, p);
  };
  const cone = (c, x, y, z, r, h, rz = 0, rx = 0, flat = 1, p) => { const m = put(new T.Mesh(CONE, mat(c)), p); m.position.set(x, y, z); m.scale.set(r, h, r * flat); m.rotation.set(rx, 0, rz); return m; };
  const two = f => { f(1); f(-1); };
  const eyes = (x, y, z, r = .085, look = -.55) => two(s => {
    ball('#ffffff', x, y, z * s, r, r * 1.12, r * .8);
    ball('#1d0f18', x + r * look, y, z * s + r * .42 * s, r * .62, r * .72, r * .55);
    ball('#ffffff', x + r * (look - .25), y + r * .34, z * s + r * .86 * s, r * .2, r * .2, r * .14);
  });
  // ساق تتأرجح من أعلاها
  const leg = (c, foot, x, y, z, r, phase, swing = .6, toe = 1.25) => {
    const g = put(new T.Group()); g.position.set(x, y, z);
    tube(c, [[0, 0, 0], [0, -y * .5, 0], [0, -y + r * .8, 0]], r * 1.15, r * .85, g);
    ball(foot, -r * .25, -y + r * .55, 0, r * toe, r * .62, r * 1.08, 0, g); legs.push([g, phase, swing]);
  };
  const four = (c, foot, xf, xb, y, z, r, swing, toe) => { leg(c, foot, xf, y, z, r, 0, swing, toe); leg(c, foot, xf, y, -z, r, Math.PI * .85, swing, toe); leg(c, foot, xb, y, z, r, Math.PI * 1.1, swing, toe); leg(c, foot, xb, y, -z, r, Math.PI * .2, swing, toe); };
  return {root, legs, wings, ears, p, part, ball, tube, cone, two, eyes, leg, four, put};
};

export {T, V, mat, kit};

const MAKE = [
  // جمل
  k => { const c = '#d9a050', d = '#a8712c', l = '#efc887';
    k.ball(c, .1, 1.5, 0, .88, .5, .46); k.ball(c, .12, 1.98, 0, .4, .5, .34); k.ball(d, .13, 2.36, 0, .2, .16, .18);
    k.ball('#00858c', .12, 1.66, 0, .56, .43, .485); k.ball('#ffc935', .12, 1.52, 0, .6, .1, .5);
    k.part('head', [-.6, 1.5], () => { k.tube(c, [[-.55, 1.5], [-.98, 1.42], [-1.2, 1.85], [-1.18, 2.4]], .27, .17); k.ball(c, -1.32, 2.5, 0, .34, .24, .23, .12); k.ball(l, -1.6, 2.42, 0, .2, .17, .19);
    k.two(s => { k.ball(d, -1.76, 2.47, .07 * s, .03, .02, .02); k.ball(c, -1.08, 2.72, .17 * s, .07, .14, .06, -.4); }); k.ball(d, -1.2, 2.7, 0, .16, .09, .13);
    k.eyes(-1.42, 2.6, .19, .085); }); k.four(c, d, -.45, .68, 1.3, .24, .115, .5); k.part('tail', [.94, 1.6], () => { k.tube(d, [[.94, 1.6], [1.14, 1.4], [1.16, 1.12]], .045, .035); k.ball(d, 1.16, 1.03, 0, .07, .13, .07); }); },
  // أرنب
  k => { const c = '#f3eef8', d = '#d5cbe0', p = '#f58fb0';
    k.ball(c, .3, .82, 0, .7, .56, .5, -.12); k.part('head', [-.3, 1.1], () => { k.ball(c, -.52, 1.3, 0, .47, .43, .43); k.ball('#ffffff', -.82, 1.17, .13, .2, .16, .17); k.ball('#ffffff', -.82, 1.17, -.13, .2, .16, .17); k.ball(p, -1.0, 1.27, 0, .065, .05, .07);
    k.two(s => { k.part('ear' + s, [-.42, 1.6, .17 * s], () => { k.tube(c, [[-.42, 1.6, .17 * s], [-.3, 2.05, .24 * s], [-.08, 2.42, .27 * s]], .13, .1); k.ball(p, -.33, 2.08, .32 * s, .07, .32, .05, -.42); }); k.ball('#fbc3d3', -.72, 1.12, .33 * s, .09, .06, .05); });
    k.eyes(-.76, 1.42, .3, .11, -.4); }); k.ball('#ffffff', 1.02, .95, 0, .24, .24, .24); k.ball(c, .62, .72, .3, .36, .38, .22); k.ball(c, .62, .72, -.3, .36, .38, .22); k.four(c, d, -.25, .62, .56, .24, .13, .75, 1.7); },
  // ثعلب
  k => { const c = '#f07a24', d = '#4a2114', w = '#fff6ea';
    k.ball(c, .12, 1.05, 0, .78, .4, .36); k.ball(w, -.5, 1.0, 0, .27, .33, .27); k.part('head', [-.5, 1.25], () => { k.ball(c, -.78, 1.52, 0, .42, .36, .39); k.ball(w, -.98, 1.38, 0, .28, .19, .32); k.tube(w, [[-1.02, 1.4], [-1.42, 1.34]], .17, .085); k.ball(c, -1.12, 1.5, 0, .24, .11, .15, .22); k.ball('#1d0f18', -1.5, 1.38, 0, .075, .065, .075);
    k.two(s => { k.cone(c, -.68, 1.98, .24 * s, .17, .46, -.12, .16 * s, .7); k.cone(d, -.665, 2.1, .262 * s, .09, .24, -.12, .16 * s, .75); }); k.eyes(-1.02, 1.62, .27, .09); });
    k.part('tail', [.8, 1.12], () => { k.tube(c, [[.8, 1.12], [1.15, 1.25], [1.5, 1.62]], .13, .28); k.ball(c, 1.42, 1.55, 0, .34, .29, .27, .75); k.ball(w, 1.66, 1.83, 0, .23, .2, .2, .75); }); k.four(d, d, -.42, .62, .9, .19, .1, .7); },
  // سلحفاة
  k => { const c = '#74b94f', d = '#1f7a62', l = '#8ed6a6', r = '#f0d878';
    const dome = k.put(new T.Mesh(new T.SphereGeometry(1, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), mat(d, .45))); dome.position.set(.18, .66, 0); dome.scale.set(1, .92, .78);
    k.ball(r, .18, .66, 0, 1.08, .13, .86); k.ball('#e6c55e', .18, .56, 0, .92, .16, .7);
    const plate = (u, v, s) => { const n = V(Math.sin(v) * Math.cos(u), Math.cos(v), Math.sin(v) * Math.sin(u)), m = k.put(new T.Mesh(new T.CylinderGeometry(1, 1.12, .09, 6), mat(l, .5))); m.position.set(.18 + n.x, .66 + n.y * .92, n.z * .78); m.quaternion.setFromUnitVectors(V(0, 1), V(n.x, n.y / .92, n.z / .78).normalize()); m.scale.set(s, 1, s); };
    plate(0, 0, .27); for (let i = 0; i < 6; i++) plate(i * Math.PI / 3 + .52, .86, .235);
    k.part('head', [-.6, .66], () => { k.tube(c, [[-.6, .66], [-.95, .78], [-1.12, 1.02]], .2, .19); k.ball(c, -1.25, 1.2, 0, .36, .32, .32); k.ball('#8fcc68', -1.42, 1.11, 0, .22, .18, .25); k.eyes(-1.42, 1.32, .23, .1, -.4); k.tube('#2f5a22', [[-1.62, 1.06, .1], [-1.66, 1.04, 0], [-1.62, 1.06, -.1]], .015); });
    k.four(c, '#5b9c3c', -.48, .82, .5, .5, .17, .55, 1.3); k.cone(c, 1.28, .56, 0, .1, .35, -1.8); },
  // صقر
  k => { const c = '#8a5f45', d = '#4d3427', w = '#f6e6cc', y = '#f5b323';
    k.ball(c, .1, 1.35, 0, .72, .45, .43, .25); k.ball(w, -.18, 1.24, 0, .5, .4, .38, .35); k.part('head', [-.45, 1.6], () => { k.ball(c, -.68, 1.85, 0, .4, .38, .37); k.ball(w, -.84, 1.75, 0, .27, .24, .3); k.ball(d, -.58, 2.02, 0, .34, .24, .33);
    k.tube(y, [[-1.0, 1.84], [-1.26, 1.82], [-1.36, 1.64]], .12, .035); k.eyes(-.9, 1.94, .24, .1); k.two(s => k.ball(d, -.8, 1.76, .29 * s, .05, .12, .04)); });
    [-.13, 0, .13].forEach((z, i) => k.ball(d, 1.0, 1.52 + (i === 1 ? .03 : 0), z * 1.4, .46, .05, .12, .18));
    k.two(s => { const g = k.put(new T.Group()); g.position.set(.05, 1.6, .3 * s); k.ball(d, .14, .02, .42 * s, .42, .08, .5, 0, g); [0, 1, 2, 3].forEach(i => { const m = k.ball(i % 2 ? c : d, .16 + i * .17, .01 - i * .012, (.95 - i * .13) * s, .13, .045, .44, 0, g); m.rotation.y = -.3 * s; }); k.wings.push([g, s]); });
    k.two(s => { k.ball(w, .16, 1.0, .2 * s, .15, .2, .14); k.tube(y, [[.18, .9, .2 * s], [.26, .62, .2 * s]], .05); [-1, 0, 1].forEach(t => k.tube(y, [[.26, .62, .2 * s], [.1, .54, (.2 + t * .08) * s]], .042, .03)); }); },
  // فيل
  k => { const c = '#8fa9cb', d = '#6f88ac', p = '#e3a9bb';
    k.ball(c, .32, 1.42, 0, .98, .76, .7); k.part('head', [-.35, 1.7], () => { k.ball(c, -.7, 1.88, 0, .56, .56, .5); k.ball(c, -.62, 2.18, 0, .36, .32, .36);
    k.two(s => { const g = k.put(new T.Group()); g.position.set(-.42, 1.95, .4 * s); g.rotation.y = -.55 * s; k.ball(d, .32, -.08, .06 * s, .5, .6, .09, 0, g); k.ball(p, .3, -.1, .125 * s, .36, .45, .05, 0, g); k.ears.push([g, s]); k.tube('#ffffff', [[-.98, 1.6, .22 * s], [-1.25, 1.46, .27 * s], [-1.46, 1.56, .28 * s]], .07, .025); });
    k.part('trunk', [-1.05, 1.75], () => { k.tube(c, [[-1.02, 1.8], [-1.36, 1.5], [-1.4, 1.02], [-1.62, .74], [-1.88, .86]], .25, .105); k.ball(p, -1.93, .89, 0, .05, .08, .08); }); k.eyes(-1.08, 2.06, .33, .1); });
    k.four(c, d, -.3, .88, .92, .36, .23, .42, 1.12); k.part('tail', [1.22, 1.62], () => { k.tube(d, [[1.22, 1.62], [1.45, 1.35], [1.44, 1.02]], .05, .035); k.ball(d, 1.44, .95, 0, .06, .11, .06); }); },
  // غزال
  k => { const c = '#d08040', d = '#5a2e16', w = '#fff4e4';
    k.ball(c, .12, 1.52, 0, .8, .37, .33); k.ball(w, .12, 1.36, 0, .7, .27, .27); k.ball(w, .82, 1.56, 0, .18, .24, .23); k.part('head', [-.48, 1.55], () => { k.tube(c, [[-.48, 1.55], [-.78, 1.92], [-.86, 2.3]], .25, .15); k.tube(w, [[-.66, 1.5], [-.9, 1.82], [-.98, 2.1]], .13, .08);
    k.ball(c, -1.0, 2.42, 0, .32, .23, .23, .18); k.tube(c, [[-1.1, 2.38], [-1.42, 2.27]], .165, .1); k.ball(w, -1.36, 2.23, 0, .16, .08, .1); k.ball('#1d0f18', -1.52, 2.27, 0, .055, .05, .06);
    k.two(s => { k.tube(d, [[-.92, 2.6, .1 * s], [-.86, 2.95, .16 * s], [-.62, 3.2, .2 * s], [-.62, 3.42, .15 * s]], .062, .022); k.ball(c, -.72, 2.52, .27 * s, .2, .09, .07, .25); k.ball('#f0b48c', -.72, 2.525, .31 * s, .14, .05, .05, .25); });
    k.eyes(-1.12, 2.5, .18, .085); }); k.four(c, d, -.42, .66, 1.38, .17, .08, .7, 1.15); k.part('tail', [.9, 1.62], () => k.ball(c, .98, 1.76, 0, .09, .17, .08, -.5)); [[.0, 1.8], [.3, 1.8], [-.28, 1.76], [.55, 1.74]].forEach(([x, y]) => k.two(s => k.ball(w, x, y, .17 * s, .055, .04, .04))); },
  // قط
  k => { const c = '#6c5f94', d = '#4b4170', l = '#dcd3ef', p = '#f58fb0';
    k.ball(c, .18, 1.0, 0, .76, .41, .37); k.ball(l, -.44, .94, 0, .24, .28, .24); k.part('head', [-.4, 1.25], () => { k.ball(c, -.66, 1.54, 0, .47, .43, .45); k.two(s => { k.ball(l, -1.0, 1.4, .11 * s, .15, .12, .14); k.cone(c, -.56, 2.02, .26 * s, .18, .4, -.08, .2 * s, .75); k.cone(p, -.63, 2.0, .28 * s, .1, .25, -.08, .2 * s, .7); [0, 1].forEach(i => k.tube('#ffffff', [[-1.02, 1.42 - i * .07, .2 * s], [-1.02, 1.46 - i * .13, .56 * s]], .011, .006)); });
    k.ball(p, -1.13, 1.48, 0, .055, .042, .06); k.eyes(-.95, 1.65, .24, .115, -.4); }); [.05, .32, .58].forEach(x => { const m = k.put(new T.Mesh(new T.TorusGeometry(.375, .045, 10, 30, Math.PI), mat(d))); m.position.set(x, 1.02, 0); m.rotation.y = Math.PI / 2; m.scale.set(1, 1.08, 1); });
    k.part('tail', [.86, 1.12], () => { k.tube(c, [[.86, 1.12], [1.2, 1.3], [1.3, 1.75], [1.1, 2.1]], .11, .085); k.ball(d, 1.1, 2.12, 0, .1, .12, .1); }); k.four(c, l, -.36, .64, .84, .2, .115, .65); }
];

let R, scene, cam, stage;
const W = 300, H = 240, FR = 8, models = [];
const boot = () => {
  R = new T.WebGLRenderer({alpha: true, antialias: true, preserveDrawingBuffer: true}); R.setPixelRatio(1); R.setSize(W, H); R.setClearColor(0, 0); R.toneMapping = T.NoToneMapping;
  scene = new T.Scene(); cam = new T.OrthographicCamera(-2.15, 2.15, 1.72, -1.72, .1, 30); cam.position.set(-3.1, 3.3, 9); cam.lookAt(0, 1.45, 0);
  scene.add(new T.HemisphereLight('#fff8ea', '#c98a6a', 1.75)); const key = new T.DirectionalLight('#ffffff', 2.3); key.position.set(-4, 6.5, 5); const rim = new T.DirectionalLight('#ffd9a0', 1.1); rim.position.set(5, 4, -4); scene.add(key, rim);
  stage = new T.Group(); scene.add(stage);
};
const SIZE = [.98, 1.12, 1.05, 1.1, 1.08, .98, .9, 1.1];
const model = a => models[a] ??= (() => {
  const k = kit(); MAKE[a](k); const g = new T.Group(); g.add(k.root); g.scale.setScalar(SIZE[a]);
  const sh = new T.Mesh(new T.CircleGeometry(1, 32), new T.MeshBasicMaterial({color: '#2a0a16', transparent: true, opacity: .2, depthWrite: false})); sh.rotation.x = -Math.PI / 2; sh.position.y = .01; sh.scale.set(1.15, .5, 1); g.add(sh);
  return {g, k, sh};
})();
const PI2 = Math.PI * 2, sin = Math.sin, sm = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const hump = (t, a, b) => t <= a || t >= b ? 0 : sin((t - a) / (b - a) * Math.PI); // يرتفع ثم يعود
const reset = m => {
  const {root, legs, wings, ears, p} = m.k; root.position.set(0, 0, 0); root.rotation.set(0, 0, 0); root.scale.set(1, 1, 1); m.g.rotation.y = 0;
  legs.forEach(([g]) => { g.rotation.z = 0; g.scale.setScalar(1); }); wings.forEach(([g, s]) => g.rotation.x = 1.12 * s); ears.forEach(([g, s]) => g.rotation.y = -.55 * s);
  for (const n in p) { p[n].rotation.set(0, 0, 0); p[n].scale.setScalar(1); } if (wings.length) root.position.y = -.5;
};
// يدور الجسم حول نقطة (x, y) بدل الأرض
const about = (r, a, x, y) => { r.rotation.z = a; r.position.x += x - (x * Math.cos(a) - y * sin(a)); r.position.y += y - (x * sin(a) + y * Math.cos(a)); };
const grow = m => { const h = Math.max(0, m.k.root.position.y); m.sh.scale.set(1.15 / (1 + h * .5), .5 / (1 + h * .5), 1); };
// مشية كل حيوان في السباق: [قفز معًا، ارتفاع، ميل]
const GAIT = [[0, .1, .03], [1, .28, .16], [1, .26, .13], [0, .05, .05], [0, .1, .05], [0, .07, .03], [1, .1, .14], [1, .2, .1]];
const pose = (m, t, run, i) => {
  reset(m); const a = t * PI2, [hop, up, tip] = GAIT[i], {root, legs, wings, ears, p} = m.k; if (!run) return grow(m);
  legs.forEach(([g, ph, sw], n) => g.rotation.z = hop ? sin(a + (n < 2 ? 0 : 2.5) + (n % 2) * .35) * sw * 1.15 : sin(a + ph) * sw);
  wings.forEach(([g, s]) => g.rotation.x = (sin(a) * .5 - .1) * s); ears.forEach(([g, s]) => g.rotation.y = (-.55 - .3 * (1 + sin(a))) * s);
  root.position.y = (hop ? Math.max(0, sin(a + .6)) : Math.abs(sin(a))) * up; root.rotation.z = sin(a + (hop ? 2.1 : 0)) * tip;
  if (p.head) p.head.rotation.z = -sin(a + (hop ? 2.1 : .6)) * tip * 1.2; if (p.tail) p.tail.rotation.z = sin(a + 1) * .25; if (p.trunk) p.trunk.rotation.z = sin(a) * .18;
  for (const s of [1, -1]) if (p['ear' + s]) p['ear' + s].rotation.z = -.25 - sin(a + .6) * .35; grow(m);
};
// الحركة الخاصة بكل حيوان، t من 0 إلى 1
const TIME = [3.4, 1.9, 2.3, 3.6, 3.4, 3.2, 2.2, 3.2];
const ACT = [
  // الجمل ينحني تحية ثم يتمايل
  (m, t) => { const {root, p, legs} = m.k, b = sm(t / .16) * (1 - sm((t - .36) / .14)), d = t > .5 ? hump(t, .5, 1) ** .4 : 0, u = (t - .5) * 4 * PI2;
    about(root, .26 * b, .68, 0); legs[0][0].rotation.z = -.75 * b; legs[1][0].rotation.z = -.75 * b; legs[2][0].rotation.z = -.26 * b; legs[3][0].rotation.z = -.26 * b; p.head.rotation.z = .42 * b + sin(u) * .16 * d; p.head.rotation.y = sin(u / 2) * .3 * d;
    root.position.y += Math.abs(sin(u)) * .14 * d; if (d) { legs[0][0].rotation.z = sin(u) * .45 * d; legs[3][0].rotation.z = sin(u) * .45 * d; legs[1][0].rotation.z = -sin(u) * .45 * d; legs[2][0].rotation.z = -sin(u) * .45 * d; } p.tail.rotation.z = sin(t * PI2 * 5) * .4; m.g.rotation.y = sin(t * PI2) * .35; },
  // الأرنب يقفز عاليًا ويدور في القفزة الثانية
  (m, t) => { const {root, p, legs} = m.k, u = t * 2 % 1, j = hump(u, .14, .9), q = hump(u, 0, .16) + hump(u, .88, 1); root.position.y = j * (t < .5 ? .75 : 1.15); root.scale.set(1 + q * .12 - j * .05, 1 - q * .2 + j * .08, 1 + q * .12);
    legs.forEach(([g], n) => g.rotation.z = (n < 2 ? -1 : 1) * j * 1.05); for (const s of [1, -1]) { p['ear' + s].rotation.z = -.5 * Math.cos(u * Math.PI) * hump(u, .05, 1); p['ear' + s].rotation.x = .25 * j * s; } p.head.rotation.z = -.15 * j; m.g.rotation.y = t < .5 ? 0 : sm((u - .14) / .74) * PI2; },
  // الثعلب يقفز شقلبة في الهواء
  (m, t) => { const {root, p, legs} = m.k, c = hump(t, 0, .24), j = hump(t, .2, .68), e = hump(t, .66, .8), w = t > .78 ? 1 : 0; root.position.y = j * 1.15 - c * .16 - e * .1; about(root, -sm((t - .24) / .4) * PI2, .1, 1.05); legs.forEach(([g], n) => g.rotation.z = (n < 2 ? -.5 : .5) * c + (n < 2 ? .9 : -.9) * j);
    p.tail.rotation.y = sin(t * PI2 * 4) * (.35 + .35 * w); p.tail.rotation.z = -.5 * j; p.head.rotation.x = w * sin((t - .78) / .22 * PI2) * .25; m.g.rotation.y = -.35 * hump(t, .7, 1); },
  // السلحفاة تختبئ في صدفتها وتدور، ثم تخرج وتلوّح
  (m, t) => { const {root, p, legs} = m.k, h = sm((t - .08) / .1) * (1 - sm((t - .62) / .1)), w = hump(t, .74, 1) ** .5; p.head.scale.setScalar(Math.max(.02, 1 - h)); legs.forEach(([g]) => g.scale.setScalar(Math.max(.02, 1 - h))); root.position.y = -.42 * h + hump(t, .6, .74) * .35; m.g.rotation.y = sm((t - .18) / .44) * PI2 * 3; root.rotation.x = h * sin(t * PI2 * 6) * .07;
    legs[0][0].rotation.z = -w * (1.35 + .35 * sin(t * PI2 * 9)); p.head.rotation.z = -.25 * w; root.rotation.z -= .1 * w; },
  // الصقر يحلّق في دائرة
  (m, t) => { const {root, p, wings} = m.k, f = sm(t / .12) * (1 - sm((t - .88) / .12)), a = t * PI2; root.position.y = -.5 + f * (1.0 + .3 * sin(a * 2)); wings.forEach(([g, s]) => g.rotation.x = (1.12 * (1 - f) + f * (sin(a * 9) * .75 - .1)) * s); root.position.x = f * .55 * sin(a); root.rotation.x = f * .3; root.rotation.z = -f * .18 * sin(a * 2); p.head.rotation.z = .15 * f; m.g.rotation.y = sm(t) * PI2; },
  // الفيل يقف على رجليه ويرشّ الماء
  (m, t) => { const {root, p, legs, ears} = m.k, r = sm((t - .05) / .2) * (1 - sm((t - .5) / .14)), e = hump(t, .62, .72), d = hump(t, .7, 1) ** .5; about(root, -.5 * r, .88, 0); root.position.y -= e * .05; legs[0][0].rotation.z = -.75 * r + .1 * sin(t * 40) * r; legs[1][0].rotation.z = -.35 * r - .1 * sin(t * 40) * r; legs[2][0].rotation.z = .5 * r; legs[3][0].rotation.z = .5 * r;
    p.trunk.rotation.z = -1.75 * r + d * sin(t * PI2 * 4) * .35; p.head.rotation.z = -.12 * r; ears.forEach(([g, s]) => g.rotation.y = (-.55 - .45 * (1 + sin(t * PI2 * 5)) * (r + d)) * s); p.tail.rotation.z = sin(t * PI2 * 4) * .4; m.g.rotation.y = .25 * hump(t, 0, .7); },
  // الغزال يثب عاليًا ثم يلتفّ في الهواء
  (m, t) => { const {root, p, legs} = m.k, u = t * 2 % 1, j = hump(u, .12, .9), q = hump(u, 0, .14) + hump(u, .88, 1); root.position.y = j * (t < .5 ? .7 : 1.05) - q * .1; root.rotation.z = (.5 - u) * -.35 * j; legs.forEach(([g], n) => g.rotation.z = (n < 2 ? -1 : 1) * j * (t < .5 ? 1.05 : .5)); p.head.rotation.z = -.2 * j + q * .12; p.tail.rotation.z = sin(t * PI2 * 8) * .5; m.g.rotation.y = t < .5 ? 0 : sm((u - .12) / .76) * PI2; },
  // القط يطارد ذيله ثم يقف ويلوّح بيديه
  (m, t) => { const {root, p, legs} = m.k, c = hump(t, 0, .5) ** .5, s = sm((t - .54) / .12) * (1 - sm((t - .88) / .12)), a = t * PI2 * 9; m.g.rotation.y = -sm(t / .5) * PI2 * 2; if (t < .5) { legs.forEach(([g, ph, sw]) => g.rotation.z = sin(a + ph) * sw * c); p.head.rotation.y = -.55 * c; p.tail.rotation.y = .7 * c; root.position.y = Math.abs(sin(a)) * .08 * c; }
    about(root, -1.0 * s, .64, 0); legs[2][0].rotation.z += 1.0 * s; legs[3][0].rotation.z += 1.0 * s; legs[0][0].rotation.z += s * (-.75 + .55 * sin(a)); legs[1][0].rotation.z += s * (-.75 - .55 * sin(a)); p.head.rotation.z += .75 * s; p.tail.rotation.z = -.5 * s + sin(t * PI2 * 3) * .25; }
];
const idle = (m, s) => { const {root, p, ears} = m.k; root.scale.y = 1 + sin(s * 2.6) * .014; if (p.head) { p.head.rotation.z = sin(s * 1.7) * .05; p.head.rotation.y = sin(s * 1.1) * .16; } if (p.tail) p.tail.rotation.y = sin(s * 4) * .3; if (p.trunk) p.trunk.rotation.z = sin(s * 2) * .14; ears.forEach(([g, n]) => g.rotation.y = (-.55 - .18 * (1 + sin(s * 3))) * n); for (const n of [1, -1]) if (p['ear' + n]) p['ear' + n].rotation.z = sin(s * 2.2 + n) * .09; };
const oops = (m, s) => { const k = sm(s / .35) * (1 - sm((s - 2) / .5)), {p} = m.k; p.head.rotation.z = .3 * k; p.head.rotation.y = sin(s * 5) * .3 * k; m.k.root.scale.y = 1 - .04 * k; };

// عرض حيّ داخل canvas.live، مع شرر ذهبي عند الفوز وماء من خرطوم الفيل
let LR, lcam, bits, lively = false; const LW = 480, LH = 400, born = new WeakMap();
const sparks = (kind, s) => { bits.children.forEach((b, i) => { const q = (i * .618) % 1, v = (i * .381) % 1; b.visible = false;
  if (kind === 'water' && s >= 0) { const u = (s * 1.5 + q) % 1; if (s > 1.1 && u > s - 1.1 + .2) return; b.visible = s < 1.6; b.material = mat('#5cc3f2', .2); const o = bits.from; b.position.set(o.x - u * (.25 + v * .9), o.y + u * (1.3 + q * .5) - u * u * 2.6, o.z + (v - .5) * u * 1.3); b.scale.setScalar(.06 + v * .05); }
  if (kind === 'gold' && s >= 0 && s < 1.5) { const g = i * 2.399, r = .9 + v * 1.3; b.visible = true; b.material = mat(['#ffd23f', '#ffffff', '#ff8a3c', '#4fd1c5'][i % 4], .35); b.position.set(Math.cos(g) * r * s * 1.35, 1.2 + (1.9 + q * 1.7) * s - 2.9 * s * s, sin(g) * r * s * .9); b.scale.setScalar((.05 + v * .06) * (1 - s / 1.6)); } }); };
const frame = now => {
  const all = document.querySelectorAll('canvas.live'); if (!all.length) { lively = false; return; }
  if (!LR) { if (!R) boot(); LR = new T.WebGLRenderer({alpha: true, antialias: true, preserveDrawingBuffer: true}); LR.setPixelRatio(1); LR.setSize(LW, LH); LR.setClearColor(0, 0); lcam = new T.OrthographicCamera(-2.64, 2.64, 2.2, -2.2, .1, 30); lcam.position.set(-3.1, 3.75, 9); lcam.lookAt(0, 1.72, 0); bits = new T.Group(); for (let i = 0; i < 26; i++) bits.add(new T.Mesh(BALL)); bits.from = V(0, 0); }
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  for (const c of all) {
    const a = c.dataset.a % 8, key = a + c.dataset.m; let b = born.get(c); if (!b || b.key !== key) born.set(c, b = {key, t: now}); else if (still) continue;
    const s = still ? 0 : (now - b.t) / 1000, mode = c.dataset.m, m = model(a), D = TIME[a], rest = mode === 'win' ? .35 : 1.5, wait = mode === 'oops' ? 2.6 : mode === 'win' ? 0 : .25, u = s - wait, cyc = u >= 0 ? u % (D + rest) : -1, t = cyc >= 0 && cyc < D ? cyc / D : -1;
    reset(m); if (mode === 'oops' && s < wait) oops(m, s); else if (t >= 0 && !still) ACT[a](m, t); else idle(m, s); grow(m);
    stage.clear(); stage.add(m.g, bits); let kind = '', ks = -1; if (mode === 'win') { kind = 'gold'; ks = cyc; } if (a === 5 && t > .2 && t < .68) { kind = 'water'; ks = (t - .2) * D; stage.updateMatrixWorld(true); m.k.p.trunk.children[0].localToWorld(bits.from.set(-1.93, .89, 0)); } sparks(kind, ks);
    LR.render(scene, lcam); const x = c.getContext('2d'); x.clearRect(0, 0, c.width, c.height); x.drawImage(LR.domElement, 0, 0, c.width, c.height); c.parentNode.classList.add('on');
  }
  m0(); requestAnimationFrame(frame);
};
const m0 = () => { stage.clear(); models.forEach(m => m && reset(m)); };
export const live = () => { if (!lively) { lively = true; requestAnimationFrame(frame); } };
const sheet = (a, n, f) => new Promise((ok, no) => {
  const c = document.createElement('canvas'); c.width = W * n; c.height = H; const x = c.getContext('2d'), m = model(a); stage.clear(); stage.add(m.g);
  for (let i = 0; i < n; i++) { f(m, i / n); R.render(scene, cam); x.drawImage(R.domElement, i * W, 0); }
  c.toBlob(b => b ? ok(URL.createObjectURL(b)) : no(Error('blob')));
});
export const run = a => { if (!R) boot(); return sheet(a, FR, (m, t) => { pose(m, t, true, a); }); };
