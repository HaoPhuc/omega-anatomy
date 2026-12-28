// Builds machine.js without a browser and measures it against the evidence. Run: node checks/geometry.mjs
import { readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
const here = path.dirname(fileURLToPath(import.meta.url)), rootDir = path.join(here, '..'), require = createRequire(import.meta.url);
const file = readdirSync(path.join(rootDir, 'vendor')).find((f) => /^three.*\.js$/.test(f));
let THREE = await import(pathToFileURL(path.join(rootDir, 'vendor', file)).href);
THREE = THREE.Vector3 ? THREE : THREE.default?.Vector3 ? THREE.default : globalThis.THREE;
for (const f of ['ports.js', 'sphere.js', 'data.js', 'machine.js']) require(path.join(rootDir, f));
const DOCS = globalThis.MACHINE_DOCS, P = globalThis.OMEGA_PORTS;
let bad = 0;
const ok = (name, pass, note = '') => { if (!pass) bad++; console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${note ? ' · ' + note : ''}`); };
const near = (a, b, tol) => Math.abs(a - b) <= tol;
const paint = (geometry, tone) => { const m = new THREE.Mesh(geometry); m.userData.tone = tone; return m; };
paint.instanced = (geometry, tone, list) => { const m = new THREE.InstancedMesh(geometry, undefined, list.length); list.forEach((x, i) => m.setMatrixAt(i, x)); m.userData.tone = tone; return m; };
const t0 = performance.now(), built = globalThis.MachineGeometry.build(THREE, paint), ms = performance.now() - t0;
built.root.updateMatrixWorld(true);
const of = (id) => built.pieces.filter((p) => p.userData.part === id), meshes = (pc) => pc.children.filter((m) => m.isMesh);
const all = built.pieces.flatMap((pc) => meshes(pc).map((m) => [pc, m]));
ok('builds', built.pieces.length > 0, `${built.pieces.length} pieces, ${all.length} meshes, ${Math.round(ms)} ms`);
let tris = 0; for (const [, m] of all) tris += (m.geometry.index?.count ?? m.geometry.attributes.position.count) / 3 * (m.count ?? 1);
ok('triangle budget', tris < 2.5e6, Math.round(tris / 1000) + 'k');

// Data and drawing agree.
const partOf = Object.fromEntries(DOCS.PARTS.map((p) => [p.id, p]));
ok('every part is drawn', DOCS.PARTS.every((p) => of(p.id).length), DOCS.PARTS.filter((p) => !of(p.id).length).map((p) => p.id).join());
ok('every piece has a part', built.pieces.every((p) => partOf[p.userData.part]));
const drawn = new Set(all.map(([pc, m]) => pc.userData.part + '|' + m.userData.sub));
const noSheet = [...drawn].filter((k) => !DOCS.SUBMAP[k]), noMesh = Object.keys(DOCS.SUBMAP).filter((k) => !drawn.has(k));
ok('each sub-part has a sheet and each sheet a sub-part', !noSheet.length && !noMesh.length, [...noSheet, ...noMesh].join(', '));
const count = { beams: 60, flas: 60, mirrors: 60, beamPorts: 60, diagPorts: 32, tims: 6, legs: 6, instruments: 2, viewers: 2, splitters: 4, rodAmps: 4, filters: 6, diskAmps: 2, targetBeams: 6 };
for (const [id, n] of Object.entries(count)) if (of(id).length !== n || (!partOf[id].countNote && partOf[id].count !== n)) ok(`count of ${id}`, false, `${of(id).length} drawn, ${partOf[id].count} in data, ${n} expected`);
ok('piece counts match the data', DOCS.PARTS.every((p) => p.countNote || p.count === 1 || of(p.id).length === p.count));
for (const p of DOCS.PARTS) if (p.pieces) ok(`piece facts of ${p.id}`, of(p.id).every((x) => p.pieces[x.userData.label]) && Object.keys(p.pieces).every((k) => of(p.id).some((x) => x.userData.label === k)));

// Solids: no bad numbers, closed, faces outward.
const nan = [], open = [], inside = [], skip = new Set();
const seen = new Map();
for (const [pc, m] of all) {
  const g = m.geometry, name = pc.userData.part + '|' + m.userData.sub;
  if (seen.has(g)) continue; seen.set(g, name);
  const p = g.attributes.position; for (let i = 0; i < p.array.length; i++) if (!Number.isFinite(p.array[i])) { nan.push(name); break; }
  g.computeBoundingSphere();
  const q = 1e5 / g.boundingSphere.radius, key = (i) => [p.getX(i), p.getY(i), p.getZ(i)].map((v) => Math.round(v * q)).join(), edges = new Map(), ix = g.index?.array ?? Uint32Array.from({ length: p.count }, (_, i) => i);
  let vol = 0; const a = new THREE.Vector3(), b = a.clone(), c = a.clone();
  for (let i = 0; i < ix.length; i += 3) {
    const k = [key(ix[i]), key(ix[i + 1]), key(ix[i + 2])];
    a.fromBufferAttribute(p, ix[i]); b.fromBufferAttribute(p, ix[i + 1]); c.fromBufferAttribute(p, ix[i + 2]); vol += a.dot(b.cross(c)) / 6;
    if (new Set(k).size < 3) continue;
    for (let e = 0; e < 3; e++) { const x = k[e], y = k[(e + 1) % 3], id = x < y ? x + '|' + y : y + '|' + x; edges.set(id, (edges.get(id) || 0) + (x < y ? 1 : -1)); }
  }
  // Open edges are harmless only where the triangulator skipped a vertex on a straight line: those loops enclose no area.
  const loose = [...edges].filter(([, n]) => n), group = new Map(), find = (x) => { while (group.has(x) && group.get(x) !== x) x = group.get(x); return x; };
  for (const [id] of loose) { const [x, y] = id.split('|').map(find); if (x !== y) group.set(x, y); }
  const area = new Map(), at = (k) => new THREE.Vector3(...k.split(',').map((t) => t / q));
  for (const [id, n] of loose) { const [x, y] = id.split('|'), r = find(x); area.set(r, (area.get(r) || new THREE.Vector3()).addScaledVector(at(x).cross(at(y)), n / 2)); }
  const gap = Math.max(0, ...[...area.values()].map((t) => t.length())) / g.boundingSphere.radius ** 2;
  if (loose.length && gap > 1e-4) open.push(`${name} (${loose.length} edges, ${gap.toExponential(1)})`);
  if (vol <= 0) inside.push(name);
}
ok('no bad coordinates', !nan.length, nan.join()); ok('solids are closed', !open.length, open.join(', ')); ok('faces point outward', !inside.length, inside.join(', '));

// Bounds of a sub-part in page axes, over all vertices and instances.
const v = new THREE.Vector3(), M = new THREE.Matrix4();
function each(list, fn) { for (const m of list) { const p = m.geometry.attributes.position, n = m.isInstancedMesh ? m.count : 1; for (let k = 0; k < n; k++) { if (m.isInstancedMesh) { m.getMatrixAt(k, M); M.premultiply(m.matrixWorld); } else M.copy(m.matrixWorld); for (let i = 0; i < p.count; i++) fn(v.fromBufferAttribute(p, i).applyMatrix4(M), k); } } }
const sub = (id, s) => of(id).flatMap(meshes).filter((m) => !s || m.userData.sub === s);
function radii(list) { let lo = Infinity, hi = 0; each(list, (q) => { const l = q.length(); lo = Math.min(lo, l); hi = Math.max(hi, l); }); return [lo, hi]; }
function size(list) { const b = new THREE.Box3(); each(list, (q) => b.expandByPoint(q)); return b; }
const R = (id, s, lo, hi, tol) => { const [a, b] = radii(sub(id, s)); ok(`${s}: ${lo} to ${hi}`, near(a, lo, tol) && near(b, hi, tol), `${a.toFixed(4)} to ${b.toFixed(4)}`); };
const DEG = Math.PI / 180, dir = (t, f) => new THREE.Vector3(Math.sin(t * DEG) * Math.cos(f * DEG), Math.sin(t * DEG) * Math.sin(f * DEG), Math.cos(t * DEG)), U = P.BEAMS.map((b) => dir(b.theta, b.phi)), ang = (a, b) => a.angleTo(b) / DEG;
R('shell', 'Aluminium shell', 1.57, 1.65, 0.003);
R('capsule', 'Fuel ice', 0.418, 0.4605, 1e-4); R('capsule', 'Plastic, deuterated', 0.4605, 0.4627, 1e-4); R('capsule', 'Plastic with silicon', 0.4627, 0.4679, 1e-4);
const cap = radii(sub('capsule'))[1], speck = radii(sub('speck', 'Capsule at true size'))[1]; ok('true-size capsule is 1000 times smaller', near(cap / speck, 1000, 1), (cap / speck).toFixed(2));
const h = size(sub('cmpHohlraum')); ok('NIF can 6.4 × 11.24 mm', near(h.max.x - h.min.x, 6.4, 0.02) && near(h.max.z - h.min.z, 11.24, 1e-3));
let hole = Infinity; const cx = (h.max.x + h.min.x) / 2; each(sub('cmpHohlraum'), (q) => { hole = Math.min(hole, Math.hypot(q.x - cx, q.y)); }); ok('its entrance hole is 3.1 mm', near(hole * 2, 3.1, 0.01), (hole * 2).toFixed(3));

// ---------- The published beam directions ----------
ok('60 different beams, 6 clusters of 10', new Set(P.BEAMS.map((b) => b.name)).size === 60 && [1, 2, 3, 4, 5, 6].every((k) => P.BEAMS.filter((b) => b.cluster === k).length === 10));
const rings = {}; for (const b of P.BEAMS) rings[b.theta] = (rings[b.theta] || 0) + 1; ok('rings of 5, 5, 10, 10 and the same below', Object.entries(rings).sort((x, y) => x[0] - y[0]).map((x) => x[1]).join() === '5,5,10,10,10,10,5,5', Object.keys(rings).sort((x, y) => x - y).join(' '));
const by = new Map(P.BEAMS.map((b, i) => [b.name, i])), pairOff = Math.max(...P.BEAMS.map((b, i) => 180 - ang(U[i], U[by.get(b.opposite)]))); ok('30 pairs lie exactly opposite, as in the manual', pairOff < 0.01, `worst ${pairOff.toFixed(4)}°`);
const turned = (v, a) => v.clone().applyAxisAngle(new THREE.Vector3(0, 0, 1), a * DEG), closest = (v) => Math.min(...U.map((u) => ang(u, v)));
ok('a fifth of a turn gives the same pattern', Math.max(...U.map((v) => closest(turned(v, 72)))) < 0.01);
ok('a tenth of a turn does not', Math.max(...U.map((v) => closest(turned(v, 36)))) > 5);
const three = P.BEAMS.map((b, i) => U.map((u, j) => (j === i ? 999 : ang(U[i], u))).sort((x, y) => x - y).slice(0, 4)); ok('every beam has three neighbours, at 20.6°, 24.8° and 24.8°', three.every((t) => near(t[0], 20.61, 0.02) && near(t[1], 24.78, 0.02) && near(t[2], 24.78, 0.02) && t[3] > 30));
const chord = (a) => Math.sin(a * DEG / 2); ok('stretch factor 1.2', near(chord(three[0][1]) / chord(three[0][0]), 1.2, 0.002), (chord(three[0][1]) / chord(three[0][0])).toFixed(4));
const mean = U.reduce((s, v) => s.add(v), new THREE.Vector3()).length() / 60; ok('no side gets more light: the mean direction is zero', mean < 1e-4, mean.toExponential(1));
const t2 = [0, 1, 2].map((i) => [0, 1, 2].map((j) => U.reduce((s, v) => s + v.getComponent(i) * v.getComponent(j), 0) / 60)), lean = Math.max(...t2.flatMap((r, i) => r.map((x, j) => Math.abs(x - (i === j ? 1 / 3 : 0))))); ok('nor does any axis: second moments are 1/3 within 1 %', lean < 0.01, lean.toExponential(1));
let far = 0; for (let i = 0; i < 4000; i++) { const z = 1 - (i + 0.5) / 2000, r = Math.sqrt(1 - z * z), f = i * 2.399963; far = Math.max(far, closest(new THREE.Vector3(r * Math.cos(f), r * Math.sin(f), z))); } ok('no point on the capsule is further than 24° from a beam', far < 24, far.toFixed(1) + '°');
ok('90 sides: 60 long and 30 short', P.EDGES.length === 90 && P.EDGES.filter(([i, j]) => ang(U[i], U[j]) < 22).length === 30);
const around = P.DIAG.map((p) => U.filter((u) => ang(u, dir(p.theta, p.phi)) < 24).length); ok('12 ports inside five beams, 20 inside six', P.DIAG.every((p, i) => around[i] === (p.kind === 'P' ? 5 : 6)));

// ---------- The drawing follows them ----------
for (const id of ['beams', 'flas', 'beamPorts', 'mirrors']) { let w = 0; P.BEAMS.forEach((b, i) => { const pc = of(id).find((x) => x.userData.label === 'Beam ' + b.name); w = Math.max(w, pc ? ang(new THREE.Vector3(0, 0, 1).transformDirection(pc.matrixWorld), U[i]) : 180); }); ok(`${id} point along the published angles`, w < 1e-3); }
const tips = of('beams').map((pc) => { let lo = 9; each(meshes(pc).filter((m) => m.userData.sub === 'Focused beam'), (q) => { lo = Math.min(lo, q.length()); }); return lo; }); ok('all 60 drawn beams meet at the centre', tips.length === 60 && Math.max(...tips) < 0.006, `within ${(Math.max(...tips) * 1000).toFixed(1)} mm`);
const bars = sub('targetBeams'), dirs = []; for (const m of bars) { const p = m.geometry.attributes.position, n = p.count / (m.geometry.userData.count || Math.round(p.count / (bars[0].geometry.attributes.position.count / P.BEAMS.filter((b) => b.cluster === 1).length || 1))); for (let i = 0; i < p.count; i++) dirs.push(new THREE.Vector3().fromBufferAttribute(p, i)); void n; }
ok('the target view shows a beam along each direction and nowhere else', U.every((u) => dirs.some((q) => ang(q, u) < 4.2)) && dirs.every((q) => closest(q) < 4.2));
const lens = radii(sub('flas', 'Focus lens')), mir = size(sub('mirrors', 'Mirror')); ok('lenses at 1.8 m', near((lens[0] + lens[1]) / 2, 1.8, 0.03), lens.map((x) => x.toFixed(3)).join(' to ')); void mir;
const optics = ['Phase plate', 'Focus lens', 'Blast window', 'Debris shield'], one = of('flas')[0], dist = optics.map((s) => { let a = 0, n = 0; each(meshes(one).filter((m) => m.userData.sub === s), (q) => { a += q.length(); n++; }); return a / n; }); ok('optics follow the published order towards the target', dist.every((x, i) => !i || x < dist[i - 1]), dist.map((x) => x.toFixed(3)).join(' > '));
const thick = { 'Focus lens': 0.022, 'Phase plate': 0.014, 'Blast window': 0.0254, 'Debris shield': 0.005 }; ok('optic thicknesses', Object.entries(thick).every(([s, t]) => { const gg = meshes(one).find((m) => m.userData.sub === s).geometry; gg.computeBoundingBox(); return near(gg.boundingBox.max.z - gg.boundingBox.min.z, t, 1e-6); }));
const lamp = (label) => meshes(of('diskAmps').find((p) => p.userData.label.startsWith(label))); ok('4 disks each, 12 and 80 lamps', ['Stage E', 'Stage F'].every((s) => lamp(s).find((m) => m.userData.sub === '4 glass disks').count === 4) && lamp('Stage E').find((m) => m.userData.sub === 'Flashlamps').count === 12 && lamp('Stage F').find((m) => m.userData.sub === 'Flashlamps').count === 80);

// ---------- Nothing stands in the light and nothing overlaps ----------
// Every vertex and triangle centre of a solid must keep out of all 60 light cones (inside the lens) and tubes (beyond it).
const D = globalThis.MachineGeometry.D, rayR = (z) => (z < D.lens ? D.beam * z / D.lens : D.beam);
const UF = Float64Array.from(U.flatMap((v) => [v.x, v.y, v.z])), MIX = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1 / 3, 1 / 3, 1 / 3], [0.5, 0.5, 0], [0, 0.5, 0.5], [0.5, 0, 0.5]];
function clash(id, s, skipOwn) {
  let worst = Infinity, at = 0, name = ''; const a = new THREE.Vector3(), b = a.clone(), c = a.clone(), N = new THREE.Matrix4();
  for (const pc of of(id)) for (const m of meshes(pc)) {
    const own = P.BEAMS.findIndex((b) => 'Beam ' + b.name === pc.userData.label);
    if (s && m.userData.sub !== s) continue; const p = m.geometry.attributes.position, ix = m.geometry.index?.array, n = ix ? ix.length : p.count;
    for (let k = 0; k < (m.isInstancedMesh ? m.count : 1); k++) {
      if (m.isInstancedMesh) { m.getMatrixAt(k, N); N.premultiply(m.matrixWorld); } else N.copy(m.matrixWorld);
      for (let i = 0; i < n; i += 3) {
        const o = ix ? [ix[i], ix[i + 1], ix[i + 2]] : [i, i + 1, i + 2];
        a.fromBufferAttribute(p, o[0]).applyMatrix4(N); b.fromBufferAttribute(p, o[1]).applyMatrix4(N); c.fromBufferAttribute(p, o[2]).applyMatrix4(N);
        for (const [x, y, z3] of MIX) {
          const X = a.x * x + b.x * y + c.x * z3, Y = a.y * x + b.y * y + c.y * z3, Z = a.z * x + b.z * y + c.z * z3, l = X * X + Y * Y + Z * Z;
          for (let j = 0; j < 60; j++) {
            const z = X * UF[3 * j] + Y * UF[3 * j + 1] + Z * UF[3 * j + 2]; if (z < 0.02 || z > 3.35 || (skipOwn && j === own)) continue;
            const gap = Math.sqrt(Math.max(0, l - z * z)) - rayR(z); if (gap < worst) { worst = gap; at = j; name = pc.userData.label; }
          }
        }
      }
    }
  }
  const where = name + ' / beam ' + P.BEAMS[at].name;
  return [worst, where];
}
for (const [id, s, own] of [['shell'], ['beamPorts'], ['diagPorts'], ['frame'], ['legs'], ['tims'], ['instruments'], ['viewers'], ['tps'], ['cryostat'], ['shroud'], ['flas', 'Outer sleeve'], ['flas', 'Phase plate', true], ['mirrors', null, true]]) { const [gap, where] = clash(id, s, own); ok(`${id}${s ? ' (' + s.toLowerCase() + ')' : ''} keeps clear of the light`, gap > 0, `${(gap * 1000).toFixed(0)} mm at ${where}`); }
// Neighbouring optics, port tubes and instruments: axes far enough apart at the radius where each is widest.
const sepAt = (r) => 2 * r * Math.sin(20.61 * DEG / 2); ok('final optics of neighbours do not touch', sepAt(D.sleeve.from) > 2 * (D.sleeve.rOut + 0.025), `${sepAt(D.sleeve.from).toFixed(3)} m between axes`);
ok('mirrors of neighbours do not touch', sepAt(D.mirror.r) > 2 * D.mirror.a, `${sepAt(D.mirror.r).toFixed(2)} m between centres`);
const boxes = of('mirrors').map((pc) => { const pts = []; each(meshes(pc), (q) => pts.push(q.clone())); return pts; }); let nearest = Infinity; for (let i = 0; i < 60; i++) for (let j = 0; j < i; j++) if (ang(U[i], U[j]) < 45) for (let a = 0; a < boxes[i].length; a += 7) for (let b = 0; b < boxes[j].length; b += 7) nearest = Math.min(nearest, boxes[i][a].distanceTo(boxes[j][b])); ok('nor do their mounts', nearest > 0.05, `${nearest.toFixed(2)} m`);
const heads = { P: D.port.P + 0.07, H: D.port.H + 0.075 }; ok('port flanges leave room for the final optics', P.DIAG.every((p) => U.every((u) => 2 * D.port.diagEnd * Math.sin(ang(u, dir(p.theta, p.phi)) * DEG / 2) > heads[p.kind] + D.sleeve.rOut + 0.025)), Math.min(...P.DIAG.map((p) => Math.min(...U.map((u) => 2 * D.port.diagEnd * Math.sin(ang(u, dir(p.theta, p.phi)) * DEG / 2))) - heads[p.kind] - D.sleeve.rOut - 0.025)).toFixed(3) + ' m');
const low = size(sub('cryostat')), lg = size(sub('legs')); ok('legs and pylon stand on one floor', near(low.min.z, D.floor, 0.001) && near(lg.min.z, D.floor, 0.02), `${low.min.z.toFixed(2)}, ${lg.min.z.toFixed(2)}`);
const w = size(sub('cmpBeams')), n = size(sub('cmpHohlraum')); ok('the two halves of the comparison stand apart', w.max.x < n.min.x - 0.5);
const chamberSign = size(sub('pathEnd', 'Chamber symbol')), dr = size(sub('driver')); ok('the driver stands clear of the chamber symbol', chamberSign.max.z < dr.min.z || chamberSign.max.x < dr.min.x, `${chamberSign.max.z.toFixed(2)} under ${dr.min.z.toFixed(2)}`);
console.log(`\n${bad ? bad + ' FAILED' : 'All geometry checks passed'}`); process.exit(bad ? 1 : 0);
