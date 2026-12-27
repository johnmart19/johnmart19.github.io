// The explorer on /inside/: the whole phone, both sides of the board, and every part on its own.
import { AmbientLight, Box3, BufferGeometry, Color, DirectionalLight, Float32BufferAttribute, Group, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, Raycaster, Scene, Spherical, Vector2, Vector3, WebGLRenderer, ACESFilmicToneMapping } from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { keepApart } from './parts.js';
import { again, buildPhone, compile, feed, homeScreen, onNewDay, pacer, pause, picture, studio } from './scene.js';

const clamp = (v,a,b) => Math.min(b,Math.max(a,v));
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// The symbols used in circuit drawings, for the small parts.
const SYMBOL = {
  capacitor: '<path d="M0 30h72M88 30h72M72 12v36M88 12v36"/>', resistor: '<path d="M0 30h46l6-14 11 28 11-28 11 28 11-28 11 28 7-14h46"/>', link: '<path d="M0 30h160"/><circle cx="56" cy="30" r="4"/><circle cx="104" cy="30" r="4"/>',
  coil: '<path d="M0 30h40a10 10 0 0 1 20 0 10 10 0 0 1 20 0 10 10 0 0 1 20 0 10 10 0 0 1 20 0h40"/>', bead: '<path d="M0 30h52M108 30h52M52 18h56v24H52z"/>', empty: '<path d="M0 30h52M108 30h52"/><path d="M52 18h56v24H52z" stroke-dasharray="5 5"/>',
};
const KIND = { capacitor: 'Capacitor', resistor: 'Resistor', link: 'Zero-ohm link', coil: 'Coil', bead: 'Ferrite bead', empty: 'Empty position' };
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export async function start(root, base) {
  const $ = q => root.querySelector(q), stage = $('.bench'), canvas = $('canvas'), about = $('.about'), small = $('#small'), tip = $('.tip');
  const data = await again({ loadAsync: async u => { const r = await fetch(u); if (!r.ok) throw new Error(`${r.status} ${u}`); return r.json(); } })(new URL('inside/parts.json'+new URL(import.meta.url).search, base));

  keepApart();
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.debug.checkShaderErrors = false;
  const pace = pacer(renderer);
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new Scene(), camera = new PerspectiveCamera(28, 1, .05, 200), art = {};
  await new Promise(done => setTimeout(done));
  const env = studio(renderer);
  await Promise.all(['part-battery', 'part-back', 'screen-home'].map(async n => { const t = art[n.replace('part-', '')] = n === 'screen-home' ? await homeScreen(base) : await picture(new URL(`img/${n}.webp`, base).href); t.anisotropy = renderer.capabilities.getMaxAnisotropy(); }));
  const { phone, parts, display, poseSpeaker, component, place, hit, hitAntenna, makeOption, volumeFlat } = (await pace.idle(), await buildPhone(env, art));
  display.uniforms.from.value = display.uniforms.to.value = art['screen-home']; display.uniforms.mixing.value = 1;
  for (const n of ['front', 'frame', 'back', 'liner', 'cam', 'keys']) parts[n].userData.part = n;
  scene.add(phone);
  const glow = new AmbientLight(0xdfe6ff, .35), light = new DirectionalLight(0xffffff, 1.7), rim = new DirectionalLight(0xffe4e0, .9); scene.add(light, light.target, rim, glow);
  const owner = o => { for (; o; o = o.parent) if (o.userData.part) return o.userData.part; };
  await pause();
  const meshes = []; phone.traverse(o => { if (o.isMesh) meshes.push([o, owner(o)]); });

  const controls = new OrbitControls(camera, canvas); controls.enableDamping = !calm.matches; controls.dampingFactor = .09; controls.zoomToCursor = true; controls.panSpeed = 1; controls.rotateSpeed = .75; controls.zoomSpeed = .8;
  let dirty = 3; const wake = () => { dirty = 3; }; controls.addEventListener('change', wake);

  // ---- taking the phone apart
  const state = { view: 'phone', open: 1, side: 1, id: null, ref: null };
  const spread = open => { parts.spread(open); phone.updateMatrixWorld(true); };
  const show = test => { const flat = test('volumeFlat') === 'flat'; volumeFlat.visible = flat; for (const [m, p] of meshes) m.visible = p === 'volumeFlat' ? flat : flat ? false : !!test(p); };

  // In the isolated cable preview, lay the black lead beside the white
  // one. Restore their mounted positions before any other view.
  const darkLead=parts.inside.children.filter(m=>m.userData.part==='coaxBlack').map(m=>[m,m.position.x]);
  // ---- the outline around what is selected, and the measuring lines
  const line = new LineBasicMaterial({ color: 0xff6b73, depthTest: false, transparent: true }), rule = new LineBasicMaterial({ color: 0xaeb9ca, transparent: true, opacity: .8 });
  const marks = new Group();
  let option=null;
  const parentFor = p => p?.board === 'main' || p?.board === 'usb' ? parts.inside : parts.seat;
  const boardLocation = p => (p.side>0?'Camera':'Screen')+' side of the '+
    ({main:'motherboard',antenna:'lower antenna board',option:'optional antenna board (unpopulated)'})[p.board];
  const solo = new Group(); scene.add(solo);
  const lines = (points, material) => { const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(points.flat(), 3)); const l = new LineSegments(g, material); l.renderOrder = 50; return l; };
  const outline = p => {
    // Empty footprints lie on the copper. A raised box obscures the
    // neighbouring part when the two positions share a solder land.
    if(p.unfitted){
      const edges=[], a=p.w/2+.0025,b=p.h/2+.0025;
      for(const x of [-a,a]) for(const y of [-b,b]){
        edges.push([x*.38,y,0],[x,y,0],[x,y,0],[x,y*.59,0]);
      }
      const mark=lines(edges,line);
      mark.position.set(p.x,p.y,p.side>0 ? .1065 : -.0065);
      mark.rotation.z=p.turn;
      return mark;
    }
    const g = Math.min(.018, .004 + Math.min(p.w, p.h) * .06), a = p.w / 2 + g, b = p.h / 2 + g, m = Math.min(p.w, p.h), d = (m > .2 ? Math.min(.115, .027 + m * .21) + .02 : Math.min(.072, .012 + m * .58)) + g, c = [[-a, -b], [a, -b], [a, b], [-a, b]], e = [];
    c.forEach(([x, y], n) => { const [u, v] = c[(n + 1) % 4]; e.push([x, y, 0], [u, v, 0], [x, y, d], [u, v, d], [x, y, 0], [x, y, d]); });
    const l = lines(e, line); l.position.set(p.x, p.y, p.side > 0 ? .1 : -d); l.rotation.z = p.turn; return l;
  };
  const wash = new MeshBasicMaterial({ color: 0xff6b73, transparent: true, opacity: .42, depthTest: false });
  const tint = p => { const m = new Mesh(new PlaneGeometry(p.w + .03, p.h + .03), wash); m.position.set(p.x, p.y, p.side > 0 ? .22 : -.12); m.rotation.set(0, p.side > 0 ? 0 : Math.PI, p.side > 0 ? p.turn : -p.turn); m.renderOrder = 40; return m; };
  const sizes = [...root.querySelectorAll('.size')], anchors = [];

  // ---- camera flights: along an arc around the target, never through it
  let flight = null;
  const area = { center: new Vector3(), r: 40 };   // how far the view may be moved from what is shown
  const fly = (target, direction, distance, ms = 900) => {
    // Shortest orbit about world up. Opposite board faces must never fly over
    // a pole or snap to the requested direction on the final frame.
    const a=new Spherical().setFromVector3(camera.position.clone().sub(controls.target));
    const b=new Spherical().setFromVector3(direction);
    const yaw=Math.atan2(Math.sin(b.theta-a.theta),Math.cos(b.theta-a.theta));
    flight={t:0,ms:calm.matches?1:ms,target0:controls.target.clone(),target:target.clone(),
      a, yaw, pitch:b.phi-a.phi, r0:a.radius, r1:distance};
    area.center.copy(target); controls.enabled = false; wake();
  };
  const fit = (box, direction, fill = .8) => {
    const size = box.getSize(new Vector3()), center = box.getCenter(new Vector3()), t = Math.tan(camera.fov * Math.PI / 360), d = direction.clone().normalize(), flat = Math.hypot(d.x, d.z);
    const wide = Math.abs(size.x * d.z) + Math.abs(size.z * d.x) + size.y * 0, tall = size.y * flat + size.z * Math.abs(d.y);
    fly(center, d, Math.max(tall / 2 / t, wide / 2 / t / camera.aspect) / fill + Math.max(size.x, size.z) * .35);
  };
  const BACK = new Vector3(Math.sin(.5), .14, -Math.cos(.5)), boardAt = new Vector3(0, 5.45, 0);
  const lookAtBoard = () => { const n = state.side > 0 ? -1 : 1; fly(parts.inside.localToWorld(boardAt.clone()), new Vector3(0, .02, n), Math.max(5.6, 8.2 / camera.aspect) / 2 / Math.tan(camera.fov * Math.PI / 360) * 1.08); };

  const clear = () => { for (const g of [marks, solo]) for (const o of [...g.children]) { o.traverse(m => { m.geometry?.dispose(); if (m.material?.map && g === solo) m.material.map.dispose(); }); g.remove(o); } anchors.length = 0; for (const s of sizes) s.hidden = true; };

  const DARK = new Set(['maincable', 'displaycable', 'volumecable', 'coax', 'speaker', 'graphite']);   // black on black needs more light
  function draw() {
    const { view, id, ref } = state, entry = id && data.entries[id], refs = ref ? [ref] : entry?.refs ?? [];
    for(const [m,x] of darkLead) m.position.x=x+(view==='alone' && id==='coax'?1.35:0);
    const board=place(ref)?.board ?? ({antennaboard:'antenna',usbboard:'usb'})[id] ?? 'main';
    const boardPart={main:'board',antenna:'antennaBoard',usb:'usbBoard'}[board];
    clear(); if(option) option.visible=false; phone.visible = true; glow.intensity = view === 'alone' && DARK.has(id) ? 2.6 : .35; root.dataset.view = view;
    if (view === 'phone') { spread(state.open); show(p => p !== 'volumeFlat'); fit(new Box3().setFromObject(phone), BACK, width < 700 ? .9 : 1.02); }
    else if (view === 'board') {
      spread(1);
      const parent=parentFor({board});
      parent.add(marks);
      show(p => !!boardPart && p===boardPart);
      if(board==='option'){
        if(!option){ option=makeOption(); parts.seat.add(option); }
        option.visible=true;
      }
      const at=refs.map(place).filter(p=>p?.board===board && p.side===state.side);
      for(const p of at){ marks.add(outline(p)); if(at.length>1) marks.add(tint(p)); }
      const n=state.side>0?-1:1;
      if(at.length){
        const x0=Math.min(...at.map(p=>p.x-p.w/2)), x1=Math.max(...at.map(p=>p.x+p.w/2));
        const y0=Math.min(...at.map(p=>p.y-p.h/2)), y1=Math.max(...at.map(p=>p.y+p.h/2));
        const span=Math.max(y1-y0,(x1-x0)/camera.aspect);
        if(at.length>1 && span>1.7) lookAtBoard();
        else {
          const d=Math.max(.59,span*(span>2?1.4:2.6))/2/Math.tan(camera.fov*Math.PI/360);
          fly(parent.localToWorld(new Vector3((x0+x1)/2,(y0+y1)/2,0)),new Vector3(-.12*n,-.3,n),d);
        }
      } else if(board==='main') lookAtBoard();
      else {
        const box=new Box3();
        if(board==='option') box.setFromObject(option);
        else for(const [m,p] of meshes) if(p===boardPart) box.expandByObject(m);
        fit(box,new Vector3(0,.02,n));
      }
    } else if (entry?.parts) {
      const flat=id==='volumecable', assembled=id==='powercable'||id==='coax';
      spread(assembled?0:1);
      if(assembled){ parts.inside.scale.z=1; phone.updateMatrixWorld(true); }
      const visible=p=>flat?p==='volumeFlat':entry.parts.includes(p) && !(id==='speaker' && p==='coaxBlack');
      show(p=>flat && p==='volumeFlat'?'flat':visible(p));
      const box=new Box3();
      for(const [m,p] of meshes) if(visible(p)) box.expandByObject(m);
      const face=id==='coax'?new Vector3(.12,.06,-1):id==='screen'?new Vector3(.45,.15,1):id==='back'?new Vector3(.5,.15,-1):
        boardPart && entry.parts.includes(boardPart)?new Vector3(.14,.12,-1):BACK;
      fit(box,face,width<700 ? .66 : .78);
    }
    else if (refs.length) {
      const target=refs.find(r=>place(r)?.side===state.side)??refs[0];
      const one=component(target), p=place(target);
      if(one){
        phone.visible=false;
        const n=p.side>0?-1:1;
        const k = 3 / Math.max(p.w, p.h); one.scale.setScalar(k); solo.add(one); solo.rotation.y = 0; solo.updateMatrixWorld(true);
        // The size lines lie level with the top face: at board level a tall part would cover them.
        const top = new Box3().setFromObject(one).max.z; solo.rotation.y = n < 0 ? Math.PI : 0;
        const w = p.w * k / 2, h = p.h * k / 2, g = .47, e = .105;
        solo.add(lines([[-w, -h - g, top], [w, -h - g, top], [-w, -h - g - e, top], [-w, -h - g + e, top], [w, -h - g - e, top], [w, -h - g + e, top], [w + g, -h, top], [w + g, h, top], [w + g - e, -h, top], [w + g + e, -h, top], [w + g - e, h, top], [w + g + e, h, top]], rule));
        anchors.push([new Vector3(0, -h - g, n * top), `${(p.w * 10).toFixed(p.w < .1 ? 2 : 1)} mm`], [new Vector3(n*(w + g), 0, n * top), `${(p.h * 10).toFixed(p.h < .1 ? 2 : 1)} mm`]);
        fit(new Box3().setFromObject(solo), new Vector3(-n*.12, -.18, n), .72);
      }
    }
    if (view === 'board' && board==='main') area.center.copy(parts.inside.localToWorld(boardAt.clone()));
    area.r = view === 'phone' ? 14 : view === 'board' ? 6 : phone.visible ? 9 : 2.5;
    for (const b of root.querySelectorAll('[data-view]')) { const [v, s] = b.dataset.view.split(':'); b.setAttribute('aria-pressed', v === view && (!s || +s === state.side)); if (s) { const count=refs.filter(r=>place(r)?.board===board), n=count.filter(r=>place(r).side===+s).length, both=count.length>1 && n && n<count.length; b.dataset.count = both ? n : ''; b.title = both ? `${n} of these parts are on this side` : ''; } }
    const alone = $('[data-view=alone]'); alone.disabled = !entry?.parts && (refs.length!==1 || !place(refs[0])?.standalone); $('.open').hidden = view !== 'phone'; wake();
  }

  // ---- choosing a part
  const smallCard = ref => {
    const s = data.small[ref], [kind, value, tol, volt, pack, page, a, b, text] = s, p = place(ref), rows = [['Value', value && value + (tol ? `, ${tol}` : '')], ['Rated voltage', volt?.replace(/V$/, ' V')], ['Size', pack && `${data.packs[pack] ?? ''} mm (type ${pack})`], ['Where', p && boardLocation(p)], ['Circuit', data.circuits[page]]].filter(r => r[1]);
    small.innerHTML = `<p class="kind">${KIND[kind]}</p><h2>${ref}</h2><p>${esc(text)}</p><figure class="symbol"><span>${esc(a || '')}</span><svg viewBox="0 0 160 60" aria-hidden="true">${SYMBOL[kind]}</svg><span>${esc(b || '')}</span></figure><dl>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl><h3>In the same circuit</h3><p class="refs">${Object.keys(data.small).filter(r => data.small[r][5] === page && r !== ref).slice(0, 24).map(r => `<a href="#${r}">${r}</a>`).join('')}</p>`;
  };
  const otherCard = ref => { small.innerHTML = `<p class="kind">${data.other[ref][0]}</p><h2>${ref}</h2><p>${esc(data.other[ref][1])}</p><dl>${place(ref) ? `<div><dt>Where</dt><dd>${boardLocation(place(ref))}</dd></div>` : ''}${data.circuits[data.other[ref][2]] ? `<div><dt>Circuit</dt><dd>${esc(data.circuits[data.other[ref][2]])}</dd></div>` : ''}</dl>`; };
  function select(hash, view) {
    const key = decodeURIComponent(hash.replace(/^#/, '')), entry = data.entries[key], ref = !entry && (data.small[key] || data.other[key] || data.refs[key]) ? key : null;
    state.id = entry ? key : ref ? data.refs[ref] ?? null : null; state.ref = ref;
    for (const a of about.children) a.hidden = true;
    if (ref && !data.refs[ref]) { data.small[ref] ? smallCard(ref) : otherCard(ref); small.hidden = false; }
    else if (state.id) { const a = root.querySelector(`article[id="${state.id}"]`); a.hidden = false; for (const r of a.querySelectorAll('.refs a')) r.setAttribute('aria-current', r.hash === `#${ref}`); }
    else $('#welcome').hidden = false;
    // A grouped card can span multiple boards. Show the selected position
    // and its mechanical counterpart without reusing the previous preview.
    about.querySelector('.mating')?.remove();
    if(ref?.startsWith('J')){
      const p=place(ref), article=state.id?root.querySelector('article[id="'+state.id+'"]'):small;
      const links=Object.keys(data.sockets).filter(key=>data.sockets[key].includes(ref));
      if(p.board==='main') links.push('board');
      const note=document.createElement('div');
      note.className='mating';
      note.innerHTML='<h3>'+ref+' · '+boardLocation(p)+'</h3><p class="refs">'+
        links.map(key=>'<a href="#'+key+'">'+esc(data.entries[key].title)+'</a>').join('')+'</p>';
      article.querySelector('h2').after(note);
    }
    const partners=data.shared?.[ref];
    if(partners){
      const links=partners.map(r=>'<a href="#'+r+'">'+r+'</a>').join(' ');
      small.querySelector('figure').insertAdjacentHTML('beforebegin',
        '<p class="refs">Fitted on the shared pad '+links+'</p>');
    }
    about.scrollTop = 0;
    for (const a of root.querySelectorAll('.index a')) { const on = a.hash === `#${state.id ?? ref}`; if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }
    const first = place(ref ?? data.entries[state.id]?.refs?.[0] ?? '');
    if (view) state.view = view; else if (!state.id && !ref) state.view = 'phone'; else if (first) { state.view = 'board'; state.side = first.side; } else { state.view = 'alone'; state.side=1; }
    draw();
  }
  history.scrollRestoration = 'manual';
  // Links change the address without letting the browser jump around the page.
  const go = hash => { if (hash !== location.hash) history.pushState(null, '', hash || location.pathname); select(hash); if (innerWidth < 1200) scrollTo({ top: root.offsetTop - 8, behavior: calm.matches ? 'auto' : 'smooth' }); };
  root.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); go(a.hash); } });
  addEventListener('popstate', () => select(location.hash));

  // The same with the keyboard.
  canvas.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const x = { ArrowLeft: -1, ArrowRight: 1 }[e.key] ?? 0, y = { ArrowUp: 1, ArrowDown: -1 }[e.key] ?? 0;
    if (x || y) {
      if (flight) { flight = null; controls.enabled = true; }
      const d = camera.position.clone().sub(controls.target);
      if (e.shiftKey) { const step = d.length() * .08, m = new Vector3().setFromMatrixColumn(camera.matrix, 0).multiplyScalar(x * step).add(new Vector3().setFromMatrixColumn(camera.matrix, 1).multiplyScalar(y * step)); controls.target.add(m); camera.position.add(m); }
      else { const s = new Spherical().setFromVector3(d); s.theta += x * .17; s.phi = clamp(s.phi - y * .14, .1, Math.PI - .1); camera.position.copy(controls.target).add(d.setFromSpherical(s)); }
      camera.lookAt(controls.target); wake();
    } else if (e.key === '+' || e.key === '=') $('.zoom [value="0.7"]').click(); else if (e.key === '-') $('.zoom [value="1.4"]').click(); else if (e.key === '0') draw(); else return;
    e.preventDefault();
  });

  // For the checks: where a part is on the screen.
  root.spot = ref => { const p = place(ref); if (!p) return null; const q = parentFor(p).localToWorld(new Vector3(p.x, p.y, p.side > 0 ? .1 : 0)).project(camera); return [(q.x + 1) / 2, (1 - q.y) / 2]; };
  root.distance = () => camera.position.distanceTo(controls.target);
  root.measure = () => { const b = new Box3();
    if(option?.visible) b.setFromObject(option);
    else if(!phone.visible) b.setFromObject(solo);
    else for(const [m] of meshes) if(m.visible) b.expandByObject(m,true); return b.getSize(new Vector3()).toArray().map(v => (v * 10).toFixed(1)).join(' x ') + ' mm'; };

  // ---- pointing at things
  const ray = new Raycaster(), mouse = new Vector2(), down = new Vector2(), local = new Vector3(), fingers = new Set(); let tap = false;
  const under = e => {
    const only = state.view === 'alone'; if (only && !phone.visible) return null;
    const b = canvas.getBoundingClientRect(); mouse.set((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2); ray.setFromCamera(mouse, camera);
    const h = option?.visible ? ray.intersectObjects(option.children, false)[0] : ray.intersectObjects(meshes.filter(([m]) => m.visible && m.material.blending === 1).map(([m]) => m), false)[0]; if (!h) return null;
    const unit = height / 2 / Math.tan(camera.fov * Math.PI / 360) / camera.position.distanceTo(h.point), slack = state.view === 'phone' ? 0 : (e.pointerType === 'touch' ? 16 : 5) / unit;
    if(option?.visible){
      parts.seat.worldToLocal(local.copy(h.point));
      return hit(local.x,local.y,local.z>.05?1:-1,slack,'option');
    }
    const part = owner(h.object);
    if (part === 'board') { parts.inside.worldToLocal(local.copy(h.point)); const side = ray.ray.direction.dot(new Vector3(0, 0, 1).transformDirection(parts.inside.matrixWorld)) < 0 ? 1 : -1, ref = hit(local.x, local.y, side, slack); if (ref) {
      // On the whole phone a small part only counts once it is big enough to aim at.
      const p = place(ref), px = Math.min(p.w, p.h) * unit;
      if (state.view !== 'phone' || data.refs[ref] || px > 9) return ref;
    } }
    if (part === 'antennaBoard') { parts.seat.worldToLocal(local.copy(h.point)); const side=ray.ray.direction.dot(new Vector3(0,0,1).transformDirection(parts.seat.matrixWorld))<0?1:-1;
      const ref = only || state.view==='board' ? hitAntenna(local.x, local.y, side, slack) : null; if (ref) return ref; }
    return only ? null : data.parts[part];
  };
  const label = key => data.entries[key]?.title ?? (data.refs[key] ? `${data.entries[data.refs[key]].title} · ${key}` : data.small[key] ? `${KIND[data.small[key][0]]} ${key}${data.small[key][1] ? ' · ' + data.small[key][1] : ''}` : `${data.other[key]?.[0] ?? ''} ${key}`);
  let last = 0;
  canvas.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || e.buttons || performance.now() - last < 60) return; last = performance.now();
    const key = under(e); tip.hidden = !key; canvas.style.cursor = key ? 'pointer' : 'grab';
    if (key) { tip.textContent = label(key); const b = stage.getBoundingClientRect(); tip.style.transform = `translate(${clamp(e.clientX - b.left + 14, 0, b.width - tip.offsetWidth - 8)}px, ${clamp(e.clientY - b.top + 16, 0, b.height - 40)}px)`; }
  });
  canvas.addEventListener('pointerleave', () => { tip.hidden = true; });
  canvas.addEventListener('pointerdown', e => { fingers.add(e.pointerId); tap = fingers.size === 1 && e.button === 0 && !e.shiftKey && !e.ctrlKey && !e.metaKey; down.set(e.clientX, e.clientY); tip.hidden = true; if (flight) { flight = null; controls.enabled = true; } });
  canvas.addEventListener('pointercancel', e => { fingers.delete(e.pointerId); tap = false; });
  canvas.addEventListener('pointerup', e => { fingers.delete(e.pointerId); if (!tap || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) return; const key = under(e); if (key) go('#' + key); });
  for (const b of root.querySelectorAll('[data-view]')) b.addEventListener('click', () => {
    const [view, side] = b.dataset.view.split(':'); if(state.view===view && (!side||state.side===+side)) return; state.view = view; if (side) state.side = +side; draw();
  });
  $('.open input').addEventListener('input', e => { state.open = +e.target.value; spread(state.open); wake(); });
  $('.zoom').addEventListener('click', e => { const k = e.target.closest('button')?.value; if (k === 'reset') draw(); else if (k) fly(controls.target, camera.position.clone().sub(controls.target), camera.position.distanceTo(controls.target) * +k, 250); });

  // ---- the list and its search
  const search = $('#find'), list = $('.index'), found = $('.found');
  // "10 µF", "10uf" and "wi-fi" are found the way people type them. Words match from their start.
  const plain = t => t.toLowerCase().replace(/[µμ]/g, 'u').replace(/ω/g, 'ohm').replace(/wi-fi/g, 'wifi').replace(/(\d),(?=\d)/g, '$1').replace(/(\d)\s+(?=(?:[pnumk]?(?:f|h|v|a|ohm|hz)|mm|mah|gb)\b)/g, '$1').replace(/[^a-z0-9.%±+-]+/g, ' ');
  const typed = t => plain(t).replace(/(^|\s)([\d.]+)r(?=\s|$)/g, '$1$2ohm').split(' ').filter(Boolean).map(w => w.length > 4 && /[^s]s$/.test(w) ? w.slice(0, -1) : w);
  const cards = [...list.querySelectorAll('li')].map(li => [li, ' ' + plain(li.dataset.words)]), tiny = [...Object.keys(data.small).map(r => { const s = data.small[r]; return [r, ' ' + plain(`${r} ${KIND[s[0]]} ${s.slice(1, 5).join(' ')} ${s[6]} ${s[7]} ${data.circuits[s[5]]}`)]; }), ...Object.keys(data.other).map(r => [r, ' ' + plain(`${r} ${data.other[r][0]} ${data.other[r][1]}`)]), ...Object.keys(data.refs).map(r => [r, ' ' + plain(`${r} ${data.entries[data.refs[r]].title}`)])];
  const lookup = () => {
    const words = typed(search.value), test = t => words.every(w => t.includes(' ' + w)); let shown = 0;
    for (const [li, t] of cards) li.hidden = !test(t);
    for (const g of list.querySelectorAll('section')) { let any = 0; for (const a of g.querySelectorAll('li')) any += !a.hidden; g.hidden = !any; shown += any; }
    const small = words.length ? tiny.filter(([, t]) => test(t)).map(([r]) => r) : [];
    found.hidden = !small.length; found.querySelector('p').innerHTML = small.map(r => `<a href="#${r}">${r}</a>`).join(''); found.querySelector('h3').textContent = `Small parts: ${small.length}`; $('.circuits').hidden = !!words.length; $('.nothing').hidden = !!(shown || small.length);
  };
  search.addEventListener('input', lookup);
  for (const d of root.querySelectorAll('.circuits details')) d.addEventListener('toggle', () => { const p = d.querySelector('p'); if (d.open && !p.childElementCount) { const on = new Set(d.dataset.pages.split(',').map(Number)); p.innerHTML = [...Object.keys(data.small).filter(r => on.has(data.small[r][5])), ...Object.keys(data.other).filter(r => on.has(data.other[r][2]))].map(r => `<a href="#${r}">${r}</a>`).join(''); } });

  // ---- drawing, only when something changed
  let width = 0, height = 0, before = performance.now(), sharp = false, moved = 0, level = 0, heavy = 0;
  const resize = () => { width = stage.clientWidth; height = stage.clientHeight; if (!width || !height) return; // Level 0 always draws at the finest resolution, 1 only at rest. Level 2 is for devices without real graphics hardware.
    const usual = Math.min(devicePixelRatio, width < 700 ? 1.75 : 2), finest = Math.max(2, Math.min(devicePixelRatio, 2.5));
    renderer.setPixelRatio(level === 2 ? usual * (sharp ? 1 : .5) : level === 0 || sharp ? finest : usual); renderer.setSize(width, height, false); camera.aspect = width / height;
    // On a phone the buttons take two rows at the top, so everything sits a little lower.
    if (width < 700) camera.setViewOffset(width, height, 0, -Math.round(height * .07), width, height); else camera.clearViewOffset();
    camera.updateProjectionMatrix(); wake(); };
  const v = new Vector3(), orbit=new Spherical();
  const tick = now => {
    const real = Math.min(250, now - before); before = now;   // keeps its pace on devices that draw slowly
    if (flight) {
      const f = flight; f.t = Math.min(1, f.t + real / f.ms); const k = f.t < .5 ? 4 * f.t ** 3 : 1 - (-2 * f.t + 2) ** 3 / 2;
      controls.target.lerpVectors(f.target0, f.target, k); v.setFromSpherical(orbit.set(1,f.a.phi+f.pitch*k,f.a.theta+f.yaw*k));
      camera.position.copy(controls.target).addScaledVector(v, f.r0 * (f.r1 / f.r0) ** k); camera.lookAt(controls.target); if (f.t === 1) { flight = null; controls.enabled = true; } dirty = 3;
    }
    controls.minDistance = state.view === 'phone' ? 8 : state.view === 'board' || state.id === 'board' ? .7 : 1.5; controls.maxDistance = 120; if (!flight) {
      controls.update(); v.copy(controls.target).sub(area.center); const over = v.length() - area.r;
      if (over > 0) { v.setLength(over); controls.target.sub(v); camera.position.sub(v); }
    }
    const count = pace.done, free = pace.ready();
    if (pace.done !== count) {
      if (sharp && level === 2 && pace.lag < 60) level = 1;   // it was only busy for a moment
      heavy = !sharp && pace.lag > (level ? 90 : 40) ? heavy + 1 : 0;
      if (heavy > 3 && level < 2) { heavy = 0; level++; resize(); }
    }
    const resting = level && !sharp && !dirty && now - moved > 300;
    if ((dirty > 0 || resting) && !document.hidden && free) {
      // slower graphics: a lower resolution while it moves, and one sharp picture at rest
      if (resting) { sharp = true; resize(); dirty = 0; }
      else { if (sharp) { sharp = false; resize(); } moved = now; dirty--; }
      const far = camera.position.distanceTo(controls.target); camera.near = Math.max(.02, far / 60); camera.far = far + 90; camera.updateProjectionMatrix();
      light.target.position.copy(controls.target); light.position.copy(camera.position).sub(controls.target).normalize().multiplyScalar(30).add(controls.target).add(v.set(-9, 12, 0)); rim.position.copy(light.position).negate();
      renderer.render(scene, camera); pace.sent();
      anchors.forEach(([p, text], i) => { const s = sizes[i]; v.copy(p).project(camera); s.hidden = false; s.textContent = text; s.style.transform = `translate(${((v.x + 1) / 2 * width).toFixed(1)}px, ${((1 - v.y) / 2 * height).toFixed(1)}px) translate(-50%, -50%)`; });
    }
    requestAnimationFrame(tick);
  };
  new ResizeObserver(() => { resize(); }).observe(stage); resize();
  camera.position.set(-22, 8, -40); controls.target.set(-3, 0, 0);
  await feed(renderer, scene, pace); await compile(renderer, scene, scene, camera); await pace.idle(); select(location.hash); if (location.hash) scrollTo(0, innerWidth < 1200 ? root.offsetTop - 8 : 0); document.documentElement.classList.add('ready'); requestAnimationFrame(tick);
  onNewDay(async () => { const old = art['screen-home'], t = await homeScreen(base); t.anisotropy = old.anisotropy; art['screen-home'] = display.uniforms.from.value = display.uniforms.to.value = t; old.dispose(); wake(); });
}
