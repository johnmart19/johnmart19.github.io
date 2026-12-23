// The layout editor at http://localhost:8492/edit. It never reaches the published site.
// Every control is an ordinary labelled button or number field, so a person, a screen
// reader or a computer-control assistant can work it.
import { Box3, Box3Helper, Color, Quaternion, Vector3 } from 'three';
import { apply } from './tune.js';

const NAMES = {
  parts: { 'camera-main': 'Main camera', 'camera-macro': 'Macro camera', 'camera-wide': 'Ultrawide camera', selfie: 'Selfie camera', motor: 'Vibration motor', usb: 'USB-C port', keyFlex: 'Fingerprint and power key cable', displayFlex: 'Display cable and SIM reader', speaker: 'Loudspeaker', tray: 'SIM tray', cameraBlock: 'Camera block on the back' },
  layers: { front: 'Screen', frame: 'Frame', inside: 'Motherboard and battery', cover: 'Board cover and loudspeaker', back: 'Back cover' },
  labels: { soc: 'Label dot: Snapdragon 870', battery: 'Label dot: battery', motor: 'Label dot: vibration motor', speaker: 'Label dot: loudspeaker', sim: 'Label dot: SIM tray', panel: 'Label dot: screen', volume: 'Label dot: volume key', finger: 'Label dot: fingerprint key', antenna: 'Label dot: antenna board', usb: 'Label dot: USB-C board', main: 'Label dot: main camera', macro: 'Label dot: macro camera', mic: 'Label dot: microphone', wide: 'Label dot: ultrawide camera' },
};
const CHAPTERS = { main: ['Opening', 'Heat', 'Cameras', 'Sound', 'Inside'], tools: ['Inside'] };
const BACK = ['cameraBlock', 'main', 'macro', 'mic', 'wide'];
const css = `
#edit { position: fixed; z-index: 99; left: 0; top: 0; bottom: 0; width: 350px; overflow: auto; padding: 14px 16px 0; scroll-padding: 10px 0 150px; background: #12161ef7; color: #f2f4f8; border-right: 1px solid #ffffff2b; font: 15px/1.4 system-ui, sans-serif; cursor: default; }
#edit h2 { font-size: 19px; margin: 0 0 4px; } #edit h3 { font-size: 13px; margin: 16px 0 6px; color: #aeb6c4; font-weight: 600; } #edit p { margin: 4px 0; font-size: 13px; color: #aeb6c4; }
#edit .row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; } #edit .two { grid-template-columns: 1fr 1fr; }
#edit button, #edit select, #edit input { font: inherit; color: inherit; background: #222936; border: 1px solid #ffffff2e; border-radius: 8px; padding: 9px 6px; width: 100%; box-sizing: border-box; min-height: 40px; cursor: pointer; }
#edit input { cursor: text; padding: 6px 8px; } #edit button:hover { background: #2f3848; } #edit :focus-visible { outline: 2px solid #ff7a7a; outline-offset: 1px; } #edit button[aria-pressed=true] { background: #ff6b6b; color: #1a0c0c; border-color: #ff6b6b; }
#edit button:disabled { opacity: .4; cursor: default; } #edit #save { background: #3ddc84; color: #06240f; font-weight: 700; } #edit label { font-size: 13px; color: #aeb6c4; } #edit #keep { position: sticky; bottom: 0; margin: 14px -16px 0; padding: 8px 16px 14px; background: #1a202b; border-top: 1px solid #ffffff2b; } #edit #status { min-height: 20px; margin-bottom: 6px; color: #fff; font-size: 14px; }
#editshow { position: fixed; z-index: 99; left: 10px; top: 10px; display: none; font: 15px system-ui; padding: 10px 14px; border-radius: 8px; }
body.bare #edit { display: none; } body.bare #editshow { display: block; }`;

export function open({ scene, camera, parts, points, layout, tuned, place, poses, mode, chapters, stage }) {
  const state = { still: true, turn: 0, zoom: 1, board: 0, before, after() { if (state.board) parts.cover.visible = false; } }, undo = [], redo = [], $ = id => document.getElementById(id);
  let saved = JSON.stringify(layout), item = 'parts/camera-main', step = .1, chapter = mode === 'main' ? 4 : 0;
  document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
  const options = Object.entries(NAMES).map(([kind, list]) => `<optgroup label="${{ parts: 'Single parts', layers: 'Whole layers, in the opened view', labels: 'Label dots' }[kind]}">${Object.entries(list).map(([k, n]) => `<option value="${kind}/${k}">${n}</option>`).join('')}</optgroup>`).join('');
  document.body.insertAdjacentHTML('beforeend', `<aside id="edit" class="panel" aria-label="Layout editor">
    <h2>Layout editor</h2><p>Pick a part, move it with the buttons, then save.</p>
    <h3>1. What do you want to see?</h3><div class="row">${CHAPTERS[mode].map((n, i) => `<button data-chapter="${i}">${n}</button>`).join('')}</div>
    <h3><label for="item">2. What do you want to move?</label></h3><select id="item"><optgroup label="The whole phone"><option value="view/view">Phone position in this view</option></optgroup>${options}</select><p id="note"></p>
    <h3>3. How far should one press move it?</h3><div class="row"><button data-step=".02">0.2 mm</button><button data-step=".1">1 mm</button><button data-step=".5">5 mm</button></div>
    <h3>4. Move it, as you see it</h3><div class="row"><button data-go="turn-left">Turn left ↺</button><button data-go="up">Up ↑</button><button data-go="turn-right">Turn right ↻</button><button data-go="left">Left ←</button><button data-go="down">Down ↓</button><button data-go="right">Right →</button></div>
    <div class="row two" style="margin-top:6px"><button data-go="near">Closer to me</button><button data-go="far">Away from me</button><button data-go="bigger">Bigger</button><button data-go="smaller">Smaller</button></div>
    <h3>Exact numbers</h3><div class="row" id="numbers"></div>
    <h3>Look around (not saved)</h3><div class="row"><button data-look="zoom-in">Zoom in</button><button data-look="zoom-out">Zoom out</button><button data-look="normal">Normal view</button><button data-look="spin-left">Spin left</button><button data-look="spin-right">Spin right</button><button data-look="motion" aria-pressed="false">Motion</button></div><div class="row two" style="margin-top:6px"><button data-look="board-1" aria-pressed="false">Board, camera side</button><button data-look="board-2" aria-pressed="false">Board, screen side</button></div>
    <button id="hide" style="margin-top:6px">Hide this panel</button>
    <div id="keep"><p id="status" role="status"></p><div class="row"><button id="undo">Undo</button><button id="redo">Redo</button><button id="reset">Reset part</button></div><button id="save" style="margin-top:6px">Save</button></div></aside><button id="editshow" class="panel">Show editor</button>`);

  // ---- what is selected
  const frame = new Box3Helper(new Box3(), new Color(0xff6b6b)); frame.material.depthTest = false; frame.renderOrder = 99; scene.add(frame);
  const split = () => item.split('/');
  const object = () => { const [kind, name] = split(); return kind === 'parts' ? tuned.get(name).object : kind === 'layers' ? parts[name] : kind === 'labels' ? points[name][0] : null; };
  const values = () => {
    const [kind, name] = split();
    if (kind === 'view') { const [x, y, d, a, b, c] = layout.views[mode][chapter]; return { move: [x, y, d], turn: [a, b, c].map(v => v * 180 / Math.PI) }; }
    if (kind === 'layers') return { move: [...layout.layers[name]] };
    if (kind === 'labels') return { move: [...(layout.labels[name] ?? [0, 0, 0])] };
    const t = layout.parts[name] ?? {}; return { move: [...(t.move ?? [0, 0, 0])], turn: [...(t.turn ?? [0, 0, 0])], size: t.size ?? 1 };
  };
  const tidy = n => +(+n).toFixed(4);
  const set = v => {
    const [kind, name] = split(), move = v.move.map(tidy);
    if (kind === 'view') { layout.views[mode][chapter] = [...move, ...v.turn.map(d => +(d * Math.PI / 180).toFixed(5))]; place(); }
    else if (kind === 'layers') layout.layers[name] = move;
    else if (kind === 'labels') { if (move.some(Boolean)) layout.labels[name] = move; else delete layout.labels[name]; }
    else {
      const t = { move, turn: v.turn.map(tidy), size: Math.max(.05, tidy(v.size)) };
      if (t.move.some(Boolean) || t.turn.some(Boolean) || t.size !== 1) layout.parts[name] = t; else delete layout.parts[name];
      apply(name);
    }
    show();
  };
  const change = (v, words) => { undo.push(JSON.stringify(layout)); redo.length = 0; set(v); say(`${words} Not saved yet.`); };
  const restore = text => {
    const next = JSON.parse(text);
    for (const k of Object.keys(layout)) delete layout[k]; Object.assign(layout, next);
    place(); for (const n of tuned.keys()) apply(n); show();
  };
  const say = text => { $('status').textContent = text; };

  // Which local axis points right, up or towards the viewer right now?
  const axis = (x, y, z) => {
    const v = new Vector3(x, y, z), o = object(), [kind] = split();
    if (!o) return v;
    const from = kind === 'labels' ? o : o.parent; v.applyQuaternion(from.getWorldQuaternion(new Quaternion()).invert());
    const a = v.toArray(), i = a.map(Math.abs).indexOf(Math.max(...a.map(Math.abs))); return new Vector3(...a.map((n, j) => j === i ? Math.sign(n) : 0));
  };
  const WAY = { left: [-1, 0, 0], right: [1, 0, 0], up: [0, 1, 0], down: [0, -1, 0], near: [0, 0, 1], far: [0, 0, -1] };
  const title = () => $('item').selectedOptions[0].textContent;
  const go = way => {
    const v = values(), [kind] = split();
    if (WAY[way]) {
      if (kind === 'view') { const [x, y, z] = WAY[way]; v.move[0] += x * step * .2; v.move[1] += y * step; v.move[2] -= z * step * 4; }
      else { const a = axis(...WAY[way]).toArray(); v.move = v.move.map((n, i) => n + a[i] * step); }
    } else if (way.startsWith('turn')) {
      const degrees = step * 10 * (way === 'turn-left' ? 1 : -1), a = kind === 'view' ? [0, 0, 1] : axis(0, 0, 1).toArray(); v.turn = v.turn.map((n, i) => n + a[i] * degrees);
    } else v.size *= way === 'bigger' ? 1 + step * .2 : 1 / (1 + step * .2);
    change(v, `${title()}: ${$('edit').querySelector(`[data-go=${way}]`).textContent.replace(/[^\w ]/g, '').trim().toLowerCase()}.`);
  };

  function show() {
    const v = values(), [kind, name] = split(), field = (id, label, n, by) => `<div><label for="n-${id}">${label}</label><input id="n-${id}" type="number" step="${by}" value="${+n.toFixed(4)}"></div>`;
    $('numbers').innerHTML = (kind === 'view' ? ['Left/right', 'Up/down', 'Distance'] : ['X', 'Y', 'Depth']).map((l, i) => field('m' + i, l, v.move[i], .01)).join('') + (v.turn ? ['Tilt °', 'Spin °', 'Roll °'].map((l, i) => field('t' + i, l, v.turn[i], 1)).join('') : '') + (v.size ? field('s', 'Size', v.size, .01) : '');
    for (const b of document.querySelectorAll('#edit [data-chapter]')) b.setAttribute('aria-pressed', +b.dataset.chapter === chapter);
    for (const b of document.querySelectorAll('#edit [data-step]')) b.setAttribute('aria-pressed', +b.dataset.step === step);
    for (const b of document.querySelectorAll('#edit [data-go^=turn]')) b.disabled = !v.turn;
    for (const b of document.querySelectorAll('#edit [data-go=bigger], #edit [data-go=smaller]')) b.disabled = !v.size;
    $('undo').disabled = !undo.length; $('redo').disabled = !redo.length; $('save').disabled = JSON.stringify(layout) === saved; $('reset').disabled = kind === 'view' || kind === 'layers';
    $('note').textContent = name.startsWith('camera-') || name === 'selfie' ? 'Its ribbon cable stays where it is.' : name === 'speaker' ? 'Its black wire stays where it is.' : '';
    $('item').value = item;
  }
  const look = n => { chapter = n; if (chapters.length) { document.documentElement.style.scrollBehavior = 'auto'; const b = chapters[n].getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - innerHeight / 2); } show(); };
  const pick = value => { item = value; const [kind, name] = split(); if (kind !== 'view' && mode === 'main') look(BACK.includes(name) ? 2 : 4); state.turn = 0; show(); say(`${title()} selected.`); };

  document.addEventListener('click', async e => {
    const b = e.target.closest('#edit button, #editshow'); if (!b) return;
    if (b.dataset.chapter) { look(+b.dataset.chapter); say(`Showing: ${b.textContent}.`); }
    else if (b.dataset.step) { step = +b.dataset.step; show(); }
    else if (b.dataset.go) go(b.dataset.go);
    else if (b.dataset.look) {
      const l = b.dataset.look;
      if (l === 'zoom-in') state.zoom = Math.min(8, state.zoom * 1.5); if (l === 'zoom-out') state.zoom = Math.max(1, state.zoom / 1.5);
      if (l.startsWith('spin')) state.turn += l === 'spin-left' ? -.25 : .25; if (l === 'normal') { state.zoom = 1; state.turn = 0; } if (l.startsWith('board') || l === 'normal') { const n = l === 'normal' ? 0 : +l.slice(-1); state.board = state.board === n ? 0 : n; if (state.board) look(poses.length - 1); for (const x of document.querySelectorAll('#edit [data-look^=board]')) x.setAttribute('aria-pressed', +x.dataset.look.slice(-1) === state.board); }
      if (l === 'motion') { state.still = !state.still; b.setAttribute('aria-pressed', !state.still); }
    } else if (b.id === 'undo') { redo.push(JSON.stringify(layout)); restore(undo.pop()); say('Undone.'); show(); }
    else if (b.id === 'redo') { undo.push(JSON.stringify(layout)); restore(redo.pop()); say('Done again.'); show(); }
    else if (b.id === 'reset') change(split()[0] === 'parts' ? { move: [0, 0, 0], turn: [0, 0, 0], size: 1 } : { move: [0, 0, 0] }, `${title()}: back to its original place.`);
    else if (b.id === 'hide' || b.id === 'editshow') document.body.classList.toggle('bare');
    else if (b.id === 'save') {
      const text = JSON.stringify(layout); say('Saving…');
      try { const r = await fetch('/layout', { method: 'POST', headers: { 'content-type': 'application/json' }, body: text }), m = await r.text(); if (!r.ok) throw Error(m); saved = text; say(m); } catch (x) { say(`Not saved: ${x.message}`); }
      show();
    }
  });
  $('item').addEventListener('change', e => pick(e.target.value));
  $('numbers').addEventListener('change', e => {
    const n = +e.target.value, [k, i] = e.target.id.slice(2); if (e.target.value === '' || !Number.isFinite(n)) return show();
    const v = values(); if (k === 's') v.size = n; else v[k === 'm' ? 'move' : 'turn'][i] = n; change(v, `${title()}: number changed.`);
  });
  addEventListener('beforeunload', e => { if (JSON.stringify(layout) !== saved) e.preventDefault(); });

  // Runs before each frame: outline the selection and zoom in on it.
  const middle = new Vector3(), flat = new Quaternion(), hidden = ['front', 'cover', 'back'];
  function before() {
    // Look straight at one side of the motherboard, almost without perspective.
    for (const n of hidden) parts[n].visible = !state.board; parts.frame.visible = !state.board;
    camera.fov = state.board ? 7 : 28; camera.quaternion.identity(); camera.position.x = camera.position.y = 0;
    if (state.board) {
      const g = parts.inside, back = state.board === 2; g.localToWorld(middle.set(0, 5.45, back ? -60 : 60)); camera.position.copy(middle); g.getWorldQuaternion(flat); if (back) flat.multiply(new Quaternion(0, 1, 0, 0)); camera.quaternion.copy(flat); frame.visible = false;
    }
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    if (state.board) { camera.clearViewOffset(); return; }
    const o = object(), [kind, name] = split(); frame.visible = !!o && kind !== 'view' && o.visible;
    if (o) { if (kind === 'labels') { const [g, x, y, z] = points[name], [p, q, r] = layout.labels[name] ?? [0, 0, 0]; g.localToWorld(middle.set(x + p, y + q, z + r)); frame.box.setFromCenterAndSize(middle, new Vector3(.3, .3, .3)); } else { frame.box.setFromObject(o); frame.box.getCenter(middle); } }
    const w = stage.clientWidth, h = stage.clientHeight; camera.clearViewOffset();
    if (state.zoom > 1 && o) { camera.updateMatrixWorld(); const c = middle.clone().project(camera), z = state.zoom; camera.setViewOffset(w, h, (c.x + 1) / 2 * w - w * .6 / z, (1 - c.y) / 2 * h - h / 2 / z, w / z, h / z); }
  }
  pick(item); say('Ready.');
  return state;
}
