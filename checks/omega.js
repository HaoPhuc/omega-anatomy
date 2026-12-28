// omega.js: the four scales, the published counts, the optics train, the capsule and the comparison with NIF.
await settle();
const D = A.docs, pieces = (id) => A.piecesOf.get(id), meshesOf = (id) => pieces(id).flatMap((pc) => pc.userData.meshes);
const drawn = () => A.solids.filter((m) => m.visible), $ = (id) => document.getElementById(id);
const height = (id) => { const b = pieces(id)[0].userData.restBox; return b.max.z - b.min.z; };

// Counts from the public sources.
for (const id of ['beams', 'flas', 'mirrors', 'beamPorts']) ok(new Set(pieces(id).map((p) => p.userData.label)).size === 60, `60 pieces of ${id}`);
ok(pieces('diagPorts').length === 32 && pieces('tims').length === 6, '32 diagnostic ports and 6 manipulators');
const art = document.querySelector('#inspBody .chamber-art');
ok(art?.querySelectorAll('.net').length && art.querySelectorAll('.beam').length && art.querySelectorAll('.core').length, 'the overview drawing shows the net, the beams and the capsule');

// One scale at a time, each with its own badge, note, scale bar and tools.
ok(A.state.stage === 'chamber' && !A.state.cut, 'the page opens on the assembled chamber');
const units = { path: /^Not to scale$/, chamber: / (m|cm)$/, target: / (mm|µm)$/, compare: / (mm|µm)$/ };
for (const b of document.querySelectorAll('#stageBar button')) {
  b.click(); await settle();
  const id = b.dataset.stage, st = A.stages[id], vis = drawn();
  ok(A.state.stage === id && b.getAttribute('aria-pressed') === 'true' && document.querySelectorAll('#stageBar [aria-pressed=true]').length === 1, `${id}: its button is the pressed one`);
  ok(vis.length > 0 && vis.every((m) => A.stageOf(m.userData.part) === id), `${id}: only its own parts are drawn (${vis.length} meshes)`);
  ok(units[id].test(A.scaleText()), `${id}: scale bar reads "${A.scaleText()}"`);
  ok($('stageBadge').textContent.includes(st.name) && (id === 'path' ? /not to scale/i : new RegExp(st.size, 'i')).test($('badgeName').textContent) && st.note.length > 0, `${id}: badge "${$('badgeName').textContent}"`);
  ok(location.hash.includes('stage=' + id), `${id}: is in the address`);
  ok($('bExplode').hidden === !st.canExplode && $('bCut').hidden === !st.canCut && $('beamSwitch').hidden === (id === 'path') && $('bOuterVessel').hidden === (id !== 'chamber'), `${id}: shows only the tools that work there`);
  ok(document.querySelector('#list .tg').dataset.stage === id, `${id}: its components come first in the list`);
  const link = location.hash; A.setStage(id === 'path' ? 'chamber' : 'path'); await settle(); A.applyLink(link); await settle();
  ok(A.state.stage === id && location.hash === link, `${id}: the link restores it`);
}
document.dispatchEvent(new KeyboardEvent('keydown', { key: 's', bubbles: true })); await settle();
ok(A.state.stage === A.stageOrder[0], 'S goes on to the next scale and round again');

// The capsule at both scales.
const speck = meshesOf('speck').find((m) => m.userData.sub === 'Capsule at true size').userData.restBox;
ok(Math.abs((speck.max.x - speck.min.x) * 1000 / (pieces('capsule')[0].userData.restBox.max.x * 2) - 1) < 0.02, 'the speck in the chamber is 1/1000 of the capsule in the target view');

// A part of another scale brings its scale along.
A.setStage('path'); A.select('capsule'); await settle();
ok(A.state.stage === 'target' && A.state.select === 'capsule', 'choosing the capsule in the beam path opens the target view');
A.inspect('diskAmps'); await settle();
ok(A.state.stage === 'path' && A.iso.part === 'diskAmps', 'inspecting the amplifier opens the beam path');
A.endInspect(); A.select(null); await settle();
ok(A.state.stage === 'path', 'leaving the part stays at its scale');

// Direct and indirect drive: both named, side by side, at one scale.
A.setStage('compare'); await settle(); await new Promise((r) => setTimeout(r, 400));
const tags = [...document.querySelectorAll('#cmpTags .cmp-tag')], box = (t) => t.getBoundingClientRect();
ok(!$('cmpTags').hidden && tags.length === 2 && tags.every((t) => getComputedStyle(t).visibility === 'visible' && inside(box(t), freeRect())), `both halves carry their name (${tags.map((t) => t.firstChild.textContent + ' ' + getComputedStyle(t).visibility).join(', ')})`);
ok(/OMEGA.*direct/i.test(tags[0].textContent) && /NIF.*indirect/i.test(tags[1].textContent) && box(tags[0]).right < box(tags[1]).left, 'OMEGA on the left, NIF on the right');
ok(!['rowExplore', 'navCluster', 'triad', 'stageBadge'].some((id) => tags.some((t) => meets($(id).getBoundingClientRect(), box(t)))), 'the names are clear of the controls');
ok(Math.abs(height('cmpHohlraum') - 11.24) < 0.01 && Math.abs(height('cmpCapsule') - 0.9358) < 0.01, 'the can is 11.24 mm tall and the capsule 0.94 mm across');
A.setMode('explode'); await settle(); ok($('cmpTags').hidden, 'the names leave in the exploded view'); A.setMode('cut'); await settle();

// Choosing something inside the closed chamber opens it.
for (const id of ['speck', 'cryostat', 'shroud']) { A.setStage('chamber'); A.setMode('solid'); await settle(); A.select(id); await settle(); ok(A.state.cut, `choosing ${id} opens the chamber`); A.select(null); }

// The label at the chamber centre.
A.setStage('chamber'); A.setMode('solid'); await settle();
ok($('targetCall').hidden && $('cmpTags').hidden, 'a closed chamber shows no labels');
A.setMode('cut'); await settle();
const call = $('targetCall'), r = call.getBoundingClientRect();
ok(!call.hidden && inside(r, freeRect()) && call.contains(document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2)), `the open chamber labels the capsule ${fmt(r)}`);
ok(r.height >= 44 && !['rowExplore', 'navCluster', 'triad', 'stageBadge'].some((id) => meets($(id).getBoundingClientRect(), r)), 'the label is big enough and clear of the controls');
call.click(); await settle();
ok(A.state.stage === 'target' && call.hidden, 'the label opens the target view');

// The optics: drawn only in the assembly in focus, in the order the light meets them.
const train = ['Phase plate', 'Focus lens', 'Blast window', 'Debris shield'], optics = () => A.solids.filter((m) => m.visible && train.includes(m.userData.sub));
const n13 = pieces('flas').findIndex((p) => p.userData.label === 'Beam 13');
A.inspect('flas'); await settle();
ok(!optics().length, 'all 60 assemblies together leave their optics out');
A.setFocus(pieces('flas')[n13]); A.setApart(true); await settle();
ok(new Set(optics().map((m) => m.userData.sub)).size === 4 && optics().every((m) => m.userData.piece === A.iso.focus), `one assembly shows its four optics (${A.iso.focus?.userData.label})`);
ok(inside(A.screenRectOf('flas'), freeRect()), 'the separated assembly fits the free view');
const url = A.linkOf(), label = A.iso.focus.userData.label;
A.endInspect(); await settle(); A.applyLink(url); await settle();
ok(A.iso.part === 'flas' && A.iso.apart && A.iso.focus?.userData.label === label, 'the link restores the assembly taken apart');

// The capsule.
A.inspect('capsule'); A.setApart(true); await settle();
const at = Object.fromEntries(meshesOf('capsule').map((m) => [m.userData.sub, m.position.length()]));
ok(new Set(Object.values(at).map((v) => v.toFixed(2))).size >= 4 && inside(A.screenRectOf('capsule'), freeRect()), 'the capsule layers stand side by side in view');
A.endInspect(); A.inspect('flas'); A.setFocus(pieces('flas')[n13]); A.setApart(true); await settle();
return out;
