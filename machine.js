// OMEGA, 60 beams: four drawings at their own scale, z up. chamber in metres, target and compare in millimetres, path
// without scale. Source ids refer to data.js. Values without an id are drawing choices.
// Mesh modes: 'front' leaves in Cutaway; 'lid' leaves in Cutaway, Explode and Inspect; 'detail' shows only in the piece
// being inspected.
(function (root) {
  const D = {
    chamber: { rOut: 1.65, wall: 0.08, cut: [-130, -16] }, // S4. The source does not say whether 3.3 m is inside or outside
    port: { B: 0.15, H: 0.30, P: 0.225, tube: 0.02, beamEnd: 1.705, diagEnd: 1.76 }, // bores: 1989 design, S8
    lens: 1.8, beam: 0.1375, // S3: focal length, about 275 mm beam at the lens
    // Rest radius of each optic, half diameter, thickness (S3) and radius after Take apart, in metres from the centre.
    optics: [
      ['Debris shield', 'glass', 1.722, 0.1485, 0.005, 1.80], ['Blast window', 'glass', 1.752, 0.1625, 0.0254, 1.95],
      ['Focus lens', 'lens', 1.80, 0.1625, 0.022, 2.13], ['Phase plate', 'crystal', 1.868, 0.155, 0.014, 2.30]
    ],
    sleeve: { rIn: 0.166, rOut: 0.2, from: 1.707, len: 0.33, to: 2.42 },
    frame: { from: 2.2, to: 3.0, tube: 0.225, bore: 0.165, r0: 2.32, r1: 2.86, flange: 0.27 }, // outer ends S3
    mirror: { r: 3.6, a: 0.254, b: 0.1778, t: 0.0508 }, // S3: 14 × 20 × 2 in
    floor: -5.0,
    capsule: { gas: 0.418, ice: 0.4605, inner: 0.4627, outer: 0.4679, stalk: 0.0075 }, // S10, S11
    spot: 0.415, // S13
    compare: { omegaX: -6.4, nifX: 5.6, hohlR: 3.2, hohlH: 11.24, hole: 1.55, capsule: 1.05 } // S15
  };
  function build(THREE, paint) {
    const { BEAMS, DIAG, EDGES } = root.OMEGA_PORTS, Shell = root.SphereShell;
    const V = (x, y, z) => new THREE.Vector3(x, y, z), DEG = Math.PI / 180, Z = V(0, 0, 1);
    const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
    const shift = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
    const dirOf = (t, f) => V(...Shell.dir(t, f));
    const rootGroup = new THREE.Group(), pieces = [];

    // ---------- Geometry helpers. Closed solids keep their faces outward, so a back face on screen is a cut. ----------
    function merge(list) {
      const pos = [], nor = [], idx = [];
      for (const g of list) {
        const p = g.attributes.position, n = g.attributes.normal, base = pos.length / 3;
        for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); }
        if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(base + g.index.getX(i));
        else for (let i = 0; i < p.count; i++) idx.push(base + i);
      }
      const out = new THREE.BufferGeometry();
      out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
      out.setIndex(idx);
      return out;
    }
    const box = (x, y, z, X = 0, Y = 0, Z0 = 0) => new THREE.BoxGeometry(x, y, z).translate(X, Y, Z0);
    const cyl = (r1, r2, len, z = 0, seg = 32) => new THREE.CylinderGeometry(r2, r1, len, seg).rotateX(Math.PI / 2).translate(0, 0, z + len / 2); // r1 at z, r2 at z + len
    function ring(rIn, rOut, depth, z = 0, seg = 32) {
      const s = new THREE.Shape(); s.absarc(0, 0, rOut, 0, Math.PI * 2, false);
      const h = new THREE.Path(); h.absarc(0, 0, rIn, 0, Math.PI * 2, true); s.holes.push(h);
      return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: seg }).translate(0, 0, z);
    }
    // A plate w × h with rectangular openings [x, y, w, h].
    function plate(w, h, depth, holes = [], z = 0) {
      const rect = (P, x, y, a, b, ccw) => { const q = [[-a, -b], [a, -b], [a, b], [-a, b]]; if (!ccw) q.reverse(); q.forEach(([i, j], k) => (k ? P.lineTo(x + i, y + j) : P.moveTo(x + i, y + j))); P.closePath(); return P; };
      const s = rect(new THREE.Shape(), 0, 0, w / 2, h / 2, true);
      for (const [x, y, a, b] of holes) s.holes.push(rect(new THREE.Path(), x, y, a / 2, b / 2, false));
      return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }).translate(0, 0, z);
    }
    // A solid of revolution over part of a turn, from a counterclockwise [r, z] polygon.
    function arc(profile, start = 0, length = 360, steps = Math.max(2, Math.ceil(length / 5))) {
      const p = profile.map(([x, z]) => new THREE.Vector2(x, z)), n = p.length, pos = [], nor = [], ix = [];
      const put = (v, a, nr, nz, na = 0) => { const c = Math.cos(a * DEG), s = Math.sin(a * DEG); pos.push(v.x * c, v.x * s, v.y); nor.push(nr * c - na * s, nr * s + na * c, nz); };
      for (let j = 0; j < n; j++) {
        const q = p[(j + 1) % n], l = q.distanceTo(p[j]); if (l < 1e-12) continue;
        const nr = (q.y - p[j].y) / l, nz = -(q.x - p[j].x) / l, base = pos.length / 3;
        for (let k = 0; k <= steps; k++) {
          const t = start + length * k / steps, b = base + 2 * k;
          put(p[j], t, nr, nz); put(q, t, nr, nz);
          if (k < steps) { if (p[j].x > 1e-9) ix.push(b, b + 2, b + 1); if (q.x > 1e-9) ix.push(b + 1, b + 2, b + 3); }
        }
      }
      if (length < 360) for (const end of [0, 1]) {
        const base = pos.length / 3; p.forEach((v) => put(v, start + length * end, 0, 0, end ? 1 : -1));
        for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(p, [])) ix.push(base + a, base + (end ? c : b), base + (end ? b : c));
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
      g.setIndex(ix); return g;
    }
    const fromShell = (s) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(s.position, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(s.normal, 3));
      g.setIndex(s.index); return g;
    };
    // A straight-sided bar with a square section: half width a at p, b at q.
    function beamBar(p, q, a, b, u, w) {
      const at = (c, k, i) => c.clone().addScaledVector(u, [1, 1, -1, -1][i] * k).addScaledVector(w, [-1, 1, 1, -1][i] * k);
      const P = seq(4, (i) => at(p, a, i)), Q = seq(4, (i) => at(q, b, i)), pos = [], ix = [];
      const quad = (...c) => { const o = pos.length / 3; c.forEach((v) => pos.push(v.x, v.y, v.z)); ix.push(o, o + 1, o + 2, o, o + 2, o + 3); };
      for (let i = 0; i < 4; i++) quad(P[i], P[(i + 1) % 4], Q[(i + 1) % 4], Q[i]);
      quad(P[3], P[2], P[1], P[0]); quad(...Q);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
    }

    // ---------- Pieces ----------
    // A frame whose +z points along (theta, phi), +x along growing theta and +y along growing phi.
    function frame(theta, phi, origin = V(0, 0, 0)) {
      const z = dirOf(theta, phi), y = V(-Math.sin(phi * DEG), Math.cos(phi * DEG), 0), g = new THREE.Group();
      g.applyMatrix4(new THREE.Matrix4().makeBasis(y.clone().cross(z), y, z).setPosition(origin)); rootGroup.add(g); return g;
    }
    // `apart` and `detach` are given in page axes and stored in the frame of the parent.
    function piece(part, label, parent, o = {}) {
      const g = new THREE.Group(), inv = parent.quaternion.clone().invert();
      const local = (v) => (v || V(0, 0, 0)).clone().applyQuaternion(inv);
      Object.assign(g.userData, { part, label, apart: local(o.apart), detach: local(o.detach), front: !!o.front });
      parent.add(g); pieces.push(g); return g;
    }
    const tag = (pc, m, sub, o) => { m.userData.sub = sub; m.userData.ex = (o.ex || V(0, 0, 0)).clone(); if (o.mode) m.userData.mode = o.mode; pc.add(m); return m; };
    const add = (pc, geometry, tone, sub, o = {}) => tag(pc, paint(geometry, tone, { part: pc.userData.part }), sub, o);
    const addInst = (pc, geometry, tone, matrices, sub, o = {}) => matrices.length && tag(pc, paint.instanced(geometry, tone, matrices, { part: pc.userData.part }), sub, o);
    const still = () => { const g = new THREE.Group(); rootGroup.add(g); return g; };
    const [cut0, cut1] = D.chamber.cut;
    // Whatever sits on the removed sector leaves with it. Hardware near the pole stays.
    const inCut = (theta, phi) => theta > 10 && theta < 170 && Shell.inSector(Shell.dir(theta, phi), cut0, cut1);

    // A round rod between two points.
    function rod(p, q, r, seg = 12) {
      const d = q.clone().sub(p), l = d.length();
      return new THREE.CylinderGeometry(r, r, l, seg).applyMatrix4(new THREE.Matrix4().compose(p.clone().add(q).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.divideScalar(l)), V(1, 1, 1)));
    }
    // A hexagonal tube along z.
    function hexTube(rIn, rOut, z0, z1) {
      const s = new THREE.Shape(), h = new THREE.Path();
      for (let i = 0; i < 6; i++) s[i ? 'lineTo' : 'moveTo'](rOut * Math.cos(i * Math.PI / 3), rOut * Math.sin(i * Math.PI / 3)); s.closePath();
      h.absarc(0, 0, rIn, 0, Math.PI * 2, true); s.holes.push(h);
      return new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false, curveSegments: 28 }).translate(0, 0, z0);
    }
    const at3 = (x, y, z, pos) => new THREE.Matrix4().makeBasis(x, y, z).setPosition(pos);
    const viewRight = V(Math.cos(22 * DEG), Math.sin(22 * DEG), 0); // to the right on screen from the home direction, -68°

    // ================================================= Chamber (m) =================================================
    {
      const C = D.chamber, P = D.port, rIn = C.rOut - C.wall, side = (t) => (t < 89 ? 1 : t > 91 ? -1 : 0);
      const lift = (p, along, up) => dirOf(p.theta, p.phi).multiplyScalar(along).add(V(0, 0, side(p.theta) * up));
      const half = (r) => Math.asin((r + P.tube) / rIn) / DEG;
      const holes = [...BEAMS.map((b) => ({ dir: Shell.dir(b.theta, b.phi), half: half(P.B) })), ...DIAG.map((p) => ({ dir: Shell.dir(p.theta, p.phi), half: half(P[p.kind]) }))];
      const m = Shell.mesh(holes, { spacing: 4.4, ringPoints: 28, meridians: [cut0, cut1], equator: true }), front = (q) => Shell.inSector(q, cut0, cut1);
      for (const s of [1, -1]) {
        const pc = piece('shell', s > 0 ? 'Upper half' : 'Lower half', still(), { apart: V(0, 0, s * 1.3) });
        add(pc, fromShell(Shell.solid(m, rIn, C.rOut, (q) => q[2] * s > 0 && !front(q))), 'alu', 'Aluminium shell', { mode: 'back' });
        add(pc, fromShell(Shell.solid(m, rIn, C.rOut, (q) => q[2] * s > 0 && front(q))), 'alu', 'Aluminium shell', { mode: 'front' });
      }
      const tube = (r, end, lip, start = rIn + 0.004) => merge([ring(r, r + P.tube, end - start, start, 28), ring(r + P.tube, r + lip, 0.03, end - 0.03, 28)]);
      const beamTube = tube(P.B, P.beamEnd, 0.06), dTube = { H: tube(P.H, P.diagEnd, 0.075), P: tube(P.P, P.diagEnd, 0.07) }, cover = { H: cyl(P.H + 0.07, P.H + 0.07, 0.03, P.diagEnd + 0.002, 32), P: cyl(P.P + 0.065, P.P + 0.065, 0.03, P.diagEnd + 0.002, 32) };
      const F = D.frame, S = D.sleeve, M = D.mirror, a45 = Math.SQRT1_2;
      // The light comes in sideways and turns 90° at the target mirror. Which side it comes from is a drawing choice.
      const mirrorPlate = new THREE.CylinderGeometry(1, 1, M.t, 40).rotateX(Math.PI / 2).scale(M.a, M.b, 1);
      const cone = new THREE.CylinderGeometry(D.beam, D.beam * 0.004 / D.lens, D.lens - 0.004, 32, 1).rotateX(Math.PI / 2).translate(0, 0, (D.lens + 0.004) / 2);
      const straight = cyl(D.beam, D.beam, M.r - D.lens, D.lens, 32), arriving = new THREE.CylinderGeometry(D.beam, D.beam, 0.72, 32).translate(0, -0.36, M.r);
      const sleeve = merge([ring(S.rIn, S.rOut, S.len, S.from, 36), ring(S.rOut, S.rOut + 0.025, 0.03, S.from, 36), ring(S.rOut, S.rOut + 0.025, 0.03, S.from + S.len - 0.03, 36), box(0.05, 0.13, 0.26, S.rOut + 0.02, 0, S.from + 0.17)]);
      for (const b of BEAMS) {
        const label = 'Beam ' + b.name, g = frame(b.theta, b.phi), f = inCut(b.theta, b.phi), v = dirOf(b.theta, b.phi), axis = V(0, 0, 1), sideways = viewRight.clone().multiplyScalar(v.dot(viewRight) > 0 ? 6.6 : -6.6);
        const port = piece('beamPorts', label, g, { apart: lift(b, 0.35, 1.3), front: f }); add(port, beamTube, 'steel2', 'Port tube');
        const fl = piece('flas', label, g, { apart: lift(b, 0.95, 1.3), front: f });
        add(fl, sleeve, 'steel', 'Outer sleeve', { ex: axis.clone().multiplyScalar(S.to - S.from) });
        for (const [sub, tone, r, hr, t, to] of D.optics) {
          let body = cyl(hr, hr, t, r - t / 2, 40);
          if (tone === 'lens') body = new THREE.LatheGeometry([...seq(9, (i) => new THREE.Vector2(hr * i / 8, -t / 2)), ...seq(9, (i) => { const q = 1 - i / 8; return new THREE.Vector2(hr * q, t / 2 - 0.015 * q * q); })], 40).rotateX(Math.PI / 2).translate(0, 0, r);
          add(fl, body, tone, sub, { ex: axis.clone().multiplyScalar(to - r), mode: 'detail' });
        }
        const mi = piece('mirrors', label, g, { apart: v.clone().multiplyScalar(0.8).add(sideways), front: f });
        // Mirror: lit face towards the chamber and the incoming light (local -z and -y).
        const tilt = new THREE.Matrix4().makeRotationX(45 * DEG).setPosition(0, 0, M.r), put = (geo, dz) => geo.clone().rotateZ(Math.PI / 2).translate(0, 0, dz).applyMatrix4(tilt);
        add(mi, put(mirrorPlate, M.t / 2), 'mirror', 'Mirror');
        add(mi, merge([put(box(0.46, 0.34, 0.026), M.t + 0.05), put(box(0.46, 0.34, 0.026), M.t + 0.13), ...[[0.19, 0.1], [-0.19, 0.1], [0, -0.13]].map(([x, y]) => put(cyl(0.018, 0.018, 0.12, 0, 10).translate(x, y, 0), M.t + 0.028))]), 'steel2', 'Mirror mount');
        add(mi, merge([[0.2, 0.07], [-0.2, 0.07]].map(([x, y]) => rod(V(x, y, F.to + 0.002), V(x * 0.92, 0.17, M.r + 0.27), 0.02))), 'steel2', 'Mirror mount');
        const bp = piece('beams', label, g, { front: f });
        add(bp, cone, 'uv', 'Focused beam'); add(bp, merge([straight, arriving]), 'uv', 'Beam before the lens');
      }

      // Target mirror structure: a tube on every beam and an I-beam along every side of the net.
      const V3s = BEAMS.map((b) => dirOf(b.theta, b.phi)), onRight = (v) => v.dot(viewRight) > 0, hex = hexTube(F.bore, F.tube, F.from, F.to);
      const tubeAt = (b) => { const z = dirOf(b.theta, b.phi), y = V(-Math.sin(b.phi * DEG), Math.cos(b.phi * DEG), 0); return at3(y.clone().cross(z), y, z, V(0, 0, 0)); };
      const beamOf = ([i, j]) => {
        const mid = V3s[i].clone().add(V3s[j]).normalize(), x = V3s[j].clone().sub(V3s[i]).normalize(), y = mid.clone().cross(x), ang = V3s[i].angleTo(V3s[j]) / 2, len = (r) => 2 * (r * Math.tan(ang) - F.tube * 0.95), rm = (F.r0 + F.r1) / 2;
        return merge([box(len(F.r0), F.flange, 0.028, 0, 0, F.r0), box(len(F.r1), F.flange, 0.028, 0, 0, F.r1), box(len(rm), 0.028, F.r1 - F.r0 - 0.028, 0, 0, rm)]).applyMatrix4(at3(x, y, mid, V(0, 0, 0)));
      };
      const inFront = (v) => Shell.inSector([v.x, v.y, v.z], cut0, cut1) && Math.abs(v.z) < 0.985;
      for (const s of [1, -1]) {
        const pc = piece('frame', s > 0 ? 'Right half' : 'Left half', still(), { apart: viewRight.clone().multiplyScalar(s * 6.6) });
        for (const fr of [false, true]) {
          const o = { mode: fr ? 'front' : 'back' };
          addInst(pc, hex, 'frame', BEAMS.filter((b, i) => onRight(V3s[i]) === (s > 0) && inFront(V3s[i]) === fr).map(tubeAt), 'Hexagonal tubes', o);
          const list = EDGES.filter(([i, j]) => { const q = V3s[i].clone().add(V3s[j]).normalize(); return onRight(q) === (s > 0) && inFront(q) === fr; });
          if (list.length) add(pc, merge(list.map(beamOf)), 'frame', 'I-beams', o);
        }
      }
      for (let k = 0; k < 6; k++) {
        const f = 24 + 60 * k, u = V(Math.cos(f * DEG), Math.sin(f * DEG), 0), w = V(-u.y, u.x, 0), top = u.clone().multiplyScalar(1.62).setZ(-2.28), foot = u.clone().multiplyScalar(2.55).setZ(D.floor + 0.04), ax = top.clone().sub(foot), len = ax.length(); ax.normalize();
        const leg = plate(0.44, 0.24, len, [[0, 0, 0.38, 0.18]]).applyMatrix4(at3(w, ax.clone().cross(w), ax, foot));
        add(piece('legs', `Leg at ${f}°`, still(), { apart: V(0, 0, -1.6).addScaledVector(u, 1.1) }), merge([leg, box(0.62, 0.62, 0.04).rotateZ(f * DEG).translate(foot.x, foot.y, D.floor + 0.02)]), 'frame', 'Box-beam leg');
      }

      // Diagnostic ports and what stands on them.
      const arms = [['TIM 1 · P3', 'P3', 1.25], ['TIM 2 · H3', 'H3', 0.75], ['TIM 3 · H18', 'H18', 0.95], ['TIM 4 · P6', 'P6', 0.6], ['TIM 5 · H14', 'H14', 0.8], ['TIM 6 · P7', 'P7', 1.1]];
      const inst = [['Gated X-ray microscope · H9', 'H9', 0.24, 1.0], ['X-ray power sensor · H16', 'H16', 0.2, 0.9]], views = [['Viewer x · P5', 63.435, 270], ['Viewer y · H6A', 77.28, 19.96]]; // S4
      const busy = new Set(['P1', 'P12', 'H2', 'P5', 'H6', ...arms.map((x) => x[1]), ...inst.map((x) => x[1])]), byName = Object.fromEntries(DIAG.map((p) => [p.name, p]));
      for (const p of DIAG) {
        const pc = piece('diagPorts', p.name, frame(p.theta, p.phi), { apart: lift(p, 0.35, 1.3), front: inCut(p.theta, p.phi) });
        add(pc, dTube[p.kind], 'steel2', 'Port tube'); if (!busy.has(p.name)) add(pc, cover[p.kind], 'steel', 'Port cover');
      }
      const plug = (p, r) => { const o = P[p.kind] + (p.kind === 'H' ? 0.07 : 0.065); return ring(r, o, 0.03, P.diagEnd + 0.002, 32); };
      for (const [label, port, tip] of arms) {
        const p = byName[port], pc = piece('tims', label, frame(p.theta, p.phi), { apart: lift(p, 2.3, 1.3), front: inCut(p.theta, p.phi) });
        add(pc, merge([plug(p, 0.17), cyl(0.17, 0.17, 1.45, P.diagEnd + 0.034), ...[0.05, 0.75, 1.4].map((z) => ring(0.17, 0.205, 0.05, P.diagEnd + z))]), 'steel', 'Housing');
        add(pc, cyl(0.125, 0.125, P.diagEnd + 0.03 - tip - 0.34, tip + 0.34), 'steel2', 'Shuttle tube');
        add(pc, merge([cyl(0.03, 0.12, 0.24, tip), cyl(0.12, 0.12, 0.098, tip + 0.24)]), 'accent', 'Instrument');
      }
      for (const [label, port, r, len] of inst) {
        const p = byName[port]; add(piece('instruments', label, frame(p.theta, p.phi), { apart: lift(p, 1.9, 1.3), front: inCut(p.theta, p.phi) }), merge([plug(p, r), cyl(r, r, len, P.diagEnd + 0.034), cyl(r * 0.6, r * 0.6, 0.22, P.diagEnd + 0.034 + len)]), 'accent', 'Instrument housing');
      }
      for (const [label, theta, phi] of views) {
        const p = { theta, phi, kind: label.includes('P5') ? 'P' : 'H' };
        const pc = piece('viewers', label, frame(theta, phi), { apart: lift(p, 1.9, 1.3), front: inCut(theta, phi) });
        add(pc, merge([p.kind === 'P' ? plug(p, 0.1) : cyl(0.32, 0.32, 0.03, P.diagEnd + 0.002), cyl(0.1, 0.1, 1.1, P.diagEnd + 0.034), cyl(0.14, 0.14, 0.26, P.diagEnd + 1.134)]), 'accent', 'Telescope');
      }
      {
        const p = byName.H2, pc = piece('tps', 'Port H2, drawn back', frame(p.theta, p.phi), { apart: lift(p, 2.1, 1.3), front: inCut(p.theta, p.phi) });
        add(pc, merge([plug(p, 0.16), cyl(0.16, 0.16, 1.3, P.diagEnd + 0.034), ring(0.16, 0.2, 0.05, P.diagEnd + 0.65), box(0.3, 0.3, 0.2, 0, 0, P.diagEnd + 1.43)]), 'steel', 'Airlock housing');
        add(pc, merge([cyl(0.05, 0.07, 0.86, 0.96), cyl(0.004, 0.012, 0.1, 0.86)]), 'copper', 'Positioner rod');
      }
      // Cryogenic system on the vertical axis (S14). It must fit between the five lowest and five highest beams.
      const low = [[0.0009, -0.07], [0.012, -0.12], [0.05, -0.3], [0.05, -0.62], [0.1, -0.64], [0.1, -0.78]], rev = (list) => list.slice().reverse();
      const turned = (list) => { const top = list[0][1], bot = list[list.length - 1][1]; return arc([[0, bot], ...rev(list), [0, top]], 0, 360, 48); };
      const cr = piece('cryostat', 'At the chamber centre', still(), { apart: V(0, 0, -0.9) });
      add(cr, turned(low), 'copper', 'Moving cryostat');
      add(cr, turned([[0.105, -0.782], [0.17, -1.0], [0.2, -1.2], [0.2, D.floor + 0.3]]), 'steel', 'Lower pylon');
      add(cr, turned([[0.34, D.floor + 0.298], [0.34, D.floor]]), 'steel2', 'Lower pylon');
      const up = piece('shroud', 'Pulled up, just before the shot', still(), { apart: V(0, 0, 0.9) });
      add(up, arc([[0.055, 0.42], [0.075, 0.42], [0.075, 1.02], [0.055, 1.02]], 0, 360, 40), 'gold', 'Upper shroud');
      add(up, turned([[0.13, 1.6], [0.13, 1.03], [0.08, 0.98]]), 'steel2', 'Shroud retractor');
      add(up, merge([turned([[0.2, 3.9], [0.2, 1.602]]), ...seq(7, (i) => ring(0.198, 0.235, 0.03, 2.0 + i * 0.065, 40)), cyl(0.3, 0.3, 0.05, 3.9, 40)]), 'steel', 'Upper pylon');
      const tg = piece('speck', 'Chamber centre', still()), c = D.capsule;
      add(tg, new THREE.SphereGeometry(c.outer / 1000, 40, 24).rotateX(Math.PI / 2), 'plastic', 'Capsule at true size');
      add(tg, cyl(c.stalk / 1000, c.stalk / 1000, 0.07 - c.outer / 1000, -0.0702, 8), 'glass', 'Stalk at true size');
    }

    // ================================================= Target (mm) =================================================
    const [t0, t1] = D.chamber.cut, span = (t1 - t0 + 360) % 360, c = D.capsule;
    const ball = Shell.mesh([], { spacing: 3.2, meridians: [t0, t1] }), inFrontQ = (q) => Shell.inSector(q, t0, t1);
    const shells = (pc, k, list) => list.forEach(([sub, tone, r0, r1, off]) => {
      const ex = viewRight.clone().multiplyScalar(off || 0);
      add(pc, fromShell(Shell.solid(ball, r0 * k, r1 * k, (q) => !inFrontQ(q))), tone, sub, { ex, mode: 'back' });
      add(pc, fromShell(Shell.solid(ball, r0 * k, r1 * k, inFrontQ)), tone, sub, { ex, mode: 'lid' });
    });
    const thin = (b, from, to, r, seg = 14) => rod(dirOf(b.theta, b.phi).multiplyScalar(from), dirOf(b.theta, b.phi).multiplyScalar(to), r, seg);
    {
      const cap = piece('capsule', 'Chamber centre', still(), { apart: viewRight.clone().multiplyScalar(0.62) });
      shells(cap, 1, [['Fuel ice', 'ice', c.gas, c.ice, 1.05], ['Plastic, deuterated', 'plastic2', c.ice, c.inner, 2.1], ['Plastic with silicon', 'plastic', c.inner, c.outer, 3.15]]);
      add(cap, new THREE.SphereGeometry(c.gas - 0.0006, 64, 40).rotateX(Math.PI / 2), 'vapour', 'Fuel vapour');
      add(piece('stalk', 'Below the capsule', still(), { apart: V(0, 0, -0.5) }), cyl(c.stalk, c.stalk, 0.72, -c.outer - 0.7195, 20), 'glass', 'Stalk');
      for (let k = 1; k <= 6; k++) {
        const pc = piece('targetBeams', 'Cluster ' + k, still());
        for (const fr of [false, true]) { const list = BEAMS.filter((b) => b.cluster === k && inCut(b.theta, b.phi) === fr); if (list.length) add(pc, merge(list.map((b) => thin(b, c.outer + 0.004, 1.22, 0.032))), 'uv', 'Beams, drawn thin', { mode: fr ? 'front' : 'back' }); }
      }
      const b20 = BEAMS.find((b) => b.name === 20);
      add(piece('spot', 'Beam 20', still()), thin(b20, 0.225, 1.3, D.spot, 48), 'uv2', 'Beam at its real width');
    }

    // ================================================= Direct and indirect drive, one scale (mm) =================================================
    {
      const K = D.compare, group = (x) => { const g = new THREE.Group(); g.position.set(x, 0, 0); rootGroup.add(g); return g; }, L = group(K.omegaX), Rr = group(K.nifX), wall = 0.12, hh = K.hohlH / 2;
      add(piece('cmpCapsule', 'OMEGA', L, { apart: V(-1.5, 0, 0) }), new THREE.SphereGeometry(c.outer, 48, 32).rotateX(Math.PI / 2), 'plastic', 'Capsule, whole');
      add(piece('cmpBeams', 'OMEGA', L), merge(BEAMS.map((b) => thin(b, c.outer + 0.01, 3.7, 0.08, 12))), 'uv', '60 beams on the capsule');
      const can = [[K.hohlR - wall, 0.004], [K.hohlR, 0.004], [K.hohlR, hh], [K.hole, hh], [K.hole, hh - wall], [K.hohlR - wall, hh - wall]], flip = (p) => p.map(([r, z]) => [r, -z]).reverse();
      const ho = piece('cmpHohlraum', 'NIF', Rr, { apart: V(0, 0, 0) });
      for (const s of [1, -1]) {
        const p = s > 0 ? can : flip(can), sub = s > 0 ? 'Upper half' : 'Lower half', ex = V(0, 0, s * 3);
        add(ho, arc(p, 0, 180), 'gold', sub, { ex, mode: 'back' }); add(ho, arc(p, 180, 180), 'gold', sub, { ex, mode: 'front' });
      }
      add(piece('cmpNifCapsule', 'NIF', Rr, { apart: V(6.2, 0, 0) }), new THREE.SphereGeometry(K.capsule, 48, 32).rotateX(Math.PI / 2), 'diamond', 'Capsule inside the can');
      // One bar per quad: cone angles and counts published (S16, S17), positions round the axis evenly spread, turned so that none lines up with the capsule.
      const bars = [];
      for (const s of [1, -1]) for (const [t, n, off] of [[23.5, 4, 45], [30, 4, 22.5], [44.5, 8, 11], [50, 8, 33.5]]) for (let i = 0; i < n; i++) {
        const v = dirOf(t, off + i * 360 / n); v.z *= s; const len = (K.hohlR - wall - 0.03) / Math.sin(t * DEG), hole = V(0, 0, s * hh);
        bars.push(rod(hole.clone().addScaledVector(v, -len), hole.clone().addScaledVector(v, 2.6), 0.08, 10));
      }
      add(piece('cmpNifBeams', 'NIF', Rr), merge(bars), 'uv', '48 quads on the wall');
      add(piece('cmpXrays', 'NIF', Rr), cyl(K.hohlR - wall - 0.06, K.hohlR - wall - 0.06, K.hohlH - 2 * wall - 0.1, -hh + wall + 0.05, 48), 'xray', 'X-ray bath');
    }

    // ================================================= Beam path (no scale) =================================================
    {
      const at = (x, z) => { const g = new THREE.Group(); g.position.set(x, 0, z); rootGroup.add(g); return g; }, lieX = (g) => g.rotateY(Math.PI / 2), up = 4.6;
      const B = (mm) => mm / 280 * 0.7; // beam radius in the drawing: true proportions between stages
      const cabinet = merge([box(1.7, 1.2, 1.3), box(1.8, 1.3, 0.08, 0, 0, 0.69), box(1.8, 1.3, 0.08, 0, 0, -0.69), box(1.2, 0.06, 0.4, 0, -0.63, 0.15)]);
      for (const [label, x] of [['Oscillator', 16.2], ['Ring amplifier', 13.5], ['Driver rod amplifier', 10.8]]) add(piece('driver', label, at(x, 0)), cabinet, 'steel2', 'Cabinet');
      // Splitters: the extra beams leave as short stubs.
      const split = (label, x, z, mm, n) => {
        const pc = piece('splitters', label, at(x, z)), r = B(mm) * 1.5 + 0.08;
        add(pc, merge(seq(n, (i) => box(0.05, r * 2, r * 2.6).rotateY(45 * DEG).translate((i - (n - 1) / 2) * 0.42, 0, 0))), 'crystal2', 'Splitter plates');
        add(pc, merge(seq(n - 1, (i) => rod(V((i - (n - 1) / 2) * 0.42, 0, 0), V((i - (n - 1) / 2) * 0.42, 0, 1.15), B(mm), 14))), 'ir', 'Beams to the other branches');
      };
      const rodAmp = (label, x, z, mm) => {
        const pc = piece('rodAmps', label, at(x, z)), r = mm / 280 * 0.7, L = 1.5;
        add(pc, lieX(cyl(r, r, L - 0.1, -L / 2 + 0.05, 32)), 'slab', 'Glass rod');
        addInst(pc, new THREE.CylinderGeometry(0.035, 0.035, L, 10).rotateZ(Math.PI / 2), 'lamp', seq(12, (i) => shift(0, (r + 0.09) * Math.cos(i * Math.PI / 6), (r + 0.09) * Math.sin(i * Math.PI / 6))), '12 flashlamps', { ex: V(0, 0, 1.5) });
        add(pc, lieX(merge([ring(r + 0.16, r + 0.22, L + 0.1, -L / 2 - 0.05), ring(r + 0.01, r + 0.3, 0.09, -L / 2 - 0.14), ring(r + 0.01, r + 0.3, 0.09, L / 2 + 0.05)])), 'steel', 'Amplifier head', { ex: V(0, 0, 3) });
      };
      const diskAmp = (label, x, z, mm) => {
        const pc = piece('diskAmps', label, at(x, z)), r = mm / 280 * 0.7, pitch = r * 1.05 + 0.12, L = 4 * pitch + 0.3, d = new THREE.CylinderGeometry(1, 1, 0.09, 36).rotateZ(Math.PI / 2).scale(1, r * 1.85, r * 1.02).rotateZ(56 * DEG);
        addInst(pc, d, 'slab', seq(4, (i) => shift((i - 1.5) * pitch, 0, 0)), '4 glass disks');
        // Lamps on both sides, facing the tilted disks (S2): 12 long ones along the beam, or 80 short ones across it.
        const along = mm === 150, w = r * 1.02 + 0.13;
        addInst(pc, along ? new THREE.CylinderGeometry(0.035, 0.035, L, 10).rotateZ(Math.PI / 2) : new THREE.CylinderGeometry(0.022, 0.022, 2 * r + 0.2, 8).rotateX(Math.PI / 2), 'lamp',
          [-1, 1].flatMap((s) => (along ? seq(6, (i) => shift(0, s * w, (i - 2.5) * r * 0.38)) : seq(40, (i) => shift((i - 19.5) * L / 41, s * w, 0)))), 'Flashlamps', { ex: V(0, 0, 2.1) });
        add(pc, lieX(plate(2 * r + 0.62, 2 * r + 0.62, L + 0.1, [[0, 0, 2 * r + 0.5, 2 * r + 0.5]], -L / 2 - 0.05)), 'steel', 'Amplifier case', { ex: V(0, 0, 4.4) });
      };
      const filter = (label, x0, x1, z, a, b) => { // a, b: beam at low x and at high x, mm
        const pc = piece('filters', label, at((x0 + x1) / 2, z)), L = (x1 - x0) / 2, ra = B(a) + 0.09, rb = B(b) + 0.09, n = 0.09, f = (rb - ra) / (ra + rb) * -L * 0.6;
        add(pc, lieX(arc([[ra, -L], [ra + 0.04, -L], [n + 0.04, f - 0.02], [n + 0.04, f + 0.02], [rb + 0.04, L], [rb, L], [n, f + 0.02], [n, f - 0.02]])), 'film', 'Vacuum tube');
        add(pc, lieX(merge([ring(ra - 0.03, ra + 0.12, 0.08, -L - 0.04), ring(rb - 0.03, rb + 0.12, 0.08, L - 0.04)])), 'steel2', 'Vacuum tube');
        add(pc, lieX(merge([cyl(ra - 0.03, ra - 0.03, 0.07, -L - 0.13), cyl(rb - 0.03, rb - 0.03, 0.07, L + 0.06)])), 'lens', 'Lenses');
        add(pc, lieX(ring(0.025, 0.085, 0.04, f - 0.02)), 'dark', 'Pinhole plate'); pc.userData.focus = (x0 + x1) / 2 + f;
        return (x0 + x1) / 2 + f;
      };
      split('A split: 1 to 3', 8.7, 0, 64, 3); rodAmp('Stage A, 64 mm rod', 6.7, 0, 64); const fA = filter('Stage A filter', 3.4, 5.5, 0, 56, 56);
      split('B split: 3 to 15', 1.7, 0, 64, 5); rodAmp('Stage B, 64 mm rod', -0.7, 0, 64); const fB = filter('Stage B filter', -3.9, -1.9, 0, 82, 56);
      rodAmp('Stage C, 90 mm rod', -5.4, 0, 90); const fC = filter('Stage C filter', -8.9, -6.6, 0, 82, 82), turnX = -10.6;
      split('C split: 15 to 30', -8.7, up, 82, 2); split('D split: 30 to 60', -7.1, up, 82, 2); rodAmp('Stage D, 90 mm rod', -5.2, up, 90); const fD = filter('Stage D filter', -4.0, -1.8, up, 82, 141);
      diskAmp('Stage E, 15 cm disks', 0.1, up, 150); const fE = filter('Stage E filter', 2.0, 4.6, up, 141, 189); diskAmp('Stage F, 20 cm disks', 6.8, up, 200); const fF = filter('Stage F filter', 9.1, 12.2, up, 189, 264);
      // Turning mirrors between the outward and the return leg, then the crystals, the wall and the two target bay mirrors.
      const w = B(275), mir = (pc, x, z, deg, s) => add(pc, merge([box(0.12, s, s * 1.35), box(0.1, s * 0.7, s * 0.9, -0.12)]).rotateY(-deg * DEG).translate(x, 0, z), 'mirror', 'Mirrors');
      const relay = piece('relay', 'West end of the laser bay', at(0, 0)); mir(relay, turnX, 0, 45, 0.7); mir(relay, turnX, up, -45, 0.7);
      const cx = piece('crystals', 'Before the shield wall', at(14.3, up)), fr = (x) => lieX(ring(w + 0.02, w + 0.17, 0.1, x - 0.05, 40));
      [['Polariser', 'crystal2', -1.2, -2.4], ['Doubler crystal', 'crystal', -0.35, -0.9], ['Tripler crystal', 'ice', 0.2, 0.6], ['Second tripler crystal', 'ice', 0.75, 2.1]].forEach(([sub, tone, x, dx]) => { add(cx, lieX(cyl(w + 0.015, w + 0.015, 0.09, x - 0.045, 40)), tone, sub, { ex: V(dx, 0, 0) }); add(cx, fr(x), 'steel2', sub, { ex: V(dx, 0, 0) }); });
      add(piece('wall', 'Between the two bays', at(16.3, up)), lieX(plate(4.4, 3.4, 0.5, [[0, 0, 1.7, 1.7]], -0.25)), 'concrete', 'Concrete wall');
      const tr = piece('transport', 'In the target bay', at(0, 0)), exX = 20.6, low2 = -4.9, endX = 13.4;
      add(tr, lieX(merge([cyl(w + 0.015, w + 0.015, 0.08, 17.9, 40)])).translate(0, 0, up), 'crystal2', 'Polarisation rotator'); add(tr, lieX(ring(w + 0.02, w + 0.17, 0.1, 17.89, 40)).translate(0, 0, up), 'steel2', 'Polarisation rotator');
      mir(tr, exX, up, -135, 1.6); mir(tr, exX, low2, 135, 1.6);
      const li = piece('pathLight', 'Oscillator to target', at(0, 0));
      const bar = (x0, z0, x1, z1, a, b = a) => new THREE.CylinderGeometry(b, a, Math.hypot(x1 - x0, z1 - z0), 28).applyMatrix4(new THREE.Matrix4().compose(V((x0 + x1) / 2, 0, (z0 + z1) / 2), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), V(x1 - x0, 0, z1 - z0).normalize()), V(1, 1, 1)));
      const r56 = B(56), r82 = B(82), r141 = B(141), r189 = B(189);
      add(li, merge([bar(15.3, 0, 14.4, 0, 0.05), bar(12.6, 0, 11.7, 0, 0.09), bar(9.9, 0, 5.5, 0, r56), bar(5.5, 0, fA, 0, r56, 0.012), bar(fA, 0, 3.4, 0, 0.012, r56), bar(3.4, 0, -1.9, 0, r56), bar(-1.9, 0, fB, 0, r56, 0.012), bar(fB, 0, -3.9, 0, 0.012, r82),
        bar(-3.9, 0, -6.6, 0, r82), bar(-6.6, 0, fC, 0, r82, 0.012), bar(fC, 0, -8.9, 0, 0.012, r82), bar(-8.9, 0, turnX, 0, r82), bar(turnX, 0, turnX, up, r82), bar(turnX, up, -4.0, up, r82), bar(-4.0, up, fD, up, r82, 0.012), bar(fD, up, -1.8, up, 0.012, r141),
        bar(-1.8, up, 2.0, up, r141), bar(2.0, up, fE, up, r141, 0.012), bar(fE, up, 4.6, up, 0.012, r189), bar(4.6, up, 9.1, up, r189), bar(9.1, up, fF, up, r189, 0.012), bar(fF, up, 12.2, up, 0.012, w), bar(12.2, up, 15.05, up, w)]), 'ir', 'Infrared beam');
      add(li, merge([bar(15.05, up, exX, up, w), bar(exX, up, exX, low2, w), bar(exX, low2, endX + 3.6, low2, w), bar(endX + 3.6, low2, endX + 0.1, low2, w, 0.02)]), 'uv', 'Ultraviolet beam');
      const end = piece('pathEnd', 'Target chamber', at(endX, low2));
      add(end, lieX(merge([ring(w + 0.03, w + 0.22, 0.75, 3.0, 40)])), 'steel', 'Focus lens assembly'); add(end, lieX(cyl(w + 0.02, w + 0.02, 0.16, 3.52, 40)), 'lens', 'Focus lens assembly');
      const dome = Shell.mesh([{ dir: [1, 0, 0], half: 18.5 }], { spacing: 6, meridians: [0, 180] });
      add(end, fromShell(Shell.solid(dome, 2.6, 2.74, (q) => q[1] > 0)), 'alu', 'Chamber symbol');
      add(end, new THREE.SphereGeometry(0.17, 28, 18), 'plastic', 'Capsule symbol');
    }

    // Drop zero-area triangles (poles, closed profiles) once per shared geometry.
    const done = new Set(), p0 = V(0, 0, 0), p1 = V(0, 0, 0), p2 = V(0, 0, 0);
    rootGroup.traverse((o) => {
      if (!o.isMesh || done.has(o.geometry)) return; done.add(o.geometry);
      const g = o.geometry, p = g.attributes.position, ix = g.index?.array, n = ix?.length ?? p.count, out = [];
      for (let j = 0; j < n; j += 3) {
        const t = [0, 1, 2].map((k) => (ix ? ix[j + k] : j + k));
        p0.fromBufferAttribute(p, t[0]); p1.fromBufferAttribute(p, t[1]).sub(p0); p2.fromBufferAttribute(p, t[2]).sub(p0);
        const l = p1.lengthSq() * p2.lengthSq(); if (l - p1.dot(p2) ** 2 > l * 1e-8) out.push(...t);
      }
      if (out.length !== n) g.setIndex(out);
      g.computeBoundingBox(); g.computeBoundingSphere();
    });
    return { root: rootGroup, pieces };
  }
  root.MachineGeometry = { build, D };
})(typeof window !== 'undefined' ? window : globalThis);
