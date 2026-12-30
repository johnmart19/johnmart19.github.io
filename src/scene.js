import {
  ACESFilmicToneMapping, AdditiveBlending, Path, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CircleGeometry, Color,
  CylinderGeometry, DirectionalLight, DoubleSide, ExtrudeGeometry, Group, InstancedMesh, MathUtils, Mesh,
  MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, Object3D, PerspectiveCamera, PlaneGeometry, PCFShadowMap, PMREMGenerator,
  PointLight, Points, RepeatWrapping, RingGeometry, Scene, ShaderMaterial, Shape, ShapeGeometry, SRGBColorSpace, Texture,
  Vector2, Vector3, WebGLRenderer,
} from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { optics, paintGlass, buildInside, buildRail, buildKeys, buildLiner, buildPanel, buildTray } from './parts.js';
import { home, layout, tune, tuned } from './tune.js';

// One unit is 10 mm. The POCO F3 is 76.4 x 163.7 x 7.8 mm.
// One failed download on a weak connection should not cost the whole 3D view.
export const again = loader => async url => { for (let i = 0; ; i++) try { return await loader.loadAsync(url); } catch (error) { if (i === 2) throw error; await new Promise(r => setTimeout(r, 500 * (i + 1))); } };
// Long work is done in small steps, so the page keeps reacting to taps and scrolling in between.
let since = performance.now();
const rest = () => globalThis.scheduler?.yield?.() ?? new Promise(done => setTimeout(done));
export const pause = async () => { if (performance.now() - since > 12) { await rest(); since = performance.now(); } };

// The page may send work faster than the graphics can finish it, and then every question to the driver blocks.
// These markers show, without blocking, how far the graphics are.
export const pacer = renderer => {
  const gl = renderer.getContext(), sent = [];
  // `lag` is how long a frame took. Frames from before a break, such as a hidden tab, do not count.
  const clear = () => { while (sent.length && gl.getSyncParameter(sent[0].sync, gl.SYNC_STATUS) === gl.SIGNALED) { const { sync, at } = sent.shift(); gl.deleteSync(sync); if (at) { pace.lag = performance.now() - at; pace.done++; } } };
  const pace = {
    lag: 0, done: 0,
    sent() { const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); if (sync) sent.push({ sync, at: performance.now() }); },
    pause() { for (const s of sent) s.at = 0; },
    // Fast graphics may be two frames behind. Slow ones finish each frame first.
    ready() { clear(); return !sent.length || (sent.length < 2 && sent[0].at && performance.now() - sent[0].at < 50); },
    // Waits for everything sent so far. Frames that are drawn meanwhile do not count.
    async idle() { this.sent(); const last = sent.at(-1); while (clear(), sent.includes(last) && !gl.isContextLost()) await new Promise(done => setTimeout(done, 8)); since = performance.now(); },
  };
  document.addEventListener('visibilitychange', () => pace.pause());
  return pace;
};
// Compile each kind of material once, a few at a time, and wait for the driver without blocking.
const kinds = new WeakMap();
export const compile = async (renderer, root, scene, camera, skip = []) => {
  const known = kinds.get(renderer) ?? kinds.set(renderer, new Set()).get(renderer), list = [];
  const walk = o => {
    if (skip.includes(o)) return;
    for (const m of [o.material].flat()) if (m) { const g = o.geometry?.attributes ?? {}, kind = [m.uuid, o.isInstancedMesh && 1, o.instanceColor && 1, o.receiveShadow && 1, g.color && 1, g.tangent && 1, g.uv1 && 1, o.isPoints && 1].join(); if (!known.has(kind)) { known.add(kind); list.push(o); break; } }
    for (const c of o.children) walk(c);
  };
  walk(root);
  for (const o of list) { const { children } = o; o.children = []; renderer.compile(o, camera, scene); o.children = children; await pause(); }
  for (const p of renderer.info.programs) { while (!p.isReady()) await new Promise(done => setTimeout(done, 8)); p.getUniforms(); p.getAttributes(); await pause(); }
};
// Pictures are unpacked in the background. The graphics chip then takes them as they are.
// `paint` may draw on the picture first.
export const picture = async (url, paint) => {
  let source = await again({ loadAsync: async u => { const f = await fetch(u); if (!f.ok) throw new Error(`${f.status} ${u}`); return f.blob(); } })(url);
  if (paint) {
    const plain = await createImageBitmap(source), c = document.createElement('canvas'); c.width = plain.width; c.height = plain.height;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(plain, 0, 0); plain.close(); paint(x); source = c;
  }
  const t = new Texture(await createImageBitmap(source, { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }));
  t.flipY = false; t.colorSpace = SRGBColorSpace; t.needsUpdate = true; return t;
};
// The home screen always shows today's date. The picture has an empty place for it.
const today = () => new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
export const homeScreen = base => picture(new URL('img/screen-home.webp', base).href, x => { x.fillStyle = '#fff'; x.font = '400 59px "Google Sans", Roboto, "Segoe UI", system-ui, sans-serif'; x.fillText(today(), 104, 284); });
export const onNewDay = change => { let day = today(); setInterval(() => { if (today() !== day) { day = today(); change(); } }, 60000); };
const W = 7.64, H = 16.37;
const CORAL = 0xff6b73;
const clamp = MathUtils.clamp, lerp = MathUtils.lerp, smooth = MathUtils.smoothstep;

// ---------- helpers
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const rounded = (w, h, r, shape = new Shape()) => {
  const x = -w / 2, y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y); shape.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  shape.lineTo(x + w, y + h - r); shape.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  shape.lineTo(x + r, y + h); shape.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  shape.lineTo(x, y + r); shape.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return shape;
};
// A slab whose outline, bevel included, is exactly w x h, with its front at z = 0.
const scooped = (w, h, r) => {
  const s = new Shape(), x = -w / 2, y = -h / 2, d = .05;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, 5.75); s.bezierCurveTo(x, 5.3, x + d, 5.25, x + d, 4.8); s.lineTo(x + d, .2); s.bezierCurveTo(x + d, -.25, x, -.3, x, -.75); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s;
};
const slab = (w, h, r, depth, bevel, segments = 5, hole, scoop) => {
  const shape = (scoop ? scooped : rounded)(w - bevel * 2, h - bevel * 2, Math.max(r - bevel, .01));
  if (hole) shape.holes.push(new Path(rounded(hole.w, hole.h, hole.r).getPoints(14).map(p => p.set(p.x + hole.x, p.y + hole.y))));
  const lip = Math.min(bevel, depth / 2 - .001);
  const g = new ExtrudeGeometry(shape, { depth: depth - lip * 2, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: lip, bevelSegments: segments, curveSegments: w < 3 ? (w < 1 ? 5 : 14) : (segments > 5 ? 40 : 20) });
  g.translate(0, 0, lip - depth);
  // the outer edge is round, the edge of the hole is cut straight
  if (hole) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) - hole.x, y = p.getY(i) - hole.y, a = Math.abs(x) - hole.w / 2 + hole.r, b = Math.abs(y) - hole.h / 2 + hole.r;
    if (Math.abs(x) > hole.w / 2 || Math.abs(y) > hole.h / 2) continue;
    if (a > 0 && b > 0) { const l = Math.hypot(a, b); if (l < hole.r) p.setXY(i, hole.x + Math.sign(x) * (hole.w / 2 - hole.r + a / l * hole.r), hole.y + Math.sign(y) * (hole.h / 2 - hole.r + b / l * hole.r)); }
    else if (a > b) p.setX(i, hole.x + Math.sign(x) * hole.w / 2); else p.setY(i, hole.y + Math.sign(y) * hole.h / 2); } }
  if (segments < 4) return g;
  // round the edges, but keep the large faces perfectly flat
  const o = toCreasedNormals(g, .75), p = o.attributes.position, n = o.attributes.normal;
  for (let i = 0; i < p.count; i += 3) { const z = p.getZ(i); if (Math.abs(p.getZ(i + 1) - z) < 1e-5 && Math.abs(p.getZ(i + 2) - z) < 1e-5) for (let k = 0; k < 3; k++) n.setXYZ(i + k, 0, 0, z > -depth / 2 ? 1 : -1); }
  return o;
};
const canvasTexture = (w, h, draw) => {
  const c = document.createElement('canvas'), small = innerWidth < 860 && Math.max(w, h) > 700 ? .5 : 1; c.width = Math.round(w * small); c.height = Math.round(h * small);
  // Painted by the processor: with thousands of specks, Chrome's painting on the graphics chip makes the Adreno 650 driver
  // send a broken command list ("CP opcode error") and reset.
  const x = c.getContext('2d', { willReadFrequently: true }); x.scale(small, small); draw(x, w, h);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
  return t;
};
const add = (parent, geometry, material, x = 0, y = 0, z = 0) => {
  const m = new Mesh(geometry, material); m.position.set(x, y, z); parent.add(m); return m;
};

// ---------- studio lighting, drawn once into a reflection map
function studio(renderer) {
  const s = new Scene();
  s.background = new Color(0x020306);
  const panel = (w, h, color, power, x, y, z, soft = .5) => {
    const m = add(s, new PlaneGeometry(w, h), new ShaderMaterial({ side: DoubleSide, transparent: true, blending: AdditiveBlending, depthWrite: false, uniforms: { c: { value: new Color(color).multiplyScalar(power) }, s: { value: soft } },
      vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
      fragmentShader: 'varying vec2 v; uniform vec3 c; uniform float s; void main(){ vec2 d = smoothstep(vec2(0.), vec2(s), min(v, 1. - v)); gl_FragColor = vec4(c * d.x * d.y, 1.); }' }), x, y, z);
    m.lookAt(0, 0, 0);
  };
  panel(7, 34, 0xf3f6ff, 12.24, -20, 3, 1);
  panel(4, 34, 0xffffff, 23.40, 20, 4, -3);
  panel(30, 9, 0xffffff, 9.36, 0, 22, 2);
  panel(9, 26, 0xffd9d6, 11.52, 13, -4, -18);
  panel(8, 26, 0xc9d8ff, 10.80, -14, 5, -18);
  panel(12, 44, 0xe9eeff, 3.2, -15, 6, 19, 1);
  panel(16, 12, 0xffe9e4, 1.5, 12, -12, 20, 1);
  panel(9, 9, 0xffffff, 3.4, 8, 15, 18, 1);
  const p = new PMREMGenerator(renderer);
  const map = p.fromScene(s, .025).texture;
  p.dispose();
  return map;
}

// Softboxes reflected exactly, for every pixel. An environment map alone is too blurry for glass and polished metal.
const lamps = `
float lamp(vec2 a, vec2 c, vec2 h, float slant, float b){ vec2 d = a - c; d.x -= slant * d.y; vec2 k = smoothstep(vec2(-b), vec2(b), h - abs(d)); return k.x * k.y * (.72 + .28 * clamp(d.y / h.y, -1., 1.)) * min(1., (h.x + .06) / (h.x + b * .8)); }
vec3 studio(vec3 r, vec3 p, float rough){
  vec2 a = vec2(atan(r.x, r.z) + p.x * .011, asin(clamp(r.y, -1., 1.)) + p.y * .013); float b = .012 + max(rough - .0525, 0.) * .62;
  vec3 w = vec3(1.,.985,.97), k = vec3(.93,.97,1.);
  vec3 c = k * 6.5 * lamp(a, vec2(-.8, .1), vec2(.055, .5), .36, b) + k * 4.5 * lamp(a, vec2(-.905, .1), vec2(.014, .5), .36, b);
  c += w * 6.5 * lamp(a, vec2(1.135, .1), vec2(.06, .6), -.42, b) + w * 4.5 * lamp(a, vec2(1.025, .1), vec2(.013, .6), -.42, b);
  c += k * 6. * lamp(a, vec2(.665, .1), vec2(.05, .55), .4, b) + k * 4. * lamp(a, vec2(.565, .1), vec2(.011, .55), .4, b);
  c += k * 7. * lamp(a, vec2(-1.45, .1), vec2(.2, .7), .2, b) + w * 7. * lamp(a, vec2(1.62, .1), vec2(.18, .7), -.2, b);
  c += w * 4. * lamp(a, vec2(0., .95), vec2(1.4, .1), 0., b) + w * 1.4 * lamp(a, vec2(-.1, -.7), vec2(.8, .08), 0., b);
  c += vec3(1.,.95,.92) * 2.6 * lamp(a, vec2(2.4, -.1), vec2(.2, .7), .2, b) + vec3(.95,.97,1.) * 2.6 * lamp(a, vec2(-2.3, 0.), vec2(.22, .7), 0., b);
  return c; }`;
const lit = m => {
  const strength = { value: +(m.userData.studio ?? 1) };
  m.onBeforeCompile = x => {
    x.uniforms.STUDIO = strength;
    x.fragmentShader = x.fragmentShader.replace('#include <common>', '#include <common>\nuniform float STUDIO;\n' + lamps).replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      { float sf = pow(1. - saturate(dot(geometryNormal, geometryViewDir)), 5.);
        reflectedLight.directSpecular += studio(reflect(-geometryViewDir, geometryNormal), geometryPosition, material.roughness) * mix(material.specularColorBlended, vec3(1.), sf * (1. - material.roughness)) * STUDIO;
        #ifdef USE_CLEARCOAT
          float cf = pow(1. - saturate(dot(geometryClearcoatNormal, geometryViewDir)), 5.);
          clearcoatSpecularDirect += studio(reflect(-geometryViewDir, geometryClearcoatNormal), geometryPosition, material.clearcoatRoughness) * mix(.045, 1., cf) * STUDIO;
        #endif
      }`);
  };
  m.customProgramCacheKey = () => 'lit'; return m;
};

// ---------- display: pictures of the screen that dissolve into each other
const screenMaterial = () => new ShaderMaterial({
  uniforms: { from: { value: null }, to: { value: null }, mixing: { value: 0 }, power: { value: 1 } },
  vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `
    varying vec2 v; uniform float mixing, power; uniform sampler2D from, to;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
      return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
    void main(){
      float n = noise(v * vec2(26., 58.)) * .22;
      float k = smoothstep(0., .16, mixing * 1.4 - (1. - v.y) - n + .02);
      vec3 a = texture2D(from, v).rgb;
      vec3 b = texture2D(to, v).rgb;
      vec3 c = mix(a, b, k) + vec3(1.,.36,.36) * k * (1. - k) * 1.6;
      float hole = length((v - vec2(.5, .9775)) * vec2(${(W - .58).toFixed(3)}, ${(H - .66).toFixed(3)}));
      c *= smoothstep(.135, .15, hole);
      gl_FragColor = vec4(c * power, 1.);
      #include <colorspace_fragment>
    }`,
});

// ---------- the phone
async function buildPhone(env, art) {
  const phone = new Group(), parts = {};
  const make = (Type, { studio, ...o }) => { const m = new Type({ envMap: env, ...o }); if (studio) m.userData.studio = studio; return lit(m); };
  const physical = o => make(MeshPhysicalMaterial, o), standard = o => make(MeshStandardMaterial, o);
  const tile = (size, draw, repeat) => { const t = canvasTexture(size, size, draw); t.colorSpace = ''; t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(repeat, repeat); return t; };
  // moulded plastic, brushed metal, and the faint unevenness of real glass
  const grain = tile(256, c => { const d = c.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = 118 + rnd() * 26; d.data.set([v, v, v, 255], i * 4); } c.putImageData(d, 0, 0); }, 2.2);
  const brushed = tile(512, c => { c.fillStyle = '#8c8c8c'; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 2600; i++) { const v = 110 + rnd() * 70 | 0; c.fillStyle = `rgba(${v},${v},${v},.35)`; c.fillRect(rnd() * 512, rnd() * 512, 30 + rnd() * 190, .8); } }, .6);
  const glassBlack = physical({ color: 0x0a0c11, roughness: .2, metalness: .35, clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: .8, studio: .6 });
  const glassBack = physical({ color: 0x07080a, roughness: 1, specularIntensity: 0, metalness: 0, clearcoat: 1, clearcoatRoughness: .008, envMapIntensity: .9, studio: 1 });
  const metal = standard({ color: 0x3a3b3e, roughness: .34, metalness: 1, envMapIntensity: .9, studio: .8 });
  const darkMetal = standard({ color: 0x23262d, roughness: .36, metalness: 1, envMapIntensity: 1.3 });
  const chrome = standard({ color: 0xd8dde6, roughness: .12, metalness: 1, envMapIntensity: 1.3 });
  const matte = standard({ color: 0x0b0d12, roughness: .75, metalness: .1 });
  const layer = name => { const g = parts[name] = new Group(); phone.add(g); return g; };

  await pause();
  // front: glass, display, earpiece
  const front = layer('front');
  add(front, slab(W - .06, H - .06, 1.0, .12, .05, 4), glassBlack, 0, 0, .39);
  const sw = W - .58, sh = H - .66;
  const sg = new ShapeGeometry(rounded(sw, sh, .74), 20), p = sg.attributes.position, uv = sg.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / sw + .5, p.getY(i) / sh + .5);
  const display = screenMaterial();
  add(front, sg, display, 0, -.02, .393);
  await pause();
  // only the reflections of the cover glass
  add(front, new ShapeGeometry(rounded(W - .2, H - .2, .92), 20), physical({ color: 0, roughness: .06, metalness: 0, clearcoat: 1, clearcoatRoughness: .02, studio: .16, blending: AdditiveBlending, transparent: true, depthWrite: false, envMapIntensity: .07 }), 0, 0, .396);
  // front camera: a fine ring, the dark lens and its two reflections
  add(front, new CircleGeometry(.14, 48), new MeshBasicMaterial({ map: canvasTexture(160, 160, c => {
    const disc = (r, color, x = 80, y = 80) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = color; c.fill(); };
    disc(80, '#4b4e54'); disc(71, '#17181b'); disc(62, '#040506'); disc(44, '#0b1418'); disc(30, '#0c2a2e'); disc(16, '#040a0c');
    for (const [x, y, r, color] of [[70, 70, 17, '#5fd8cf'], [92, 93, 14, '#2f8f86']]) { const g = c.createRadialGradient(x, y, 1, x, y, r); g.addColorStop(0, color); g.addColorStop(1, color + '00'); disc(r, g, x, y); }
  }) }), 0, sh * .4775 - .02, .3965);
  // the polished edge around the cover glass
  // it is flat here, so its own glow stands in for the light a curved edge would catch
  for (const [out, inner, glow] of [[.17, .27, 0x282828], [.27, .38, 0x474645], [.38, .4, 0x161616]]) {
    const rim = rounded(W - out, H - out, 1.02 - out / 2); rim.holes.push(rounded(W - inner, H - inner, 1.02 - inner / 2));
    add(front, new ShapeGeometry(rim, 32), standard({ color: 0x4b4b4b, roughness: .3, metalness: 1, studio: .7, emissive: glow }), 0, 0, .3962);
  }
  add(front, slab(2.67, .045, .022, .01, 0), matte, 0, H / 2 - .13, .397);
  await pause(); parts.panelTail = await buildPanel(front, { pause, canvasTexture, standard, physical, add });

  await pause();
  // frame: rail, mid plate, buttons, port, speaker holes
  const frame = layer('frame');
  buildRail(frame,W,H,metal,matte,add);
  await pause(); parts.keys = buildKeys(frame, W, { canvasTexture, standard, physical, add, slab });
  for (const y of [H / 2 - 2.1, -H / 2 + 2.1]) for (const x of [-1, 1]) add(frame, new BoxGeometry(.02, .1, .4), matte, x * (W / 2 - .003), y, .05);

  await pause();
  // inside: see parts.js. Both layers face the back of the phone.
  const inside = layer('inside'), cover = layer('cover'); const seat = parts.seat = new Group(); inside.rotation.y = cover.rotation.y = seat.rotation.y = Math.PI; seat.position.z = .1; frame.add(seat);
  const { points, tray, poseSpeaker, component, place: place3, hit, hitAntenna, makeOption, volumeFlat } = await buildInside(inside, cover, seat, { pause, canvasTexture, physical, standard, add, slab, grain, brushed, art });
  await pause(); await buildTray(frame, { pause, canvasTexture, standard, physical, add, place: place3 });
  inside.scale.z = cover.scale.z = seat.scale.z = .5;

  await pause();
  // back, built facing +z and then turned around
  const back = layer('back'); back.rotation.y = Math.PI;
  // The opening for the camera glass, measured in user2/18. The glass is let into it, down to the inner face.
  const window = { x: -1.715, y: 5.454, w: 2.8, h: 4.31, r: .945 };
  add(back, slab(W - .05, H - .05, 1.02, .08, .063, 10, window, true), glassBack, 0, 0, .39);
  add(back, new PlaneGeometry(W, H), standard({ map: art.back, transparent: true, depthWrite: false, roughness: .3, metalness: .35, color: 0xffffff, emissive: 0x2a2d33, emissiveMap: art.back, polygonOffset: true, polygonOffsetFactor: -2 }), 0, 0, .3925);

  await pause();
  parts.liner = buildLiner(back, { canvasTexture, standard, add, grain, window });
  const cam = new Group(); cam.position.set(window.x, window.y, .385); back.add(cam); parts.cam = tune('cameraBlock', cam);
  const at = (x, y) => [(x - 274.5) / 120.4, (345 - y) / 120.4];
  const axis = name => [optics[name][0] - cam.position.x, optics[name][1] - cam.position.y];
  const gradient = (top, bottom) => canvasTexture(64, 512, (c, w, h) => { const g = c.createLinearGradient(0, 0, w * .6, h); g.addColorStop(0, top); g.addColorStop(.42, bottom); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  const fitted = (g, w, h) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) g.attributes.uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); return g; };
  const gloss = (map, studio) => physical({ map, roughness: 1, specularIntensity: 0, clearcoat: 1, clearcoatRoughness: .008, envMapIntensity: .7, studio });
  const outline = (w, h, r, t, color) => { const s = rounded(w, h, r); s.holes.push(rounded(w - t * 2, h - t * 2, r - t)); return new Mesh(new ShapeGeometry(s, 48), standard({ color, roughness: .3, metalness: 1, studio: .7 })); };
  const plate = (w, h, r, depth, bevel, map, x, y, z, studio, edge) => { add(cam, fitted(slab(w, h, r, depth, bevel, 8), w, h), gloss(map, studio), x, y, z); const o = outline(w - bevel * .7, h - bevel * .7, r - bevel * .35, .026, edge); o.position.set(x, y, z + .0012); cam.add(o); };
  plate(2.77, 4.28, .93, .148, .03, gradient('#33353a', '#0a0b0d'), 0, 0, .075, .3, 0x9fa2a8);
  plate(1.71, 4.04, .855, .1, .04, gradient('#2c2e32', '#070809'), ...at(231, 343.5), .15, .14, 0x9fa2a8);
  await pause();
  // 48MP AI TRIPLE CAMERA
  const strip = canvasTexture(128, 1024, (c, w, h) => { c.translate(w / 2, h / 2); c.rotate(-Math.PI / 2); c.textBaseline = 'middle'; c.fillStyle = '#eceef1'; const fit = (text, weight, x, width) => { c.font = `${weight} 78px "Segoe UI", Roboto, system-ui, sans-serif`; c.save(); c.translate(x, 0); c.scale(width / c.measureText(text).width, 1); c.fillText(text, 0, 0); c.restore(); }; fit('48MP', 600, -500, 261); fit('AI TRIPLE CAMERA', 400, -192, 678); });
  add(cam, new PlaneGeometry(.262, 2.1), new MeshBasicMaterial({ map: strip, transparent: true }), ...at(388, 409), .077);
  // flash: a black slot with the diffuser in its upper part
  add(cam, new ShapeGeometry(rounded(.3, .88, .15), 24), new MeshBasicMaterial({ color: 0x020203 }), axis('flash')[0], axis('flash')[1] - .13, .0765);
  parts.flash = add(cam, fitted(new ShapeGeometry(rounded(.2, .53, .1), 24), .2, .53), new MeshBasicMaterial({ map: canvasTexture(96, 256, (c, w, h) => { c.fillStyle = '#e4dccb'; c.fillRect(0, 0, w, h); const g = c.createRadialGradient(w / 2, h * .52, 2, w / 2, h * .52, h * .36); g.addColorStop(0, '#ffc266'); g.addColorStop(.45, '#f0c98b'); g.addColorStop(1, '#e8e1d200'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.strokeStyle = '#a8987a66'; c.lineWidth = 2; for (let i = 1; i < 14; i++) { c.beginPath(); c.arc(w / 2, h * .52, i * 9, 0, 7); c.stroke(); } }) }), ...axis('flash'), .0772);
  await pause();
  // Printed mask behind the camera glass, scaled from user3/34 and user2/20.
  const lens = (name, R, core, bright = false) => {
    const g = new Group(); g.position.set(...axis(name),.151); cam.add(g);
    const face = canvasTexture(name==='wide' ? 192 : 448, name==='wide' ? 192 : 448, (c,w) => {
      const m = w/2;
      const disc = (r,a,b) => {
        const shade = c.createLinearGradient(m-r*m*.6,m-r*m*.8,m+r*m*.6,m+r*m*.8);
        shade.addColorStop(0,a); shade.addColorStop(.52,b); shade.addColorStop(1,a);
        c.beginPath(); c.arc(m,m,r*m,0,Math.PI*2); c.fillStyle=shade; c.fill();
      };
      disc(1,'#4b4c50','#16171a');
      disc(.95,'#0c0c0e','#030405');
      disc(core*1.9,'#404145','#16171a');
      disc(core*1.64,'#101113','#020203');
      disc(core*1.38,'#232529','#08090a');
      disc(core*1.17,'#030406','#090a0b');
      paintGlass(c,m,m,core*m);
    });
    add(g,new CircleGeometry(R,80),gloss(face,.045),0,0,.002);
    if (bright) add(g,new RingGeometry(R-.026,R,96),
      standard({color:0xf2f3f5,roughness:.28,metalness:.9,envMapIntensity:1.4,emissive:0x9a9da2,emissiveIntensity:.52}),0,0,.004);
    return g;
  };
  parts.main = lens('main',.71,.29,true);
  await pause();
  parts.wide = lens('wide',.27,.48);
  parts.macro = lens('macro',.699,.26);
  await pause();
  // microphone behind a round mesh
  const mic = new Group(); mic.position.set(...axis('mic'), .151); cam.add(mic);
  add(mic, new CircleGeometry(.262, 64), gloss(canvasTexture(384, 384, (c, w) => { const m = w / 2; c.fillStyle = '#0b0c0e'; c.fillRect(0, 0, w, w); const l = c.createLinearGradient(0, 0, w, w); l.addColorStop(0, '#34363a'); l.addColorStop(1, '#0a0b0c'); c.fillStyle = l; c.beginPath(); c.arc(m, m, m, 0, 7); c.fill(); c.fillStyle = '#0c0d0f'; c.beginPath(); c.arc(m, m, m * .94, 0, 7); c.fill(); c.strokeStyle = '#26282c'; c.lineWidth = 5; c.beginPath(); c.arc(m, m, m * .6, 0, 7); c.stroke(); c.save(); c.beginPath(); c.arc(m, m, m * .43, 0, 7); c.clip(); c.fillStyle = '#3b3d42'; c.fillRect(0, 0, w, w); c.fillStyle = '#050506'; for (let i = 0; i < 24; i++) for (let j = 0; j < 27; j++) { c.beginPath(); c.arc(i * 17 + (j % 2) * 8.5, j * 15, 6.6, 0, 7); c.fill(); } c.restore(); }), .2), 0, 0, .002);


  parts.tray = tray;
  // Share the same assembly path in the scroll scene and the inspector, in the order of a real teardown:
  // the tray and the back leave first, then the screen's plug swings off its socket and stands up,
  // and only then the screen moves away, pulling its tail through the opening of the frame.
  parts.spread = (open,fan=1) => {
    const step=(a,b)=>smooth(open,a,b);
    const rear=step(.06,.86), fore=step(.32,.94), lift=step(.34,1);
    const aside=step(.36,1), clear=step(.5,1);
    for(const [name,gap,slide] of [['front',fore,clear],['frame',fore,clear],['inside',fore,aside],['cover',rear,aside],['back',rear,aside]]){
      const [x,y,z]=layout.layers[name];
      parts[name].position.set(x*fan*slide,y*slide,z*gap);
    }
    parts.cover.position.z-=.165*(1-lift);
    parts.inside.scale.z=parts.cover.scale.z=parts.seat.scale.z=.5+.5*lift;
    // The closed phone squeezes its inside to half. The tray's cap shows on the outside, so it keeps its height and sits in the middle of the edge.
    const cap=parts.inside.getObjectByName('simCap'); cap.position.z=lerp(-.1,.05,lift); cap.scale.z=lerp(2.1,1,lift);
    const shut=fore<.02; parts.frame.getObjectByName('portMouth').visible=shut; parts.inside.getObjectByName('usbPort').visible=!shut;
    parts.keys.position.x=step(.35,.95)*1.15;
    parts.tray.position.y=home(tray).y-2.12*step(.04,.2);
    parts.back.rotation.y=Math.PI-.2*aside;
    parts.liner.visible=parts.panelTail.visible=open>.002;
    parts.panelTail.pose(step(.2,.34),step(.6,.94));
    poseSpeaker(lift);
  };
  return { phone, parts, display, poseSpeaker, component, place: place3, hit, hitAntenna, makeOption, volumeFlat, points: { ...points, volume: [parts.keys, W / 2 + .1, 3.4, 0], finger: [parts.keys, W / 2 + .1, .94, 0], panel: [front, W / 2 - .5, 6.2, .2], main: [cam, ...axis('main'), .17], wide: [cam, ...axis('wide'), .17], macro: [cam, ...axis('macro'), .17], mic: [cam, ...axis('mic'), .17] } };
}

// ---------- surroundings
const embers = count => {
  const g = new BufferGeometry(), a = new Float32Array(count * 3), b = new Float32Array(count); seed = 5;
  for (let i = 0; i < count; i++) { a[i * 3] = (rnd() - .5) * 62; a[i * 3 + 1] = (rnd() - .5) * 34; a[i * 3 + 2] = (rnd() - .6) * 36; b[i] = rnd(); }
  g.setAttribute('position', new BufferAttribute(a, 3)); g.setAttribute('k', new BufferAttribute(b, 1));
  const m = new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { time: { value: 0 }, heat: { value: 0 }, size: { value: 1 } },
    vertexShader: `attribute float k; uniform float time, heat, size; varying float o; varying float w; void main(){ vec3 p = position; float t = time * (.25 + k * .5) * (1. + heat * 1.6);
      p.y = mod(p.y + t + 17., 34.) - 17.; p.x += sin(time * .22 + k * 40.) * 1.4; p.z += cos(time * .17 + k * 23.); vec4 q = modelViewMatrix * vec4(p,1.);
      o = (.22 + .78 * pow(.5 + .5 * sin(time * (.6 + k) + k * 90.), 2.)) * smoothstep(17., 11., abs(p.y)); w = k; gl_PointSize = size * (18. + 46. * k * k) * (1. + heat * .5) / -q.z * 2.2; gl_Position = projectionMatrix * q; }`,
    fragmentShader: `uniform float heat; varying float o, w; void main(){ float d = length(gl_PointCoord - .5); float a = smoothstep(.5, 0., d); a = a * a * a + smoothstep(.12, 0., d) * .6;
      vec3 c = mix(mix(vec3(.62,.7,.9), vec3(1.,.42,.44), step(.45, w)), vec3(1.,.5,.26), heat * .75); gl_FragColor = vec4(c, a * o * (.22 + heat * .3)); }` });
  const p = new Points(g, m); p.frustumCulled = false; return p;
};
const halo = () => new Mesh(new PlaneGeometry(64, 64), new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { color: { value: new Color(0xff5a63) }, power: { value: .3 } },
  vertexShader: 'varying vec2 v; void main(){ v = uv - .5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
  fragmentShader: 'varying vec2 v; uniform vec3 color; uniform float power; float h(vec2 p){ return fract(sin(dot(p, vec2(12.98,78.23))) * 43758.5); } void main(){ float d = length(v) * 2.; float a = pow(max(1. - d, 0.), 2.4) * power; gl_FragColor = vec4(color, a + (h(gl_FragCoord.xy) - .5) / 200.); }' }));
const waves = () => {
  const g = new Group();
  for (let i = 0; i < 6; i++) { const shape = rounded(W + .1, H + .1, 1.1); shape.holes.push(rounded(W, H, 1.05)); g.add(new Mesh(new ShapeGeometry(shape, 24), new MeshBasicMaterial({ transparent: true, depthWrite: false, side: DoubleSide }))); }
  return g;
};
const BARS = 20;
const spectrum = env => {
  const m = new InstancedMesh(slab(.42, 1, .2, .42, .06, 3).translate(0, .5, .21), new MeshStandardMaterial({ color: 0xffffff, roughness: .38, metalness: .1, envMap: env, envMapIntensity: .3, transparent: true }), BARS * 2);
  const c = new Color(); for (let i = 0; i < BARS * 2; i++) m.setColorAt(i, c.setHSL(lerp(.985, .64, (i % BARS) / (BARS - 1)), .9, .6)); m.frustumCulled = false; return m;
};

// ---------- poses, one per chapter
const TAU = Math.PI * 2;
const POSES = {
  main: [
    { open: 0, screen: 'home', heat: 0, bars: 0, halo: .13, color: 0x8d99b3 },
    { open: 0, screen: 'thermal', heat: 1, bars: 0, halo: .13, color: 0xb08a80 },
    { open: 0, screen: 'thermal', heat: 0, bars: 0, halo: .13, color: 0x7f9aa8 },
    { open: 0, screen: 'dolby', heat: 0, bars: 1, halo: .13, color: 0x8b90c4 },
    { open: 1, screen: 'home', heat: 0, bars: 0, halo: .13, color: 0x8d99b3 },
  ],
  tools: [{ open: 1, screen: 'home', heat: 0, bars: 0, halo: .13, color: 0x8d99b3 }],
};
const LABELS = { main: { 2: ['main', 'macro', 'mic', 'wide'], 4: ['soc', 'battery', 'motor', 'speaker', 'sim', 'panel', 'volume', 'finger', 'antenna', 'usb'] }, tools: { 0: ['soc', 'battery'] } };

// Where the camera stands in each chapter comes from layout.json: x, y, distance, then the three turns.
const place = () => { for (const mode in POSES) POSES[mode].forEach((p, i) => { const [x, y, d, ...r] = layout.views[mode][i]; Object.assign(p, { x, y, d, r }); }); };
place();

// Send the pictures to the graphics chip a few at a time, so no single frame has to wait for all of them.
export const feed = async (renderer, root, pace) => {
  const seen = new Set(); let sent = 0;
  root.traverse(o => { for (const m of [o.material].flat()) if (m) for (const v of Object.values(m)) if (v?.isTexture && v.image && !v.isRenderTargetTexture && v.mapping !== 306) seen.add(v); });
  for (const t of seen) {
    renderer.initTexture(t); sent += (t.image.width ?? 0) * (t.image.height ?? 0);
    if (sent > 1.6e6) { sent = 0; await pace.idle(); } else await pause();
  }
  await pace.idle();
};
export async function start(stage, chapters, base) {
  const canvas = stage.querySelector('canvas'), mode = stage.dataset.scene, poses = POSES[mode];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.debug.checkShaderErrors = false;   // asking for errors blocks the page after every shader
  const pace = pacer(renderer);
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new Scene(), camera = new PerspectiveCamera(28, 1, 1, 140), art = {};
  await rest(); since = performance.now();
  const env = studio(renderer);
  await pace.idle();
  await Promise.all(['battery', 'back'].map(async n => { const t = art[n] = await picture(`${base}img/part-${n}.webp`); t.anisotropy = renderer.capabilities.getMaxAnisotropy(); }));
  const { phone, parts, display, points, poseSpeaker } = await buildPhone(env, art);
  const pivot = new Group(); pivot.add(phone); scene.add(pivot);
  const twin = mode === 'main' ? new Group().add(phone.clone(true)) : null;
  if (twin) {
    // the second phone never opens
    const copy = twin.children[0], order = Object.keys(parts).filter(k => parts[k].parent === phone).map(k => [k, phone.children.indexOf(parts[k])]);
    for (const [k, n] of order.sort((a, b) => b[1] - a[1])) if (k === 'inside' || k === 'cover') copy.remove(copy.children[n]);
    scene.add(twin);
  }
  const key = new DirectionalLight(0xffffff, 1.5); key.position.set(-15, 17, 24); scene.add(key, key.target);
  if (innerWidth >= 860) {
    renderer.shadowMap.enabled = true; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.type = PCFShadowMap; key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0006; key.shadow.normalBias = .02; key.shadow.radius = 5;
    Object.assign(key.shadow.camera, { left: -17, right: 17, top: 15, bottom: -15, near: 4, far: 70 });
    phone.traverse(m => { if (m.isMesh && !m.material.transparent && m.material !== display) m.castShadow = m.receiveShadow = true; });
  }
  const work = new PointLight(0xf2f5ff, 0, 60, 1.7); work.position.set(4, 5, 17); scene.add(work);
  const rim = new DirectionalLight(0xffe4e0, 1.2); rim.position.set(14, -4, -14); scene.add(rim);
  const glow = halo(), dust = embers(innerWidth < 760 ? 60 : 130), bars = spectrum(env), warmth = waves();
  glow.position.z = -14; scene.add(glow, dust, bars, warmth);

  const screens = {};
  for (const n of mode === 'main' ? ['home', 'thermal', 'dolby'] : ['home']) { screens[n] = n === 'home' ? await homeScreen(base) : await picture(`${base}img/screen-${n}.webp`); screens[n].anisotropy = renderer.capabilities.getMaxAnisotropy(); }

  const labels = [...stage.querySelectorAll('[data-point]')];
  let width = 0, height = 0, narrow = false, ratio = 1, finest = 1;
  const resize = () => {
    width = stage.clientWidth; height = stage.clientHeight; narrow = width < 860 && innerHeight > innerWidth * .8;
    // On portrait screens leave the rolled-over loudspeaker clear of the battery label.
    points.battery[2] = narrow ? -1.65 : -4.7;
    for (const l of labels) if (l.dataset.point === 'motor') l.classList.toggle('low', narrow);
    ratio = Math.min(devicePixelRatio, narrow ? 1.5 : 2); finest = narrow ? 1 : 2 / ratio; ratio *= quality; renderer.setPixelRatio(ratio); renderer.setSize(width, height, false);
    camera.aspect = width / height; camera.updateProjectionMatrix(); dust.material.uniforms.size.value = ratio * height / 900; still = false;
  };
  let quality = 1, still = false, slow = false;   // slow: draw only when something changed

  // Where the page is, from 0 to the last chapter. Each pose rests before the next begins.
  let warm = null;
  const progress = () => {
    if (warm !== null) return warm;
    if (TEST_AT !== null) return TEST_AT;
    if (!chapters.length) return 0;
    const middle = innerHeight / 2; let at = 0;
    const mids = chapters.map(c => { const b = c.getBoundingClientRect(); return b.top + b.height / 2 - middle; });
    for (let i = 0; i < mids.length - 1; i++) if (mids[i] <= 0) at = i + clamp(-mids[i] / (mids[i + 1] - mids[i]), 0, 1);
    return at;
  };
  const drag = { x: 0, y: 0, vx: 0, on: false, px: 0 }, mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mouse.x = e.clientX / innerWidth - .5; mouse.y = e.clientY / innerHeight - .5; } if (drag.on) { drag.vx = (e.clientX - drag.px) * .008; drag.x += drag.vx; drag.px = e.clientX; } });
  const handle = stage.closest('.journey') ?? stage.parentElement;
  handle.addEventListener('pointerdown', e => { if (e.target.closest('a, button, p, h1, h2, input, .panel')) return; drag.on = true; drag.px = e.clientX; handle.classList.add('dragging'); });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { drag.on = false; handle.classList.remove('dragging'); });

  const now = { at: progress(), speed: 0, from: 'home', to: 'home', mixing: 1 }, tint = new Color(), other = new Color(), v = new Vector3(), dummy = new Object3D();
  const use = (slot, name) => { display.uniforms[slot].value = screens[name]; };
  use('from', 'home'); use('to', 'home');

  let edit = null;
  const draw = (time, dt) => {
    const quiet = calm.matches || slow || (EDIT && edit?.still), target = progress(), ease = quiet ? 1 : 1 - Math.exp(-dt * 6.5);
    // Material 3 Expressive slow spatial spring: damping .8, stiffness 200
    if (quiet || !dt) { now.at = target; now.speed = 0; }
    else for (let n = 0; n < 4; n++) { const h = dt / 4; now.speed += (200 * (target - now.at) - 2 * .8 * Math.sqrt(200) * now.speed) * h; now.at += now.speed * h; }
    now.at = clamp(now.at, 0, poses.length - 1);
    const i = Math.min(Math.floor(now.at), poses.length - 1), a = poses[i], b = poses[Math.min(i + 1, poses.length - 1)], k = smooth(now.at - i, .16, .84);
    const m = n => lerp(a[n], b[n], k), t = quiet ? 0 : time;
    const narrowY = narrow ? 1 : 0, open = m('open');
    const phoneScale = lerp(1.42, Math.max(1.78, .84 / camera.aspect), open);
    const dist = m('d') * (narrow ? phoneScale : Math.max(1, 1.5 / camera.aspect));
    const halfH = Math.tan(MathUtils.degToRad(14)) * dist, halfW = halfH * camera.aspect;
    camera.position.z = dist;
    if (EDIT && edit) edit.before();

    mouse.sx = lerp(mouse.sx, quiet ? 0 : mouse.x, ease * .5); mouse.sy = lerp(mouse.sy, quiet ? 0 : mouse.y, ease * .5);
    if (!drag.on) { drag.x += drag.vx; drag.vx *= Math.exp(-dt * 3); drag.x *= Math.exp(-dt * 1.1); }
    pivot.position.set(narrow ? -1.67 * open : m('x') * halfW, m('y') * (narrow ? .9 : 1) + narrowY * halfH * .36 + Math.sin(t * .8) * .16, 0);
    // a small lift and roll in the middle of each turn keeps it from looking mechanical
    const swing = Math.sin(k * Math.PI);
    pivot.rotation.set(lerp(a.r[0], b.r[0], k) + mouse.sy * .22 + Math.sin(t * .55) * .02, lerp(a.r[1], b.r[1], k) + (EDIT && edit ? edit.turn : 0) + mouse.sx * .4 + drag.x + Math.sin(t * .42) * .05, lerp(a.r[2], b.r[2], k) + swing * .1);
    pivot.position.z = swing * 2.2;

    if (twin) {
      const gone = smooth(now.at, .04, .62); twin.visible = gone < 1;
      twin.position.set(narrow ? 3.4 : pivot.position.x - 5.6 + gone * 2, pivot.position.y + 1.1 + gone * 26, -5.5 - gone * 6);
      twin.rotation.set(.06 + mouse.sy * .16, Math.PI - .42 + mouse.sx * .3 + drag.x * .6 + gone * 1.6, .2 + Math.sin(t * .5 + 1) * .015);
    }
    parts.spread(open,narrow ? .84 : 1);
    parts.inside.visible=parts.cover.visible=parts.seat.visible=open>.002;
    renderer.shadowMap.needsUpdate=open>.002;
    key.target.position.copy(pivot.position); key.position.set(pivot.position.x - 15, pivot.position.y + 17, 24);
    work.intensity = open * 300;
    // screen
    const want = (k > .5 ? b : a).screen;
    if (want !== now.to) { now.from = now.mixing > .5 ? now.to : now.from; use('from', now.from); now.to = want; use('to', want); now.mixing = quiet ? 1 : 0; }
    now.mixing = Math.min(1, now.mixing + dt * 1.25);
    display.uniforms.mixing.value = now.mixing;

    // surroundings
    const heat = m('heat'); dust.material.uniforms.time.value = t; dust.material.uniforms.heat.value = heat;
    glow.position.x = pivot.position.x * 1.2; glow.position.y = narrowY * halfH * .36; glow.material.uniforms.power.value = m('halo') * (1 + Math.sin(t * .9) * .06);
    glow.material.uniforms.color.value.copy(tint.set(a.color).lerp(other.set(b.color), k));

    warmth.visible = heat > .01;
    if (warmth.visible) {
      warmth.position.copy(pivot.position); warmth.rotation.copy(pivot.rotation);
      warmth.children.forEach((w, n) => { const u = (n / 6 + t * .09) % 1; w.scale.set(1 + u * .85, 1 + u * .4, 1); w.position.z = -.6 - u * 5; w.material.opacity = heat * Math.sin(Math.min(u * 5, 1) * Math.PI / 2) * Math.pow(1 - u, 1.6) * .75; w.material.color.setHSL((lerp(.085, -.015, u) + 1) % 1, 1, lerp(.68, .56, u)); });
    }
    const turn = now.at - i, level = Math.max(a.bars * (1 - smooth(turn, .08, .3)), b.bars * smooth(turn, .68, .95)); bars.visible = level > .01; bars.material.opacity = Math.min(1, level * 1.6);
    if (bars.visible) {
      bars.position.copy(pivot.position); bars.rotation.y = pivot.rotation.y - TAU;
      for (let j = 0; j < BARS * 2; j++) {
        const n = j % BARS, side = j < BARS ? 1 : -1, u = n / (BARS - 1);
        const beat = Math.pow(.5 + .5 * Math.sin(t * 3.6), 6) * Math.exp(-u * 4) * 2.2, h = (.5 + beat + (1.1 + Math.sin(t * (1.6 + u * 2.3) + n * 1.7) * .9) * (1.1 - u * .45) + Math.sin(t * 5.1 + n * 2.9) * .28) * level;
        dummy.position.set(side * (W / 2 + 1), (u - .5) * (H - 1.4), -.2); dummy.rotation.set(0, 0, side > 0 ? -Math.PI / 2 : Math.PI / 2); dummy.scale.set(1, Math.max(h, .02), 1); dummy.updateMatrix(); bars.setMatrixAt(j, dummy.matrix);
      }
      bars.instanceMatrix.needsUpdate = true;
    }

    if (EDIT && edit) edit.after();
    renderer.render(scene, camera);
    if (warm !== null) return;

    // Let the user inspect the layers unobstructed while turning the phone.
    const near = Math.round(now.at), wanted = LABELS[mode][near] ?? [], show = clamp(1 - Math.abs(now.at - near) * 5, 0, 1) * (1 - smooth(Math.abs(drag.x), .08, .38));
    for (const l of labels) {
      const on = wanted.includes(l.dataset.point) && show > 0 && !(narrow && l.dataset.wide !== undefined);
      if (on) { const [g, x, y, z] = points[l.dataset.point], [p, q, r] = layout.labels[l.dataset.point] ?? [0, 0, 0]; g.localToWorld(v.set(x + p, y + q, z + r)).project(camera); l.style.transform = `translate(${((v.x + 1) / 2 * width).toFixed(1)}px, ${((1 - v.y) / 2 * height).toFixed(1)}px)`; }
      l.style.opacity = on ? show : 0;
    }
  };

  // run only while the stage is on screen
  let running = false, frame = 0, last = 0, clock = 0, late = 0, heavy = 0, easy = 0, tried = false, seen = true, drawn = '', moved = 0, low = 1, sharp = false;
  // A separate render target uses different tone mapping and output shaders.
  // Prime the canvas variants at a tiny viewport before drawing the real frame.
  let nextPose = null;
  const prime = () => {
    const saved = { ...now };
    warm = nextPose++;
    if (nextPose === poses.length) nextPose = null;
    renderer.setViewport(0, 0, 32, 32);
    renderer.setScissor(0, 0, 32, 32);
    renderer.setScissorTest(true);
    draw(clock, 0);
    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, width, height);
    warm = null;
    Object.assign(now, saved);
    use('from', now.from); use('to', now.to);
  };
  const tick = ms => {
    frame = 0; if (running && seen && !document.hidden) frame = requestAnimationFrame(tick);
    const count = pace.done;
    if (!pace.ready()) return;
    if (pace.done !== count) {
      heavy = pace.lag > 90 ? heavy + 1 : 0; late = pace.lag > 40 ? late + 1 : Math.max(0, late - .5); easy = pace.lag < 20 ? easy + 1 : 0;
      if (slow) {
        if (sharp && pace.lag < 60) { slow = sharp = false; quality = 1; heavy = 0; resize(); }   // it was only busy for a moment
        else if (heavy > 3 && !sharp && pace.lag > 250 && quality > .35) { heavy = 0; quality = low = .35; resize(); }
      } else if (heavy > 3) { heavy = 0; slow = true; quality = low = .5; resize(); }
      else if (late > 12 && quality > .75) { late = 0; quality = quality > 1 ? 1 : .75; tried = true; resize(); }
      else if (easy > 40 && !tried) { tried = true; if (finest > 1) { quality = finest; resize(); } }   // time to spare: finer edges and labels
    }
    const state = slow && [progress().toFixed(3), mouse.x.toFixed(2), mouse.y.toFixed(2), drag.x.toFixed(3), width, height, now.mixing].join();
    if (slow && state === drawn && nextPose === null) {
      last = ms; if (sharp || ms - moved < 400) return;
      sharp = true; quality = 1; resize(); draw(clock, 0); pace.sent(); return;   // at rest: one sharp picture
    }
    if (sharp) { sharp = false; quality = low; resize(); }
    moved = ms;
    const raw = (ms - last) / 1000, dt = clamp(raw, 0, .05); last = ms; clock += dt;
    if (nextPose !== null) { prime(); if (slow) { pace.sent(); return; } }
    draw(clock, dt || .016); pace.sent(); drawn = state;
  };
  const run = () => { if (running && !frame && seen && !document.hidden) { pace.pause(); last = performance.now(); frame = requestAnimationFrame(tick); } };
  new IntersectionObserver(e => { seen = e[0].isIntersecting; run(); }, { rootMargin: '80px' }).observe(stage);
  document.addEventListener('visibilitychange', run);
  new ResizeObserver(() => { resize(); if (running) draw(clock, 0); }).observe(stage);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); running = false; document.documentElement.classList.remove('has3d', 'ready'); });
  canvas.addEventListener('webglcontextrestored', () => { document.documentElement.classList.add('has3d', 'ready'); running = true; resize(); draw(clock, 0); run(); });
  resize();
  // Compile every material and upload every texture now, so nothing stalls while scrolling.
  for (const x of [...Object.values(screens), ...Object.values(art)]) { renderer.initTexture(x); await pace.idle(); }
  // First only what the opening view needs, so the page is ready early. The rest compiles while you read.
  const opening = [parts.inside, parts.cover, parts.liner, bars, warmth];
  const closed = mode === 'main' && progress() < .5;
  await compile(renderer, scene, scene, camera, closed ? opening : []);
  if (closed) for (const x of opening) x.visible = false;
  else await feed(renderer, scene, pace);
  await pace.idle();
  running = true; draw(0, 0); await pace.idle(); document.documentElement.classList.add('ready'); run();
  await compile(renderer, scene, scene, camera); await feed(renderer, scene, pace);
  onNewDay(async () => {
    const old = screens.home, t = await homeScreen(base); t.anisotropy = old.anisotropy; screens.home = t;
    use('from', now.from); use('to', now.to); old.dispose(); drawn = '';
  });
  if (mode === 'main') nextPose = 1;
  if (EDIT && location.pathname === '/edit') edit = (await import('./edit.js')).open({ scene, camera, parts, points, layout, tuned, place, poses, mode, chapters, stage });
}

export { add, buildPhone, studio };
