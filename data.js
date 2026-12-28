// Public evidence for the 60-beam OMEGA laser. A drawing choice is never a measured machine dimension.
// OMEGA EP is a separate laser. Its values are not used here.
(function (root) {
  const WB = 'https://web.archive.org/web/', LLE = 'https://www.lle.rochester.edu/media/', OSTI = 'https://www.osti.gov/servlets/purl/';
  const SOURCES = [
    ['System overview', 'OMEGA System Operations Manual, Volume I, Chapter 1: System Overview', 'LLE', WB + '20150303214546id_/' + LLE + 'omega_facility/documentation/documents/Vol_1_Ch_1_OpsMan.pdf', '2003-02 (Revision A)', 'Sections 1.2 to 1.7: buildings, driver, stages, energies, shield wall, six ten-inch manipulators.'],
    ['Laser amplifiers', 'OMEGA System Operations Manual, Volume I, Chapter 3: Laser Amplifiers', 'LLE', WB + '20120907000441id_/http://www.lle.rochester.edu/media/omega_facility/documentation/documents/Vol_1_Ch_3_OpsMan.pdf', '1999-09 (Revision A)', 'Sections 3.2 and 3.3: rod length, rod count, disk amplifiers with four disks each, number of flashlamps.'],
    ['Optomechanics', 'OMEGA System Operations Manual, Volume I, Chapter 5: Optomechanical System', 'LLE', WB + '20220322054513id_/' + LLE + 'omega_facility/documentation/documents/Vol_1_Ch_1_5.pdf', '2003-05 (Revision A)', 'Splits, spatial filters (Table 5.6-1), crystals (5.7), mirrors, mirror structure (5.2), final optics (5.9), port map (Fig. 5.9-2), opposing beams (Table 5.9-1).'],
    ['Users’ guide, chamber', 'Omega Facility Users’ Guide, Chapter 4: Experimental Systems', 'LLE', WB + '20231116225442id_/' + LLE + 'about/documents/UsersGuide/04_UsersGuide.pdf', '2014-07', 'Sections 4.2 to 4.4 and Table 4.1: chamber, ports, vacuum, target positioner, viewing axes. It covers two lasers. Only the OMEGA values are used.'],
    ['Users’ guide, laser', 'Omega Facility Users’ Guide, Chapter 2: OMEGA Laser System', 'LLE', WB + '20231116225430id_/' + LLE + 'about/documents/UsersGuide/02_UsersGuide.pdf', '2014-07', 'Section 2.2 and Table 2.2: energy and power on target of the 60-beam laser. Purpose of the second tripler crystal.'],
    ['First results', 'Initial Performance Results of the OMEGA Laser System, LLE Review 63', 'LLE', WB + '20191116230519id_/http://www.lle.rochester.edu/media/publications/lle_review/documents/v63/63_01_Initial.pdf', '1995', 'First 60-beam shot, acceptance tests, energies, original pair of crystals per beam.'],
    ['NLUF guide', 'National Laser Users’ Facility Users’ Guide', 'LLE', WB + '20240418035348id_/' + LLE + 'omega_facility/nluf_users_guide.pdf', '2007-05', 'Table 2.1: 60 beams, up to 30 kJ, pulse length, one shot per hour, balance between beams.'],
    ['1989 design', 'The OMEGA Upgrade: Preliminary Design and Target System, LLE Review 39', 'LLE', WB + '20191116231641id_/http://www.lle.rochester.edu/media/publications/lle_review/documents/v39/39_01_Omega.pdf', '1989', 'Design stage: stretched soccer-ball arrangement with a factor of 1.2, and design port sizes. The built chamber is smaller than this design.'],
    ['Beam angles', 'Three-dimension modeling of direct-drive cryogenic implosions on OMEGA', 'Igumenshchev and others', 'https://www.osti.gov/pages/servlets/purl/1255555', 'About 2016', 'Appendix B: directions of the 60 beams, without beam names.'],
    ['Capsule layers', 'Demonstration of hot-spot fuel gain exceeding unity in cryogenic direct-drive inertial confinement fusion implosions', 'Williams and others', OSTI + '2372900', '2024', 'Fig. 3b: layers of one example capsule. Table I and text: shot values, implosion speed, highest neutron yield.'],
    ['Shot 104949', 'Hydrodynamic scaling of direct-drive inertial confinement fusion yields burning plasma equivalent', 'Gopalaswamy and others', OSTI + '2372905', '2024', 'Table II: measured values of shot 104949. Text: stalk of about 15 µm, comparison of coupling with indirect drive.'],
    ['Lawson chart', 'Continuing progress toward fusion energy breakeven and gain as measured against the Lawson criteria, arXiv:2505.03834', 'Wurzel and Hsu', 'https://arxiv.org/pdf/2505.03834', '2025-11-06', 'Lawson values: Table III for OMEGA, NIF and Z, and the magnetic tables for JET, TFTR and W7-X. Page 2 defines the time used for inertial fusion.'],
    ['Focal spot', 'Tripling the Yield in Direct-Drive Laser Fusion Via Predictive Statistical Modeling', 'Gopalaswamy and others', OSTI + '1493448', '2019', 'Methods: focal spot radius 415 µm, shaped pulse of 2 to 3 ns, peak power 20 to 30 TW.'],
    ['Cryogenic targets', 'Target Detection and Shroud Pull Sequencing for Cryogenic-Target Operations on the OMEGA System, LLE Review 81', 'LLE', WB + '2024id_/' + LLE + 'publications/lle_review/documents/v81/81_04Target4.pdf', '1999', 'Pages 21 to 25: moving cryostat, pylons, shrouds and the order of events. This is the 1999 design.'],
    ['NIF shot N221204', 'Achievement of Target Gain Larger than Unity in an Inertial Fusion Experiment, Phys. Rev. Lett. 132, 065102', 'Abu-Shawareb and others', 'https://doi.org/10.1103/PhysRevLett.132.065102', '2024-02', 'Hohlraum 6.4 mm wide and 11.24 mm tall, capsule 2.1 mm across, cone angles. Appendix A: entrance hole 3.1 mm.'],
    ['NIF beams', 'NIF User Guide 4.1, Laser Configuration', 'LLNL', 'https://nifuserguide.llnl.gov/41-laser-configuration', 'Undated web edition', '192 beams in 48 groups of four, at four cone angles from the axis.'],
    ['NIF quad counts', 'Target Experimental Area and Systems of the US National Ignition Facility, UCRL-JC-134007', 'Tobin and others, LLNL', OSTI + '756847', '1999-12-17', '8, 8, 16 and 16 groups of four beams in the four cones, top and bottom together.'],
    ['Direct-drive review', 'Direct-drive inertial confinement fusion: A review, Phys. Plasmas 22, 110501', 'Craxton and others', OSTI + '1227898', '2015', 'Section I defines direct drive. Section XIII describes cryogenic targets and the short exposure before the shot.'],
    ['NIF ignition page', 'Achieving Fusion Ignition', 'LLNL', 'https://lasers.llnl.gov/science/achieving-fusion-ignition', 'Undated web page', 'Indirect drive at NIF: up to 192 beams go into a hohlraum, whose X-rays compress the capsule.'],
    ['2006 facility report', 'FY06 Laser Facility Report, LLE Review 108', 'LLE', WB + '2024id_/' + LLE + 'publications/lle_review/documents/v108/108_07FY06.pdf', '2006', 'Move of TIM 2 from port H7 to H3 planned for fiscal year 2007. First cryogenic targets with tritium in February 2006.'],
    ['Diagnostics page', 'Diagnostics', 'LLE', WB + '2024id_/https://www.lle.rochester.edu/diagnostics/', 'Undated web page', 'What the ten-inch manipulators do.'],
    ['Energy coupling', 'Laser-direct-drive program: Promise, challenge, and path forward, Matter Radiat. Extremes 2, 37', 'Campbell and others', 'https://www.researching.cn/ArticlePdf/m00084/2017/2/2/2017-02-0037.pdf', '2017', 'Direct drive couples about five times more energy to the fuel than indirect drive for the same laser energy.'],
    ['56 Gbar shots', 'Demonstration of fuel hot-spot pressure in excess of 50 Gbar for direct-drive, layered deuterium-tritium implosions on OMEGA', 'Regan and others', OSTI + '1264250', '2016', 'Pressure of 56 ± 7 Gbar in shot 77066. Target position error 5 to 30 µm.'],
    ['Users’ guide, targets', 'Omega Facility Users’ Guide, Chapter 6: Target Production', 'LLE', WB + '2024id_/' + LLE + 'about/documents/UsersGuide/06_UsersGuide.pdf', '2014-07', 'Page 6.1: room-temperature capsules hang on a 17 µm silicon carbide fibre.'],
    ['Lawson chart, 2022', 'Progress toward fusion energy breakeven and gain as measured against the Lawson criterion, Phys. Plasmas 29, 062103, arXiv:2105.10954', 'Wurzel and Hsu', 'https://arxiv.org/pdf/2105.10954', '2022', 'Table VIII: OMEGA shots of 2013 and 2015, with a third of the burn time.']
  ].map(([short, title, who, url, date, gives], i) => ({ id: 'S' + (i + 1), short, title, who, url, date, gives, accessed: '2026-12-25' }));

  // Four drawings at four scales. Only one is on screen at a time. `perUnit` is metres per drawing unit; null means no scale.
  const STAGES = [
    { id: 'path', name: 'Beam path', size: 'Not to scale', perUnit: null, note: 'One of 60 beams, in the order the light meets each component. Beam widths keep their true proportions. Distances do not.' },
    { id: 'chamber', name: 'Chamber', size: '3.3 m across', perUnit: 1, note: 'The 60 beam directions, lens distance and mirror distance are published. Hardware shapes are schematic.' },
    { id: 'target', name: 'Target', size: '0.94 mm across', perUnit: 0.001, note: 'The light lands on the capsule itself, with no metal can around it. Layer sizes are published for one example. Beams are drawn thin.' },
    { id: 'compare', name: 'Direct or indirect', size: 'One scale', perUnit: 0.001, note: 'OMEGA direct drive on the left, NIF indirect drive on the right, at the same scale.' }
  ];
  const GROUPS = [
    { id: 'laser', name: 'One beam, start to end', stage: 'path' },
    { id: 'wall', name: 'Target chamber', stage: 'chamber' },
    { id: 'entry', name: 'Beams and final optics', stage: 'chamber' },
    { id: 'support', name: 'Support structure', stage: 'chamber' },
    { id: 'tools', name: 'Targets and diagnostics', stage: 'chamber' },
    { id: 'fuel', name: 'Capsule and beams', stage: 'target' },
    { id: 'direct', name: 'OMEGA: direct drive', stage: 'compare' },
    { id: 'indirect', name: 'NIF: indirect drive', stage: 'compare' }
  ];
  const a = 'assumed', u = 'awaiting', d = 'derived';
  const PARTS = [], SUBMAP = {}, SUBDOCS = {}, stageOf = Object.fromEntries(GROUPS.map((g) => [g.id, g.stage]));
  function part(id, name, group, count, what, specs, know, o = {}) {
    PARTS.push({ id, name, group, stage: stageOf[group], count, what, specs, know, basis: o.basis || a, connects: [], ...(o.countNote ? { countNote: o.countNote } : {}), ...(o.sources ? { sources: o.sources } : {}) });
  }
  function sheet(id, sub, rows, note, key = id + '|' + sub) { SUBMAP[id + '|' + sub] = key; SUBDOCS[key] = { title: sub, rows, note }; }
  const spec = { basis: 'spec' };

  // ---------- Beam path ----------
  part('driver', 'Laser driver', 'laser', 3, 'The driver makes one small, shaped pulse of infrared light. All 60 beams start from it.', [
    ['Wavelength', '1054 nm', 'S3'], ['Ring amplifier', '40 mm aperture, gain about 10,000 in 4 trips', 'S1'], ['Rod amplifier after it', '64 mm, up to 4.5 J', 'S1'], ['Cabinets', 'Drawn as plain boxes', a]
  ], 'The oscillators stand in a separate room. An optical fibre brings the pulse to a room below the laser bay.', { sources: ['S1'] });
  sheet('driver', 'Cabinet', [['Size', null, u], ['Shape drawn', 'Box', a]], 'The layout inside the driver room is not drawn.');
  part('splitters', 'Beam splitters', 'laser', 4, 'Partly reflecting plates divide one beam into 60: first by 3, then by 5, 2 and 2.', [
    ['Division', '3 × 5 × 2 × 2 = 60', ['S3', d]], ['Plate angle', '45°', 'S3'], ['Type', 'Polarising plate with a wave plate before it', 'S3'], ['Plate size', null, u]
  ], 'Turning the wave plate changes how much light goes each way. That is how the beams are balanced.', { basis: 'spec' });
  sheet('splitters', 'Splitter plates', [['Angle to the beam', '45°', 'S3'], ['Size drawn', 'Fits the beam', a]], 'One plate or more for each division. The number drawn equals the number of outgoing beams.');
  sheet('splitters', 'Beams to the other branches', [['Drawn', 'Short stubs', a]], 'The other branches repeat the same parts, so they are not drawn.');
  part('rodAmps', 'Rod amplifiers', 'laser', 4, 'Flashlamps pump energy into a glass rod. The passing pulse takes that energy with it.', [
    ['Stages', 'A, B, C and D', 'S1'], ['Rod diameter', 'A and B 64 mm, C and D 90 mm', 'S1'], ['Rod length', '370 mm', 'S2'], ['Flashlamps', '12 in each', 'S1'],
    ['Number in OMEGA, overview chapter', '93', 'S1'], ['Number in OMEGA, amplifier chapter', '94', 'S2']
  ], 'The manual gives two totals. The larger one may include the rod amplifier in the driver.', { basis: 'spec', countNote: 'One amplifier drawn for each stage of the single beam shown.' });
  sheet('rodAmps', 'Glass rod', [['Length', '370 mm', 'S2'], ['Length drawn', 'Longer than true for its width, so the lamps can be seen', a]], 'Laser glass that contains neodymium.');
  sheet('rodAmps', '12 flashlamps', [['Number', '12, along the rod', 'S1'], ['Lamp size', null, u]], 'The lamps work like a camera flash.');
  sheet('rodAmps', 'Amplifier head', [['Shape drawn', 'Round case with two end rings', a]], 'The case holds the rod and the lamps.');
  part('filters', 'Spatial filters', 'laser', 6, 'Each filter focuses the beam through a pinhole. Rough edges in the light do not get through. The beam also comes out wider.', [
    ['Number in OMEGA', '243, relays included', 'S3'], ['Tube', 'Evacuated stainless steel', 'S3'], ['Beam after stage D', '141 mm', 'S3'], ['Beam after stage E', '189 mm', 'S3'], ['Beam after stage F', '264 mm', 'S3']
  ], 'The tubes are empty because the focused light would break down air.', { basis: 'spec', countNote: 'One filter drawn after each of the six stages.' });
  sheet('filters', 'Vacuum tube', [['Length, stage A to F', '5.6, 3.8, 6.0, 5.9, 7.5 and 10.2 m', 'S3'], ['Length drawn', 'Shortened', a]], 'The drawn taper shows where the light goes. Real tubes are cylinders of a few diameters.');
  sheet('filters', 'Lenses', [['Stage F focal lengths', '4.26 m in, 5.97 m out', 'S3'], ['Widening in stage F', '5970 ÷ 4264 = 1.4 times', d]], 'The ratio of the two focal lengths sets how much wider the beam becomes.');
  sheet('filters', 'Pinhole plate', [['Hole size', null, u], ['Hole drawn', 'Much larger than true', a]], 'It stands at the focus.');
  part('diskAmps', 'Disk amplifiers', 'laser', 2, 'The last two amplifiers use tilted glass disks, because a rod this wide cannot be pumped evenly from outside.', [
    ['Aperture', 'E 15 cm, F 20 cm', 'S2'], ['Disks', '4 in each, 3 cm thick', 'S2'], ['Gain for a weak pulse', 'E 4.2, F 3.0', 'S1'], ['Number in OMEGA', '120', 'S2'], ['Length and mass', '2 m, nearly 400 kg', 'S3']
  ], 'The disks stand at Brewster’s angle, where one polarisation passes without reflection.', { basis: 'spec', countNote: 'One E and one F amplifier, as in every one of the 60 beams.' });
  sheet('diskAmps', '4 glass disks', [['Glass', 'Phosphate glass with neodymium', 'S2'], ['Thickness', '3 cm', 'S2'], ['Angle drawn', '56° from square to the beam', a]], 'The oval shape gives a round opening at the tilt angle.');
  sheet('diskAmps', 'Flashlamps', [['Stage E', '12 lamps of 132 cm, along the beam', 'S2'], ['Stage F', '80 lamps of 25 cm, across the beam', 'S2']], 'They stand on both sides of the disks and are cooled with water.');
  sheet('diskAmps', 'Amplifier case', [['Length', '2 m', 'S3'], ['Shape drawn', 'Plain square box', a]], 'The case is drawn open at both ends for the beam.');
  part('relay', 'Turning mirrors in the laser bay', 'laser', 1, 'The beams run west, turn round and come back east through the larger amplifiers.', [
    ['Direction', 'West, then east', ['S1', 'S3']], ['Mirrors drawn', '2, for one beam', a], ['Mirror size', null, u]
  ], 'The laser bay and the target bay stand on one concrete box 67 m long, 29 m wide and 4.9 m deep.', { sources: ['S1'] });
  sheet('relay', 'Mirrors', [['Size', null, u], ['Place drawn', 'Schematic', a]], 'The real layout has more turns than drawn.');
  part('crystals', 'Frequency conversion crystals', 'laser', 1, 'Crystals turn the infrared light into ultraviolet. Ultraviolet light drives a capsule better.', [
    ['Wavelength in, out', '1054 nm, 351 nm', 'S3'], ['Check', '1054 ÷ 3 = 351.3 nm', d], ['Crystals today', '3 KDP crystals, 300 mm across', 'S3'], ['Crystals in 1995', '2', 'S6'], ['Conversion', 'Up to 80 %', 'S3'], ['Conversion, 1995 paper', '75 % routinely', 'S6']
  ], 'The second tripler was added later. It keeps the conversion efficient when the light has a wider spread of colours, which smooths the beams.', { basis: 'spec', sources: ['S5'] });
  sheet('crystals', 'Polariser', [['Aperture', '28 cm', 'S3'], ['Thickness drawn', 'Schematic', a]], 'It cleans the polarisation of the light before the crystals.');
  sheet('crystals', 'Doubler crystal', [['Thickness', 'About 12.2 mm', 'S3'], ['Light out', '1054 ÷ 2 = 527 nm', d]], 'It turns part of the infrared light green.');
  sheet('crystals', 'Tripler crystal', [['Thickness', 'About 12.2 mm', 'S3'], ['Light out', '351 nm', 'S3']], 'It adds the green and the remaining infrared to make ultraviolet.');
  sheet('crystals', 'Second tripler crystal', [['Thickness, text', '10 mm on average', 'S3'], ['Thickness, component table', '8 mm', 'S3']], 'It was added to the original pair.');
  part('wall', 'Shield wall', 'laser', 1, 'A concrete wall between the laser bay and the target bay stops radiation from the target. Each beam has its own hole.', [
    ['Thickness', '76 cm', 'S1'], ['Beam holes', '18 inches (46 cm)', ['S3', d]], ['Size drawn', 'One piece around one hole', a]
  ], '18 × 2.54 = 45.7 cm.', { basis: 'spec' });
  sheet('wall', 'Concrete wall', [['Thickness', '76 cm', 'S1'], ['Drawn', 'Not to scale', a]], 'The wall is cut off on all sides in the drawing.');
  part('transport', 'Target bay optics', 'laser', 1, 'Two mirrors carry each beam from the wall to its place around the chamber. A crystal plate before them helps to smooth the light.', [
    ['Mirrors per beam', '2', 'S3'], ['Mirrors in total', '60 × 2 = 120', ['S3', d]], ['Path in air', '18 m', 'S1'], ['Angle at the mirrors', '45 to 60°', 'S3']
  ], 'All 60 beams travel nearly the same distance, so they arrive together.', { basis: 'spec' });
  sheet('transport', 'Polarisation rotator', [['Material', 'KDP wedge', 'S3'], ['Size', '12 inches across, 1 cm thick', 'S3'], ['Wedge', '4.5 arc minutes', 'S3']], 'It splits each beam into two that overlap on the target. This evens out bright spots.');
  sheet('transport', 'Mirrors', [['Shape', 'Elliptical Pyrex glass', 'S3'], ['Sizes', '14 × 20 × 2, 14 × 27 × 3 and 14 × 27 × 2 inches', 'S3'], ['Drawn', 'Square, for one beam', a]], 'The first is the end mirror. The second is the target mirror, which the chamber view shows 60 times.');
  part('pathLight', 'Laser light', 'laser', 1, 'The pulse is infrared up to the crystals and ultraviolet after them. Both are invisible. Red and violet are false colours.', [
    ['Infrared per beam', '0.84 kJ', 'S1'], ['Beam width at the lens', 'About 275 mm', 'S3'], ['Pulse length', '0.1 to 4 ns', 'S7'], ['Shots', '1 per hour', 'S7']
  ], 'In 1 ns light travels about 30 cm. The whole pulse is shorter than one beam mirror is far from the next.', { basis: 'spec' });
  sheet('pathLight', 'Infrared beam', [['Width, stage A to F', '56, 82, 82, 141, 189 and 264 mm after each filter', 'S3']], 'The drawn widths keep these proportions.');
  sheet('pathLight', 'Ultraviolet beam', [['Wavelength', '351 nm', 'S3'], ['Loss on the way to the target', '4.1 % to instruments and a further 8 % in transport', 'S1']], 'It reaches the capsule through the focus lens.');
  part('pathEnd', 'Lens, chamber and target', 'laser', 1, 'The beam ends at a lens on the chamber wall, which focuses it on the capsule.', [
    ['Focal length', '1.8 m', 'S3'], ['Drawn', 'Symbol, not to scale', a]
  ], 'The chamber view shows this place in full.', { sources: ['S3'] });
  sheet('pathEnd', 'Focus lens assembly', [['Drawn', 'Ring with one lens', a]], 'The chamber view shows its four optics.');
  sheet('pathEnd', 'Chamber symbol', [['Drawn', 'Half a sphere', a]], 'The true chamber is 3.3 m across.');
  sheet('pathEnd', 'Capsule symbol', [['Drawn', 'Far too large', a]], 'The true capsule is less than 1 mm across.');

  // ---------- Chamber ----------
  part('shell', 'Chamber wall', 'wall', 1, 'An aluminium sphere that holds the vacuum. All 60 beams point at its centre.', [
    ['Diameter', '3.3 m', 'S4'], ['Wall', 'About 8 cm', 'S4'], ['Alloy', 'Aluminium 5083', 'S4'], ['Ports', '60 for beams + 32 for diagnostics = 92', ['S4', d]], ['Vacuum for experiments', '5 × 10⁻⁷ to 8 × 10⁻⁵ Torr', 'S4'],
    ['Which diameter', 'Drawn as the outside. The source does not say', a]
  ], 'The 1989 design had a larger chamber, 1.8 m in radius. The built one is 3.3 m in diameter.', { basis: 'spec', countNote: 'One wall, drawn as an upper and a lower half so that it can open.' });
  sheet('shell', 'Aluminium shell', [['Outer radius drawn', '3.3 ÷ 2 = 1.65 m', d], ['Inner radius drawn', '1.65 − 0.08 = 1.57 m', d]], 'The split into halves is for the drawing only.');
  part('beamPorts', 'Beam ports', 'wall', 60, 'One hole for each beam. Together they form the pattern of a slightly stretched football.', [
    ['Number', '60', 'S4'], ['Arrangement', '12 pentagons and 20 hexagons, five-fold around the vertical', 'S3'], ['Stretch', '1.2', 'S8'], ['Hole size, 1989 design', '30 cm', 'S8'], ['Hole size as built', null, u]
  ], 'The stretch makes the long sides of the pattern 1.2 times the short sides. That spreads the light more evenly than a true football.', { basis: 'spec' });
  sheet('beamPorts', 'Port tube', [['Bore drawn', '30 cm', 'S8'], ['Tube and flange drawn', 'Schematic', a]], 'The 1989 design size is the only public one found.');
  part('diagPorts', 'Diagnostic ports', 'wall', 32, 'Holes between the beams, for instruments and target supports. P ports sit inside five beams, H ports inside six.', [
    ['Number', '12 P + 20 H = 32', ['S3', d]], ['Directions', 'Centre of the beams around each port', d], ['P hole, 1989 design', '45 cm', 'S8'], ['H hole, 1989 design', '60 cm', 'S8'], ['Hole sizes as built', null, u]
  ], 'P1 is at the top and P12 at the bottom.', { basis: 'spec' });
  sheet('diagPorts', 'Port tube', [['Bore drawn', 'P 45 cm, H 60 cm', 'S8']], 'The tubes are schematic.');
  sheet('diagPorts', 'Port cover', [['Shape drawn', 'Plain disk', a]], 'Drawn on ports where no instrument is shown. In reality many carry instruments too.');

  part('beams', 'Laser beams', 'entry', 60, 'Sixty ultraviolet beams meet at one point. They hit the fuel capsule itself, from all sides. This is direct drive.', [
    ['Number', '60', 'S7'], ['Energy on target, 2014 guide', '30 kJ in 1 ns', 'S5'], ['Energy on target, 2003 manual', '31.2 kJ in 1 ns', 'S1'], ['Peak power, 2014 guide', '30 TW', 'S5'], ['Directions', 'Published angles in 8 rings', 'S9'],
    ['Beam names', 'Matched by fitting a port map to the angles', ['S3', d]], ['Balance between beams', 'Better than 4 % rms energy', 'S7']
  ], 'Every beam has a partner exactly opposite. The manual lists the 30 pairs, and the drawn directions agree with all of them.', { basis: 'spec' });
  sheet('beams', 'Focused beam', [['Width at the lens', 'About 275 mm', 'S3'], ['Length to the target', '1.8 m', 'S3'], ['Focus drawn', 'About 0.6 mm', a]], 'Violet is a false colour. The light is invisible.');
  sheet('beams', 'Beam before the lens', [['Width', 'About 275 mm', 'S3'], ['Side it arrives from', 'Drawing choice', a]], 'The beam turns at the target mirror and runs through a tube of the support structure.');
  part('flas', 'Final optics', 'entry', 60, 'One assembly per beam sits on the chamber. It shapes the spot, focuses the light and seals the vacuum.', [
    ['Lens focal length', '1.8 m', 'S3'], ['Lens aperture', '300 mm', 'S3'], ['f-number, optics chapter', 'f/6, about 6.7 for the beam', 'S3'], ['f-number, 2014 guide', 'f/6.7', 'S5'], ['Check', '1.8 ÷ 0.275 = 6.5', d]
  ], 'At OMEGA the light is already ultraviolet when it reaches the chamber. The colour changes far upstream, before the shield wall.', { basis: 'spec' });
  sheet('flas', 'Outer sleeve', [['Shape drawn', 'Plain tube with two flanges', a]], 'It stands in for the real housing, which has no public dimensions.');
  sheet('flas', 'Debris shield', [['Size', '297 mm across, 5 mm thick', 'S3'], ['Place', 'Vacuum side of the window', 'S3']], 'A cheap, replaceable plate that catches what flies off the target.');
  sheet('flas', 'Blast window', [['Size', '325 mm across, 25.4 mm thick', 'S3']], 'This is the vacuum window. Air is on the lens side.');
  sheet('flas', 'Focus lens', [['Material', 'Fused silica, one piece', 'S3'], ['Size', '325 mm across, 22 mm thick', 'S3'], ['Clear aperture', '300 mm', 'S3'], ['Curve drawn', 'One side flat, one side 15 mm deep', a]], 'One surface is not spherical, so all rays meet at one point.');
  sheet('flas', 'Phase plate', [['Size', '310 mm across, 14 mm thick', 'S3'], ['Material', 'Fused silica', 'S3'], ['Place', 'Just before the lens', 'S3']], 'A fine pattern in the glass spreads the focus into an even spot. It can be taken out.');
  part('mirrors', 'Target mirrors', 'entry', 60, 'The last mirror of each beam. It turns the light towards the chamber centre.', [
    ['Distance from the centre', '3.6 m', 'S3'], ['Angle of incidence', '45 to 60°', 'S3'], ['Angle drawn', '45° for all', a], ['Material', 'Pyrex glass', 'S3'], ['Positions of the end mirrors', null, u]
  ], 'Each beam meets two mirrors in the target bay. The first, the end mirror, stands outside this view.', { basis: 'spec' });
  sheet('mirrors', 'Mirror', [['Size drawn', '14 × 20 × 2 inches (36 × 51 × 5 cm)', 'S3'], ['Other sizes in use', '14 × 27 × 3 and 14 × 27 × 2 inches', 'S3']], 'Which beam has which size is not in the sources used here.');
  sheet('mirrors', 'Mirror mount', [['Shape drawn', 'Schematic', a]], 'The real mount tilts the mirror to aim the beam.');
  part('frame', 'Target mirror structure', 'support', 1, 'A steel cage around the chamber. One tube per beam carries the mirror, and beams join the tubes.', [
    ['Tubes', 'Steel, six-sided, one at each beam', 'S3'], ['Outer ends of the tubes', '3 m from the centre', 'S3'], ['Joined by', 'Wide I-beams', 'S3'], ['Chamber held at', '6 places', 'S3'], ['Tube and beam sizes', null, u]
  ], 'The light runs inside the tubes. The same cage holds the chamber, so mirrors, lenses and target stay in line.', { basis: 'spec', countNote: 'One cage, drawn as a left and a right half so that it can open.' });
  sheet('frame', 'Hexagonal tubes', [['Number', '60, one per beam', d], ['Outer end', '3 m from the centre', 'S3'], ['Length drawn', '3.0 − 2.2 = 0.8 m', a]], 'The inner ends are a drawing choice that leaves room for the final optics.');
  sheet('frame', 'I-beams', [['Number drawn', '90, one along each side of the pattern', d], ['Section drawn', 'Schematic', a]], '60 vertices with 3 neighbours each: 60 × 3 ÷ 2 = 90 sides.');
  part('legs', 'Support legs', 'support', 6, 'Six legs carry the cage and the chamber.', [
    ['Number', '6', 'S3'], ['Type', 'Box beams', 'S3'], ['Position and size', null, u], ['Floor drawn', '5 m below the centre', a]
  ], 'A platform for people surrounds the cage. It is not drawn, because it would hide everything.');
  sheet('legs', 'Box-beam leg', [['Section drawn', '44 × 24 cm', a], ['Height drawn', 'To a floor 5 m below the centre', a]], 'Only the number and type are published.');

  part('tims', 'Ten-inch manipulators', 'tools', 6, 'Six airlocks push instruments through a port to just beside the target, without opening the chamber. Their short name is TIM.', [
    ['Number', '6', 'S1'], ['Task', 'Insert and position diagnostics', 'S21'], ['Ports', 'Read off the port map', 'S3'], ['TIM 2', 'Move from H7 to H3 planned for 2007', 'S20'], ['TIM 2 drawn', 'At H3', a], ['TIM 1', 'Drawn at P3. The map prints “TIM2” twice', a], ['Shape and size', null, u]
  ], 'X-ray cameras fit in any of the six. The set in use changes from shot to shot.', { countNote: 'Six are in use. Ports may have changed since these documents.' });
  sheet('tims', 'Housing', [['Diameter drawn', '34 cm', a]], 'The airlock stays closed while an instrument is loaded.');
  sheet('tims', 'Shuttle tube', [['Diameter drawn', '25 cm', a]], 'The name says ten inches, which is 25 cm.');
  sheet('tims', 'Instrument', [['Distance to the target drawn', '0.6 to 1.25 m', a]], 'Each is drawn at a different depth to show that it moves.');
  part('instruments', 'Fixed X-ray instruments', 'tools', 2, 'Two instruments that keep their own ports. One takes X-ray pictures, the other measures X-ray power.', [
    ['Ports', 'H9 and H16, read off the port map', 'S3'], ['Shape and size', null, u]
  ], 'On the map they are labelled GMXI and Dante. The shape drawn is a plain tube.');
  sheet('instruments', 'Instrument housing', [['Shape drawn', 'Plain tube', a]], 'Only the port is published.');
  part('viewers', 'Target viewing system', 'tools', 2, 'Two telescopes look at the target from the side. They show whether it is exactly at the centre.', [
    ['Viewer x', 'Port P5, 63.4° from the top, 270° around', 'S4'], ['Viewer y', 'Port H6A, 77.3° from the top, 20.0° around', 'S4'], ['Angle between them', '101.5°', 'S4'], ['Target position error, 2016 paper', '5 to 30 µm', 'S23']
  ], 'Two views nearly at right angles fix the position in all three directions.', { basis: 'spec' });
  sheet('viewers', 'Telescope', [['Direction', 'Published', 'S4'], ['Shape drawn', 'Plain tube', a]], 'The camera works with light shining from behind the target.');
  part('tps', 'Room-temperature target positioner', 'tools', 1, 'It brings targets that need no cooling to the centre through an airlock.', [
    ['Port', 'H2', 'S4'], ['Movements', 'Three directions and rotation', 'S4'], ['Shape and size', null, u], ['Position drawn', 'Pulled back, because the cryogenic target is at the centre', a]
  ], 'A cryogenic target and this positioner are not used in the same shot.', { basis: a });
  sheet('tps', 'Airlock housing', [['Shape drawn', 'Schematic', a]], 'Targets change without breaking the chamber vacuum.');
  sheet('tps', 'Positioner rod', [['Tip drawn', '0.86 m from the centre', a]], 'A small pin at the tip holds the target stalk.');
  part('cryostat', 'Moving cryostat', 'tools', 1, 'A cold tower comes up from below and holds a frozen target at the chamber centre.', [
    ['Route', 'From a cart below the chamber, up to the centre', 'S14'], ['Temperature', 'Below 20 K while the ice forms', 'S14'], ['Placed within', 'About 100 µm, then adjusted', 'S14'], ['Diameters drawn', 'Chosen to pass between the five lowest beams', a]
  ], 'The published description is of the 1999 design. Later targets hang on a stalk instead of spider silk.');
  sheet('cryostat', 'Moving cryostat', [['Contents', 'Four-axis positioner and cooler', 'S14'], ['Size', null, u]], 'The target sits on its tip.');
  sheet('cryostat', 'Lower pylon', [['Reaches', 'From near the centre through the target bay floor', 'S14'], ['Size', null, u]], 'A vacuum tube with rails inside.');
  part('shroud', 'Upper shroud and pylon', 'tools', 1, 'A cold cover keeps room heat off the frozen target. A motor pulls it up in the last second before the shot.', [
    ['Drive', 'Linear motor in the upper pylon', 'S14'], ['Moment', 'In the last second', 'S14'], ['Target uncovered, 1999 goal', 'At most 50 ms', 'S14'], ['Target uncovered, 2015 review', 'Less than 70 ms', 'S18'], ['Height drawn', 'Already pulled up', a]
  ], 'Two detectors watch the target. If they see a problem, the laser pulse is stopped.', { basis: a });
  sheet('shroud', 'Upper shroud', [['Layers', 'Inner, middle and outer cover, joined', 'S14'], ['Drawn', 'One tube', a]], 'It has windows so that the target can be seen.');
  sheet('shroud', 'Shroud retractor', [['Shape drawn', 'Schematic', a]], 'It grips the shroud from above.');
  sheet('shroud', 'Upper pylon', [['Hangs from', 'A bridge over the target bay', 'S14'], ['Size', null, u]], 'A bellows joins it to the chamber. The bridge is not drawn.');
  part('speck', 'Fuel capsule, true size', 'tools', 1, 'The target is less than a millimetre across. At this scale it is a dot in the middle of the chamber.', [
    ['Diameter', '2 × 0.4679 = 0.94 mm', ['S10', d]], ['Chamber to capsule', '3300 ÷ 0.94 = about 3500 times', d]
  ], 'Open the target view to see its layers.', { basis: 'spec' });
  sheet('speck', 'Capsule at true size', [['Outer radius', '467.9 µm', 'S10']], 'Zoom in to find it.');
  sheet('speck', 'Stalk at true size', [['Diameter', 'About 15 µm', 'S11'], ['Length drawn', '7 cm', a]], 'Thinner than a human hair.');

  // ---------- Target ----------
  part('capsule', 'Fuel capsule', 'fuel', 1, 'A thin plastic ball with a layer of frozen fuel inside. The laser light lands directly on its surface.', [
    ['Outer radius', '467.9 µm', 'S10'], ['Fuel', 'Deuterium and tritium', 'S10'], ['Check', '418 + 42.5 + 2.2 + 5.2 = 467.9 µm', d], ['Shot this belongs to', 'An example. The paper gives no shot number', 'S10']
  ], 'The laser boils off the plastic. It flies outwards and pushes the rest inwards, like a rocket.', { basis: 'spec' });
  sheet('capsule', 'Plastic with silicon', [['Thickness', '5.2 µm', 'S10'], ['Silicon', '5 to 7 % of the atoms', 'S11']], 'The outermost layer. It takes up the laser light.');
  sheet('capsule', 'Plastic, deuterated', [['Thickness', '2.2 µm', 'S10']], 'Plastic with deuterium in place of ordinary hydrogen.');
  sheet('capsule', 'Fuel ice', [['Thickness', '42.5 µm', 'S10'], ['Triple point of the fuel', '19.79 K', 'S18']], 'The tritium warms itself slightly. This evens out the ice.');
  sheet('capsule', 'Fuel vapour', [['Radius', '418 µm', 'S10']], 'Thin gas in the middle. It becomes the hot spot where fusion starts.');
  part('stalk', 'Target stalk', 'fuel', 1, 'One very thin rod holds the capsule.', [
    ['Diameter, cryogenic', 'About 15 µm', 'S11'], ['Fibre for room-temperature targets', '17 µm silicon carbide', 'S24'], ['Side drawn', 'Below', a]
  ], 'Even this rod disturbs the implosion a little, so it is kept as thin as possible.', { basis: 'spec' });
  sheet('stalk', 'Stalk', [['Length drawn', '0.72 mm', a], ['Material of the cryogenic stalk', null, u]], 'The drawing cuts it short.');
  part('targetBeams', 'Direction of each beam', 'fuel', 6, 'All 60 beams, drawn thin, in their true directions. No side of the capsule is left dark.', [
    ['Number', '6 clusters × 10 = 60', ['S3', d]], ['Directions', 'Published', 'S9'], ['Nearest neighbours', '20.6 and 24.8° apart', d], ['Width drawn', 'Far too thin', a]
  ], 'The colour does not mark the clusters. Select one to see how its ten beams are spread around the capsule.', { basis: 'spec', countNote: 'Drawn as six clusters of ten beams, as they are grouped in the laser bay.' });
  sheet('targetBeams', 'Beams, drawn thin', [['Radius drawn', '0.03 mm', a], ['True radius', '0.415 mm', 'S13']], 'At their true width the beams would hide the capsule.');
  part('spot', 'One beam at its true width', 'fuel', 1, 'One beam covers almost the whole side of the capsule that faces it. The others overlap it.', [
    ['Focal spot radius', '415 µm', 'S13'], ['Compared with the capsule', '415 ÷ 467.9 = 0.89', ['S10', d]], ['Shape drawn', 'Tube with a sharp edge', a]
  ], 'The spot size comes from a 2019 paper and the capsule from a 2024 paper. A real spot fades towards its edge.', { basis: 'spec' });
  sheet('spot', 'Beam at its real width', [['Radius', '415 µm', 'S13'], ['Beam', '20', a]], 'Beam 20 is only an example. All 60 are alike.');

  // ---------- Direct or indirect ----------
  part('cmpCapsule', 'OMEGA capsule', 'direct', 1, 'At OMEGA nothing stands between the laser and the capsule.', [
    ['Diameter', '0.94 mm', ['S10', d]], ['Scheme', 'Direct drive: the beams strike the target itself', 'S18']
  ], 'Without a can, more of the laser energy reaches the fuel. In return, any unevenness of the beams lands on the capsule.', { basis: 'spec' });
  sheet('cmpCapsule', 'Capsule, whole', [['Radius', '467.9 µm', 'S10']], 'The same capsule as in the target view.');
  part('cmpBeams', 'OMEGA beams', 'direct', 1, 'Sixty beams come from all sides and hit the capsule evenly.', [
    ['Beams', '60', 'S7'], ['Laser energy', '30 kJ', 'S5'], ['Energy that reaches the fuel', 'About 5 times more than with a can, for equal laser energy', 'S22'], ['Same comparison, 2024 paper', '4 to 5 times', 'S11'], ['Width drawn', 'Thin', a]
  ], 'Both papers come from people who work on direct drive.', { basis: 'spec' });
  sheet('cmpBeams', '60 beams on the capsule', [['Directions', 'Published', 'S9'], ['Width drawn', '0.16 mm', a]], 'The true spot is nearly as wide as the capsule.');
  part('cmpHohlraum', 'NIF hohlraum', 'indirect', 1, 'NIF shines its beams into this small metal can, not on the capsule. The hot walls give off X-rays, and those compress the capsule.', [
    ['Width', '6.4 mm', 'S15'], ['Height', '11.24 mm', 'S15'], ['Entrance hole', '3.1 mm', 'S15'], ['Material', 'Uranium lined with gold', 'S15'], ['Wall drawn', '0.12 mm, thicker than true', a], ['Shot', 'N221204, December 2022', 'S15']
  ], 'The X-rays spread the energy evenly. The price is that much of it stays in the can or leaves through the holes.', { basis: 'spec', countNote: 'One can, drawn as two halves so that it can open.' });
  sheet('cmpHohlraum', 'Upper half', [['Half height', '11.24 ÷ 2 = 5.62 mm', d]], 'The upper beams enter through the hole in its end.');
  sheet('cmpHohlraum', 'Lower half', [['Half height', '11.24 ÷ 2 = 5.62 mm', d]], 'The lower beams enter here.');
  part('cmpNifCapsule', 'NIF capsule', 'indirect', 1, 'The capsule hangs in the middle of the can. No laser beam touches it.', [
    ['Diameter', '2.1 mm', 'S15'], ['Material', 'Diamond', 'S15'], ['Layers and holder', 'Not drawn', a]
  ], 'It is wider than the OMEGA capsule: 2.1 ÷ 0.94 = 2.2 times.', { basis: 'spec' });
  sheet('cmpNifCapsule', 'Capsule inside the can', [['Radius drawn', '1.05 mm', 'S15']], 'The source gives 2.1 mm as the diameter and 1.05 mm as the inner radius. The thin shell is not drawn separately.');
  part('cmpNifBeams', 'NIF beams', 'indirect', 1, 'NIF has 192 beams in groups of four. They enter through two holes, from above and below only.', [
    ['Beams', '48 × 4 = 192', ['S16', d]], ['Angles from the axis', '23.5, 30, 44.5 and 50°', 'S16'], ['Groups per cone', '8, 8, 16 and 16', 'S17'], ['Places around the axis', 'Evenly spread for the drawing', a]
  ], 'Each bar stands for four beams.', { basis: 'spec' });
  sheet('cmpNifBeams', '48 quads on the wall', [['Number drawn', '48', 'S16'], ['Where they cross', 'In the middle of each hole', a], ['Width drawn', '0.16 mm', a]], 'The bars end on the inner wall.');
  part('cmpXrays', 'X-rays in the can', 'indirect', 1, 'The heated walls fill the can with X-rays. This is what pushes on the capsule at NIF.', [
    ['Scheme', 'Indirect drive', 'S19'], ['Shape drawn', 'Plain glow', a]
  ], 'Hohlraum targets are also made for OMEGA. This page shows its direct-drive shots.', { sources: ['S19', 'S24'] });
  sheet('cmpXrays', 'X-ray bath', [['Drawn', 'Even glow, for illustration', a]], 'X-rays are invisible.');

  // Where each beam and port points, from ports.js. The page and the check read the same table.
  const byId = Object.fromEntries(PARTS.map((p) => [p.id, p])), P = root.OMEGA_PORTS;
  if (P) {
    const deg = (x) => x.toFixed(1) + '°', at = (p, tag) => [['Direction, from the top / around', deg(p.theta) + ' / ' + deg(p.phi), tag]];
    for (const id of ['beams', 'flas']) Object.assign(byId[id], { piecesHead: 'Where each beam enters', pieces: Object.fromEntries(P.BEAMS.map((b) => ['Beam ' + b.name, [...at(b, ['S9', 'S3', d]), ['Beam opposite', 'Beam ' + b.opposite, 'S3']]])) });
    Object.assign(byId.diagPorts, { piecesHead: 'Where each port is', pieces: Object.fromEntries(P.DIAG.map((p) => [p.name, at(p, d)])) });
  }

  const JOINS = [
    ['driver', 'splitters', 'The driver feeds the first splitter.', 'S1'],
    ['splitters', 'rodAmps', 'Rod amplifiers follow each division.', 'S3'],
    ['rodAmps', 'filters', 'A spatial filter follows each amplifier stage.', ['S1', 'S3']],
    ['filters', 'diskAmps', 'Filters stand before and after each disk amplifier.', 'S3'],
    ['filters', 'relay', 'The beam turns back after stage C.', ['S3', a]],
    ['filters', 'crystals', 'The last filter sends the beam to the crystals.', 'S3'],
    ['crystals', 'wall', 'The crystals stand just before the shield wall.', 'S3'],
    ['wall', 'transport', 'Each beam passes its own hole into the target bay.', 'S3'],
    ['transport', 'pathEnd', 'The second mirror points the beam at the lens.', 'S3'],
    ['crystals', 'pathLight', 'The light changes from infrared to ultraviolet here.', 'S3'],
    ['shell', 'beamPorts', 'Beam ports are openings through the wall.', 'S4'],
    ['shell', 'diagPorts', 'Diagnostic ports are openings through the wall.', 'S4'],
    ['shell', 'frame', 'The cage holds the chamber at six places. The links are not drawn.', 'S3'],
    ['beamPorts', 'flas', 'One final optics assembly sits on each beam port.', 'S3'],
    ['frame', 'mirrors', 'Each target mirror is mounted on the outer end of a tube.', 'S3'],
    ['frame', 'legs', 'Six legs carry the cage.', 'S3'],
    ['beams', 'mirrors', 'The mirror turns the beam towards the centre.', 'S3'],
    ['beams', 'flas', 'The lens focuses the beam.', 'S3'],
    ['beams', 'speck', 'All 60 beams meet at the capsule.', ['S3', 'S18']],
    ['diagPorts', 'tims', 'Each manipulator is mounted on a port.', 'S3'],
    ['diagPorts', 'instruments', 'Each instrument has its own port.', 'S3'],
    ['diagPorts', 'viewers', 'The telescopes look through P5 and H6A.', 'S4'],
    ['diagPorts', 'tps', 'The positioner enters through H2.', 'S4'],
    ['diagPorts', 'cryostat', 'The cryostat enters from below, at P12.', ['S14', d]],
    ['diagPorts', 'shroud', 'The upper pylon enters from above, at P1.', ['S14', d]],
    ['cryostat', 'speck', 'The capsule stands on the tip of the cryostat.', 'S14'],
    ['cryostat', 'shroud', 'The shroud covers the tip until the last second.', 'S14'],
    ['capsule', 'stalk', 'The stalk is glued to the capsule.', ['S24', a]],
    ['capsule', 'targetBeams', 'The beams land on the surface of the capsule.', 'S18'],
    ['capsule', 'spot', 'One spot covers most of the side that faces it.', ['S13', d]],
    ['capsule', 'speck', 'The same capsule, seen in the chamber view.', d],
    ['cmpCapsule', 'cmpBeams', 'The beams hit the capsule itself.', 'S18'],
    ['cmpHohlraum', 'cmpNifBeams', 'The beams hit the inside of the can.', ['S16', 'S19']],
    ['cmpHohlraum', 'cmpXrays', 'The hot wall gives off X-rays.', 'S19'],
    ['cmpNifCapsule', 'cmpXrays', 'The X-rays compress the capsule.', 'S19']
  ].map(([x, y, n, tag]) => { for (const p of PARTS) if ([x, y].includes(p.id)) p.connects.push(p.id === x ? y : x); return [x, y, n, Array.isArray(tag) ? tag : [tag]]; });

  const ORDER = {
    flas: { tag: a, steps: [
      { subs: ['Outer sleeve'], say: 'Slide the sleeve away to uncover the optics' },
      { subs: ['Phase plate'], say: 'Take out the phase plate' },
      { subs: ['Focus lens'], say: 'Take out the focus lens' },
      { subs: ['Blast window', 'Debris shield'], say: 'Separate the vacuum window and its debris shield' }
    ] },
    rodAmps: { tag: a, steps: [
      { subs: ['Amplifier head'], say: 'Move the case aside' }, { subs: ['12 flashlamps'], say: 'Move the lamps away from the rod' }
    ] },
    diskAmps: { tag: a, steps: [
      { subs: ['Amplifier case'], say: 'Move the case aside' }, { subs: ['Flashlamps'], say: 'Move the lamps away from the disks' }
    ] },
    crystals: { tag: a, steps: [
      { subs: ['Second tripler crystal'], say: 'Move the second tripler back' }, { subs: ['Tripler crystal', 'Doubler crystal'], say: 'Separate the doubler and the first tripler' }, { subs: ['Polariser'], say: 'Move the polariser forward' }
    ] },
    capsule: { tag: a, steps: [
      { subs: ['Plastic with silicon'], say: 'Show the outer plastic on its own. The real layers are bonded' }, { subs: ['Plastic, deuterated'], say: 'Show the inner plastic' }, { subs: ['Fuel ice'], say: 'Show the ice beside the vapour it encloses' }
    ] },
    cmpHohlraum: { tag: a, steps: [{ subs: ['Upper half', 'Lower half'], say: 'Pull the two halves apart along the axis' }] }
  };
  const GLOSSARY = [
    ['Direct drive', 'The laser shines straight on the fuel capsule.', /\bdirect[ -]drive\b/i],
    ['Indirect drive', 'The laser heats a metal can, and X-rays from the can compress the capsule.', /\bindirect[ -]drive\b/i],
    ['Hohlraum', 'A small metal can that turns laser light into X-rays. German for hollow space.'],
    ['Implosion', 'A fast collapse inwards.'],
    ['Tritium', 'The heaviest form of hydrogen, with two neutrons. It is radioactive.'],
    ['Deuterium', 'A form of hydrogen with one neutron.'],
    ['Polarisation', 'The direction in which the electric field of light swings.', /\bpolarisation\b/i],
    ['KDP', 'Potassium dihydrogen phosphate, a crystal that can change the colour or polarisation of light.'],
    ['Shot', 'One firing of the laser at one target. Each has its own number.', /\bshot\b/i],
    ['Cryogenic', 'Kept at a very low temperature.'],
    ['Hot spot', 'The hot centre of the squeezed fuel, where fusion starts.'],
    ['Flashlamp', 'A bright gas lamp that flashes once per shot.'],
    ['TIM', 'Ten-inch manipulator, an airlock that carries instruments into the chamber.', /\bTIM\b/],
    ['f-number', 'Focal length divided by beam width. A small number means a steep cone of light.', /\bf-number\b/i]
  ].map(([term, def, match]) => ({ id: term.toLowerCase().replace(/\W+/g, '-'), term, def, match: match || new RegExp('\\b' + term + 's?\\b', 'i') }));
  const NOT_DRAWN = [
    ['OMEGA EP', 'A separate laser in the same building complex. None of its values are used.', 'S5'],
    ['The other 59 beam lines', 'They repeat the one that is drawn.', 'S3'],
    ['End mirrors and their two structures', 'Two steel structures of 35 tons each. Mirror positions are not public.', 'S3'],
    ['Platform around the chamber', 'It would hide the cage and the beams.', 'S3'],
    ['Links between cage and chamber', 'Six are published, but not their shape.', 'S3'],
    ['Light sensors and calorimeters', 'They stand by the shield wall, before the end mirrors.', 'S3'],
    ['Neutron detectors', 'Their ports are not in the sources used here.', u],
    ['Vacuum pumps', 'Their position is not in the sources used here.', u],
    ['Target cart and bridge', 'They stand below and above the chamber.', 'S14'],
    ['Port flanges, bolts and seals', 'No public hardware table was found.', u]
  ];
  const HEADLINE = [['Laser beams', '60', 'S7'], ['Chamber diameter', '3.3 m', 'S4'], ['Laser energy on target', '30 kJ', 'S5'], ['Fuel pressure, shot 104949', '78 Gbar', 'S11']];

  // The Lawson chart. For inertial machines the time in S12 is the measured burn duration; for magnetic ones it is the
  // energy confinement time. So each family has its own ignition curve. Both are calculated, and checks/lawson.mjs repeats that.
  const LAWSON = {
    shot: '104949', date: '2022-07-14', burn_s: 7e-11, nTau_m3s: 3.7e20,
    lead: 'Temperature runs across and the triple product runs up: density × temperature × time. OMEGA is a pulsed machine. Its time is the length of the burn, 70 trillionths of a second.',
    t: [1, 100], n: [1e19, 1e23],
    curves: [
      { id: 'inertial', name: 'Ignition line, inertial', label: ['Inertial ignition', 6.6, 5e22], tag: ['derived', 'S12'], phi: 1.4, theta: 0.93,
        what: 'For OMEGA, NIF and other implosions. 12 T² × 2φ/θ ÷ (reaction rate × alpha energy), with φ = 1.4 and θ = 0.93',
        points: [[3, 4.95e22], [4, 2.75e22], [5, 1.88e22], [6, 1.45e22], [7, 1.2e22], [8, 1.06e22], [10, 9.03e21], [12, 8.46e21], [14, 8.36e21], [17, 8.73e21], [20, 9.48e21], [25, 1.13e22], [30, 1.38e22], [40, 2.05e22], [50, 2.97e22], [70, 5.63e22]] },
      { id: 'magnetic', name: 'Ignition line, magnetic', label: ['Magnetic ignition', 24, 2.1e21], tag: ['derived', 'S12'],
        what: 'For tokamaks and stellarators. 3 T² ÷ (reaction rate × alpha energy ÷ 4 − X-ray losses), for a clean and even plasma',
        points: [[4.6, 3.64e22], [5, 1.64e22], [6, 7.55e21], [7, 5.26e21], [8, 4.24e21], [10, 3.35e21], [12, 3.04e21], [14, 2.95e21], [17, 3.04e21], [20, 3.28e21], [25, 3.9e21], [30, 4.74e21], [40, 7.03e21], [50, 1.02e22], [70, 1.94e22], [100, 4.22e22]] }
    ],
    points: [
      { name: 'OMEGA 104949', what: 'inertial, direct drive, 14 July 2022', t: 4.6, n: 1.7e21, tag: 'S12', kind: 'own', at: [0, -12, 'middle'] },
      { name: 'NIF N210808', what: 'inertial, indirect drive, 2021', t: 10.9, n: 1.6e22, tag: 'S12', kind: 'ref' },
      { name: 'Z machine', what: 'inertial with a magnetic field, 2018', t: 2.6, n: 1.1e21, tag: 'S12', kind: 'ref', at: [-8, 4, 'end'] },
      { name: 'JET', what: 'magnetic, tokamak, 1991', t: 18.6, n: 6.1e20, tag: 'S12', kind: 'ref', at: [-8, 4, 'end'] },
      { name: 'TFTR', what: 'magnetic, tokamak, 1995', t: 43, n: 7.9e20, tag: 'S12', kind: 'ref' },
      { name: 'W7-X', what: 'magnetic, stellarator, 2017', t: 3.5, n: 6.2e19, tag: 'S12', kind: 'ref' }
    ],
    notes: [
      ['How to compare. The word “time” means two things here. In a magnetic machine it is how long the plasma keeps its heat. At OMEGA it is how long the burn lasts: 7 × 10⁻¹¹ s for this shot. Read each point against the line of its own family.', ['S12']],
      ['Why such a short time can count. The fuel is extremely dense. 3.7 × 10²⁰ ÷ 7 × 10⁻¹¹ gives about 5.3 × 10³⁰ ions per cubic metre.', ['S12']],
      ['Far below ignition. The point lies well under the inertial line. OMEGA has about 30 kJ of laser energy, and NIF had about 2 MJ for its ignition shots.', ['S5', 'S15']],
      ['Two papers by the same authors differ. For OMEGA shots of 2013 and 2015 their 2022 paper lists a triple product three times lower, because it counted a third of the burn time. All points here come from the 2025 update.', ['S12', 'S25']],
      ['Which shot. 104949 has the highest triple product of the OMEGA shots in the table. Its fusion energy was about 2 % of the laser energy.', ['S12']]
    ]
  };
  // Install lists only joints that open in this drawing. Each kit line names a drawn sub-part, the number drawn in one
  // joint and its name on the page.
  const INSTALL = {
    release: { status: 'Reference only', rev: 'Study R1', date: '2026-12-28', config: 'OMEGA study model',
      note: 'These joints show where the model comes apart. They are not an installation procedure. Quantities are the numbers drawn. The sources used here give no fasteners, torques or handling steps.' },
    groups: [{ id: 'optics', name: 'Final optics', size: 'Chamber view' }, { id: 'laser', name: 'Laser', size: 'Beam path view, not to scale' }],
    joints: [
      { id: 'flas-optics', group: 'optics', name: 'Optics in the final assembly', where: 'One beam. All 60 assemblies are drawn alike', show: ['flas', 'Beam 13'],
        ends: ['Outer sleeve on the beam port', 'Four optics, in beam order'], note: 'The order and size of the optics are published. How each is held is not drawn.', tags: ['S3', a],
        kit: [['flas', 'Outer sleeve', 1, 'Outer sleeve'], ['flas', 'Phase plate', 1, 'Phase plate'], ['flas', 'Focus lens', 1, 'Focus lens'], ['flas', 'Blast window', 1, 'Blast window'], ['flas', 'Debris shield', 1, 'Debris shield']],
        gaps: [['Fasteners', 'Type, thread, grade and torque'], ['Vacuum seal', 'Seal type, material and replacement rule'], ['Alignment', 'Datum and permitted error'], ['Cleanliness', 'Handling class and inspection limits']] },
      { id: 'crystal-stack', group: 'laser', name: 'Crystals in the conversion stack', where: 'Before the shield wall', show: ['crystals', 'Before the shield wall'],
        ends: ['Polariser', 'Doubler and two triplers'], note: 'The order is published. The frames are schematic.', tags: ['S3', a],
        kit: [['crystals', 'Polariser', 1, 'Polariser'], ['crystals', 'Doubler crystal', 1, 'Doubler crystal'], ['crystals', 'Tripler crystal', 1, 'Tripler crystal'], ['crystals', 'Second tripler crystal', 1, 'Second tripler crystal']],
        gaps: [['Mounts', 'How each crystal is held'], ['Angle tuning', 'Adjustment range and lock'], ['Climate', 'Permitted humidity and temperature']] },
      { id: 'rod-head', group: 'laser', name: 'Rod and lamps in the amplifier head', where: 'One rod amplifier. All four are drawn alike', show: ['rodAmps', 'Stage D, 90 mm rod'],
        ends: ['Amplifier head', 'Glass rod and flashlamps'], note: 'Rod size and lamp count are published. The case is schematic.', tags: ['S1', 'S2', a],
        kit: [['rodAmps', 'Glass rod', 1, 'Glass rod'], ['rodAmps', '12 flashlamps', 12, 'Flashlamp'], ['rodAmps', 'Amplifier head', 1, 'Amplifier head']],
        gaps: [['Seals', 'Coolant seals on the rod'], ['Electrical', 'Lamp connections and isolation'], ['Lifting', 'Mass and lifting points']] },
      { id: 'disk-case', group: 'laser', name: 'Disks and lamps in the amplifier case', where: 'The stage F amplifier. Stage E has 12 longer lamps', show: ['diskAmps', 'Stage F, 20 cm disks'],
        ends: ['Amplifier case', 'Glass disks and flashlamps'], note: 'The numbers of disks and lamps are published. The case is schematic.', tags: ['S2', a],
        kit: [['diskAmps', '4 glass disks', 4, 'Glass disk'], ['diskAmps', 'Flashlamps', 80, 'Flashlamp'], ['diskAmps', 'Amplifier case', 1, 'Amplifier case']],
        gaps: [['Lamps', 'Electrical and water connections'], ['Disk mounts', 'How each disk is held'], ['Lifting', 'Lifting points for about 400 kg']] }
    ]
  };
  const VESSEL_VIEW = { label: 'Chamber wall', parts: ['shell'] };
  // Everything the page says about this machine as a whole.
  const PAGE = {
    short: 'OMEGA', name: 'OMEGA laser', maker: 'Laboratory for Laser Energetics', owner: 'Laboratory for Laser Energetics, University of Rochester',
    intro: 'OMEGA compresses fusion fuel with 60 laser beams that hit the fuel capsule itself, evenly from all sides. This is direct drive. NIF’s main scheme heats a small metal can around the capsule instead. OMEGA fired its first shot with 60 beams in March 1995.', introRefs: ['S18', 'S19', 'S6'],
    callout: 'Fuel capsule, lit directly',
    compare: [['direct', 'OMEGA · direct drive', 'Light hits the capsule'], ['indirect', 'NIF · indirect drive', 'Light hits a metal can']],
    runLead: 'One shot with a frozen target, from the first pulse to the burn. Every step opens the matching view.',
    run: [
      { name: 'One pulse becomes 60', text: 'A small infrared pulse is divided by 3, 5, 2 and 2.', refs: ['S3'], view: 'path', select: 'splitters' },
      { name: 'Amplify', text: 'Glass rods and then glass disks strengthen every beam, to about 0.84 kJ of infrared light each.', refs: ['S1'], view: 'path', select: 'diskAmps' },
      { name: 'Change the colour', text: 'Crystals turn infrared into ultraviolet light at 351 nm.', refs: ['S3'], view: 'path', select: 'crystals' },
      { name: 'Bring in the target', text: 'A cold tower lifts the frozen capsule to the chamber centre. Two telescopes check its position.', refs: ['S14', 'S4'], view: 'chamber', cut: true, select: 'cryostat' },
      { name: 'Uncover it', text: 'In the last second a motor pulls the cold cover up. The capsule stands free for less than a tenth of a second.', refs: ['S14', 'S18'], view: 'chamber', cut: true, select: 'shroud' },
      { name: 'Fire from all sides', text: 'Sixty beams arrive together. Every beam has another exactly opposite.', refs: ['S3', 'S9'], view: 'chamber', cut: true, select: 'beams' },
      { name: 'Light hits the capsule', text: 'Direct drive: the light lands on the capsule itself. Its surface boils off and pushes the rest inwards.', refs: ['S18'], view: 'target', cut: true },
      { name: 'Compare with NIF', text: 'NIF’s main scheme never lights the capsule. Its beams heat a metal can, and X-rays from the can do the pushing.', refs: ['S19', 'S15'], view: 'compare', cut: true },
      { name: 'Squeeze and burn', text: 'In shot 104949 the burn peaked at about 2 ns and lasted 70 trillionths of a second, at 78 billion atmospheres.', refs: ['S11'], view: 'target', inspect: 'capsule' }
    ],
    apart: ['flas', 'capsule', 'rodAmps', 'diskAmps', 'crystals', 'cmpHohlraum'],
    scope: [
      ['What this is', 'A study model of the original 60-beam OMEGA laser, made from public documents. Reference only. OMEGA EP is a different laser and is not shown.'],
      ['What is published', 'The number and directions of the beams, the chamber diameter and wall, the lens and mirror distances, the sizes of the final optics, the amplifier stages and the layers of one example capsule.'],
      ['What is schematic', 'Shapes of housings, mounts, the support cage, legs, instruments and the cryogenic system. Port holes use the sizes of the 1989 design.'],
      ['How the beam names were found', 'The published angles carry no names. They were matched to the printed port map by position. The result agrees with the published list of 30 opposing pairs.'],
      ['Four scales', 'The laser hall is 67 m long and the capsule is under 1 mm. So the page has four drawings, and only one is on screen at a time.']
    ],
    help: [
      ['Beam path', 'Follow one beam from the driver to the lens. Not to scale.'],
      ['Chamber', 'All 60 beams around the 3.3 m sphere. Cutaway opens it on the near side.'],
      ['Target', 'The capsule with its layers, and the direction of every beam.'],
      ['Direct or indirect', 'OMEGA and NIF side by side at one scale.']
    ]
  };
  root.MACHINE_DOCS = { PAGE, VESSEL_VIEW, STAGES, SOURCES, GROUPS, PARTS, JOINS, ORDER, SUBMAP, SUBDOCS, GLOSSARY, NOT_DRAWN, HEADLINE, LAWSON, INSTALL };
})(typeof window !== 'undefined' ? window : globalThis);
