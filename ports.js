// Directions of the 60 beam ports and 32 diagnostic ports of the OMEGA target chamber, in degrees. Theta runs from the
// top, phi around the vertical axis with P5 at 270 (S4). The angles are published without beam names (S9). The names
// come from matching them to the labelled port map and the list of opposing beams (S3). research/facility.md has the
// steps and checks/geometry.mjs repeats the symmetry checks. Port centres are worked out from the beams around them.
(function (root) {
  const DEG = Math.PI / 180;
  // [beam, theta, phi, opposite beam]
  const BEAMS = [
    [10, 58.852, 5.938, 44], [11, 42.02, 54, 54], [12, 137.98, 18, 55], [13, 58.852, 77.938, 43],
    [14, 121.148, 66.062, 48], [15, 81.24, 329.459, 53], [16, 98.76, 318.541, 47], [17, 21.415, 342, 45],
    [18, 98.76, 77.459, 41], [19, 158.585, 306, 56], [20, 58.852, 30.062, 51], [21, 121.148, 329.938, 58],
    [22, 21.415, 54, 64], [23, 121.148, 41.938, 52], [24, 81.24, 66.541, 49], [25, 158.585, 90, 46],
    [26, 42.02, 270, 50], [27, 98.76, 30.541, 60], [28, 58.852, 318.062, 57], [29, 137.98, 306, 68],
    [30, 158.585, 18, 61], [31, 42.02, 342, 62], [32, 81.24, 41.459, 63], [33, 58.852, 293.938, 69],
    [34, 98.76, 293.459, 59], [35, 98.76, 5.459, 40], [36, 81.24, 282.541, 67], [37, 81.24, 354.541, 42],
    [38, 121.148, 282.062, 66], [39, 121.148, 354.062, 65], [40, 81.24, 185.459, 35], [41, 81.24, 257.459, 18],
    [42, 98.76, 174.541, 37], [43, 121.148, 257.938, 13], [44, 121.148, 185.938, 10], [45, 158.585, 162, 17],
    [46, 21.415, 270, 25], [47, 81.24, 138.541, 16], [48, 58.852, 246.062, 14], [49, 98.76, 246.541, 24],
    [50, 137.98, 90, 26], [51, 121.148, 210.062, 20], [52, 58.852, 221.938, 23], [53, 98.76, 149.459, 15],
    [54, 137.98, 234, 11], [55, 42.02, 198, 12], [56, 21.415, 126, 19], [57, 121.148, 138.062, 28],
    [58, 58.852, 149.938, 21], [59, 81.24, 113.459, 34], [60, 81.24, 210.541, 27], [61, 21.415, 198, 30],
    [62, 137.98, 162, 31], [63, 98.76, 221.459, 32], [64, 158.585, 234, 22], [65, 58.852, 174.062, 39],
    [66, 58.852, 102.062, 38], [67, 98.76, 102.541, 36], [68, 42.02, 126, 29], [69, 121.148, 113.938, 33]
  ].map(([name, theta, phi, opposite]) => ({ name, theta, phi, opposite, cluster: Math.floor(name / 10) }));
  // [port, theta, phi]: P sits in a pentagon of beams, H in a hexagon.
  const DIAG = [
    ['P1', 0, 0], ['P2', 63.43, 54], ['P3', 63.43, 126], ['P4', 63.43, 198], ['P5', 63.43, 270],
    ['P6', 63.43, 342], ['P7', 116.57, 162], ['P8', 116.57, 90], ['P9', 116.57, 18], ['P10', 116.57, 306],
    ['P11', 116.57, 234], ['P12', 180, 0], ['H1', 37.37, 18], ['H2', 37.37, 90], ['H3', 37.37, 162],
    ['H4', 37.37, 234], ['H5', 37.37, 306], ['H6', 79.19, 18], ['H7', 79.19, 90], ['H8', 79.19, 162],
    ['H9', 79.19, 234], ['H10', 79.19, 306], ['H11', 100.81, 126], ['H12', 100.81, 54], ['H13', 100.81, 342],
    ['H14', 100.81, 270], ['H15', 100.81, 198], ['H16', 142.63, 126], ['H17', 142.63, 54], ['H18', 142.63, 342],
    ['H19', 142.63, 270], ['H20', 142.63, 198]
  ].map(([name, theta, phi]) => ({ name, theta, phi, kind: name[0] }));
  const dir = ({ theta, phi }) => [Math.sin(theta * DEG) * Math.cos(phi * DEG), Math.sin(theta * DEG) * Math.sin(phi * DEG), Math.cos(theta * DEG)];
  const angle = (a, b) => Math.acos(Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))) / DEG;
  // The 90 sides of the soccer ball: pairs of beams less than 26 degrees apart.
  const EDGES = [];
  for (let i = 0; i < BEAMS.length; i++) for (let j = i + 1; j < BEAMS.length; j++) if (angle(dir(BEAMS[i]), dir(BEAMS[j])) < 26) EDGES.push([i, j]);
  root.OMEGA_PORTS = { BEAMS, DIAG, EDGES, dir, angle };
})(typeof window !== 'undefined' ? window : globalThis);
