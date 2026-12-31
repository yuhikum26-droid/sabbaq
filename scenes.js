// صور الأسئلة: مشاهد صغيرة ثلاثية الأبعاد. الأشخاص بلا ملامح وجه.
import {T, V, mat, kit} from './animals.js';

const SKIN = '#e8b98f', GOLD = '#f0b429', TEAL = '#0b7f84', CREAM = '#fff4dc', WOOD = '#9a5b2c', DARK = '#3a0d1f';
const kit2 = () => {
  const k = kit(), add = (g, c, x, y, z, rough) => { const m = k.put(new T.Mesh(g, mat(c, rough))); m.position.set(x, y, z); return m; };
  k.box = (c, x, y, z, w, h, d) => add(new T.BoxGeometry(w, h, d), c, x, y, z);
  k.cyl = (c, x, y, z, r1, r2, h) => add(new T.CylinderGeometry(r1, r2, h, 40), c, x, y, z);
  k.dome = (c, x, y, z, r, h) => { const m = add(new T.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), c, x, y, z, .4); m.scale.set(r, h, r); return m; };
  // لوح مقوّس الأعلى مثل المحراب، واجهته نحو z
  k.arch = (c, x, y, z, w, h, d) => { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(-w / 2, h * .55); s.quadraticCurveTo(-w / 2, h * .85, 0, h); s.quadraticCurveTo(w / 2, h * .85, w / 2, h * .55); s.lineTo(w / 2, 0); return add(new T.ExtrudeGeometry(s, {depth: d, bevelEnabled: false, curveSegments: 20}), c, x, y, z); };
  k.moon = (x, y, z, r, c = GOLD) => { const s = new T.Shape(); s.absarc(0, 0, r, .7, Math.PI * 2 - .7, false); s.absarc(r * .42, 0, r * .74, Math.PI * 2 - 1.05, 1.05, true); const m = add(new T.ExtrudeGeometry(s, {depth: r * .25, bevelEnabled: true, bevelSize: r * .05, bevelThickness: r * .05, curveSegments: 30}), c, x, y, z, .4); m.rotation.z = -.5; return m; };
  k.base = (c, r = 2.5) => { k.cyl(c, 0, -.1, 0, r, r * .97, .2); k.cyl('#c98f55', 0, -.28, 0, r * .97, r * .8, .2); };
  k.rug = (x, z, c, w = 2.5, d = 1.2) => { k.box(c, x, .03, z, w, .05, d); k.box(GOLD, x, .045, z, w - .16, .04, d - .16); k.box(c, x, .055, z, w - .24, .04, d - .24); const a = k.arch(CREAM, x + w * .3, .06, z, d * .6, w * .6, .025); a.rotation.set(-Math.PI / 2, 0, Math.PI / 2); const b = k.arch(TEAL, x + w * .27, .065, z, d * .42, w * .48, .03); b.rotation.set(-Math.PI / 2, 0, Math.PI / 2);
    for (const s of [-1, 1]) for (let i = 0; i < 9; i++) k.box(CREAM, x + s * (w / 2 + .05), .025, z + (i - 4) * d / 9.5, .1, .02, .035); };
  // شخص ينظر إلى اليسار
  k.man = (pose, x, z, robe, cap, veil) => {
    const h = kit(); k.root.add(h.root); h.root.position.set(x, .08, z); const t = h.tube, b = h.ball;
    const head = (hx, hy, tilt = 0) => { if (veil) { b(cap, hx + .04, hy, 0, .29, .31, .29); b(SKIN, hx - .15 * Math.cos(tilt), hy - .15 * Math.sin(tilt), 0, .17, .2, .19); } else { b(SKIN, hx, hy, 0, .25, .27, .25); b(cap, hx + .1 * Math.sin(tilt) + .03, hy + .13 * Math.cos(tilt), 0, .25, .17, .25, tilt); } };
    const arm = p => h.two(s => { t(robe, p.map(([ax, ay, az]) => [ax, ay, az * s]), .105, .085); const e = p.at(-1); b(SKIN, e[0], e[1], e[2] * s, .085, .085, .085); });
    if (pose === 'stand') { t(robe, [[0, .16], [0, .75], [0, 1.28]], .37, .23); head(0, 1.76); if (veil) t(cap, [[.03, 1.5], [.04, 1.12]], .27, .33); arm([[0, 1.32, .24], [0, 1.0, .36], [-.03, .7, .37]]); h.two(s => b(SKIN, -.12, .05, .14 * s, .17, .07, .09)); }
    if (pose === 'ruku') { t(robe, [[.42, .14], [.42, .6], [.4, 1.0]], .31, .27); t(robe, [[.4, 1.04], [-.1, 1.1], [-.62, 1.1]], .29, .24); head(-1.0, 1.1, 1.35); arm([[-.52, 1.02, .2], [-.3, .78, .27], [.12, .6, .24]]); h.two(s => b(SKIN, .3, .05, .14 * s, .17, .07, .09)); }
    if (pose === 'sujud') { t(robe, [[.95, .17], [.3, .17]], .16, .18); t(robe, [[.72, .5], [.3, .22]], .28, .22); t(robe, [[.7, .6], [.2, .6], [-.32, .4]], .32, .22); head(-.68, .25, 2.0); arm([[-.26, .42, .22], [-.36, .24, .46], [-.7, .08, .42]]); h.two(s => b(SKIN, 1.12, .1, .13 * s, .09, .12, .08)); }
    if (pose === 'sit') { t(robe, [[.62, .17], [-.3, .17]], .17, .19); h.two(s => t(robe, [[.42, .4, .1 * s], [-.36, .34, .15 * s]], .21, .18)); t(robe, [[.36, .42], [.3, .8], [.26, 1.12]], .33, .23); head(.22, 1.58); if (veil) t(cap, [[.26, 1.34], [.28, .98]], .26, .32); arm([[.24, 1.12, .23], [.12, .8, .34], [-.24, .56, .2]]); h.two(s => b(SKIN, .78, .1, .13 * s, .1, .1, .08)); }
  };
  k.mosque = (x, z, s = 1, wall = CREAM, top = TEAL) => { const g = kit2(); k.root.add(g.root); g.root.position.set(x, 0, z); g.root.scale.setScalar(s);
    g.box(wall, 0, .5, 0, 2.3, 1, 1.5); g.box(GOLD, 0, 1.02, 0, 2.4, .07, 1.6); g.cyl(wall, 0, 1.18, 0, .66, .66, .3); g.dome(top, 0, 1.32, 0, .74, .86); g.cyl(GOLD, 0, 2.25, 0, .025, .04, .24); g.moon(0, 2.46, 0, .13);
    g.arch(GOLD, 0, 0, .74, .66, .92, .05); g.arch(DARK, 0, 0, .77, .5, .8, .05); for (const w of [-.75, .75]) { g.arch(GOLD, w, .3, .74, .32, .5, .04); g.arch('#2f6f8f', w, .33, .76, .22, .42, .05); }
    for (const m of [-1.45, 1.45]) { g.cyl(wall, m, 1.05, .3, .17, .21, 2.1); g.cyl(GOLD, m, 1.72, .3, .27, .23, .09); g.cyl(wall, m, 2.2, .3, .14, .14, .3); g.cone(top, m, 2.6, .3, .2, .52); g.moon(m, 2.95, .3, .08); } };
  k.mushaf = (x, y, z) => { for (const s of [-1, 1]) { const a = k.box(WOOD, x + s * .3, y + .22, z, .95, .06, .8); a.rotation.z = s * .62; const c = k.box(TEAL, x + s * .43, y + .56, z, .86, .07, 1.0); c.rotation.z = s * .4; const p = k.box('#fffaf0', x + s * .42, y + .63, z, .78, .1, .92); p.rotation.z = s * .4; for (let i = 0; i < 6; i++) { const l = k.box(i ? '#b9a98a' : GOLD, x + s * (.42 - Math.sin(.4) * .055), y + .63 + Math.cos(.4) * .055, z - .32 + i * .125, .56, .012, i ? .025 : .05); l.rotation.z = s * .4; } } };
  return k;
};

export const SCENES = {
  mosque: ['#8fd3e8', k => { k.base('#8cc063'); k.mosque(0, -.1, .92); k.ball('#ffd84d', 2.0, 2.55, -1.6, .36, .36, .36); for (const [x, y] of [[-2.2, 2.3], [1.2, 2.95]]) { k.ball('#ffffff', x, y, -1.4, .4, .2, .2); k.ball('#ffffff', x + .3, y + .1, -1.4, .28, .22, .2); } for (const x of [-2.05, 2.05]) { k.cyl(WOOD, x, .3, .8, .06, .08, .6); k.ball('#4f9a45', x, .8, .8, .33, .4, .33); } }],
  compass: ['#f7b267', k => { const g = k.root; k.cyl(GOLD, 0, 0, 0, 1.55, 1.6, .3); k.cyl('#fffaf0', 0, .16, 0, 1.36, 1.36, .04); k.cyl(TEAL, 0, .185, 0, .98, .98, .02); k.cyl('#fffaf0', 0, .19, 0, .92, .92, .03); for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, m = k.box(i % 6 ? '#8a7a68' : DARK, Math.cos(a) * 1.18, .19, Math.sin(a) * 1.18, i % 6 ? .12 : .26, .03, i % 6 ? .03 : .07); m.rotation.y = -a; } const n = new T.Group(); g.add(n); const c = kit(); n.add(c.root); n.position.y = .3; n.rotation.y = .75; const a = c.cone('#d33a1c', -.46, 0, 0, .17, .92, Math.PI / 2, 0, .35), b = c.cone('#e9e2d4', .46, 0, 0, .17, .92, -Math.PI / 2, 0, .35); a.rotation.set(Math.PI / 2, 0, Math.PI / 2); b.rotation.set(Math.PI / 2, 0, -Math.PI / 2); k.ball(GOLD, 0, .33, 0, .13, .1, .13); k.cyl(GOLD, 0, 0, -1.72, .13, .13, .2); g.rotation.x = .75; g.position.y = 1.15; }],
  shoes: ['#a9dcc3', k => { k.base('#e9c98f'); k.rug(-.35, -.35, '#a8233c', 2.7, 1.3); for (const z of [.78, 1.28]) { k.ball('#6b3a1e', .7, .07, z, .46, .07, .17); k.ball('#d08a4a', .54, .15, z, .19, .13, .18); } }],
  dawn: ['linear-gradient(#27306b,#b5587d 55%,#ffb35c)', k => { k.base('#5b8f58'); k.ball('#ffd24a', .95, .5, -1.75, .78, .78, .2); k.ball('#4b7d4f', -1.35, 0, -1.1, 1.2, .62, .7); k.ball('#5f9a5b', 1.35, 0, -1.0, 1.15, .5, .7); k.mosque(-.35, .25, .62, '#ffe7c4', '#7a4fa0'); k.moon(-1.75, 2.75, -1, .26, '#fff3c4'); for (const [x, y] of [[-.7, 3.0], [.35, 2.65], [1.7, 2.9], [-2.4, 2.1]]) k.ball('#fff8dc', x, y, -1, .05, .05, .05); }],
  stand: ['#f9d779', k => { k.base('#d8e6c4', 2.2); k.rug(0, 0, TEAL); k.man('stand', .15, 0, '#ffffff', '#2c6fb0'); }],
  mushaf: ['#9fd8d2', k => { k.base('#f2ddb0', 1.35); k.mushaf(0, .1, .1); }],
  ruku: ['#bcd9f5', k => { k.base('#d8e6c4', 2.2); k.rug(0, 0, '#a8233c'); k.man('ruku', .1, 0, '#ffffff', TEAL); }],
  mihrab: ['#f3cfa6', k => { k.base('#d9b98a', 2.4); k.box(CREAM, -.1, 1.45, -1.0, 3.2, 2.9, .2); k.box(GOLD, -.1, 2.93, -1.0, 3.35, .1, .3); k.arch(GOLD, -.1, 0, -.9, 1.7, 2.65, .06); k.arch(TEAL, -.1, 0, -.86, 1.45, 2.45, .06); k.arch('#0a5a63', -.1, 0, -.82, 1.05, 2.1, .06); k.cyl(GOLD, -.1, 2.25, -.55, .01, .01, .5); k.ball('#ffe27a', -.1, 1.92, -.55, .12, .16, .12); k.rug(0, .35, '#a8233c', 2.2, 1.1); k.man('stand', .1, .35, '#f7f1e3', '#ffffff'); }],
  sujud: ['#cfe6b4', k => { k.base('#ecd6a8', 2.2); k.rug(0, 0, '#2c5f9e', 2.9, 1.3); k.man('sujud', .1, 0, '#ffffff', '#c2472a'); }],
  rug: ['#f2b8a0', k => { k.base('#f5e3bd', 2.3); k.rug(0, 0, '#7a2a6b', 3.3, 1.75); const n = 26; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; k.ball(i ? '#c98b2d' : TEAL, 1.0 + Math.cos(a) * .42, .13, .95 + Math.sin(a) * .28, .055, .055, .055); } k.tube(TEAL, [[1.42, .12, .95], [1.62, .1, 1.05]], .03, .05); }],
  friends: ['#ffd48a', k => { k.base('#d8e6c4', 2.4); k.rug(0, -.75, '#2c5f9e', 2.3, 1); k.rug(0, .6, '#a8233c', 2.3, 1); k.man('stand', .15, -.75, '#dff0ea', '#c2472a'); k.man('stand', .15, .6, '#ffffff', TEAL); k.ball('#ffffff', -1.25, 2.2, .3, .62, .42, .14); k.cone('#ffffff', -.78, 1.88, .3, .12, .4, -2.4, 0, .6); for (const i of [-1, 0, 1]) k.ball(TEAL, -1.25 + i * .28, 2.2, .45, .085, .085, .05); }],
  sit: ['#d9c8ee', k => { k.base('#ecd6a8', 2.2); k.rug(0, 0, '#0b7f84', 2.7, 1.25); k.man('sit', .05, 0, '#f6d9e2', '#b0416d', true); }],
  kaaba: ['#bfe3f2', k => { k.base('#f1e7d3', 2.4); k.box('#e2d6bf', 0, .06, 0, 2.05, .14, 2.05); k.box('#1d1a1c', 0, 1.0, 0, 1.75, 1.85, 1.75); k.box(GOLD, 0, 1.5, 0, 1.79, .2, 1.79); k.box(GOLD, .3, .72, .88, .42, .8, .04); k.box('#1d1a1c', 0, 1.94, 0, 1.6, .04, 1.6); }],
  water: ['#b9e4f0', k => { k.base('#dfe9ea', 2.1); k.box('#f4f7f7', 0, 1.1, -.75, 2.3, 2.2, .2); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) k.box((i + j) % 2 ? TEAL : '#7cc4c0', -.84 + i * .56, 1.35 + j * .55, -.64, .5, .49, .03); k.cyl('#ffffff', 0, .5, .15, .85, .55, .5); k.cyl('#7fcdea', 0, .74, .15, .74, .74, .05); k.tube('#b8c2c8', [[0, 1.2, -.62], [0, 1.45, -.2], [0, 1.32, .1]], .09, .08); k.tube('#5bb8e0', [[0, 1.24, .1], [0, .78, .12]], .06, .07); for (const s of [-1, 1]) k.ball(s < 0 ? '#d33a1c' : '#2c6fb0', s * .3, 1.2, -.58, .1, .1, .08); }]
};

let R, cam;
const W = 800, H = 450, done = {};
export const shot = name => done[name] ??= new Promise((ok, no) => {
  if (!R) { R = new T.WebGLRenderer({alpha: true, antialias: true, preserveDrawingBuffer: true}); R.setPixelRatio(1); R.setSize(W, H); R.setClearColor(0, 0); cam = new T.PerspectiveCamera(27, W / H, .1, 60); }
  const s = new T.Scene(), k = kit2(); s.add(new T.HemisphereLight('#fffaf0', '#c9a58a', 1.8)); const l = new T.DirectionalLight('#ffffff', 2.2); l.position.set(-3, 6, 5); s.add(l);
  SCENES[name][1](k); s.add(k.root); const b = new T.Box3().setFromObject(s), c = b.getCenter(V(0, 0)), z = b.getSize(V(0, 0)), d = Math.max(z.y * 1.12, z.x * .62, 2.3) / (2 * Math.tan(13.5 * Math.PI / 180)) + z.z * .3;
  const dir = V(-.42, .42, 1).normalize(); cam.position.copy(c).addScaledVector(dir, d); cam.lookAt(c); R.render(s, cam); R.domElement.toBlob(b => b ? ok(URL.createObjectURL(b)) : no(Error('blob')));
});
