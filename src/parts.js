import { antenna, antennaBack, antennaBoard, optionBoard, bottom as rearFace, bottomFrames, bottomMarks, bracket, clip, empty, fiducials, legend, names, nut, spareParts, spotsOnly, profile, screwHoles, top as displayFace, topFrames, topMarks } from './alioth.js';
import { tune } from './tune.js';
// The inside of the POCO F3, drawn from measurements of teardown photos.
// Positions are given in pixels of three straight-on photos and converted to units of 10 mm.
import { mergeGeometries, toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { BufferGeometry, Float32BufferAttribute, CatmullRomCurve3, PlaneGeometry, TubeGeometry, Vector3, BoxGeometry, DoubleSide, NoBlending, BackSide, FrontSide, LatheGeometry, MeshStandardMaterial, Vector2, CircleGeometry, Color, CylinderGeometry, ExtrudeGeometry, Group, InstancedMesh, Mesh, MeshBasicMaterial, Object3D, Path, RepeatWrapping, Shape, TorusGeometry } from 'three';

const board = (x, y) => [(x - 481) / 108.9, 8.185 - (y - 186) / 108.9];   // motherboard, upper half
const lower = (x, y) => [(x - 491) / 109.7, -8.185 + (778 - y) / 109.7];  // charging board, lower end
const oledSocket = lower(829,622); // centre of the mating pair by the SIM reader
const lid = (x, y) => [(x - 506.2) / 110, 8.092 - (y - 92) / 110];        // plastic cover
const speak = (x, y) => [(x - 452) / 92.3, -8.185 + (560 - y) / 92.3];    // loudspeaker module

// Coating and pupil shared by the exposed optics and the glass windows.
// The off-axis highlights in user3/34 are small arcs, not a luminous ring.
export function paintGlass(c, x, y, r) {
  c.save(); c.translate(x, y); c.scale(r,r);
  const disc = (radius,fill) => {
    c.fillStyle = fill; c.beginPath(); c.arc(0,0,radius,0,Math.PI*2); c.fill();
  };
  const base = c.createRadialGradient(-.12,-.1,.02,0,0,1);
  for (const [stop,color] of [[0,'#020609'],[.36,'#071922'],[.62,'#10343e'],[.84,'#091016'],[1,'#010305']])
    base.addColorStop(stop,color);
  disc(1,base);
  for (const [dx,dy,size,ink] of [[-.41,-.39,.58,'#29a0b2'],[.42,.46,.54,'#1e7889'],[.25,-.38,.37,'#112c52']]) {
    const glint = c.createRadialGradient(dx,dy,0,dx,dy,size);
    glint.addColorStop(0,ink); glint.addColorStop(1,ink+'00'); disc(1,glint);
  }
  disc(.34,'#03090d');
  for (const [radius,start,extent,ink] of [[.68,3.38,1.2,'#71ccdb'],[.48,.15,1.3,'#388393'],[.78,.6,.7,'#66b7c5'],[.35,2.9,1,'#155c68']]) {
    c.beginPath(); c.arc(0,0,radius,start,start+extent); c.strokeStyle=ink; c.lineWidth=.048; c.stroke();
  }
  c.restore();
}

// Optical axes shared by the modules, antenna carrier and outer camera windows.
// The lid photo (h2725388) is scaled to 1000px wide.
export const optics = {
  main: lid(272, 262), wide: lid(237, 391), macro: lid(273, 518),
  mic: lid(308, 391), flash: lid(416, 242),
};

// Fold only fixed meshes into their layer's local space. Keep moving parts,
// instances and transparent surfaces separate for animation and sorting.
// The explorer page keeps the parts apart, so each can be picked and shown on its own.
let apart = false;
export const keepApart = () => { apart = true; };
const partOf = (mesh, layer) => { for (let o = mesh; o && o !== layer; o = o.parent) if (o.userData.part) return o.userData.part; };

function batchHardware(layer, materials, moving) {
  if (EDIT && !apart) return; // the editor needs every part on its own
  if (apart) {
    const names = new Set(); layer.traverse(o => { if (o.isMesh) names.add(partOf(o, layer)); });
    for (const name of names) batchPart(layer, materials, moving, name);
  } else batchPart(layer, materials, moving);
}
// The same in small steps, for the large layers.
async function batchSlowly(pause, layer, materials, moving) {
  if (EDIT && !apart) return;
  const names = new Set();
  if (apart) layer.traverse(o => { if (o.isMesh) names.add(partOf(o, layer)); }); else names.add(undefined);
  for (const name of names) for (const material of materials) { batchPart(layer, [material], moving, name); await pause(); }
}
function batchPart(layer, materials, moving, only) {
  const batches = new Map(materials.map(material => [material, []]));
  const collect = parent => {
    for (const child of parent.children) {
      if (child === moving || child.userData.whole) continue;
      if (child.isGroup) collect(child);
      if (child.isMesh && !child.isInstancedMesh && (!apart || partOf(child, layer) === only)) batches.get(child.material)?.push(child);
    }
  };
  collect(layer);
  for (const [material, meshes] of batches) {
    if (meshes.length < 2) continue;
    const geometries = meshes.map(mesh => {
      const g = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
      for (let node = mesh; node !== layer; node = node.parent) {
        node.updateMatrix();
        g.applyMatrix4(node.matrix);
      }
      return g;
    });
    const merged = mergeGeometries(geometries);
    if (!merged) continue;
    for (const mesh of meshes) mesh.removeFromParent();
    const whole = new Mesh(merged, material); if (only) whole.userData.part = only; layer.add(whole);
  }
}

const poly = (points, map, shape = new Shape()) => { points.map(p => map(...p)).forEach(([x, y], i) => i ? shape.lineTo(x, y) : shape.moveTo(x, y)); shape.closePath(); return shape; };
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const solid = (points, map, depth, bevel = .02, holes = []) => {
  const s = poly(points, map); for (const h of holes) s.holes.push(poly(h, map, new Path()));
  const g = new ExtrudeGeometry(s, { depth: Math.max(depth - bevel * 2, .002), bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 2 });
  return g.translate(0, 0, bevel);
};
// Lay a drawing made in photo pixels over a part.
// `blank` is a plain spot of the drawing for the far face, so no print shows through in mirror writing.
const wrap = (g, map, [x0, y0, x1, y1], blank) => {
  const [l, t] = map(x0, y0), [r, b] = map(x1, y1), p = g.attributes.position, u = g.attributes.uv, q = blank && map(...blank), n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) { const far = q && n.getZ(i) < -.5; u.setXY(i, ((far ? q[0] : p.getX(i)) - l) / (r - l), ((far ? q[1] : p.getY(i)) - b) / (t - b)); }
  return g;
};

// `seat` belongs to the frame and holds the antenna board and the ribbons of the keys.
export async function buildInside(inside, cover, seat, { pause, canvasTexture, physical, standard, add, slab, grain, brushed, art: images }) {
  // Everything added since the last call belongs to this part.
  const tag = name => { for (const layer of [inside, cover, seat]) for (const o of layer.children) o.userData.part ??= name; };
  let seed = 41; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const art = (area, k, draw) => canvasTexture((area[2] - area[0]) * k, (area[3] - area[1]) * k, c => { c.scale(k, k); c.translate(-area[0], -area[1]); draw(c); });
  const matte = o => standard({ roughness: .6, metalness: .12, bumpMap: grain, bumpScale: .5, ...o });
  const tin = standard({ color: 0xb4b2a8, roughness: .5, metalness: 1, envMapIntensity: 1, roughnessMap: brushed, studio: .55 });
  const steel = standard({ color: 0x92949a, roughness: .42, metalness: 1, envMapIntensity: 1, roughnessMap: brushed, studio: .6 });
  const gold = standard({ color: 0xd9a441, roughness: .3, metalness: 1, envMapIntensity: 1.2 });
  const copper = standard({ color: 0xc07a52, roughness: .42, metalness: 1, studio: .6 });
  const black = matte({ color: 0x15171b });
  const qr = (c, x, y, s, n = 17, ink = '#cfd3d8') => { c.fillStyle = ink; const q = s / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const e = (a, b) => a >= 0 && a < 5 && b >= 0 && b < 5 && (a % 4 === 0 || b % 4 === 0 || (a === 2 && b === 2)); if (e(i, j) || e(n - 1 - i, j) || e(i, n - 1 - j) || (rnd() > .52 && !((i < 6 && j < 6) || (i > n - 7 && j < 6) || (i < 6 && j > n - 7)))) c.fillRect(x + i * q, y + j * q, q * .96, q * .96); } };
  const text = (c, s, x, y, size, ink, weight = 500, turn = 0) => { c.save(); c.translate(x, y); c.rotate(turn); c.fillStyle = ink; c.font = `${weight} ${size}px "Segoe UI", Roboto, system-ui, sans-serif`; c.fillText(s, 0, 0); c.restore(); };
  await pause();
  // VRM24 steps 4, 8 and 17. The long green fasteners and the nickel
  // screws use the same geometry as the copper ones.
  const screwMetal = standard({roughness:.39,metalness:.95,studio:.65});
  const jade = 0x52ad83, nickel = 0xcac6b5, brass = 0xd8a34e;
  await pause();
  // One turn of thread per ring; the shaft ends in a short taper.
  const thread = (r, length) => { const p = [new Vector2(0, 0), new Vector2(r * .62, 0), new Vector2(r * .8, .02)], n = Math.round(length / .026); for (let i = 1; i < n; i++) p.push(new Vector2(i % 2 ? r : r * .8, .02 + (length - .02) * i / n)); p.push(new Vector2(r * .8, length)); return new LatheGeometry(p, 14); };
  const screws = (parent, list, map, z, r = .115, length = .3) => {
    const o = new Object3D();
    const head = new InstancedMesh(new CylinderGeometry(r,r,.07,20),screwMetal,list.length);
    const slot = new InstancedMesh(new BoxGeometry(r*1.15,.024,.01),black,list.length*2);
    const shaft = new InstancedMesh(thread(r*.45,length),screwMetal,list.length);
    list.forEach(([u,v,color=brass],i) => {
      const [x,y]=map(u,v);
      o.position.set(x,y,z); o.rotation.set(Math.PI/2,0,0); o.updateMatrix();
      head.setMatrixAt(i,o.matrix); head.setColorAt(i,new Color(color));
      o.position.z=z-length; o.updateMatrix(); shaft.setMatrixAt(i,o.matrix); shaft.setColorAt(i,new Color(color));
      for(const k of [0,1]){
        o.position.z=z+.035; o.rotation.set(0,0,i*.7+k*Math.PI/2); o.updateMatrix();
        slot.setMatrixAt(i*2+k,o.matrix);
      }
    });
    parent.add(head,slot,shaft);
  };

  await pause();
  // The two assembly films look at opposite sides of the same board.
  // Register the routed edges before reflecting the display side.
  const pitch = 1.43/108.9;
  const rear = (x,y) => [(x-297.6375)*pitch, board(481,233)[1]-(y-251.8)*pitch];
  const displaySide = (x,y) => rear(595.275-x,y+1.931);
  const socketRows = new Map([...rearFace,...displayFace].filter(([ref])=>ref.startsWith('J')).map(row=>[row[0],row]));
  const socketAt = ref => {
    const row=socketRows.get(ref);
    return (rearFace.includes(row)?rear:displaySide)(row[1],row[2]);
  };
  const bore = (x,y,r) => Array.from({length:20},(_,i)=>
    [x+r*Math.cos(i*Math.PI/10),y+r*Math.sin(i*Math.PI/10)]);
  const on = (points,h,mat,z=.1,bevel=.02) => add(inside,solid(points,board,h,bevel),mat,0,0,z);
  const [outline,...windows] = [...profile, ...screwHoles.map(([x,y])=>bore(x,y,4))];
  add(inside,solid(outline,rear,.1,.004,windows),standard({color:0x19191b,roughness:.55,metalness:.28}));

  await pause();
  // Keep the shielding frames open so both component populations are visible.
  // Bodies, end caps, contacts and pin marks share two instanced meshes; all printing on one side shares one texture.
  // Contacts per row, from the connector symbols in the schematic.
  const pairs={J6400:25,J6501:20,J6708:15,J6600:12,J6701:12,J6801:12,J6200:5,J6102:5,J5400:4};
  await pause();
  // On ASM_BOTTOM the repeated BAF92 and KN67 contacts have a 2.704 pt
  // pitch and a 0.93 pt land. End retainers take up the remaining length.
  const contactStep=ref=>ref==='J6102' ? .05 : 2.704*pitch;
  function contacts(ref,w,h,put){
    const n=pairs[ref], tall=h>w, battery=ref==='J5400', key=ref==='J6102';
    for(let i=0;i<n;i++) for(const sign of [-1,1]){
      const a=battery?[-.106,-.028,.028,.106][i]:(i-(n-1)/2)*contactStep(ref);
      const b=sign*(battery ? .075 : key ? .062 : 3.91*pitch);
      const width=battery ? (i===0||i===n-1 ? .078 : .03) : key ? .021 : .93*pitch;
      const span=battery ? .046 : key ? .042 : 3.04*pitch;
      put(tall?b:a,tall?a:b,tall?span:width,tall?width:span,sign,tall);
    }
  }
  const print = standard({color:0xffffff,roughness:.62}), leaf = standard({color:0xb9b5a8,roughness:.46,metalness:.42});
  const bare=new Set(empty.split(' '));
  await pause();
  // Alternative parts share a solder pad. Where one of them is fitted, it already covers that pad of the empty position.
  const populations=[rearFace,displayFace,antenna,antennaBack];
  const fitted=populations.map(rows=>rows.filter(q=>!bare.has(q[0])&&!q[0].startsWith('TP')));
  const covered=(ref,u,v)=>fitted.some((list,i)=>populations[i].some(q=>q[0]===ref)&&list.some(([,a,b,w,h,t])=>{
    const c=Math.cos(t*Math.PI/180), q=Math.sin(t*Math.PI/180), x=u-a, y=v-b; return Math.abs(x*c+y*q)<w/2+.35&&Math.abs(y*c-x*q)<h/2+.35; }));
  const pale=ref=>(names[ref]??'').startsWith('DP2520');   // ceramic band splitters are light grey
  function populate(layer,rows,map,sign,base,frames=[],marks=[]) {
    const boxes=[], dots=[], caps=[], collars=[];
    const pad=(x,y,w,h,z,d,color,r=0)=>boxes.push([x,y,base+sign*(z+d/2),w,h,d,color,r]);
    for(const [edge,...holes] of frames){
      const wall=add(layer,solid(edge,map,.088,0,holes),leaf); wall.position.z=sign>0?base:base-.088;
    }
    for(const [ref,u,v,width,height,angle] of rows){
      const [x,y]=map(u,v), w=width*pitch,h=height*pitch, r=-sign*angle*Math.PI/180, kind=ref[0];
      if(ref.startsWith('TP')){
        dots.push([x,y,base+sign*.004,w,h,.009,0xe7be71,0]);
      } else if(pairs[ref]){
        const tall=h>w, L=Math.max(w,h), S=Math.min(w,h);
        const rail=(a,b,l,s,z,d,c)=>pad(x+(tall?b:a),y+(tall?a:b),tall?s:l,tall?l:s,z,d,c);
        // Socket, stepped end brackets and inset solder feet all fit in
        // the outer drawing envelope, even on the short ten-pin version.
        const run=ref==='J5400' ? .317 : contactStep(ref)*pairs[ref];
        const stop=(L-run)*.5, end=run*.5+stop*.5;
        rail(0,0,L,S,0,.019,0x494649);
        // Keep the metal tails in a channel inside a continuous moulded rim.
        for(const side of [-1,1]) rail(0,side*S*.468,L*.96,S*.06,.019,.02,0x28262a);
        rail(0,0,L*.95,S*.87,.019,.018,0x121115);
        rail(0,0,run+.026,S*.235,.037,.034,0x39363a);
        rail(0,0,run+.02,S*.17,.071,.004,0x524e4c);
        for(const side of [-1,1]){
          rail(0,side*S*.385,L*.87,S*.098,.037,.04,0x242329);
          rail(side*end,0,stop*.82,S*.77,.037,.025,0x222026);
          rail(side*(end+.009),0,stop*.37,S*.42,.062,.005,0x131215);
          rail(side*(L*.5-.025),0,.034,S*.31,.079,.004,0xb3a68e);
          rail(side*(L*.5-.019),0,.031,S*.69,.031,.048,0x968b77);
          for(const edge of [-1,1]){
            rail(side*end,edge*S*.361,stop*.88,S*.14,.062,.017,0xb9ab8f);
            rail(side*(run*.5+.016),edge*S*.29,.019,S*.21,.042,.031,0x968c7e);
          }
        }
        contacts(ref,w,h,(a,b,l,d,side,vertical)=>{
          const u=vertical?b:a, width=vertical?d:l;
          rail(u,side*S*.36,width,S*.15,.019,.033,0xa8783e);
          rail(u,side*S*.413,width,S*.055,.019,.01,0xb09a7c);
          pad(x+a,y+b,l,d,.037,.027,0xd79c46);
        });
      } else if(ref==='J7601'){
        // Segmented annular antenna contact concentric with the lower mounting hole.
        const ring = add(layer, solid(bore(u,v,Math.min(width,height)/2),map,.018,.002,[bore(u,v,6.6)]),leaf);
        ring.position.z=sign>0?base:base-.018;
        for(let j=0;j<3;j++) {
          const a=j*2*Math.PI/3+.32;
          dots.push([x+.116*Math.cos(a),y+.116*Math.sin(a),base+sign*.019,.028,.028,.004,0xcdaa62,0]);
        }
      } else if(ref==='J0109'){
        // a plain metal ring in the round cut-out at the edge
        const ring=add(layer,solid(bore(u,v,10.2),map,.05,.004,[bore(u,v,6.4)]),leaf); ring.position.z=base+(sign>0?0:-.05);
      } else if(ref==='J6101'||ref==='J6201'){
        // four spring contacts that press on the gold pads of a flex
        pad(x,y,w,h,0,.05,0x17171b);
        for(const a of [-1,1])for(const b of [-1,1]){
          const cx=x+a*w*.23, cy=y+b*h*.4;
          pad(cx,cy,w*.25,h*.18,.05,.012,0x726552);
          pad(cx,cy,w*.17,h*.12,.062,.018,0xe5bd66);
        }
      } else if(kind==='J'){
        const c=Math.cos(r), q=Math.sin(r), rel=(a,b)=>[x+a*c-b*q,y+a*q+b*c];
        if(/^J(030[01]|7600)$/.test(ref)){
          // Cable snap sockets have a grounded outer collar and a centre pin.
          pad(x,y,w*.84,h*.84,0,.028,0x343138);
          for(const a of [-1,1]) for(const b of [-1,1])
            pad(x+a*w*.39,y+b*h*.36,w*.2,h*.23,0,.033,0xbcb7ad);
          for(const [scale,z,d,color] of [[.84,.048,.042,0xd8b166],[.66,.063,.017,0xe0d9c8],[.47,.069,.01,0x292422],[.17,.078,.019,0xe8bc64]])
            dots.push([x,y,base+sign*z,w*scale,h*scale,d,color,0]);
        } else if(Math.abs(w-h)<.04){
          // Murata SWG test socket. Keep the switched contact below the
          // rolled probe lip. All eleven collars share one lathed profile.
          const size=Math.min(w,h,.2);
          pad(x,y,size*.99,size*.99,0,.014,0x837768,r);
          pad(x,y,size*.91,size*.94,.014,.025,0x282729,r);
          for(const a of [-1,1]){
            pad(...rel(a*size*.443,0),size*.107,size*.34,.014,.03,0xb9a174,r);
            for(const b of [-1,1]) pad(...rel(a*size*.39,b*size*.39),size*.19,size*.18,.014,.023,0xc2b6a0,r);
          }
          collars.push([x,y,base+sign*.036,size,size,.054,0xce983d,r]);
          dots.push([x,y,base+sign*.046,size*.575,size*.575,.016,0x17151a,0]);
          pad(x,y,size*.402,size*.118,.054,.008,0x91662b,r);
          dots.push([x,y,base+sign*.065,size*.17,size*.17,.012,0xf2c468,0]);
        } else {
          // antenna spring: a folded gold leaf on its solder foot
          const tall=h>w; pad(x,y,w*.94,h*.94,0,.018,0x9d927c,r);
          pad(x,y,w*.83,h*.82,.018,.005,0x493f34,r);
          pad(...rel(tall?0:-w*.1,tall?h*.1:0),tall?w*.7:w*.66,tall?h*.66:h*.7,.018,.03,0xdcb468,r);
          pad(...rel(tall?0:w*.2,tall?-h*.2:0),tall?w*.42:w*.4,tall?h*.4:h*.42,.048,.02,0xf0cd85,r);
        }
      } else if('USQY'.includes(kind)||ref.startsWith('FL')){
        const depth=Math.min(.115,.027+Math.min(w,h)*.21);
        pad(x,y,w,h,0,.016,0x75685b,r);
        pad(x,y,w*.97,h*.97,.016,depth,kind==='Y'?0x999989:pale(ref)?0xb4aea4:0x272931,r);
        caps.push([ref,x,y,w*.95,h*.95,base+sign*(depth+.0175),r,kind==='Y'||pale(ref)]);
      } else if(bare.has(ref)){
        const high=h>w, turn=angle*Math.PI/180; for(const side of [-1,1]){ const dx=high?0:w*.3*side,dy=high?h*.3*side:0;
          const a=high?0:width*.3*side*sign, b=high?-height*.3*side:0; if(covered(ref,u+a*Math.cos(turn)-b*Math.sin(turn),v+a*Math.sin(turn)+b*Math.cos(turn))) continue;
          pad(x+dx*Math.cos(r)-dy*Math.sin(r),y+dx*Math.sin(r)+dy*Math.cos(r),high?w*.86:w*.34,high?h*.34:h*.86,0,.006,0xb9ad8c,r); }
      } else {
        const high=h>w, d=Math.min(.072,.012+Math.min(w,h)*.58);
        const color=kind==='C'?0xa18467:kind==='L'?0x525052:0x212026;
        pad(x,y,w*.94,h*.94,0,d,color,r);
        for(const side of [-1,1]){
          const dx=high?0:w*.37*side,dy=high?h*.37*side:0;
          pad(x+dx*Math.cos(r)-dy*Math.sin(r),y+dx*Math.sin(r)+dy*Math.cos(r),
            high?w*.98:w*.21,high?h*.21:h*.98,0,d+.003,0xb7b4a8,r);
        }
      }
    }
    if(collars.length){
      const section=[[.41,0],[.418,.16],[.403,.29],[.399,.82],[.381,.96],[.357,1],
        [.311,1],[.288,.88],[.286,.21],[.304,0],[.41,0]];
      hardware(layer,new LatheGeometry(section.map(([a,b])=>new Vector2(a,b)),36).rotateX(Math.PI/2),collars);
    }
    hardware(layer,new BoxGeometry(1,1,1),boxes); hardware(layer,new CylinderGeometry(.5,.5,1,28).rotateX(Math.PI/2),dots);
    if(caps.length) label(layer,caps,marks.map(([u,v,size,kind])=>[...map(u,v),size*pitch,kind]),sign);
  }
  await pause();
  // Print the part numbers and pin 1 marks: one texture, one mesh.
  function label(layer,caps,marks,sign) {
    const size=caps.length===1?512:2048, gap=6, area=caps.reduce((n,c)=>n+c[3]*c[4],0);
    let scale=Math.sqrt(size*size*.66/area), cells; caps.sort((a,b)=>b[4]-a[4]);
    for(;;scale*=.96){
      let x=gap,y=gap,row=0; cells=[];
      for(const c of caps){ const w=c[3]*scale,h=c[4]*scale; if(x+w+gap>size){x=gap;y+=row+gap;row=0} cells.push([x,y,w,h]); x+=w+gap; row=Math.max(row,h); }
      if(y+row+gap<=size) break;
    }
    const map=canvasTexture(size,size,c=>{
      c.fillStyle='#24262c'; c.fillRect(0,0,size,size); c.textAlign='center'; c.textBaseline='middle';
      caps.forEach(([ref,x0,y0,w0,h0,,,light],i)=>{
        const [x,y,w,h]=cells[i], turn=h>w*1.12, long=turn?h:w, short=turn?w:h, [name,code]=(names[ref]??'').split('|');
        c.save(); c.beginPath(); c.rect(x-2,y-2,w+4,h+4); c.clip();
        const tone=c.createLinearGradient(x,y,x+w,y+h); tone.addColorStop(0,light?'#a9a99c':'#2b2d34'); tone.addColorStop(1,light?'#8d8d82':'#212329'); c.fillStyle=tone; c.fillRect(x-2,y-2,w+4,h+4);
        c.translate(x+w/2,y+h/2); if(turn) c.rotate(-Math.PI/2);
        c.fillStyle=light?'#34352f':'#c4c2ba';
        if(name){
          const fit=(t,most,wide)=>{ c.font='600 100px "Segoe UI", Roboto, sans-serif'; return Math.min(most,100*wide/c.measureText(t).width); };
          const a=fit(name,short*(code ? .27 : .42),long*.59); c.font=`600 ${a}px "Segoe UI", Roboto, sans-serif`; c.fillText(name,0,code?-a*.42:0);
          if(code){ const b=fit(code,a*.66,long*.6); c.fillStyle='#8f9094'; c.font=`500 ${b}px "Segoe UI", Roboto, sans-serif`; c.fillText(code,0,a*.6); }
        }
        c.restore();
        for(const [mx,my,ms,kind] of marks) if(Math.abs(mx-x0)<w0/2+.02&&Math.abs(my-y0)<h0/2+.02){
          const k=w/w0, px=x+w/2+(mx-x0)*k*sign, py=y+h/2-(my-y0)*k, q=Math.max(1.6,Math.min(ms*k*.3,short*.09));
          c.fillStyle=light?'#34352f':'#b9b7ae'; c.beginPath();
          if(kind){ const sx=Math.sign(px-x-w/2)||1, sy=Math.sign(py-y-h/2)||1; c.moveTo(px+sx*q,py+sy*q); c.lineTo(px-sx*q,py+sy*q); c.lineTo(px+sx*q,py-sy*q); } else c.arc(px,py,q,0,7); c.fill();
        }
      });
    });
    const at=[],uv=[],index=[];
    caps.forEach(([,x,y,w,h,z,r],i)=>{
      const [cx,cy,cw,ch]=cells[i], c=Math.cos(r), q=Math.sin(r);
      for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
        const dx=a*w/2, dy=b*h/2; at.push(x+dx*c-dy*q,y+dx*q+dy*c,z);
        uv.push((cx+cw*(a*sign+1)/2)/size,1-(cy+ch*(1-b)/2)/size);
      }
      const n=i*4; index.push(...(sign>0?[n,n+1,n+2,n,n+2,n+3]:[n,n+2,n+1,n,n+3,n+2]));
    });
    const sheet=new BufferGeometry(); sheet.setAttribute('position',new Float32BufferAttribute(at,3)); sheet.setAttribute('uv',new Float32BufferAttribute(uv,2)); sheet.setIndex(index); sheet.computeVertexNormals();
    const ink=print.clone(); ink.map=map; add(layer,sheet,ink);
  }
  function hardware(layer,geometry,rows){
    if(!rows.length) return;
    const mesh=new InstancedMesh(geometry,standard({metalness:.43,roughness:.48}),rows.length);
    const node=new Object3D(),ink=new Color();
    rows.forEach(([x,y,z,w,h,d,color,turn],i)=>{
      node.position.set(x,y,z); node.rotation.z=turn; node.scale.set(w,h,d);
      node.updateMatrix(); mesh.setMatrixAt(i,node.matrix); mesh.setColorAt(i,ink.setHex(color));
    });
    layer.add(mesh);
  }
  await pause(); populate(inside,rearFace,rear,1,.1,bottomFrames,bottomMarks);
  await pause(); populate(inside,displayFace,displaySide,-1,0,topFrames,topMarks);
  await pause();
  // Gold rings around the screw holes, reference dots and the lettering of the bare board, on one sheet.
  { const [x0,y0,x1,y1]=[36,250,560,594], k=2048/(x1-x0), sheet=canvasTexture(2048,Math.round((y1-y0)*k),c=>{
      c.scale(k,k); c.translate(-x0,-y0); c.strokeStyle='#8f7440'; c.lineWidth=1.3;
      for(const [x,y] of screwHoles){ c.beginPath(); c.arc(x,y,5,0,7); c.stroke(); }
      c.fillStyle='#d9b264'; for(const [x,y,q] of fiducials){ c.beginPath(); c.arc(x,y,q,0,7); c.fill(); }
      c.textAlign='center'; c.textBaseline='middle';
      for(const [t,x,y,h,turn] of legend){ c.save(); c.translate(x,y); c.rotate(turn*Math.PI/180); c.font=`500 ${h*1.3}px "Segoe UI", Roboto, sans-serif`; c.fillStyle=t.startsWith('GL')?'#c9c7bf':'#b88a56'; c.fillText(t,0,0); c.restore(); }
    }), [a,b]=rear(x0,y1), [u,v]=rear(x1,y0);
    add(inside,new PlaneGeometry(u-a,v-b),standard({map:sheet,transparent:true,roughness:.5,metalness:.35,polygonOffset:true,polygonOffsetFactor:-2}),(a+u)/2,(b+v)/2,.1012); }
  await pause();
  // K7301: the bracket at the lower left edge. K7302: the plate with the M1.2 insert. Beside them the clip of the top antenna.
  add(inside,solid(bracket[0],rear,.045,.006,[bore(63.05,580,7.4)]),leaf,0,0,.102);
  add(inside,solid(nut[0],rear,.022,.004),leaf,0,0,.101);
  const insert=rear(352.7,340.1);
  add(inside,new CylinderGeometry(.061,.061,.003,28).rotateX(Math.PI/2),black,...insert,.124);
  const threadProfile=[[.096,0],[.096,.079],[.09,.089],[.069,.089],[.059,.079]];
  for(let i=4;i>=1;i--) threadProfile.push([.059,.016*i],[.054,.016*i-.007]);
  threadProfile.push([.059,0],[.096,0]);
  add(inside,new LatheGeometry(threadProfile.map(([a,b])=>new Vector2(a,b)),36).rotateX(Math.PI/2),steel,...insert,.123);
  for(const [edge,...holes] of clip) add(inside,solid(edge,rear,.13,.006,holes),leaf,0,0,.101);

  tag('board');
  await pause();
  // front camera and earpiece, seen from behind
  const front = art([440,215,534,305], 3, c => {
    c.fillStyle='#17191d'; c.fillRect(440,215,94,90);
    c.fillStyle='#c59751'; c.beginPath(); c.roundRect(451,229,66,64,5); c.fill();
    c.fillStyle='#272628';
    for (const [x,y,r] of [[462,237,4],[470,242,5],[506,236,5],[499,241,4],
      [460,257,5],[482,254,7],[488,245,6],[481,265,5],[509,273,5],[464,282,6],[501,286,4]]) {
      c.beginPath(); c.arc(x,y,r,0,7); c.fill();
    }
  });
  add(inside, wrap(solid(box(442,220,530,304), board, .3, .02), board, [440,215,534,305]),
    standard({map:front,roughness:.44,metalness:.55}), 0,0,-.02);
  tag('selfie');
  await pause();
  // Upper receiver beside the selfie camera. Keep it with the board when
  // exploded. Mobline POCO F3 speaker, registered against r36 and V1.
  const earArea = [534,212,689,342];
  const ear = art(earArea,3,c=>{
    c.fillStyle='#111419'; c.fillRect(534,212,155,130);
    c.fillStyle='#181b20'; c.fillRect(541,222,140,107);
    // Light matrix on a black case with a vertical batch marking.
    c.fillStyle='#d3cfc0';
    for(let row=0;row<16;row++) for(let col=0;col<16;col++) {
      const edge = row===0 || col===15;
      if (!col || row===15 || (edge ? (row+col)%2===0 : rnd()>.5))
        c.fillRect(582+col*3.15,231+row*3.15,3.2,3.2);
    }
    text(c,'GA11A811',657,284,13,'#999a99',400,-Math.PI/2);
    c.fillStyle='#a48346'; c.fillRect(681,256,5,38);
  });
  add(inside,wrap(solid(box(536,214,680,340),board,.29,.025),board,earArea),
    standard({map:ear,roughness:.56,metalness:.33}),0,0,-.045);
  on(box(584,209,641,216),.062,black,.123,.008);
  const flange = [[545,310],[583,310],[586,302],[638,302],[641,310],
    [675,310],[675,332],[625,332],[622,328],[617,328],[614,332],
    [562,332],[560,328],[554,328],[551,332],[545,332]];
  add(inside,solid(flange,board,.017,.003,[[570,322],[598,311],[626,311],[651,322]]
    .map(([x,y])=>bore(x,y,5))),steel,0,0,.245);
  await pause();
  // Two steel ears with green screws hold it to the frame, underneath the motherboard. The right one sits
  // where the shield above it curves round its screw.
  for (const [x,y] of [[556.4,358],[692,344]]) add(inside,solid(bore(x,y,15),board,.02,.004,[bore(x,y,7)]),steel,0,0,-.102);
  add(inside,solid(box(547,318,566,345),board,.02,.004),steel,0,0,-.102); add(inside,solid(box(674,336,683,353),board,.02,.004),steel,0,0,-.102);
  const loose0 = inside.children.length;
  screws(inside,[[556.4,358,jade],[692,344,jade]],board,-.045,.1);
  for (const o of inside.children.slice(loose0)) o.userData.part = 'earScrews';
  await pause();
  // Its mouth: a rounded metal rim around four openings, with a foam seal.
  const rounded = (x0,y0,x1,y1,r) => [[x1-r,y1-r,0],[x0+r,y1-r,1],[x0+r,y0+r,2],[x1-r,y0+r,3]].flatMap(([a,b,k]) => Array.from({length:7},(_,i)=>[a+r*Math.cos((k+i/6)*Math.PI/2),b+r*Math.sin((k+i/6)*Math.PI/2)]));
  add(inside,solid(box(543,226,679,330),board,.02,.004),standard({color:0x25262a,roughness:1}),0,0,-.062);
  add(inside,solid(rounded(552,235,670,322,14),board,.022,.006),tin,0,0,-.076);
  add(inside,solid(rounded(556,239,666,318,11),board,.012,.002),standard({color:0x34353a,roughness:.9}),0,0,-.08);
  for(const x of [562,615]) for(const y of [244,282])
    add(inside,solid(rounded(x,y,x+45,y+31,5),board,.01,.002),black,0,0,-.086);
  await pause();
  // The receiver's two pads sit under the display-side springs.
  for(const ref of ['J6005','J6006']){
    const [x,y]=socketAt(ref);
    add(inside,new BoxGeometry(.47,.16,.018),copper,x-.108,y,-.09);
    add(inside,new BoxGeometry(.19,.122,.012),gold,x,y,-.075);
  }

  tag('earpiece');
  await pause();
  // rear cameras
  const flexTile = canvasTexture(128, 128, c => { c.fillStyle = '#c07a2a'; c.fillRect(0, 0, 128, 128); c.strokeStyle = '#8f5618'; c.lineWidth = 3; for (let i = -8; i < 16; i++) { c.beginPath(); c.moveTo(i * 12, 0); c.lineTo(i * 12 + 128, 128); c.moveTo(i * 12 + 128, 0); c.lineTo(i * 12, 128); c.stroke(); } });
  flexTile.wrapS = flexTile.wrapT = RepeatWrapping; flexTile.repeat.set(1.6, 1.6);
  const printed = (parent, w, h, x, y, z, draw, k = 220) => { const g = slab(w, h, .015, .006, 0), p = g.attributes.position; for (let i = 0; i < p.count; i++) g.attributes.uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); return add(parent, g, new MeshStandardMaterial({ transparent: true, roughness: .5, map: canvasTexture(w * k, h * k, c => draw(c, w * k, h * k)) }), x, y, z); };
  await pause();
  // The flex leads turn through the board openings, with their contacts facing down.
  // The underside of a plug: a black connector with two rows of gold pins.
  const pins = (parent,ref,x,y,z) => {
    const row=socketRows.get(ref), w=row[3]*pitch, h=row[4]*pitch;
    add(parent,new BoxGeometry(w*.9,h*.9,.018),black,x,y,z-.009);
    const tall=h>w, run=pairs[ref]*contactStep(ref)+.022;
    for(const sign of [-1,1]){
      const offset=sign*.052;
      add(parent,new BoxGeometry(tall ? .05 : run,tall ? run : .05,.016),black,
        x+(tall?offset:0),y+(tall?0:offset),z-.026);
    }
    contacts(ref,w,h,(a,b,l,d)=>add(parent,new BoxGeometry(l,d,.012),gold,x+a,y+b,z-.04));
  };
  const cable = (from, [dx,dy], half, width, ref, [pw,ph], lines) => {
    const [cx,cy] = socketAt(ref);
    const plate = solid(box(-pw/2,-ph/2,pw/2,ph/2), (u,v)=>[u,v], .054, .012);
    add(inside,plate,steel,cx,cy,.184);
    pins(inside,ref,cx,cy,.184);
    printed(inside, pw*.66, ph*.66, cx,cy,.241, (c,W,H) => {
      c.fillStyle = '#363639'; c.fillRect(0,0,W,H);
      const step = Math.min(W,H)/10;
      c.fillStyle='#c3c1b7';
      for (let i=0;i<W/step;i++) for(let j=0;j<H/step;j++)
        if (rnd()>.49) c.fillRect(i*step,j*step,step,step);
    });
    const map = canvasTexture(256,192,(c,W,H) => {
      c.fillStyle='#713a17'; c.fillRect(0,0,W,H);
      for (let i=4;i<W;i+=9) {
        c.fillStyle='#af6225'; c.fillRect(i,0,3,H);
        c.fillStyle='#df954645'; c.fillRect(i+3,0,1,H);
      }
      c.fillStyle='#371e0dc0'; c.fillRect(0,56,W,lines.length*44+8);
      c.textAlign='center';
      lines.forEach((t,i)=>text(c,t,W/2,92+i*44,39,'#f7e7cd',700));
    });
    const edge = (dx ? pw : ph)*.42;
    const start = [from[0]+dx*(half-.018), from[1]+dy*(half-.018)];
    const end = [cx-dx*edge,cy-dy*edge];
    const line = new CatmullRomCurve3([
      new Vector3(...start,.155),
      new Vector3(start[0]+dx*.045,start[1]+dy*.045,.245),
      new Vector3(end[0]-dx*.045,end[1]-dy*.045,.265),
      new Vector3(...end,.216)
    ]);
    const N = 12, g = new PlaneGeometry(1,1,1,N), p = g.attributes.position, at = new Vector3();
    for (let i=0;i<=N;i++) {
      line.getPoint(i/N,at);
      const w = width*.5;
      p.setXYZ(i*2,at.x+dy*w,at.y-dx*w,at.z);
      p.setXYZ(i*2+1,at.x-dy*w,at.y+dx*w,at.z);
    }
    g.computeVertexNormals();
    const up = g.attributes.normal.getZ(N) > 0;
    add(inside,g,standard({map, roughness:.46, metalness:.24, side:up ? FrontSide : BackSide}));
    const reverse=ref==='J6600' ? {map:canvasTexture(192,80,(c,W,H)=>{
      c.fillStyle='#422b1c'; c.fillRect(0,0,W,H);
      c.textAlign='center'; text(c,'A20S11N',W/2,H*.68,32,'#f3e6d2',700);
    })} : {color:0x7d4420};
    add(inside,g.clone(),standard({...reverse,roughness:.5,metalness:.24,side:up ? BackSide : FrontSide}));
  };
  await pause();
  // Rear modules from user2/11. The main and macro cans have folded
  // corners, while the ultrawide has a black moulded shell and a smaller pupil.
  const shell = standard({color:0x1c1d21,roughness:.52,metalness:.28});
  const barrel = standard({color:0x16181c,roughness:.39,metalness:.4,side:DoubleSide,studio:.28});
  const lensGlass = physical({
    map:canvasTexture(192,192,c=>paintGlass(c,96,96,96)),
    roughness:.48, metalness:.15, clearcoat:.5, clearcoatRoughness:.12, studio:.15
  });
  const camera = (name,w,cut,aperture,lines,socket,dx) => {
    const center = optics[name], h = w/2, metal = name !== 'wide';
    const g = new Group(); g.position.set(...center,-.065); inside.add(tune('camera-' + name, g));
    const oct = (r,k) => [[-r+k,-r],[r-k,-r],[r,-r+k],[r,r-k],[r-k,r],[-r+k,r],[-r,r-k],[-r,-r+k]];
    const id = (x,y)=>[x,y], z = name==='main' ? .465 : .39;
    add(g,solid(oct(h,.04),id,z-.045,.017),shell);
    const r = h*(metal ? .854 : .93);
    add(g,solid(oct(h-.008,cut),id,.065,.012),metal ? steel : shell,0,0,z-.06);
    if (metal) {
      add(g,solid(oct(h-.021,cut),id,.021,.004,[oct(h-.045,cut-.009)]),tin,0,0,z);
      for (const sign of [-1,1]) {
        add(g,new BoxGeometry(.023,w*.39,.12),tin,sign*(h-.004),0,z-.095);
      }
    }
    // Recessed optical stack, with a retaining flange and focus collar.
    const profile = [[1,0],[1,.034],[.96,.052],[.88,.052],[.86,.048],[.83,.084],
      [.8,.094],[.73,.094],[.695,.14],[.64,.155],[.57,.155],[.51,.129],
      [aperture+.055,.092],[aperture,.092],[aperture,.071]];
    const ring = new LatheGeometry(profile.map(([a,b])=>new Vector2(a*r,b)),48);
    add(g,ring.rotateX(Math.PI/2),barrel,0,0,z);
    for (let i=0;i<8;i++) {
      const q=i*Math.PI/4+Math.PI/8;
      const tab=add(g,new BoxGeometry(.04,r*.22,.028),shell,Math.cos(q)*r*.97,Math.sin(q)*r*.97,z+.052);
      tab.rotation.z=q;
    }
    add(g,new CircleGeometry(r*aperture,40),lensGlass,0,0,z+.075);
    cable(center,[dx,0],h,w*.6,socket,[.34,dx > 0 ? .9 : .86],lines);
  };
  camera('main',1.17,.26,.348,['A48N03J'],'J6708',1); tag('cameraMain');
  camera('wide',.84,.055,.24,['OFF2406','YL353 A0'],'J6801',-1); tag('cameraWide');
  camera('macro',.84,.14,.39,['F5S07D','R1331'],'J6701',-1); tag('cameraMacro');
  cable(board(486,262),[0,-1],.4,.54,'J6600',[.72,.28],['R1305']);
  await pause();
  // selfie camera: its lens looks towards the display
  { const [a, b] = board(486, 262), g = new Group(); g.position.set(a, b, -.04); g.rotation.y = Math.PI; inside.add(tune('selfie', g)); add(g, new CylinderGeometry(.36, .4, .1, 8).rotateX(Math.PI / 2).rotateZ(Math.PI / 8), black); add(g, new CylinderGeometry(.22, .25, .14, 40).rotateX(Math.PI / 2), standard({ color: 0x0b0c0f, roughness: .3, metalness: .4 }), 0, 0, .06); add(g, new CircleGeometry(.09, 24), physical({ color: 0x0a1522, roughness: .05, clearcoat: 1 }), 0, 0, .132); }

  tag('selfie');
  await pause();
  // graphite sheet over the chips, running down across the battery
  const crease = canvasTexture(512, 512, c => { c.fillStyle = '#808080'; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 120; i++) { const x = rnd() * 512, y = rnd() * 512, a = rnd() * 7, l = 60 + rnd() * 190; c.strokeStyle = rnd() > .5 ? '#9a9a9a30' : '#66666630'; c.lineWidth = 8 + rnd() * 34; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l * .5 + 12, y + Math.sin(a) * l * .5, x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); } });
  const sheet = physical({ color: 0x0b0c0e, roughness: .5, metalness: .1, clearcoat: .3, clearcoatRoughness: .4, bumpMap: crease, bumpScale: .8, envMapIntensity: .8 });
  const S = [210, 390, 780, 1140];
  add(cover, wrap(solid([[436, 729], [757, 729], [757, 800], [636, 948], [628, 1126], [228, 1126], [219, 723], [436, 723]], board, .02, .004), board, S), sheet, 0, 0, .03);

  tag('graphite');
  await pause();
  // ---- battery BM4Y
  const bw = 6.6, bh = 8.5, bx = .1, by = -1.3;
  add(inside, slab(bw, bh, .16, .5, .1, 4), standard({ color: 0x1a1b1f, roughness: .42, metalness: .35, bumpMap: grain, bumpScale: .3 }), bx, by, .24);
  add(inside, slab(bw - .12, .22, .06, .237, .04, 3), standard({ color: 0x101114, roughness: .3, metalness: .4 }), bx, by + bh / 2 + .075, -.012);
  for (const x of [-1, 1]) add(inside, new CylinderGeometry(.07, .07, bh - .1, 14), standard({ color: 0x141518, roughness: .3, metalness: .45 }), bx + x * (bw / 2 - .02), by, .13);
  for (const y of [-1, 1]) add(inside, new CylinderGeometry(.06, .06, bw - .2, 14).rotateZ(Math.PI / 2), standard({ color: 0x141518, roughness: .3, metalness: .45 }), bx, by + y * (bh / 2 - .02), .15);
  const face = slab(bw - .16, bh - .16, .1, .004, 0), fp = face.attributes.position; for (let i = 0; i < fp.count; i++) face.attributes.uv.setXY(i, fp.getX(i) / (bw - .16) + .5, fp.getY(i) / (bh - .16) + .5);
  add(inside, face, physical({ map: images.battery, roughness: .5, metalness: .1, clearcoat: .35, clearcoatRoughness: .32, bumpMap: grain, bumpScale: .15, studio: .7 }), bx, by, .246);
  const backing = canvasTexture(600,780,c=>{
    c.fillStyle='#17191d'; c.fillRect(0,0,600,780);
    const foil=c.createLinearGradient(0,0,600,0);
    foil.addColorStop(0,'#555a63'); foil.addColorStop(.08,'#999da6'); foil.addColorStop(.42,'#646a74');
    foil.addColorStop(.94,'#989ba2'); foil.addColorStop(1,'#5f636b');
    c.fillStyle=foil; c.fillRect(17,47,570,706);
    c.fillStyle='#111419'; c.fillRect(100,47,230,40);
    // two windows in the film along the left edge
    for(const [y,h] of [[52,222],[494,252]]) { c.fillStyle='#0d0f12'; c.beginPath(); c.roundRect(14,y,28,h,6); c.fill(); }
    for(let i=0;i<32;i++) for(let j=0;j<39;j++){
      const x=27+i*17.7, y=58+j*18;
      if((x>97 && x<332 && y<90) || (x<46 && (y<278 || y>488))) continue;
      c.beginPath(); c.arc(x,y,5.6,0,Math.PI*2); c.fill();
    }
    c.fillStyle='#ffffff28'; c.fillRect(17,47,12,706); c.fillRect(564,47,16,706);
  });
  const reverse = add(inside,new PlaneGeometry(bw-.18,bh-.19),
    standard({map:backing,roughness:.58,metalness:.34,studio:.4}), bx,by,-.263);
  reverse.rotation.y=Math.PI;
  await pause();
  // Continue the printed orange pull strip over the rounded right edge.
  const edgeTape = new PlaneGeometry(1,1,8,1);
  for(let i=0;i<18;i++) {
    const t=(i%9)/8, a=t*Math.PI*.95;
    edgeTape.attributes.position.setXYZ(i,bx+bw/2-.09+.159*Math.sin(a),
      by+(i<9?4.11:-3.68),.075+.17*Math.cos(a));
    edgeTape.attributes.uv.setXY(i,.986+t*.014,i < 9 ? .996 : .058);
  }
  edgeTape.computeVertexNormals();
  add(inside,edgeTape,standard({map:images.battery,roughness:.46,metalness:.13,side:DoubleSide}));
  await pause();
  // Battery protection flex folds left to meet the short connector (i2721573).
  const terminal = [[628,695],[693,695],[693,744],[736,744],[773,773],
    [773,806],[700,806],[685,789],[642,789],[628,779]];
  const flexBounds=[620,680,780,940];
  const flexMap=art(flexBounds,3,c=>{
    c.fillStyle='#151619'; c.fillRect(620,680,160,260);
    // the far face, printed mirrored so that it reads right from behind
    c.save(); c.translate(0,130); for(let i=0;i<3;i++){ c.strokeStyle='#2c2d32'; c.lineWidth=2; c.beginPath(); c.moveTo(655+i*5,700); c.lineTo(655+i*5,750); c.quadraticCurveTo(655+i*5,780-i*5,690,780-i*5); c.lineTo(752,780-i*5); c.stroke(); }
    c.strokeStyle='#d9dde2'; c.lineWidth=1.2; for(const y of [716,729]) { c.beginPath(); c.moveTo(628,y); c.lineTo(693,y); c.stroke(); } c.beginPath(); c.moveTo(756,762); c.lineTo(756,806); c.stroke();
    c.fillStyle='#e8e6dc'; c.beginPath(); c.arc(641,768,7,0,7); c.fill(); c.scale(-1,1); text(c,'TH  B+  P+',-692,759,7,'#d9dde2'); text(c,'BS  IO  P-',-692,767,7,'#d9dde2'); text(c,'FP2363Y',-750,800,7.5,'#d9dde2'); c.restore();
    for(let i=0;i<5;i++){
      c.strokeStyle='#393a3f'; c.lineWidth=1.7; c.beginPath();
      c.moveTo(650+i*5,709); c.lineTo(650+i*5,750);
      c.quadraticCurveTo(650+i*5,782-i*5,685,782-i*5); c.lineTo(751,782-i*5); c.stroke();
    }
    c.fillStyle='#d8d3c6'; c.beginPath(); c.arc(641,765,7,0,7); c.fill();
    text(c,'TH  B+',637,739,8,'#c5c7c9'); text(c,'BS  ID',637,748,8,'#c5c7c9');
  });
  const flexShape=wrap(solid(terminal,board,.032,.006),board,flexBounds); { const {normal:n,uv}=flexShape.attributes; for(let i=0;i<n.count;i++) if(n.getZ(i)<-.5) uv.setY(i,uv.getY(i)-.5); }
  const terminalHead=board(660.5,695), cellPlug=socketAt('J5400');
  add(inside,flexShape,standard({map:flexMap,roughness:.48}),
    cellPlug[0]-terminalHead[0],cellPlug[1]-terminalHead[1],.25);
  await pause();
  // its plug sits on J5400
  // A steel plate on top; below it the plug, from user4/47: a black ring with a recess, gold rails over its long sides
  // (a wide power contact at each end, two narrow measuring contacts between them) and their solder tails outside (J5400).
  { const [bx0,by0]=cellPlug, pin=(x,y,w,h,z,d,m)=>add(inside,new BoxGeometry(w,h,d),m,bx0+x,by0+y,z);
    add(inside,solid(box(-.31,-.15,.31,.15),(x,y)=>[x,y],.04,.01),steel,bx0,by0,.251);
    pin(0,0,.6,.29,.24,.026,black); pin(0,0,.3,.1,.222,.012,standard({color:0x0b0c0e,roughness:.8}));
    for(const y of [-.075,.075]) pin(0,y,.38,.04,.203,.05,black);
    for(const x of [-.2,.2]) pin(x,0,.045,.19,.203,.05,black);
    contacts('J5400',.507,.264,(x,y,w,h)=>{
      pin(x,y,w,h,.193,.066,gold);
      pin(x,y*1.65,w*.84,.041,.224,.01,tin);
    });
    for(const y of [-.059,.059]) for(const x of [-.2,.2]) pin(x,y,.049,.07,.201,.054,gold);
  }

  tag('battery');
  await pause();
  // Ribbon from the MAIN socket to the charging board, traced from user2/23.
  const port = (x,y) => lower(352+x*.36,588+y*.37);
  const top = socketAt('J6501'), bottom = port(476,133);
  const loose = (x,y) => {
    const t = (y-30)/525.5;
    return [top[0]+(x-125)/54+t*(bottom[0]-top[0]+10/54),top[1]+(bottom[1]-top[1])*t];
  };
  const R = [85, 16, 160, 570];
  const ribbon = art(R, 5, c => {
    c.fillStyle = '#15171b'; c.fillRect(85, 16, 75, 554); c.strokeStyle = '#1f2228'; c.lineWidth = .7; for (let i = 0; i < 30; i++) { c.beginPath(); c.moveTo(95 + i * 2, 20); c.lineTo(95 + i * 2, 570); c.stroke(); }
    text(c, 'MAIN', 105, 94, 11, '#e8ebef', 500); text(c, 'SUB', 113, 474, 11, '#e8ebef', 500); text(c, '3610K11M0A', 101, 200, 10, '#dfe3e8', 500, Math.PI / 2); text(c, 'FPV01', 101, 264, 5, '#dfe3e8', 500, Math.PI / 2);
    c.strokeStyle = '#e8ebef'; c.lineWidth = 1; c.strokeRect(114, 184, 6, 106); c.beginPath(); c.moveTo(108, 184); c.lineTo(117, 168); c.lineTo(126, 184); c.closePath(); c.fillStyle = '#15171b'; c.fill(); c.stroke();
    c.fillStyle = '#30343b'; c.fillRect(98, 494, 48, 8); c.fillRect(98, 507, 48, 2);
  });
  await pause();
  // It lies on the battery, climbs over the motor and drops onto the charging board (i2721556, i2721599).
  const edges = { left: [[36, 97], [384, 97], [395, 100], [530, 100], [545, 94]], right: [[36, 151], [94, 151], [137, 156], [408, 156], [465, 145], [535, 145], [545, 138]] };
  const height = [[3.6, .256], [3.1, .256], [2.9, .28], [-5.42, .28], [-5.76, .42], [-6.58, .42], [-6.7, .3], [-6.76, .256], [-7.2, .256]];
  const between = (list, v) => { let i = 1; while (i < list.length - 1 && (list[0][0] < list[1][0] ? v > list[i][0] : v < list[i][0])) i++; const [a, b] = [list[i - 1], list[i]]; return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (v - a[0]) / (b[0] - a[0]))); };
  const rows = [...new Set([...Array.from({ length: 60 }, (_, i) => 36 + i * 509 / 59), ...edges.left.map(e => e[0]), ...edges.right.map(e => e[0]), ...Array.from({ length: 34 }, (_, i) => 440 + i * 3.2)])].sort((a, b) => a - b);
  for (const face of [1, -1]) {
    const at = [], uv = [], index = [];
    rows.forEach((v, i) => { for (const e of [edges.left, edges.right]) { const u = between(e, v), [x, y] = loose(u, v); at.push(x, y, between(height, y) + (face > 0 ? .012 : 0)); uv.push((u - R[0]) / (R[2] - R[0]), 1 - (v - R[1]) / (R[3] - R[1])); } if (i) { const n = i * 2 - 2; index.push(...(face > 0 ? [n, n + 2, n + 1, n + 1, n + 2, n + 3] : [n, n + 1, n + 2, n + 1, n + 3, n + 2])); } });
    const strip = new BufferGeometry(); strip.setAttribute('position', new Float32BufferAttribute(at, 3)); strip.setAttribute('uv', new Float32BufferAttribute(uv, 2)); strip.setIndex(index); strip.computeVertexNormals();
    add(inside, strip, standard(face > 0 ? { map: ribbon, roughness: .4, metalness: .3 } : { color: 0x17191d, roughness: .5, metalness: .25 }));
  }
  for(const [x0,y0,x1,y1,center] of [[97,22,153,38,top],[90,543,140,568,bottom]]){
    add(inside,solid(box(x0,y0,x1,y1),loose,.07,.012),steel,0,0,.19);
    pins(inside,'J6501',...center,.19);
  }

  tag('mainCable');
  await pause();
  // ---- lower end: charging board, SIM reader, motor
  const reader = new Group();
  tune('displayFlex', reader);
  const down = (points, h, material, z = 0, bevel = .015) => add(reader, solid(points, lower, h, bevel), material, 0, 0, z);
  await pause();
  // MobileSentrix 107082120720, front of board cropped to 780 x 445.
  const border = [[0,288],[9,279],[91,279],[110,266],[110,202],[120,192],
    [164,192],[177,179],[177,55],[188,40],[427,40],[428,55],[436,65],
    [449,69],[462,64],[469,53],[469,40],[664,40],[682,32],[696,6],[765,6],
    [779,20],[779,110],[750,143],[750,348],[730,366],[730,386],[619,386],
    [600,405],[560,405],[545,372],[269,372],[246,407],[131,407],[112,390],[8,390],[0,370]];
  const eyes = [[61,333],[708,182]];
  const drill = (x,y) => Array.from({length:20},(_,i)=>[x+25*Math.cos(i*Math.PI/10),y+25*Math.sin(i*Math.PI/10)]);
  const L = [0,0,780,445];
  await pause();
  // user5/1: the side that faces the screen, 1250 px wide and seen from there. Both sides share two screw holes.
  const under = (x,y) => [708-(x-143)/1.519,182+(y-298)/1.536];
  const small = art([0,0,780,890],1,c=>{
    c.fillStyle='#19191d'; c.fillRect(0,0,780,890);
    c.save(); c.translate(0,445); c.translate(708+143/1.519,182-298/1.536); c.scale(-1/1.519,1/1.536);
    c.strokeStyle='#33343a'; c.lineWidth=5;
    for(let i=0;i<6;i++){ c.beginPath(); c.moveTo(610+i*22,150); c.lineTo(610+i*22,190+i*8); c.lineTo(470+i*16,300); c.lineTo(455+i*16,345); c.stroke(); c.beginPath(); c.moveTo(700,205+i*11); c.lineTo(790+i*8,300); c.lineTo(1000,318+i*4); c.stroke(); }
    c.strokeStyle='#c8a571'; c.lineWidth=22; c.beginPath(); c.arc(143,298,58,0,7); c.stroke(); c.beginPath(); c.arc(1126,530,60,-.2,1.5); c.stroke(); c.beginPath(); c.arc(1126,530,60,1.75,3); c.stroke();
    c.fillStyle='#c8a571'; c.beginPath(); c.arc(1020,484,24,0,7); c.fill(); c.fillRect(786,138,24,50); c.fillRect(924,138,22,54); c.fillRect(720,277,36,7);
    text(c,'94V-0',62,102,44,'#d8be91',600); text(c,'06-02',62,162,44,'#d8be91',600); text(c,'156',950,606,52,'#d9d2c0',600);
    for(const [x,y,n,m,q] of [[400,232,4,2,22],[832,150,4,2,21],[105,440,3,4,21],[164,460,2,3,21],[606,134,8,1,21],[660,158,2,1,21],[778,198,4,1,21]])
      for(let i=0;i<n;i++) for(let j=0;j<m;j++){ c.fillStyle='#8f7f5e'; c.fillRect(x+q*i,y+q*j,15,17); c.fillStyle='#dedbd0'; c.fillRect(x+q*i+4,y+q*j+4,7,8); }
    c.restore();
    c.lineWidth=3; c.strokeStyle='#383438';
    for(let i=0;i<5;i++){
      c.beginPath(); c.moveTo(270,55+i*11); c.lineTo(315,55+i*11);
      c.lineTo(337,77+i*11); c.lineTo(605,77+i*11); c.lineTo(700,22+i*11); c.stroke();
    }
    for(const [x,y] of eyes) {
      c.strokeStyle='#c8a571'; c.lineWidth=11; c.beginPath(); c.arc(x,y,36,.15,5.85); c.stroke();
    }
    for(const [x,y,n,m] of [[194,163,3,2],[140,341,6,4],[610,194,2,3],[611,264,5,4],[267,194,4,1],[308,78,1,7]]) {
      for(let i=0;i<n;i++) for(let j=0;j<m;j++){
        c.fillStyle='#786858'; c.fillRect(x+13*i,y+14*j,9,10);
        c.fillStyle='#dad7c9'; c.fillRect(x+13*i+2,y+14*j+1,5,5);
      }
    }
    text(c,'4–6',197,314,31,'#d8be91',600);
    text(c,'WCHMK40-5G',715,226,18,'#d8be91',600,Math.PI/2);
    text(c,'-CT2106C',689,241,19,'#d8be91',600,Math.PI/2);
  });
  const smallBoard = wrap(solid(border,port,.1,.005,eyes.map(p=>drill(...p))),port,L);
  { const {normal:n,uv}=smallBoard.attributes; for(let i=0;i<n.count;i++) uv.setY(i,(uv.getY(i)+(n.getZ(i)<-.5?0:1))/2); }
  add(inside,smallBoard,
    standard({map:small,roughness:.52,metalness:.3}));
  const block = (x,y,w,h,z,d,material) =>
    add(inside,new BoxGeometry(w*.36/109.7,h*.37/109.7,d),material,...port(x,y),z+d/2);
  await pause();
  // Recessed FPC connector with two rows of contacts and folded end stops.
  block(476,133,291,71,.1,.046,steel);
  block(476,133,268,59,.146,.027,black);
  for(const x of [341,612]){
    block(x,133,19,63,.145,.055,tin);
    for(const y of [107,159]) block(x===341?359:593,y,22,9,.173,.014,steel);
  }
  block(476,133,222,13,.173,.017,black);
  const subRow=socketRows.get('J6501');
  contacts('J6501',subRow[3]*pitch,subRow[4]*pitch,(x,y,w,h)=>{
    add(inside,new BoxGeometry(w,h,.014),gold,bottom[0]+x,bottom[1]+y,.179);
  });
  block(159,263,58,84,.1,.07,steel);
  block(159,263,42,66,.17,.027,tin);
  for(const y of [79,131]) {
    block(235,y,71,34,.1,.022,tin);
    block(239,y,55,21,.124,.023,gold).rotation.y=-.23;
  }
  for(const [x,y] of [[235,238],[235,361],[581,238],[581,361]]) {
    block(x,y,39,66,.1,.02,gold);
    add(inside,solid(box(x-15,y-27,x+15,y+27),port,.061,.018),tin,0,0,.12);
  }
  block(724,68,72,60,.1,.035,steel);
  add(inside,new CylinderGeometry(.082,.082,.04,18).rotateX(Math.PI/2),gold,...port(724,68),.152);

  await pause();
  // Stamped SIM cage and the tape over its spring contacts.
  // Hollow guide rails: leave a continuous path from the cap to the reader.
  down([[635,548],[649,535],[773,535],[792,552],[792,728],[636,728]],.009,black,.191,.002);
  down(box(636,549,651,728),.192,black,0,.004);
  down(box(777,552,792,728),.192,black,0,.004);
  down(box(651,537,777,551),.192,black,0,.004);
  down(box(645,545,784,722),.036,tin,.2,.007);
  down(box(657,550,776,661),.015,shell,.236,.003);
  for(let i=0;i<6;i++) {
    const x=655+i*23;
    down(box(x,666,x+9,680),.006,black,.237,.001);
    add(reader,new CylinderGeometry(.027,.027,.012,10).rotateX(Math.PI/2),black,...lower(x+4,692),.24);
    if(i%2) down(box(x-4,703,x+10,716),.008,steel,.237,.002);
  }
  for(const x of [641,786]) for(const y of [566,615,681])
    down(box(x-4,y-12,x+4,y+12),.06,steel,.192,.008);

  await pause();
  // Alioth assembly drawing, pp. 2 and 59. J6400 carries both UIMs and
  // MIPI DSI on a single 50-contact plug. The tray slides out of this part.
  const head = socketAt('J6400'), foot = lower(714,535);
  const flex = (x,y) => [head[0]+(x-75)*(foot[0]-head[0])/136,
    head[1]+(y-58)*(foot[1]-head[1])/420];
  const bounds = [50,50,232,481];
  const film = art(bounds,3,c=>{
    c.fillStyle='#11151d'; c.fillRect(50,50,182,431);
    c.strokeStyle='#232833'; c.lineWidth=.35;
    for(let i=0;i<14;i++){
      c.beginPath(); c.moveTo(60+2.2*i,70); c.lineTo(60+2.2*i,342-i*1.45);
      c.lineTo(196+i*2,463); c.stroke();
    }
    text(c,'3650K11M0A  >  FS2  •  L',69,181,13,'#c4c8d0',500,Math.PI/2);
    c.fillStyle='#343844'; c.fillRect(183,446,48,4);
  });
  const path = [[57,76],[93,76],[93,320],[95,326],[215,439],[227,457],
    [227,465],[195,465],[191,458],[161,445],[60,350],[56,341]];
  const tail = wrap(solid(path,flex,.03,.004),flex,bounds);
  await pause();
  // The reverse has unprinted black polyimide and a narrow exposed test pad.
  const {normal,uv} = tail.attributes;
  for(let i=0;i<normal.count;i++) if(normal.getZ(i)<-.99) uv.setXY(i,.04,.02);
  add(reader,tail,standard({map:film,roughness:.47,metalness:.21}),0,0,-.313);
  add(reader,solid(box(57,120,59,145),flex,.006,0),gold,0,0,-.319);
  await pause();
  // Fold up at each end of the battery bay. Extrude the side profile
  // across the width of the flex to keep the two bends continuous.
  const fold = (left,right,profile) => {
    const side = solid(profile,(y,z)=>[-z,flex(75,y)[1]],flex(right,0)[0]-flex(left,0)[0],0);
    add(reader,side.rotateY(Math.PI/2),black,flex(left,0)[0],0,0);
  };
  fold(57,93,[[76,-.313],[73,-.266],[71,.155],[68,.19],[61,.19],
    [61,.22],[69,.22],[72.3,.161],[74.4,-.256],[76,-.283]]);
  add(reader,solid(box(51,52,99,64),flex,.065,.009),steel,0,0,.186);
  pins(reader,'J6400',...head,.186);
  fold(195,227,[[465,-.313],[468,-.295],[473,-.048],[476,-.025],[482,-.025],
    [482,.005],[475,.005],[472,-.028],[467,-.267],[465,-.283]]);
  down([[639,549],[653,537],[773,537],[787,552],[787,701],[779,702],
    [779,721],[652,721],[652,706],[639,706]],.032,tin,-.032,.006);
  await pause();
  // OLED tail mates with the vertical receptacle alongside the SIM cage.
  down([[785,552],[812,552],[819,563],[851,563],[851,682],[785,682]],.063,black,.006,.006);
  down(box(813,569,845,675),.035,steel,.069,.004);
  down(box(817,573,841,671),.024,black,.104,.003);
  down(box(826,577,832,667),.01,black,.128,.001);
  for(let i=0;i<20;i++) for(const side of [-1,1])
    add(reader,new BoxGeometry(.046,.019,.009),gold,
      oledSocket[0]+side*.073,oledSocket[1]+(i-9.5)*.041,.132);

  tag('usbBoard');
  await pause();
  // vibration motor: steel can, black tape with a round code, two gold contacts
  { const [a, b] = lower(555, 559), m = new Group(); m.position.set(a, b, 0); inside.add(tune('motor', m));
    add(m, slab(.76, .745, .07, .32, .035, 4), steel, -.058, 0, .32); add(m, slab(.704, .68, .03, .008, .002, 1), matte({ color: 0x1a1d21, roughness: .8 }), -.054, 0, .328);
    printed(m, .4, .4, -.054, .02, .332, (c, W, H) => { c.beginPath(); c.arc(W / 2, H / 2, W / 2, 0, 7); c.clip(); c.fillStyle = '#c6c9cc'; c.fillRect(0, 0, W, H); for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) if (rnd() > .52) { c.fillStyle = '#4c5055'; c.fillRect(i * W / 16, j * H / 16, W / 16, H / 16); } });
    for (const x of [.12, .30]) { add(m, slab(.16, .2, .02, .04, .008, 2), gold, x, -.47, .12); add(m, new CylinderGeometry(.018, .018, .01, 12).rotateX(Math.PI / 2), black, x, -.47, .122); } }

  tag('motor');
  await pause();
  // ---- USB-C: a folded steel shell with its rubber seal, seen from both sides of the charging board
  { const [a, b] = lower(497, 714), u = new Group(); u.position.set(a, b, .16); u.name='usbPort'; u.userData.whole=true; inside.add(tune('usb', u));
    const oval = (w, h, hole) => { const s = new Shape(), k = h / 2, x = w / 2 - k; s.absarc(x, 0, k, -Math.PI / 2, Math.PI / 2); s.absarc(-x, 0, k, Math.PI / 2, Math.PI * 1.5); if (hole) { const p = new Path(), q = hole / 2, z = w / 2 - k; p.absarc(z, 0, q, -Math.PI / 2, Math.PI / 2); p.absarc(-z, 0, q, Math.PI / 2, Math.PI * 1.5); s.holes.push(p); } return s; };
    const along = (shape, L) => new ExtrudeGeometry(shape, { depth: L, bevelEnabled: false, curveSegments: 16 }).rotateX(Math.PI / 2);
    add(u, along(oval(.92, .34, .26), .54), steel, 0, .3, 0); add(u, along(oval(1.02, .39, .34), .34), black, 0, -.237, 0); add(u, new BoxGeometry(.62, .5, .06), matte({ color: 0x0d0e10 }), 0, -.1, 0); for (let i = 0; i < 8; i++) add(u, new BoxGeometry(.03, .16, .066), gold, -.24 + i * .069, -.27, 0);
    add(u,new BoxGeometry(.79,.19,.024),tin,0,.19,.176);
    add(u,new BoxGeometry(.83,.018,.011),steel,0,.09,.188);
    for(let i=0;i<5;i++) add(u,new CylinderGeometry(.018,.018,.009,10).rotateX(Math.PI/2),steel,(i-2)*.065,.195,.189);
    for(const x of [-.505,.505]) for(const y of [.2,-.12]) add(u,new BoxGeometry(.13,.10,.03),steel,x,y,-.05);
    // The side that faces the screen: the folded shell with its clips, one row of soldered pins, three contact springs.
    const low=(x,y,w,h,up,d,m)=>block(...under(x,y),w/1.519,h/1.536,-up-d,d,m), shine=standard({color:0xc9c8c4,roughness:.36,metalness:.95,roughnessMap:brushed,studio:.6});
    low(610,430,385,62,0,.075,shine); low(605,575,415,130,0,.085,shine); low(605,484,390,60,0,.05,shine);
    for(const x of [470,545,602,658,735]) low(x,484,x===470||x===735?40:26,x===470||x===735?22:50,.05,.006,black);
    for(let i=0;i<13;i++) low(436+i*27.5,376,15,44,0,.03,i%3===1?tin:gold); low(600,376,350,12,.03,.012,black);
    for(const [x,y] of [[338,386],[866,386],[334,570],[862,570]]) { low(x,y,56,100,0,.022,tin); low(x+(x<600?36:-36),y-4,64,56,.022,.045,shine); }
    for(const [x,y] of [[448,436],[510,436],[580,436],[638,436],[702,436],[768,434]]) add(inside,new CylinderGeometry(.016,.016,.008,12).rotateX(Math.PI/2),steel,...port(...under(x,y)),-.079);
    for(const [x,y] of [[486,540],[540,540],[662,540],[722,540],[490,608],[540,608],[662,608],[722,608]]) add(inside,new CylinderGeometry(.016,.016,.008,12).rotateX(Math.PI/2),steel,...port(...under(x,y)),-.089);
    for(const [x,y,t] of [[246,130,1],[382,130,-1],[898,274,-1]]) { low(x,y,104,50,0,.02,tin); low(x-t*22,y,56,40,.02,.028,tin); low(x+t*24,y,44,28,.02,.05,gold); }
    for(const [x,y] of [[719,181],[754,181],[710,224],[746,224]]) low(x,y,29,30,0,.02,tin);
    for(const [x,y] of [[409,188],[409,210],[166,427],[182,411]]) low(x,y,14,12,0,.018,tin);
  }
  tag('usbBoard');
  await pause();
  // The small antenna board at the lower left, drawn beside the motherboard on the same page.
  let onAntenna; const farSide = (x,y) => onAntenna(595.275-x,y+1.931);
  { const [ax,ay]=lower(132,617), [cx,cy]=[116.55,372.65], small=onAntenna=(x,y)=>[ax+(x-cx)*pitch,ay-(y-cy)*pitch], holes=[[112.16,316.68],[122.69,422.52]];
    add(seat,solid(antennaBoard[0],small,.1,.006,holes.map(([x,y])=>bore(x,y,6.1))),standard({color:0x1b1d20,roughness:.55,metalness:.25}));
    for(const [x,y] of holes){ add(seat,new TorusGeometry(.083,.012,8,28),steel,...small(x,y),.1); add(seat,new CylinderGeometry(.05,.05,.02,20).rotateX(Math.PI/2),black,...small(x,y),.07); }
    populate(seat,antenna,small,1,.1);
    // the side facing the screen, from the other page of the drawing
    populate(seat,antennaBack,farSide,-1,0);
  }
  tag('antennaBoard');
  await pause();
  // The white coax stays on the charging board. The black wire below
  // is tethered to the loudspeaker and bows out as the cover lifts.
  const white = [port(724,68),lower(613,585),lower(622,540),lower(660,516),lower(800,512),
    lower(866,505),lower(874,470),[3.5,-4],[3.5,0],[3.5,2.6],[3.47,3.4],
    [3.36,3.98],socketAt('J0300')];
  const line = new CatmullRomCurve3(white.map(([x,y])=>new Vector3(x,y,.19)));
  add(inside,new TubeGeometry(line,120,.033,8),standard({color:0xe9eaec,roughness:.45,metalness:.05}));
  const jack = socketAt('J0301');
  await pause();
  // Folded metal plugs on the round sockets: J0300 takes the white cable, J0301 the black one.
  const heading=([x,y],[u,v])=>Math.atan2(u-x,y-v);
  const blackGuide=[3.2,3.52];
  for(const [p,next] of [[white[0],white[1]],[white.at(-1),white.at(-2)],[jack,blackGuide]]) {
    const turn=heading(p,next);
    const plug=new Group(); if (p === jack) plug.userData.part = 'coaxBlack'; plug.position.set(...p,.17); plug.rotation.z=turn; inside.add(plug);
    add(plug,new CylinderGeometry(.092,.092,.05,24).rotateX(Math.PI/2),leaf,0,0,.03);
    add(plug,new BoxGeometry(.13,.15,.045),leaf,0,-.11,.03); add(plug,new BoxGeometry(.1,.08,.06),leaf,0,-.215,.03);
  }

  tag('coax');
  await pause();
  // Fingerprint and power key flex. It plugs into the top of the board below the ultrawide camera
  // (J6102), drops over the board's edge and runs down beside the battery to the key.
  { const [px, py] = socketAt('J6102'), g = tune('keyFlex', new Group()), at = (x, y) => [x, y]; inside.add(g);
    const cap=new Group(); cap.position.z=.042; g.add(cap);
    const amber = physical({ map: flexTile, roughness: .4, metalness: .25, clearcoat: .6, side: DoubleSide }), pale = standard({ color: 0xf0d9a8, roughness: .5 });
    // stiffener plate over the plug, with its four small lugs
    const plate = [[-.25, .13], [-.21, .13], [-.19, .155], [.19, .155], [.21, .13], [.25, .13], [.25, .08], [.235, .06], [.235, -.06], [.25, -.08], [.25, -.13], [.21, -.13], [.19, -.155], [-.19, -.155], [-.21, -.13], [-.25, -.13], [-.25, -.08], [-.235, -.06], [-.235, .06], [-.25, .08]].map(([x, y]) => [px + x, py + y]);
    add(cap, solid(plate, at, .04, .008), standard({ color: 0xa79f8e, roughness: .56, metalness: .75, bumpMap: grain, bumpScale: .25, studio: .5 }), 0, 0, .17);
    // Under it the flex and the plug, from user3/26: two rows of five gold contacts around a slot, with their solder tails outside.
    add(cap, solid(plate, at, .012, .003), amber, 0, 0, .158);
    const part = (x, y, w, h, z, d, m) => add(cap, solid(box(px + x - w / 2, py + y - h / 2, px + x + w / 2, py + y + h / 2), at, d, .002), m, 0, 0, z);
    for (const y of [-.062, .062]) part(0, y, .3, .036, .118, .04, black);
    for (const x of [-.155, .155]) part(x, 0, .05, .175, .112, .046, black);
    part(0, 0, .3, .1, .143, .015, standard({ color: 0x08090b, roughness: .7 }));
    contacts('J6102',.456,.256,(x,y,w,h)=>{
      part(x,y,w,h,.1145,.03,gold);
      part(x,Math.sign(y)*.102,.017,.034,.15,.008,tin);
    });
    // the tail, seen from the side: level at the plug, then down past the board's edge
    const x0 = px + .02, x1 = px + .17, side = [[py - .13, .214], [py - .2, .208], [py - .25, .184], [py - .29, .14], [py - .31, .09], [py - .33, .055], [py - .37, .045]];
    const tail = new PlaneGeometry(1, 1, 1, side.length - 1), p = tail.attributes.position;
    side.forEach(([y, z], i) => { p.setXYZ(i * 2, x0, y, z); p.setXYZ(i * 2 + 1, x1, y, z); }); tail.computeVertexNormals(); add(g, tail, amber);
    const top = py - .34, low = top - .13, left = -3.43, right = -3.3;
    add(g, solid([[x1, top], [x1, low], [right, low], [right, 1.98], [right - .07, 1.9], [right - .07, 1.62], [-3.62, 1.62], [-3.62, .28], [-3.7, .28], [-3.7, 1.74], [left - .07, 1.74], [left - .07, 1.94], [left, 2.02], [left, top]], at, .016, .003), amber, 0, 0, .035);
    add(g, solid(box(-3.1, low + .035, -2.72, top - .035), at, .006, .001), pale, 0, 0, .05); add(g, solid(box(left + .03, 2.2, right - .03, 2.6), at, .006, .001), pale, 0, 0, .05); }
  tag('powerCable');
  await pause();
  // Volume flex, glued to the frame. The board lies over its gold pads and touches them with springs (J6101).
  { const edge = -3.52, V = (x, y) => [edge + (480 - y) / 243 * (x > 440 ? .135 : .5), 3.4 - (x - 332) / 243];
    const vol = standard({ color: 0x2c2f34, roughness: .5, metalness: .25 });
    add(seat, solid([[109, 213], [173, 213], [178, 150], [240, 150], [248, 122], [380.6, 122], [396.4, 324], [445, 122], [470, 122], [488, 140], [490, 186], [690, 190], [706, 206], [706, 440], [690, 466], [606, 468], [596, 498], [462, 498], [430, 496], [424, 474], [236, 474], [226, 504], [84, 504], [82, 446], [430, 440], [654, 438], [656, 242], [450, 240], [445, 172], [380.6, 339], [368.5, 172], [278, 170], [304, 213], [304, 326], [109, 326]], V, .02, .004), vol, 0, 0, .092);
    // Three lands beneath the four spring tips, with a shared upper land.
    const [vx,vy]=socketAt('J6101');
    add(seat,new BoxGeometry(.188,.082,.008),gold,vx,vy+.17,.116);
    for(const side of [-1,1]) add(seat,new BoxGeometry(.08,.082,.008),gold,vx+side*.061,vy-.17,.116);
    for (const x of [150, 515]) { add(seat, solid(box(x - 52, 458, x + 52, 502), V, .03, .004), tin, 0, 0, .112); add(seat, new CylinderGeometry(.05, .05, .03, 20).rotateX(Math.PI / 2), black, ...V(x, 480), .147); }
}

  tag('volumeCable');
  await pause();
  // SIM tray, sliding out at the lower edge
  // Two nano-SIM cards back to back: a black frame with a steel plate in the middle, so each side has a bed of 8.8 x 12.3 mm.
  // Measured from photos of both sides. SIM1 is marked "Face To Screen"; the group's far side is the one towards the screen.
  const tray = new Group(); { const [a, b] = lower(714, 640); tray.position.set(a, b, .07); inside.add(tune('tray', tray)); }
  const rearSide = (x, y) => [(x - 360) / 405, (290 - y) / 405], screenSide = (x, y) => [(895 - x) / 405, (290 - y) / 405], sheetArea = [30, 20, 1220, 780];
  const bed = (x0, x1) => [[x0 + 14, 66], [x1 - 14, 66], [x1, 80], [x1, 538], [x1 - 12, 553], [x0 + 62, 553], [x0, 492], [x0, 80]];
  const cards = canvasTexture(1904, 1216, c => {
    c.scale(1.6, 1.6); c.translate(-30, -20); c.fillStyle = '#1a1b1e'; c.fillRect(30, 20, 1190, 760);
    for (let i = 0; i < 5000; i++) { c.fillStyle = i % 2 ? '#ffffff0a' : '#00000022'; c.fillRect(30 + rnd() * 1190, 20 + rnd() * 760, 1.6, 1.6); }
    for (const x of [184, 718]) { c.save(); c.beginPath(); bed(x + 3, x + 354).forEach(([a, b], n) => n ? c.lineTo(a, b - (b > 500 ? 3 : -3)) : c.moveTo(a, b + 3)); c.closePath(); c.clip(); c.fillStyle = '#c4c3be'; c.fillRect(x - 9, 55, 375, 510); for (let i = 0; i < 1400; i++) { c.fillStyle = i % 2 ? '#ffffff2e' : '#5a58521f'; c.fillRect(x + rnd() * 330, 55 + rnd() * 510, 12 + rnd() * 40, .8); } c.restore(); }
    const say = (t, x, y, size, ink, weight = 700) => { c.save(); c.translate(x, y); c.rotate(Math.PI); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `${weight} ${size}px "Segoe UI", Roboto, sans-serif`; c.lineWidth = 2; c.strokeStyle = ink; c.strokeText(t, 0, 0); c.restore(); };
    say('SIM2', 362, 292, 66, '#8f8a80'); say('SIM1', 896, 288, 66, '#8f8a80'); say('Face To Screen', 902, 497, 33, '#8f8a80', 600);
    c.strokeStyle = '#33353a'; c.lineWidth = 3; c.beginPath(); c.roundRect(224, 612, 278, 44, 16); c.stroke(); say('K11 J2-6', 363, 635, 30, '#4a4c52', 600); say('\u6b64\u9762\u671d\u5c4f', 897, 624, 40, '#4a4c52', 600);
  });
  const shape = [[180, 36], [545, 36], [558, 45], [573, 90], [573, 240], [558, 256], [558, 325], [573, 365], [573, 602], [592, 604], [592, 678], [575, 680], [575, 732], [147, 732], [147, 680], [133, 678], [133, 604], [147, 602], [147, 365], [162, 325], [162, 256], [147, 240], [147, 90], [165, 45]];
  const windows2 = [[227, 494, 133, 233], [228, 494, 350, 468]].map(([a, b, y0, y1]) => [[b - 16, y0 + 16, -.5], [b - 16, y1 - 16, 0], [a + 16, y1 - 16, .5], [a + 16, y0 + 16, 1]].flatMap(([x, y, t]) => Array.from({ length: 6 }, (_, n) => [x + 16 * Math.cos((t + n / 10) * Math.PI), y + 16 * Math.sin((t + n / 10) * Math.PI)])));
  const plastic2 = standard({ map: cards, roughness: .55, metalness: .1, bumpMap: grain, bumpScale: .5 }), steelBed = standard({ map: cards, roughness: .4, metalness: .85, roughnessMap: brushed, studio: .55 });
  const flip = pts => pts.map(([x, y]) => [1255 - x, y]);   // the same point, seen from the other side
  add(tray, wrap(solid(shape, rearSide, .064, .006, [bed(184, 541)]), rearSide, sheetArea), plastic2, 0, 0, .056);
  add(tray, wrap(solid(flip(shape), screenSide, .064, .006, [bed(718, 1075)]), screenSide, sheetArea), plastic2, 0, 0, -.02);
  add(tray, wrap(solid(box(182, 62, 543, 556), rearSide, .006, .001, windows2), rearSide, sheetArea), steelBed, 0, 0, .05);
  add(tray, wrap(solid(box(716, 62, 1077, 556), screenSide, .006, .001, windows2.map(flip)), screenSide, sheetArea), steelBed, 0, 0, .044);
  await pause();
  // the spring that holds each card, the seal and the cap with the eject hole
  for (const [m, x, z] of [[rearSide, 363, .1155], [screenSide, 897, -.0235]]) { add(tray, solid([[x - 85, 580], [x - 26, 578], [x - 12, 566], [x + 12, 566], [x + 26, 578], [x + 85, 580], [x + 85, 592], [x - 85, 592]], m, .008, .002), steel, 0, 0, z); add(tray, solid([[x - 20, 540], [x + 20, 540], [x + 26, 556], [x - 26, 556]], m, .03, .004), black, 0, 0, z > 0 ? .062 : .008); }
  const seal = standard({ color: 0xb3262c, roughness: .5 }); add(tray, solid(box(140, 682, 598, 712), rearSide, .18, .03), seal, 0, 0, -.04); add(tray, new CylinderGeometry(.03, .03, .012, 18).rotateX(Math.PI / 2), seal, ...screenSide(790, 674), -.024);
  const capMat = standard({ color: 0x34353a, roughness: .36, metalness: 1, envMapIntensity: .9, studio: .8 }); const cap = new Group(); cap.name = 'simCap'; cap.position.z = .05; add(cap, solid(Array.from({ length: 34 }, (_, i) => { const e = i < 17 ? 1 : -1, w = (i % 17 / 16 - .5) * Math.PI; return [e * (.608 + .121 * Math.cos(w)), e * .118 * Math.sin(w)]; }), (x, y) => [x, y], .136, .004).rotateX(Math.PI / 2), capMat, rearSide(331, 0)[0], rearSide(0, 777)[1] + .068, 0);
  add(cap, new CylinderGeometry(.04, .04, .012, 24), standard({ color: 0x020203, roughness: 1, metalness: 0 }), rearSide(85, 0)[0], rearSide(0, 777)[1] - .064, 0);
  await batchSlowly(pause, tray, [steel, black, seal, plastic2, steelBed]); tray.add(cap);

  tag('simTray');
  await pause();
  // ---- plastic cover with antennas and NFC coil
  const C = [125, 110, 895, 640];
  const fasteners = [[156,173],[432,184],[736,147],[863,193],[177,320],
    [340,356,jade],[587,259,jade],[865,371],[164,605],[458,607],[831,613]];
  const plastic = art(C, 2, c => {
    c.fillStyle = '#23262d'; c.fillRect(125, 110, 770, 530);
    const pad = '#b9b2a4', shape = p => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fill(); };
    c.fillStyle = pad; shape([[358, 138], [480, 140], [480, 232], [456, 232], [450, 208], [392, 204], [386, 230], [386, 330], [368, 338], [368, 405], [358, 405]]); shape([[795, 140], [842, 140], [866, 172], [866, 222], [852, 236], [852, 282], [842, 282], [842, 230], [830, 226], [838, 372], [782, 372], [782, 232], [795, 228]]); shape([[788, 382], [866, 382], [866, 396], [852, 402], [852, 538], [788, 538], [788, 510], [820, 510], [820, 420], [836, 414], [836, 402], [788, 398]]);
    // NFC carrier and pressed recesses from user2/14 and h2725388.
    const bevel = (x,y,w,h,r,fill,edge) => {
      c.beginPath(); c.roundRect(x,y,w,h,r); c.fillStyle=fill; c.fill();
      c.lineWidth=2; c.strokeStyle=edge; c.stroke();
    };
    bevel(490,146,262,477,15,'#191c22','#0e0f12');
    bevel(526,221,176,369,[8,8,50,24],'#0b0d11','#34373d');
    bevel(530,245,168,340,[6,6,46,22],'#292d34','#3f434b');
    bevel(598,250,61,24,3,'#1a1d23','#353a42');
    bevel(602,247,53,21,3,'#272b31','#16181b');
    for (const [x,y] of [[564,324],[665,324],[614,356],[564,424],[665,424],[652,474],
      [614,490],[564,524],[665,524],[692,356],[692,422],[692,490],[570,559],[609,559],[648,557]]) {
      bevel(x-5,y-5,10,11,5,'#101217','#3b3f45');
      c.fillStyle='#25282d'; c.fillRect(x-3,y,6,4);
    }
    for(let i=0;i<4;i++) bevel(371,503+i*15,97,6,2,'#1f2227','#292c31');
    text(c,'DM F0595 DG A 2021 10',513,208,17.5,'#e9ecef',500);
    text(c,'K11A0X5',582,382,13,'#a9b0ba',600); text(c,'1105',582,398,13,'#a9b0ba',600);
    qr(c,580,412,56,17,'#9aa1ab');
    for (const [x,y] of fasteners) bevel(x-18,y-18,36,36,18,'#0c0d10','#595a5b');
    for (const [x,y] of [[176,451],[271,608],[394,150],[821,154],[721,597],[796,350]])
      bevel(x-6,y-6,12,12,6,'#0d0f12','#383a3d');
    c.fillStyle = '#aeb1b5'; for (const [x, y] of [[465, 368], [445, 441], [395, 484], [434, 540], [384, 580], [766, 358], [766, 414], [766, 470], [766, 526], [832, 578]]) c.fillRect(x - 6, y - 7, 12, 14);
    c.fillStyle = '#9c9c98'; shape([[178, 578], [226, 576], [232, 584], [262, 584], [268, 562], [350, 562], [350, 622], [240, 618], [178, 606]]);
    c.strokeStyle = '#1b1d22'; c.lineWidth = 2; c.beginPath(); c.moveTo(353, 230); c.lineTo(353, 620); c.stroke();
  });
  const holes = [
    [[199,181],[351,181],[351,338],[293,338],[293,423],[272,445],[208,445],[208,436],
      [181,436],[181,347],[189,347],[189,332],[199,332]],
    [[218,459],[326,459],[326,478],[339,478],[339,549],[322,549],[322,569],[220,569],
      [220,548],[205,548],[205,478],[218,478]]
  ];
  add(cover, wrap(solid([[150, 140], [360, 138], [450, 118], [552, 118], [552, 146], [700, 146], [716, 128], [800, 134], [858, 142], [888, 190], [888, 600], [862, 628], [460, 628], [366, 622], [150, 622], [136, 600], [136, 180]], lid, .12, .015, holes), lid, C), standard({ map: plastic, roughness: .56, metalness: .15, bumpMap: grain, bumpScale: .6 }), 0, 0, 0);
  tag('cover');
  await pause();
  // Metal microphone contact and the flash carrier with its separate sensor.
  add(cover,solid([[294,350],[312,346],[344,350],[344,418],[294,418]],lid,.055,.009),leaf,0,0,.12).userData.part = 'micContact';
  add(cover,new CylinderGeometry(.06,.06,.022,24).rotateX(Math.PI/2),leaf,...optics.mic,.174).userData.part = 'micContact';
  add(cover,new CylinderGeometry(.035,.035,.025,24).rotateX(Math.PI/2),barrel,...optics.mic,.177).userData.part = 'micContact';
  add(cover,solid(box(388,205,444,320),lid,.045,.011),steel,0,0,.12);
  add(cover,solid(box(396,213,436,273),lid,.024,.006),tin,0,0,.165);
  add(cover,solid(box(398,277,434,311),lid,.035,.006),black,0,0,.165);
  for (let i=0;i<4;i++) for(const y of [279,304])
    add(cover,solid(box(402+8*i,y,406+8*i,y+7),lid,.01,0),gold,0,0,.2);
  add(cover,solid(box(408,287,424,302),lid,.012,.002),copper,0,0,.2);
  add(cover,new CircleGeometry(.12,24),new MeshBasicMaterial({color:0xf5c873}),...optics.flash,.192);
  tag('flash');
  screws(cover,fasteners,lid,.15,.102,.31);

  await pause();
  // Reverse of the antenna cover. The flash and microphone share a flex,
  // disconnected from the socket beside the bottom camera in the open view.
  const underCap = (points,material,z,depth) =>
    add(cover,solid(points,lid,depth,.003),material,0,0,z);
  underCap(box(351,151,857,613),black,-.015,.014);
  await pause();
  // Traced from a photo of the inside, which shows it turned a quarter and mirrored.
  { const q = (px, py) => [136 + (py - 62) * 1.0027, 181 + (px - 805)], cap = (points, m, z, d) => underCap(points.map(([a, b]) => q(a, b)), m, z, d), bx = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]];
    const foam = standard({ color: 0x25262a, roughness: 1, metalness: 0, bumpMap: grain, bumpScale: 1.4 }), film = standard({ color: 0x4b4e54, roughness: .42, metalness: .1 });
    // ribbed aluminium plate behind the coil
    cap([[890, 452], [940, 452], [940, 426], [974, 426], [974, 412], [1098, 412], [1098, 306], [1122, 306], [1122, 402], [1150, 412], [1185, 412], [1185, 628], [888, 628], [888, 532], [902, 522], [908, 510], [902, 496], [890, 488]], steel, -.03, .014);
    for (const [x, a, b] of [[922, 462, 612], [955, 436, 610], [990, 424, 606], [1022, 420, 622], [1052, 420, 622], [1088, 420, 622], [1120, 420, 622], [1160, 420, 622]]) cap(bx(x - 4, a, x + 4, b), tin, -.037, .009);
    for (const [a, b, c, d] of [[975, 445, 1007, 466], [1073, 446, 1106, 468], [1070, 570, 1104, 594], [970, 607, 1002, 628]]) cap(bx(a, b, c, d), black, -.04, .012);
    tag('cover');
    // carrier of the flash and the microphone, and their folded flex with its plug
    cap(bx(837, 305, 938, 368), tin, -.046, .014);
    for (const [x, y] of [[851, 318], [886, 353]]) cap(bx(x - 6, y - 6, x + 6, y + 6), black, -.05, .006);
    const [jx,jy]=socketAt('J6200');
    const tabX=805+92+(8.092-jy)*110-181, tabY=62+(506.2+jx*110-136)/1.0027;
    const way = new CatmullRomCurve3([[930, 323], [1000, 325], [1085, 326], [1114, 334], [1118, 350], [1092, 363], [1010, 363], [976, 373], [976, 391], [1010, 400], [1120, 400], [1158, 396], [1171, 372], [tabX, tabY+45], [tabX, tabY+12]].map(([a, b]) => new Vector3(a, b, 0))), left = [], right = [], n = 90, a = new Vector3(), t = new Vector3();
    for (let i = 0; i <= n; i++) { way.getPoint(i / n, a); way.getTangent(i / n, t); left.push([a.x - t.y * 10, a.y + t.x * 10]); right.push([a.x + t.y * 10, a.y - t.x * 10]); }
    for (let i = 0; i < n; i += 15) cap([...left.slice(i, i + 16), ...right.slice(i, i + 16).reverse()], film, -.05 - i * .00008, .006);
    add(cover,new BoxGeometry(.282,.49,.084),shell,jx,jy,-.088);
    pins(cover,'J6200',jx,jy,-.13);
    tag('flash');
    // Two spring lands on the rear of the NFC carrier.
    for(const ref of ['J2200','J2201']){
      const center=socketAt(ref);
      add(cover,new BoxGeometry(.256,.165,.153),shell,...center,-.0765);
      add(cover,new BoxGeometry(.23,.14,.009),gold,...center,-.1575);
    }
    for (const b of [[740, 385, 828, 466], [858, 376, 896, 466], [1090, 104, 1194, 129], [1197, 142, 1236, 370], [1128, 290, 1150, 318]]) cap(bx(...b), foam, -.05, .036);
    cap(bx(1170, 645, 1194, 738), standard({ color: 0x8d8a83, roughness: 1 }), -.034, .02);
    cap([[767, 470], [840, 470], [840, 528], [856, 534], [856, 584], [840, 590], [840, 628], [796, 628], [772, 616], [765, 598]], black, -.03, .016);
    for (const b of [[865, 547, 882, 572], [895, 768, 912, 790]]) cap(bx(...b), gold, -.036, .02);
    cap(bx(889, 668, 928, 800), shell, -.026, .012);
    for (const x of [1027, 1049, 1070]) cap(bx(x - 7, 750, x + 7, 803), tin, -.024, .01);
    for (const b of [[785, 288, 820, 305], [766, 320, 812, 334], [786, 722, 806, 754], [836, 770, 884, 790]]) cap(bx(...b), tin, -.024, .01); }

  tag('cover');
  await pause();
  // ---- loudspeaker module
  const hinge = new Group(), woofer = new Group(), cy = speak(452,424)[1];
  woofer.position.y = -cy;
  hinge.add(tune('speaker', woofer));
  const M = [118, 325, 795, 520];
  const speaker = art(M, 2, c => {
    c.fillStyle = '#1b1d21'; c.fillRect(118, 325, 677, 195); c.fillStyle = '#8f8e88'; c.beginPath(); [[196, 336], [440, 334], [440, 374], [360, 380], [360, 464], [326, 474], [192, 472]].forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.fill();
    c.fillStyle = '#b9b2a4'; c.beginPath(); [[138, 450], [168, 452], [174, 478], [350, 482], [356, 498], [350, 512], [176, 510], [150, 500], [140, 480]].forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.fill();
    for(const [x,y,r] of [[136,358,17],[428,350,17],[738,350,17],[148,490,17],[342,502,17],[738,498,17],[550,455,14],[732,394,7],[730,434,11]]) {
      c.fillStyle='#101115'; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
      c.strokeStyle='#46474c'; c.lineWidth=2; c.stroke();
    }
    c.fillStyle = '#e4e6e8'; c.beginPath(); c.roundRect(586, 360, 112, 54, 4); c.fill(); qr(c, 592, 368, 38, 17, '#15171b'); qr(c, 496, 364, 38, 13, '#7d828b'); text(c, 'AAC 2108', 468, 424, 12, '#a2a4aa', 500);
    text(c,'IMEI1',638,378,10,'#212226'); text(c,'•••••••',638,391,9,'#212226'); text(c,'•••••••',638,403,9,'#212226');
  });
  add(woofer, wrap(solid([[124, 336], [440, 330], [750, 330], [772, 350], [780, 420], [772, 500], [740, 512], [150, 512], [128, 480]], speak, .044, .009), speak, M), standard({ map: speaker, roughness: .5, metalness: .15, bumpMap: grain, bumpScale: .6 }), 0, 0, .206);
  add(woofer, wrap(solid([[226, 312], [376, 312], [370, 316], [360, 440], [330, 470], [215, 468], [192, 440], [192, 350]], speak, .02, .004), speak, [190, 188, 408, 472]), sheet, 0, 0, .26);
  await pause();
  // Keep the graphite tail attached to the top edge as the module lifts.
  const flap = new Group(), seam = speak(226, 314)[1]; flap.position.set(0, seam, .27); woofer.add(flap);
  add(flap, wrap(solid([[229, 190], [393, 190], [393, 314], [229, 314]], speak, .02, .004), speak, [190, 188, 408, 472]), sheet, 0, -seam, -.01);
  screws(woofer,[[136,358],[428,350],[738,350],[148,490],
    [342,502],[550,455,nickel],[738,498]],speak,.27,.115,.46);
  await pause();
  // Shallow roof over the SIM cage, USB shell, flex and motor. Only
  // the acoustic cavity and the spring pedestal extend down to the PCB.
  const underSpeaker = (points,material,z,depth) =>
    add(woofer,solid(points,speak,depth,.003),material,0,0,z+.256);
  underSpeaker([[131,347],[746,341],[768,362],[769,490],[741,504],[155,504],[137,481]],black,-.066,.015);
  underSpeaker([[171,349],[379,349],[394,374],[408,374],[408,461],[359,461],
    [333,489],[187,489],[172,467]],tin,-.089,.024);
  underSpeaker(box(701,369,738,471),steel,-.086,.02);
  const speakerPads=[79,131].map(y=>port(239,y));
  for(const [x,y] of speakerPads){
    add(woofer,new BoxGeometry(.32,.133,.246),black,x,y,.055);
    add(woofer,new BoxGeometry(.36,.136,.035),gold,x,y,-.085);
  }   // they press on the two springs of the charging board


  await pause();
  // On the underside the metal can sits on the left and a
  // narrow acoustic gasket borders the right-hand screw bosses.
  add(woofer,solid(box(177,355,332,480),speak,.24,.018),steel,0,0,-.082);
  underSpeaker(box(250,350,319,376),tin,-.347,.009);
  underSpeaker(box(446,366,689,482),shell,-.08,.016);
  underSpeaker(box(703,374,737,466),tin,-.095,.011);
  for(const [x,y] of [[146,358],[428,350],[738,350],[148,490],[342,497],[738,489],[550,455]]) {
    add(woofer,new CylinderGeometry(.139,.139,.041,16).rotateX(Math.PI/2),steel,...speak(x,y),.17);
    add(woofer,new CylinderGeometry(.089,.089,.042,16).rotateX(Math.PI/2),black,...speak(x,y),.165);
  }
  const mark = add(woofer,new PlaneGeometry(.64,.24),standard({map:canvasTexture(128,48,c=>{
    c.fillStyle='#202229'; c.fillRect(0,0,128,48);
    text(c,'h K8',23,39,40,'#cdcaba',600);
  })}),...speak(613,378),.203);
  mark.rotation.y=Math.PI;

  await pause();
  // Reuse one mesh throughout the motion. Its centreline is expressed
  // in board coordinates, even when the cover fans out less on mobile.
  // Strain relief at the speaker edge. The cable follows this ferrule
  // directly, without dropping into a loop behind the glass.
  const [wireX,wireY]=speak(755,343);
  add(woofer,new BoxGeometry(.115,.146,.116),shell,wireX,wireY,.126);
  add(woofer,new CylinderGeometry(.049,.049,.083,12),tin,wireX,wireY+.074,.126);
  const start = new Vector3(...jack,.19), end = new Vector3();
  const route = new CatmullRomCurve3([start,new Vector3(...blackGuide,.19),
    new Vector3(),new Vector3(),new Vector3(),new Vector3(),end]);
  const segments = 48, sides = 6, cableMesh = new PlaneGeometry(1,1,sides,segments);
  const wire = add(inside,cableMesh,standard({color:0x2a2e36,roughness:.42}));
  wire.frustumCulled = false; wire.userData.part = 'coaxBlack';
  const pos = cableMesh.attributes.position, norms = cableMesh.attributes.normal;
  const center = new Vector3(), tangent = new Vector3(), radial = new Vector3();
  const u = new Vector3(), v = new Vector3();
  let previousX, previousY, previousZ, previousK;
  function poseSpeaker(k) {
    const dx = inside.position.x-cover.position.x;
    const dy = cover.position.y-inside.position.y;
    const dz = (inside.position.z-cover.position.z)/inside.scale.z;
    if(previousK===k && previousX===dx && previousY===dy && previousZ===dz) return;
    previousY=dy; previousZ=dz;
    previousX=dx; previousK=k;
    // Lift along the cover normal without turning the lower assembly over.
    hinge.position.set(0,cy,.25+.19*k-.33*(1-k));
    hinge.updateMatrix();
    end.set(wireX,wireY-cy+.101,.126).applyMatrix4(hinge.matrix);
    end.x+=dx;
    end.y+=dy;
    end.z+=dz;
    const p=route.points, bow=.12*k;
    p[2].set(3.57+.12*dx,3.0,.267+.12*(end.z-.376));
    p[3].set(3.59+.55*dx+bow,.5*(end.y+3),.267+.55*(end.z-.376));
    p[4].set(end.x+.30*(1-k)-.6*k,end.y+.94,end.z-.109*(1-k)-.09*k);
    p[5].set(end.x+.26*(1-k)-.12*k,end.y+.32,end.z-.058*(1-k));
    for(let i=0;i<=segments;i++) {
      route.getPoint(i/segments,center);
      route.getTangent(i/segments,tangent);
      u.set(tangent.y,-tangent.x,0).normalize();
      v.crossVectors(u,tangent);
      for(let j=0;j<=sides;j++) {
        const a=2*Math.PI*j/sides, index=i*(sides+1)+j;
        radial.copy(u).multiplyScalar(Math.cos(a)).addScaledVector(v,Math.sin(a));
        norms.setXYZ(index,radial.x,radial.y,radial.z);
        radial.multiplyScalar(.032).add(center);
        pos.setXYZ(index,radial.x,radial.y,radial.z);
      }
    }
    pos.needsUpdate = norms.needsUpdate = true;
  }
  poseSpeaker(0);

  tag('speaker'); reader.userData.part = 'displayCable'; hinge.userData.part = 'speaker';
  await batchSlowly(pause, inside, [steel,tin,gold,black,shell,barrel,lensGlass,copper], tray);
  await batchSlowly(pause, inside.getObjectByName('usbPort'), [steel,tin,gold,black]);   // on its own: hidden behind the mouth while the phone is closed
  await batchSlowly(pause, reader,[steel,tin,gold,black,shell]);
  inside.add(reader);
  await batchSlowly(pause, cover, [steel,tin,black,gold,copper,shell]);
  await batchSlowly(pause, woofer,[steel,tin,black,gold,shell]);
  cover.add(hinge);
  await batchSlowly(pause, seat, [steel,tin,black,gold]);
  await pause();
  // The volume cable as it comes: flat, traced from a photo (243 pixels are a centimetre). In the phone it is
  // folded up along the frame wall, so this one is only shown on its own.
  const volumeFlat = new Group(); volumeFlat.visible = false; seat.add(volumeFlat);
  { const F = (x, y) => [-3.52 + (480 - y) / 243, 3.4 - (x - 332) / 243], put = (g, m, z) => { add(volumeFlat, g, m, 0, 0, z).userData.part = 'volumeFlat'; }, film = standard({ color: 0x2c2f34, roughness: .5, metalness: .25 }), line = standard({ color: 0x3a3e45, roughness: .5, metalness: .3 });
    put(solid([[12,171],[53,170],[58,160],[60,149],[66,147],[116,146],[122,140],[124,121],[472,120],[484,126],[489,138],[489,182],[497,189],[684,190],[698,196],[706,210],[706,452],[701,462],[690,466],[603,466],[599,474],[598,494],[590,499],[580,500],[568,505],[454,505],[446,498],[434,497],[430,490],[429,471],[244,470],[234,475],[231,484],[230,502],[222,508],[92,508],[83,501],[81,450],[90,442],[430,440],[648,438],[655,432],[655,250],[648,240],[464,239],[450,232],[442,218],[440,180],[432,172],[172,171],[162,180],[160,242],[153,250],[15,251],[7,243],[6,180]], F, .02, .004), film, 0);
    put(solid([[134,160],[146,148],[440,148],[452,156],[466,206],[476,216],[668,217],[680,228],[680,430],[676,430],[676,230],[666,221],[474,220],[462,208],[448,160],[438,152],[148,152],[138,162]], F, .003, 0), line, .02);
    for (const [x0, y0, x1, y1] of [[17, 178, 61, 210], [105, 178, 149, 208], [105, 212, 149, 243]]) put(solid(box(x0, y0, x1, y1), F, .008, .001), gold, .02);
    for (const x of [148, 515]) {
      put(solid(box(x - 40, 454, x + 40, 505), F, .024, .004), black, .02);
      put(solid([[x-31,462],[x-26,458],[x+26,458],[x+31,462],[x+31,498],[x+26,502],[x-26,502],[x-31,498]], F, .012, .005), tin, .042);
      for (const e of [-1, 1]) put(solid(box(x + e * 46 - 6, 458, x + e * 46 + 6, 497), F, .014, .003), tin, .02);
      put(new CylinderGeometry(.04, .043, .012, 28).rotateX(Math.PI / 2).translate(...F(x, 480), .06), black, 0);
    } }
  const at = (map, x, y, z) => [...map(x, y), z];
  await pause();
  // The second antenna PCB is an unpopulated option in the drawing.
  // Build it only for the explorer, outside the assembled phone.
  const option = (x,y)=>[(x-357.1)*pitch,(275.5-y)*pitch];
  const optionBack = (x,y)=>option(595.275-x,y+1.931);
  function makeOption(){
    const g = new Group();
    add(g,solid(optionBoard,option,.1,.005,[bore(301.31,280.14,6.15),bore(407.12,269.55,6.15)]),black);
    const pads=[];
    for(const [ref,u,v,w,h,,side] of spareParts){
      const [x,y]=(side>0?option:optionBack)(u,v), z=side>0?.104:-.004;
      const W=w*pitch, H=h*pitch;
      // The assembly drawing crosses out unused connector and filter positions.
      if(/^(J|FL)/.test(ref)){
        for(const a of [-1,1]) pads.push([x,y,z,Math.hypot(W,H),.007,.006,0x988f7c,a*Math.atan2(H,W)]);
      }else{
        for(const a of [-1,1]) pads.push(W>H
          ? [x+a*W*.31,y,z,W*.24,H*.79,.008,0xb9ad8c,0]
          : [x,y+a*H*.31,z,W*.79,H*.24,.008,0xb9ad8c,0]);
      }
    }
    hardware(g,new BoxGeometry(1,1,1),pads);
    return g;
  }
  await pause();
  // Index locations once. A pointer move should never rebuild the entire part list.
  const locations=new Map(), byFace=new Map();
  const register=(rows,boardName,side,map,marks)=>{
    for(const row of rows){
      const [ref,u,v,w,h,angle]=row, [x,y]=map(u,v);
      const p={x,y,w:w*pitch,h:h*pitch,turn:-side*angle*Math.PI/180,side,
        board:boardName,row,marks,unfitted:bare.has(ref)||boardName==='option'||(spotsOnly.includes(row)&&!/^SH|^K/.test(ref)),
        standalone:!bare.has(ref) && boardName!=='option' && !spotsOnly.includes(row)};
      locations.set(ref,p);
      if(/^(SH|K)/.test(ref))continue;
      const key=boardName+side;
      if(!byFace.has(key)) byFace.set(key,[]);
      byFace.get(key).push(p);
    }
  };
  for(const side of [1,-1]){
    const front=side===1, map=front?rear:displaySide, marks=front?bottomMarks:topMarks;
    register(front?rearFace:displayFace,'main',side,map,marks);
    register(spotsOnly.filter(r=>r[6]===side),'main',side,map,marks);
    register(front?antenna:antennaBack,'antenna',side,front?onAntenna:farSide,marks);
    register(spareParts.filter(r=>r[6]===side),'option',side,front?option:optionBack,marks);
  }
  const place=ref=>locations.get(ref);
  const component=ref=>{
    const p=place(ref);
    if(!p?.standalone) return null;
    const [,u,v,w,h]=p.row, g=new Group();
    const marks=p.marks.filter(m=>Math.abs(m[0]-u)<w/2+1&&Math.abs(m[1]-v)<h/2+1)
      .map(m=>[m[0]-u,m[1]-v,m[2],m[3]]);
    populate(g,[[ref,0,0,w,h,0]],(x,y)=>[x*pitch,-y*pitch],1,0,[],marks);
    return g;
  };
  const hit=(x,y,side,slack=0,boardName='main')=>{
    let best=null, size=Infinity, near=null, gap=slack;
    for(const p of byFace.get(boardName+side)){
      const c=Math.cos(p.turn), q=Math.sin(p.turn), dx=x-p.x, dy=y-p.y;
      const a=Math.abs(dx*c+dy*q)-p.w/2, b=Math.abs(dy*c-dx*q)-p.h/2;
      if(a<.012 && b<.012 && p.w*p.h<size){ best=p.row[0]; size=p.w*p.h; }
      const distance=Math.hypot(Math.max(0,a),Math.max(0,b));
      if(distance<gap){ near=p.row[0]; gap=distance; }
    }
    return best??near;
  };
  const hitAntenna=(x,y,side,slack)=>hit(x,y,side,slack,'antenna');
  return { tray, poseSpeaker, component, place, hit, hitAntenna, makeOption, volumeFlat, points: { soc: [inside, ...at(displaySide,325.66,482.51,-.134)], battery: [inside, -1.2, -4.7, .26], motor: [inside, ...at(lower, 557, 558, .32)], sim: [tray, 0, -.9, .1], antenna: [seat, ...at(lower, 132, 617, .15)], usb: [inside, ...at(lower, 497, 700, .32)], speaker: [woofer, ...at(speak, 280, 400, -.1)] } };
}

// The aluminium tray under everything: graphite in the battery bay, thermal pad behind the processor.
// The display from behind: graphite sheet, black edge, driver ribbon and its metal plate.
export async function buildPanel(front, { pause, canvasTexture, standard, physical, add }) {
  const X = [306, 14, 578, 588], at = (x, y) => [(x - 442) / 37.6, (301 - y) / 36.3];
  const map = canvasTexture(1088, 2296, c => {
    c.scale(4, 4); c.translate(-306, -14); c.fillStyle = '#17181b'; c.fillRect(306, 14, 272, 574);
    c.fillStyle = '#6a6a68'; c.beginPath(); c.moveTo(328, 38); c.lineTo(552, 38); c.lineTo(552, 470); c.lineTo(500, 482); c.lineTo(392, 482); c.lineTo(328, 470); c.closePath(); c.fill();
    let q = 9; const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 5200; i++) { const v = 84 + rnd() * 44 | 0; c.fillStyle = `rgba(${v},${v},${v - 2},.35)`; c.fillRect(328 + rnd() * 222, 38 + rnd() * 430, 1.4, 1.4); }
    c.strokeStyle = '#77777533'; c.lineWidth = 1; c.beginPath(); c.moveTo(432, 90); c.lineTo(429, 352); c.quadraticCurveTo(448, 420, 468, 384); c.stroke();
  });
  const q = (cx, cy, a) => Array.from({ length: 8 }, (_, i) => [cx + Math.cos(a + i / 7 * Math.PI / 2) * 34, cy + Math.sin(a + i / 7 * Math.PI / 2) * 34]);
  const g = solid([...q(544, 48, -Math.PI / 2), ...q(544, 554, 0), ...q(340, 554, Math.PI / 2), ...q(340, 48, Math.PI)], at, .012, 0); wrap(g, at, X);
  const back = new Group(); back.rotation.y = Math.PI; back.position.z = .27; front.add(back);
  await pause();
  // Keep the display driver and its stiffener between the screen and plate.
  const driver=new Group(); driver.scale.z=.4; driver.position.z=.005; back.add(driver); // clear of the glass: level faces flicker
  add(back, g, standard({ map, roughness: .62, metalness: .2, studio: .5 }));
// Flex, stiffener, chips and plug, measured from user2/21 (its lower right part, 1100 pixels wide).
  const P = (x, y) => at(302.5 + x * .275, 360 + y * .275), rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  const put = (points, h, m, z, bevel = .004, holes = []) => add(driver, solid(points, P, h, bevel, holes), m, 0, 0, z);
  const area = [50, 270, 960, 830];
  const traces = canvasTexture(1820, 1120, c => {
    c.scale(2, 2); c.translate(-50, -270); c.fillStyle = '#cf8a2b'; c.fillRect(50, 270, 910, 560); c.lineWidth = 2.2; c.strokeStyle = '#b06f1b';
    for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(66 + i * 5, 740); c.lineTo(66 + i * 5, 430 - i * 6); c.lineTo(120 + i * 6, 380 - i * 4); c.stroke(); c.beginPath(); c.moveTo(340, 436 + i * 6); c.lineTo(690, 432 + i * 6); c.lineTo(760 + i * 8, 500 + i * 3); c.lineTo(812 + i * 8, 640); c.stroke(); }
    for (const [x, y] of [[118, 304], [140, 304], [162, 304], [205, 304], [228, 304], [250, 304], [120, 330], [250, 330], [120, 356], [250, 356], [303, 370]]) { c.beginPath(); c.arc(x, y, 6, 0, 7); c.fillStyle = '#e4b968'; c.fill(); c.strokeStyle = '#8d5a17'; c.stroke(); }
    c.fillStyle = '#e7c98a'; c.fillRect(875, 462, 38, 36); c.strokeStyle = '#f3e3c0'; c.lineWidth = 2.5;
    for (const l of [[[110, 550], [110, 510], [200, 510]], [[360, 492], [368, 492], [368, 458], [488, 458], [488, 490], [660, 490]], [[905, 508], [940, 522], [940, 600]]]) { c.beginPath(); l.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); }
    c.fillStyle = '#6d6a4e'; for (const r of [[138, 372, 80, 106], [214, 405, 84, 72], [76, 576, 82, 112], [818, 530, 112, 32]]) c.fillRect(...r);
  });
  const amber = physical({ map: traces, roughness: .45, metalness: .2, clearcoat: .5 }), plate = standard({ color: 0xb9b1a6, roughness: .55, metalness: .85, studio: .5 }), dark = standard({ color: 0x141519, roughness: .5 }), copper = standard({ color: 0xb8743c, roughness: .4, metalness: .45 }), foil = standard({ color: 0x4a4636, roughness: .6 }), pale = standard({ color: 0xd9d4c6, roughness: .45, metalness: .5 }), goldPin = standard({ color: 0xe2b85c, roughness: .3, metalness: 1 });
  add(driver, wrap(solid([[105, 285], [322, 285], [328, 425], [440, 440], [560, 425], [690, 395], [700, 325], [915, 320], [920, 505], [945, 520], [945, 672], [885, 672], [800, 640], [795, 520], [230, 600], [150, 680], [115, 750], [58, 750], [58, 350], [100, 345]], P, .018, .003), P, area), amber, 0, 0, .012);
  put([[800, 640], [885, 668], [955, 672], [955, 730], [905, 760], [880, 815], [646, 815], [645, 792], [745, 725]], .016, dark, .012);
  put([[565, 430], [738, 425], [750, 470], [812, 498], [800, 512], [760, 498], [700, 466], [535, 466]], .01, dark, .031, .002);
  const label = canvasTexture(420, 160, c => { c.fillStyle = '#141519'; c.fillRect(0, 0, 420, 160); c.fillStyle = '#e6e8ea'; c.font = '600 44px "Segoe UI", system-ui, sans-serif'; c.fillText('REV1', 210, 98); c.fillText('HW 2012.1.01', 24, 148); });
  { const [x0, y0] = P(632, 472), [x1, y1] = P(737, 432); add(driver, new PlaneGeometry(x1 - x0, y1 - y0), standard({ map: label, roughness: .5 }), (x0 + x1) / 2, (y0 + y1) / 2, .044); }
  await pause();
  // metal stiffener with its two rubber feet
  put([[118, 510], [375, 510], [375, 465], [480, 465], [480, 510], [800, 510], [800, 606], [745, 715], [640, 790], [640, 815], [80, 815], [226, 602], [226, 560], [118, 555]], .05, plate, .034, .008);
  for (const [x, y] of [[634, 650], [280, 746]]) put(rect(x - 16, y - 17, x + 16, y + 17), .012, foil, .086, .002);
  await pause();
  // folded touch flex with its two slots, the touch chip and the pads of the glass
  put([[715, 328], [900, 328], [900, 402], [866, 446], [756, 446], [715, 402]], .03, copper, .031, .008); put(rect(745, 338, 872, 372), .03, copper, .058, .008);
  for (const x of [724, 878]) put(rect(x, 334, x + 12, 396), .008, dark, .064, .001); for (const x of [780, 840]) add(driver, new CylinderGeometry(.045, .045, .008, 16).rotateX(Math.PI / 2), foil, ...P(x, 396), .066);
  put(rect(862, 568, 934, 640), .07, dark, .031, .006); put(rect(80, 682, 126, 712), .05, dark, .031, .005); put([[752, 688], [776, 684], [770, 716], [748, 722]], .02, copper, .03, .003);
  await pause();
  // small parts around the chips
  const bits = []; for (const [x0, y0, nx, ny] of [[146, 382, 4, 6], [222, 414, 4, 4], [84, 586, 4, 6], [826, 540, 7, 2]]) for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) if ((i * 7 + j * 3) % 5) bits.push([x0 + 8 + i * 17, y0 + 7 + j * 16, (i + j) % 3]);
  { const body = new InstancedMesh(new BoxGeometry(.085, .05, .035), standard({ roughness: .5 }), bits.length), o = new Object3D(), ink = new Color(); bits.forEach(([x, y, k], i) => { const [a, b] = P(x, y); o.position.set(a, b, .049); o.rotation.z = k === 1 ? Math.PI / 2 : 0; o.updateMatrix(); body.setMatrixAt(i, o.matrix); body.setColorAt(i, ink.setHex([0xa18467, 0xcfcabb, 0x2a2622][k])); }); driver.add(body); }
  await pause();
  // The tail folds through the frame. Its plug meets the socket beside the SIM reader.
  const hinge = new Group(), [hx, hy] = P(952, 676), T = (x, y) => { const [a, b] = P(x, y); return [a - hx, b - hy]; }; hinge.position.set(hx, hy, .012); back.add(hinge);
  await pause();
  // Two folds let the contact face turn back onto the SIM flex. The
  // connector stays rigid while the short flexible section bends.
  const bridge=new Group(), plug=new Group(), bend=T(1016,676)[0];
  hinge.add(bridge,plug);
  const end = (points,h,m,z,bevel=.003) => {
    const tail=points[0][0]>=1014;
    return add(tail?plug:bridge,solid(points,T,h,bevel),m,tail?-bend:0,0,z);
  };
  end([[945, 616], [1016, 616], [1016, 712], [990, 712], [990, 732], [945, 732]], .014, dark, 0); end([[1014, 612], [1052, 604], [1052, 744], [1014, 712]], .012, standard({ color: 0xcf8a2b, roughness: .45, metalness: .25 }), 0);
  for (let i = 0; i < 6; i++) end([[1018, 624 + i * 15], [1050, 616 + i * 20], [1050, 619 + i * 20], [1018, 627 + i * 15]], .002, copper, .0125, 0);
  await pause();
  // contact numbers, as printed on the flex
  const count = canvasTexture(128, 192, c => { c.fillStyle = '#141519'; c.fillRect(0, 0, 128, 192); c.fillStyle = '#e6e8ea'; c.font = '600 34px "Segoe UI", system-ui, sans-serif'; c.textAlign = 'center'; c.translate(64, 96); c.rotate(Math.PI / 2); c.fillText('40', -56, -8); c.fillText('2', 56, -8); c.fillText('39', -56, 34); c.fillText('1', 56, 34); });
  { const [x0, y0] = T(958, 726), [x1, y1] = T(1006, 632); add(bridge, new PlaneGeometry(x1 - x0, y1 - y0), standard({ map: count, roughness: .5 }), (x0 + x1) / 2, (y0 + y1) / 2, .0148); }
  end(rect(1046, 598, 1088, 750), .02, pale, .012); end(rect(1053, 606, 1081, 742), .05, dark, .03, .005); end(rect(1062, 616, 1072, 732), .006, foil, .08, .001);
  for (let i = 0; i < 20; i++) for (const x of [1057, 1077]) end(rect(x - 3.2, 621.32 + i * 5.412, x + 3.2, 623.85 + i * 5.412), .006, goldPin, .081, 0);
  await pause();
  // one mesh per material: every separate mesh is a drawing step, and phones feel them
  for(const g of [bridge,plug]) batchHardware(g,[dark,copper,pale,foil,goldPin]);
  await batchSlowly(pause, driver,[dark,copper,foil,plate]);
  const dx=oledSocket[0]+T(1067,674)[0]-bend-hx;
  const dy=oledSocket[1]-P(1067,674)[1];
  const dz=back.position.z-hinge.position.z+.132*.5+.087;
  const folded=-Math.atan2(dz,dx), length=Math.hypot(dx,dz);
  await pause();
  // up: the plug swings off its socket until flex and plug stand upright, narrow enough for the
  // opening of the frame. flat: the free tail unfolds beside the screen.
  const upright=-1.26;
  hinge.pose=(up,flat=0)=>{
    const angle=folded+(upright-folded)*up+(-.3-upright)*flat;
    const l=length+(bend-length)*up;
    bridge.rotation.y=angle;
    bridge.scale.x=l/bend;
    plug.position.set(l*Math.cos(angle),dy*(1-up),-l*Math.sin(angle));
    plug.rotation.y=-Math.PI+Math.PI/2*up+(Math.PI/2-.3)*flat;
  };
  hinge.pose(0);
  return hinge;
}

// The aluminium frame, seen from the back (T) and from the display side (F).
export async function buildTray(frame, { pause, canvasTexture, standard, physical, add, place }) {
  let q = 77; const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647;
  await pause();
  // T: photo of the inside. Its plate lies deeper than the screen side, so it looks smaller; the scale comes from three holes seen on both sides.
  const T = (x, y) => [(x - 144) / 33.28, 8.777 - y / 34.17], F = (x, y) => [(x - 151) / 34.8, 8.185 - (y - 10) / 35.3];
  const trace = (c, p) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); };
  const speckle = (c, p, base = '#a89f93') => { c.save(); trace(c, p); c.clip(); const xs = p.map(v => v[0]), ys = p.map(v => v[1]), l = Math.min(...xs), t = Math.min(...ys), w = Math.max(...xs) - l, h = Math.max(...ys) - t; c.fillStyle = base; c.fillRect(l, t, w, h); for (let i = 0; i < w * h * 1.6; i++) { c.fillStyle = i % 2 ? '#d8d0c455' : '#5e574e55'; c.fillRect(l + rnd() * w, t + rnd() * h, .7, .7); } c.restore(); };
  const disc = (x, y, m) => { const n = 28; return Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * Math.PI * 2) * m, y + Math.sin(i / n * Math.PI * 2) * m]); };
  const soft = (x0, y0, x1, y1, e = 4) => [[x0 + e, y0], [x1 - e, y0], [x1, y0 + e], [x1, y1 - e], [x1 - e, y1], [x0 + e, y1], [x0, y1 - e], [x0, y0 + e]];
  const inner = new Group(); inner.rotation.y = Math.PI; frame.add(inner);

  await pause();
  // round the corners of an outline
  const ease = (p, k = .32) => p.flatMap(([x, y], i) => { const a = p.at(i - 1), b = p[(i + 1) % p.length], la = Math.hypot(a[0] - x, a[1] - y), lb = Math.hypot(b[0] - x, b[1] - y), d = Math.min(la * k, lb * k, 5), A = [x + (a[0] - x) / la * d, y + (a[1] - y) / la * d], B = [x + (b[0] - x) / lb * d, y + (b[1] - y) / lb * d]; return [0, .33, .67, 1].map(t => [0, 1].map(n => (1 - t) ** 2 * A[n] + 2 * t * (1 - t) * [x, y][n] + t * t * B[n])); });
  const oled = (x,y) => [(x-276)/62.5, 8.185-(y-58)/62.5];
  const arc = (cx, cy, m, a, b, n = 12) => Array.from({ length: n + 1 }, (_, i) => { const t = a + (b - a) * i / n; return [cx + Math.cos(t) * m, cy + Math.sin(t) * m]; });
  const tongue = [[118,191],[160,191],[183,350],...arc(163,367,20,-.11,Math.PI-.13)];
  await pause();
  // One sheet for both faces of the plate: the inside on the left, the screen side on the right.
  const map = canvasTexture(524 * 5, 579 * 5, c => {
    c.scale(5, 5); c.save(); c.beginPath(); c.rect(0, 0, 262, 579); c.clip(); c.translate(-12, -11); c.fillStyle = '#b3b5b9'; c.fillRect(12, 11, 262, 579);
    for (let i = 0; i < 9000; i++) { c.fillStyle = i % 2 ? '#ffffff14' : '#00000012'; c.fillRect(12 + rnd() * 262, 11 + rnd() * 579, 1.6, .7); }
    c.fillStyle = '#1b1c1f'; c.fillRect(12, 11, 262, 20); c.fillRect(12, 11, 15, 579); c.fillRect(260, 11, 14, 579); c.fillRect(12, 574, 262, 16);
    for (let i = 0; i < 46; i++) { c.fillStyle = i % 3 ? '#3a3c40' : '#c79a45'; c.fillRect(i % 2 ? 19 : 262, 30 + rnd() * 530, 5, 4 + rnd() * 9); }
    // milled pockets and ribs: a light edge and its shadow
    const mill = (p, w = 2.4) => { c.lineJoin = 'round'; c.lineWidth = w + 1.6; c.strokeStyle = '#6f727899'; c.save(); c.translate(.9, 1.2); trace(c, p); c.stroke(); c.restore(); c.lineWidth = w; c.strokeStyle = '#dfe1e4'; trace(c, p); c.stroke(); };
    mill(tongue,2);
    c.fillStyle = '#c3c5cb'; trace(c, [[76, 190], [112, 190], [114, 380], [164, 432], [206, 476], [166, 496], [76, 404]]); c.fill(); mill([[76, 190], [112, 190], [114, 380], [206, 476], [166, 496], [76, 404]], 1.2);
    c.fillStyle = '#cfd1d6'; trace(c, [[150, 115], [176, 115], [196, 146], [196, 181], [110, 181], [110, 115]]); c.fill();
    mill(soft(40, 98, 82, 124), 1.4); mill(soft(40, 126, 84, 167), 1.4); mill(soft(232, 67, 246, 92), 1); mill(soft(224, 98, 246, 118), 1);
    speckle(c, soft(47, 102, 74, 121, 2), '#c3beb0'); speckle(c, [[90, 112], [97, 112], [97, 181], [90, 181]]); speckle(c, [[110, 107], [204, 106], [205, 163], [246, 163], [240, 179], [197, 179], [197, 146], [177, 115], [110, 114]]); speckle(c, soft(81, 220, 110, 246, 1), '#c9c4b2'); speckle(c, soft(145, 504, 171, 526, 2), '#8c867d'); speckle(c, soft(191, 503, 220, 530, 1), '#b3ab9d'); speckle(c, soft(242, 512, 252, 550, 1), '#aaa294'); speckle(c, soft(42, 565, 92, 574, 1), '#8a8171');
    // Bare copper under the shield, with the textured silver contact strip crossing it.
    c.fillStyle='#985838'; trace(c,ease([[107,99],[145,94],[160,181],[117,181]])); c.fill();
    const foil=c.createLinearGradient(108,106,160,180);
    foil.addColorStop(0,'#e4ae90'); foil.addColorStop(.55,'#bd7959'); foil.addColorStop(1,'#da9977');
    c.fillStyle=foil; trace(c,ease([[108,100],[144,95],[159,180],[118,180]])); c.fill();
    speckle(c,[[109,102],[201,102],[201,117],[185,117],[177,110],[109,110]],'#a89f93');
    // Lower reliefs, woven contact pads and latch slots.
    for (const b of [[94,494,237,501],[160,507,208,545],[199,541,234,572],[56,514,92,553]]) mill(soft(...b),1);
    
    
    for (const [x,y] of [[24,341],[24,361],[24,382],[24,404],[26,443],[26,474]]) {
      c.fillStyle='#08090b'; c.beginPath(); c.roundRect(x,y,6,13,2); c.fill();
    }
    // code label
    c.fillStyle = '#f0f1f2'; trace(c, soft(211, 126, 246, 159, 2)); c.fill(); c.fillStyle = '#16181b'; for (let i = 0; i < 21; i++) for (let j = 0; j < 21; j++) { const f = (a, b) => a >= 0 && a < 7 && b >= 0 && b < 7 && (a % 6 === 0 || b % 6 === 0 || (a > 1 && a < 5 && b > 1 && b < 5)), z = (i < 8 && j < 8) || (i > 12 && j < 8) || (i < 8 && j > 12); if (f(i, j) || f(20 - i, j) || f(i, 20 - j) || (!z && rnd() > .5)) c.fillRect(217 + i * 1.1, 131 + j * 1.1, 1.12, 1.12); }
    c.fillStyle = '#e9ebee'; c.font = '600 7px system-ui'; c.globalAlpha = .55; c.fillText('K11A  MW2 M4', 101, 88); c.globalAlpha = 1;
    for (const [x, y] of [[34, 45], [213, 34], [253, 48], [165, 70], [207, 65], [92, 103], [128, 179], [244, 181], [134, 508], [28, 511], [256, 508], [102, 565], [250, 565], [253, 105]]) { c.fillStyle = '#d5d7da'; c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); c.strokeStyle = '#7d8085'; c.lineWidth = .8; c.stroke(); c.fillStyle = '#0c0d0f'; c.beginPath(); c.arc(x, y, 2.3, 0, 7); c.fill(); }
    c.fillStyle = '#121316'; trace(c, soft(163, 24, 198, 60)); c.fill(); trace(c, soft(187, 532, 233, 571)); c.fill(); trace(c, soft(126, 562, 178, 582)); c.fill(); for (const [x, y] of [[101, 42], [101, 55], [34, 154], [34, 166], [236, 36], [254, 92], [254, 113], [254, 160], [24, 545]]) { c.fillStyle = '#c4902f'; c.fillRect(x, y, 8, 7); }
    c.restore(); c.save(); c.beginPath(); c.rect(262, 0, 262, 579); c.clip(); c.translate(242, -11);
    c.fillStyle = '#b4b6ba'; c.fillRect(20, 11, 262, 579);
    for (let i = 0; i < 9000; i++) { c.fillStyle = i % 2 ? '#ffffff12' : '#00000010'; c.fillRect(20 + rnd() * 262, 11 + rnd() * 579, 1.6, .7); }
    const line = (p, close) => { for (const [d, w, ink] of [[.7, 1.8, '#7a7d8399'], [0, 1, '#dcdee1']]) { c.save(); c.translate(d, d); c.lineWidth = w; c.strokeStyle = ink; c.lineJoin = 'round'; c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); if (close) c.closePath(); c.stroke(); c.restore(); } };
    line([[98, 442], [101, 462], [118, 465], [128, 472], [160, 474], [190, 470], [196, 462], [198, 436], [255, 435], [262, 445], [262, 500]]); line([[45, 474], [92, 474], [100, 483], [158, 483], [160, 478], [178, 478], [181, 486], [200, 486], [204, 494], [262, 494]]); line([[40, 499], [255, 499]]);
    line(soft(90, 545, 216, 557, 3), true); speckle(c, soft(91, 533, 123, 541, 1), '#9d968b'); speckle(c, soft(44, 536, 56, 556, 2), '#8f887d');
    c.fillStyle = '#5d6270'; c.font = '600 8px system-ui'; c.textAlign = 'center'; c.save(); c.translate(146, 428); c.rotate(Math.PI / 2); c.fillText('8  8', 0, 0); c.restore();
    for (const [x, y] of [[45, 508], [269, 512], [266, 562], [119, 551], [152, 550]]) { c.fillStyle = '#d5d7da'; c.beginPath(); c.arc(x, y, 4, 0, 7); c.fill(); c.strokeStyle = '#7d8085'; c.lineWidth = .8; c.stroke(); c.fillStyle = '#0c0d0f'; c.beginPath(); c.arc(x, y, 1.8, 0, 7); c.fill(); }
    c.restore();
  });
  await pause();
  // Everything that goes right through, in the photo of the inside: selfie camera, round window, cable and speaker openings.
  // Keep every hole inside the outline of the plate: one that crosses it is not cut at all.
  const through = [disc(144, 43, 7), disc(221.5, 88.5, 9), [[47, 451], [50, 448], [75, 448], [83, 455], [92, 458], [93, 480], [90, 483], [50, 483], [47, 480]], [[195, 439], [198, 437], [245, 436], [249, 440], [249, 461], [246, 464], [198, 464], [195, 461]], [[206, 480], [250, 480], [252, 492], [207, 493]], [[42, 503], [60, 503], [60, 515], [54, 523], [53, 543], [41, 546], [39, 520]], disc(111.5, 509, 8), [[222, 510], [235, 510], [236, 531], [224, 529]], [[173, 501], [187, 501], [186, 508], [175, 508]],soft(241,505,262,552,1)];
  const plate = solid(soft(22, 24, 266, 575, 23), T, .049, .005, through);
  wrap(plate, T, [12, 11, 274, 590]); { const { position: p, normal: n, uv } = plate.attributes;
    for (let i = 0; i < p.count; i++) n.getZ(i) < -.5 ? uv.setXY(i, (262 + 131 - p.getX(i) * 34.8) / 524, 1 - ((8.185 - p.getY(i)) * 35.3 - 1) / 579) : uv.setX(i, uv.getX(i) / 2); }
  add(inner, plate, standard({ map, roughness: .5, metalness: .62, studio: .4 }), 0, 0, -.218);
  const graphite = physical({ color: 0x0c0d10, roughness: .34, metalness: .4, clearcoat: .8, clearcoatRoughness: .1, studio: .16 }), metal = standard({ color: 0xb9bbc0, roughness: .45, metalness: .85, studio: .5 }), dark = standard({ color: 0x15161a, roughness: .55, metalness: .1 }), copper = standard({ color: 0xc98a62, roughness: .42, metalness: 1, studio: .5 });
  for (const p of [tongue, [[142, 419], [165, 441], [142, 463], [119, 441]]]) add(inner, solid(p, T, .008, .001), graphite, 0, 0, -.169);
  await pause();
  // raised walls around the battery and the boards, and the pocket of the main camera
  const wall = (x0, y0, x1, y1, h = .16, m = metal) => add(inner, solid([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], T, h, .008), m, 0, 0, -.17);
  await pause();
  // Interrupt the ribs at the volume flex, at both flex folds and around the cell tabs.
  wall(33,186,42,189,.14); wall(52.5,186,80,189,.14); wall(121,186,245,189,.14);
  wall(27,493,185,497,.137); wall(232,493,260,497,.137);
  wall(28,245,31,493); wall(260,194,263,493);
  wall(120,24,124,58,.08); wall(158,24,161,62,.08); wall(124,57,206,60,.08);
  wall(50,48,98,52.5,.12,dark); wall(50,91,98,95.5,.12,dark);
  wall(50,48,54.5,95,.12,dark); wall(94,48,98.5,95,.12,dark);
  add(inner,solid(soft(56,55,93,89,2),T,.03,.006),copper,0,0,-.169);

  await pause();
  // Frame-side flex underneath the four J6201 spring tips and the
  // adjacent single contact. Derive the lands from the board footprints.
  for(const ref of ['J6201','J6202']){
    const {x,y,w,h}=place(ref), quad=ref==='J6201';
    const z=quad ? -.04 : -.034;
    add(inner,new BoxGeometry(w+.025,h+.026,.161+z),dark,x,y,(z-.177)/2);
    for(const a of quad ? [-.23,.23] : [.2]) for(const b of quad ? [-.4,.4] : [0])
      add(inner,new BoxGeometry(quad ? .085 : .115,.078,.008),copper,x+a*w,y+b*h,z-.004);
  }
  await batchSlowly(pause, inner,[metal,dark,graphite,copper]);

  await pause();
  // The side under the display, from the second photo. The openings of the plate go through every sheet on it.
  const G = (x, y) => { const [a, b] = T(x, y); return [151 - a * 34.8, 10 + (8.185 - b) * 35.3]; }, open = through.map(h => h.map(([x, y]) => G(x, y)));
  const face = new Group(); frame.add(face);
  const flat = (p, m, z = .207, holes = []) => add(face, solid(p, F, .008, .001, holes), m, 0, 0, z);

  await pause();
  // copper around the selfie camera, graphite over the battery, the yellow film and the tape at the lower edge
  flat([...arc(54, 52, 29, Math.PI, Math.PI * 1.5), ...arc(248, 52, 29, -Math.PI / 2, 0), [277, 188], [256, 188], [256, 39], [198, 39], [194, 54], [188, 59], [50, 59], [50, 252], [25, 252]], copper, .207, [disc(...G(144, 43), 13)]);
  flat([[198, 41], [250, 41], [250, 399], [52, 399], [52, 99], [70, 98], [78, 95], [84, 87], [85, 61], [145, 61], [146, 71], [151, 76], [156, 71], [157, 61], [189, 61], [196, 55]], graphite, .209);
  const film = canvasTexture(780, 260, c => { c.scale(5, 5); c.translate(-82, -500); c.fillStyle = '#e8b400'; c.fillRect(82, 500, 156, 52); c.fillStyle = '#f7efcf'; for (const [x, ys] of [[89, [512]], [101, [512]], [95, [523]], [105, [523]], [115, [523]], [125, [523]], [140, [512, 521, 534]], [161, [512, 521, 534]], [178, [534]], [192, [534]], [204, [512, 520, 527, 534]], [216, [512, 520, 527, 534]], [227, [512, 520, 527, 534]]]) for (const y of ys) { c.beginPath(); c.arc(x, y, 1.9, 0, 7); c.fill(); } });
  const [ex, ey] = G(111.5, 509);
  add(face, wrap(solid([[82, 505], [104, 505], [105, 516], [122.5, 516], [123, 504], [172, 504], ...arc(ex, ey, 11, Math.PI * 1.2, Math.PI * -.2, 14), [198, 506], [236, 506], [236, 539], [210, 539], [208, 541], [126, 541], [126, 531], [90, 531], [88, 520]], F, .008, .001), F, [82, 500, 238, 552]), standard({ map: film, roughness: .45, metalness: .3 }), 0, 0, .209);
  flat([[60, 544], [89, 544], [89, 558], [217, 558], [217, 544], [242, 544], [246, 556], [262, 565], [262, 579], [52, 579]], graphite, .209); for (const [x, y] of [[183, 568], [200, 567]]) flat(disc(x, y, 4), copper, .218);
  await pause();
  // flat ring around the selfie camera
  add(face, solid(disc(...G(144, 43), 13), F, .02, .004, [disc(...G(144, 43), 7)]), metal, 0, 0, .204);
  await batchSlowly(pause, face, [copper, graphite, metal]);
}

// MobileSentrix 107182200684, view 4 at half scale, cropped to 620 x 1250.
// Work looking into the cover. Its local X is reversed relative to the board.
// Clear glass: it writes an almost empty pixel, so the page behind the 3D view shows through, with a faint reflection.
// The lens windows seen from inside: daylight falls through them.
export const clearGlass = canvasTexture => {
  const map = canvasTexture(256, 256, c => {
    const light = c.createRadialGradient(108, 96, 8, 128, 128, 150);
    light.addColorStop(0, 'rgba(226,238,246,.92)'); light.addColorStop(.55, 'rgba(158,180,196,.8)'); light.addColorStop(1, 'rgba(84,102,118,.78)');
    c.clearRect(0, 0, 256, 256); c.fillStyle = light; c.fillRect(0, 0, 256, 256);
    c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.moveTo(60, 256); c.lineTo(150, 0); c.lineTo(186, 0); c.lineTo(96, 256); c.fill();
  });
  return new MeshBasicMaterial({ map, transparent: true, blending: NoBlending, premultipliedAlpha: true, toneMapped: false });
};
export function buildLiner(back, { canvasTexture, standard, add, grain, window: glass }) {
  const clear = clearGlass(canvasTexture);
  const liner = new Group();
  liner.rotation.y = Math.PI;
  // The liner sits on the inner face of the 0.8 mm glass. The camera
  // locators occupy the last 0.33 mm above the main lens.
  liner.position.z=.31;
  liner.scale.z=.16;
  liner.visible = false;
  back.add(liner);
  const xy = (x,y) => [(x-309)/75, (625-y)/75];
  const arc = (x,y,r,a,b,n=8) => Array.from({length:n+1}, (_,i) => {
    const t = Math.PI * (a+(b-a)*i/n);
    return [x+r*Math.cos(t), y+r*Math.sin(t)];
  });
  const rect = (x,y,X,Y,r,n=8) => [
    ...arc(x+r,y+r,r,1,1.5,n), ...arc(X-r,y+r,r,1.5,2,n),
    ...arc(X-r,Y-r,r,0,.5,n), ...arc(x+r,Y-r,r,.5,1,n)
  ];
  const cut = (x,y,r=11.5) => arc(x,y,r,0,1.9,19);
  const put = (shape, mat, z, depth, holes=[], bevel=.002) =>
    add(liner,solid(shape,xy,depth,bevel,holes),mat,0,0,z);
  const rubber = standard({color:0x151b20,roughness:.75,studio:.2});
  const seal = standard({color:0xb0c6cd,roughness:.52,metalness:.24});
  const paint = canvasTexture(620,1250,c => {
    c.fillStyle='#293335'; c.fillRect(0,0,620,1250);
    c.strokeStyle='#11171b'; c.lineWidth=9;
    c.beginPath(); c.roundRect(48,35,522,1180,39); c.stroke();
    // Two lines of pale dot-matrix printing beside the foam.
    c.save(); c.translate(455,550); c.rotate(Math.PI/2);
    c.font='500 24px monospace'; c.fillStyle='#a9bdc4';
    c.fillText('BN11AM11WH',0,0);
    let seed=23;
    for(let i=0;i<16;i++) for(let j=0;j<16;j++) {
      seed=seed*16807%2147483647;
      if(seed%2) c.fillRect(215+i*3,-13+j*3,2,2);
    }
    c.restore();
    c.fillStyle='#202629';
    for (const [x,y,w,h] of [[60,56,66,111],[62,1128,79,77],[526,1102,35,56]]) {
      c.beginPath(); c.roundRect(x,y,w,h,6); c.fill();
    }
  });
  // The opening for the camera glass, and the outline of the glass that fits in it.
  const frame = (w,h,r) => { const x=309-glass.x*75, y=625-glass.y*75; return rect(x-w*37.5,y-h*37.5,x+w*37.5,y+h*37.5,r*75,22); };
  const opening = frame(glass.w,glass.h,glass.r);
  const base = rect(42,30,575,1220,55);
  add(liner,wrap(solid(base,xy,.009,0,[opening]),xy,[0,0,620,1250]),
    standard({map:paint,roughness:.78,studio:.2}));
  put(rect(39,27,578,1223,58),rubber,.005,.022,[rect(52,41,565,1209,41)],0);

  // The lower insulating patch and the graphite foam have actual through holes.
  const holes = [105,181,273,364].map(y=>cut(217,y));
  for (const y of [455,546,637,728,819,910]) for(const x of [194,339]) holes.push(cut(x,y));
  const foam = standard({color:0x303d42,roughness:.93,map:grain,studio:.15});
  put([[141,48],[305,48],[305,395],[385,395],[385,922],[137,922],
    [137,425],[107,425],[107,178],[141,178]],foam,.01,.038,holes,0);
  put(box(137,922,481,1071),standard({color:0x555d4b,roughness:.81,bumpMap:grain,bumpScale:.4}),
    .01,.033,[194,340,432].map(x=>cut(x,1003)),.003);

  // White seal round the opening. The dark carrier inside it belongs to the camera glass, with
  // three clear windows and their moulded locating clips.
  put(rect(312,36,554,390,75,22),seal,.01,.028,[opening],0);
  const carrier = new Group(); carrier.userData.part='cam'; liner.add(carrier);
  const ring = (x,y,r) => arc(x,y,r,0,1.97,64);
  // Satin dark grey plastic, its raised parts, soft pads round the lenses, and the metal edge of the glass.
  const shell = standard({color:0x34363a,roughness:.5,studio:.4});
  const ridge = standard({color:0x46494e,roughness:.46,studio:.45});
  const pad = standard({color:0x1b1c1f,roughness:.9,studio:.15});
  const edge = standard({color:0xb4b8be,roughness:.26,metalness:.9,studio:.8});
  const hold = (shape, mat, z, depth, holes=[], bevel=.002) =>
    add(carrier,solid(shape,xy,depth,bevel,holes),mat,0,0,z);
  hold(frame(2.74,4.25,.915),shell,.004,.061,[],0);
  hold(frame(2.74,4.25,.915),edge,.004,.074,[frame(2.66,4.17,.875)],0);
  hold(rect(412,72,519,352,45),ridge,.065,.014,[],0);
  for (const [name,size,round] of [['main',42,false],['wide',30,true],['macro',30,false]]) {
    const [a,b] = optics[name], x=309-a*75, y=625-b*75;
    const window = r => round ? ring(x,y,r) : rect(x-r,y-r,x+r,y+r,9);
    // a foam frame around a round, clear opening
    const r = size * (round ? .7 : name === 'main' ? .55 : .53);
    hold(window(size),pad,.08,.018,[ring(x,y,r)],0);
    add(carrier,wrap(solid(arc(x,y,r+1,0,2,40),xy,.004,0),xy,[x-r,y-r,x+r,y+r]),clear,0,0,.086);
    hold(window(size+5),ridge,.078,.086,[window(size)],.003);
    for (const sign of [-1,1]) for(const k of [-.57,.57]) {
      const h = size+4, d=k*size;
      hold(box(x+d-4,y+sign*h-3,x+d+4,y+sign*h+3),shell,.16,.045);
      if (!round) hold(box(x+sign*h-3,y+d-4,x+sign*h+3,y+d+4),shell,.16,.045);
    }
  }
  const [mx,my]=optics.mic, u=309-mx*75, v=625-my*75;
  hold(box(u-12,v-12,u+12,v+12),pad,.08,.038,[ring(u,v,6)],0);
  const [fx,fy]=optics.flash, x=309-fx*75, y=625-fy*75;
  hold(rect(x-20,y-31,x+20,y+55,6),ridge,.065,.04,[rect(x-12,y-24,x+12,y+46,10)],0);
  add(carrier,wrap(solid(rect(x-10,y-21,x+10,y+21,9),xy,.004,0),xy,[x-10,y-21,x+10,y+21]),clear,0,0,.086);
  hold(ring(x,y+33,8),shell,.067,.018,[],0);
  batchHardware(liner,[rubber,seal,foam,shell,ridge,pad,edge]);
  return liner;
}

// Hollow perimeter. Each opening goes through the actual rail, so the
// tray, button plungers and USB shell can sit inside it when assembled.
export function buildRail(frame,W,H,metal,matte,add,irGlass=matte){
  const r=1.05, t=.116, x=W/2-r, y=H/2-r, z0=-.31, z1=.27, over=.1, turn=Math.asin(over/r);
  const at=(a,b)=>[a,b], blocks=[];
  const slot=(a,b,w,h)=>Array.from({length:26},(_,i)=>{
    const s=i<13?1:-1, theta=(i%13/12-.5)*Math.PI;
    return [a+s*((w-h)/2+h*.5*Math.cos(theta)),b+s*h*.5*Math.sin(theta)];
  });
  // Openings measured on a photo of both edges: x from the middle, seen from the front.
  const holes=(xs,d=.145,z=.015)=>xs.map(a=>slot(a,z,d,d));
  const bottom=[slot(-.03,.015,.93,.29),slot(-1.962,.015,1.478,.262),...holes([.82],.11,.035),...holes([1.67,1.94,2.21,2.47,2.74])];
  const top=[...holes([-1.32,-1.05,-.78]),...holes([.7,.96]),...holes([1.22],.16)];   // speaker, microphone, infrared
  const buttons=[slot(3.4,.05,2.136,.244),slot(.94,.05,1.468,.246)];
  for(const s of [-1,1]){
    const edge=(l,holes)=>solid(box(-l,z0,l,z1),at,t,.006,holes).rotateX(Math.PI/2);
    blocks.push(edge(x+over,s<0?bottom:top).translate(0,s<0?-H/2+t:H/2,0));
    blocks.push(edge(y,s>0?buttons:[]).rotateZ(Math.PI/2).translate(s>0?W/2-t:-W/2,0,0));
    for(const v of [-1,1]){
      const arc=R=>Array.from({length:33},(_,i)=>{ const a=i/32*(Math.PI/2-turn); return [s*(x+R*Math.cos(a)),v*(y+R*Math.sin(a))]; });
      blocks.push(toCreasedNormals(solid([...arc(r),...arc(r-t).reverse()],at,z1-z0,.006).translate(0,0,z0),.5));
    }
  }
  add(frame,mergeGeometries(blocks),metal);
  for(const [w,a,e] of [[1.35,2.205,-1],[.16,.82,-1],[.78,-1.05,1],[.5,.83,1]]) add(frame,new BoxGeometry(w,.012,.19),matte,a,e*(H/2-t-.006),.02);
  // The port seen from outside: a dark mouth with its tongue. The real connector behind it is squeezed flat while the phone is closed.
  const mouth=new Group(); mouth.name='portMouth'; frame.add(mouth);
  const dark=matte.clone(); dark.color.set(0x050608); dark.roughness=.9; dark.metalness=0;
  const steel=matte.clone(); steel.color.set(0x15161a); steel.roughness=.62; steel.metalness=0;
  const deep=(outer,d,holes)=>solid(outer,at,d,.002,holes).rotateX(Math.PI/2);
  add(mouth,deep(slot(-.03,.015,.95,.31),.03),dark,0,-H/2+.37,0);   // in front of the charging board's edge
  add(mouth,deep(slot(-.03,.015,.95,.31),.36,[slot(-.03,.015,.9,.262)]),steel,0,-H/2+.4,0);
  add(mouth,new BoxGeometry(.66,.3,.066),steel,-.03,-H/2+.23,.015);
  const lens=add(frame,new CylinderGeometry(.078,.078,.05,28),irGlass,1.22,H/2-.035,.015); lens.name='irWindow';
}

// The keys on the right side. They leave the frame sideways when the phone opens.
export function buildKeys(frame, W, { canvasTexture, standard, physical, add, slab }) {
  const keys = new Group(), body = standard({ color: 0x35373b, roughness: .4, metalness: .9, studio: .8 }), dark = standard({ color: 0x101113, roughness: .7 }), steel = standard({ color: 0xb8bac0, roughness: .36, metalness: 1, studio: .6 }); frame.add(keys);
  const bar = (y, l, m) => { const b = add(keys, slab(.21, l, .1, .13, .045, 6), m, W / 2 + .05, y, .05); b.rotation.y = Math.PI / 2; };
  bar(3.4, 2.1, body);
  for (const e of [-1, 1]) { add(keys, slab(.16, .2, .03, .16, .02, 2), dark, W / 2 - .13, 3.4 + e * .75, .12); add(keys, slab(.1, .3, .03, .1, .02, 2), dark, W / 2 - .09, 3.4 + e * .67, .1); }
  // power key with the fingerprint sensor under its surface
  const volume = new Set(keys.children);
  bar(.94, 1.43, physical({ color: 0x24272b, roughness: .55, metalness: .3, clearcoat: .5, clearcoatRoughness: .3, studio: .7 }));
  add(keys, slab(.09, 1.36, .02, .19, .01, 2), steel, W / 2 - .11, .94, .145); add(keys, slab(.05, .3, .01, .2, .006, 1), dark, W / 2 - .165, .94, .15);
  for (const o of keys.children) if (!volume.has(o)) o.userData.part = 'powerKey';
  return keys;
}
