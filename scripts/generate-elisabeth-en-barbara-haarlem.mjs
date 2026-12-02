// Elisabeth- en Barbarakerk (Elbakerk) in Haarlem, na de verbouwing tot woningen.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'elisabeth-en-barbara-haarlem';
const origin = [104337, 489703];
const angle = Math.atan2(3.44, 1);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.62;
const base = 0;
const nap = z => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 33);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, nap(low)), ...ring3(upper, nap(high))]);
}

// Viering en koor sluiten aan op de lange kap van het middenschip.
const pitchA = [-0.003, 1.715, 22.121];
const pitchB = [0.004, -1.720, 23.858];
const nave = roofed([[-25.872, -3.835], [-25.326, -4.239], [-22.796, -4.286],
  [-21.06, -4.39], [8.14, -4.55], [8.14, 5.20], [-23.32, 5.316],
  [-25.512, 5.291], [-25.752, 4.719]], [pitchA, pitchB]);
const choir = roofed([[7.76, -5.07], [19.95, -5.12], [21.848, -4.027],
  [22.672, -3.282], [24.748, -1.656], [24.881, 2.398], [22.13, 5.12],
  [20.10, 5.62], [7.83, 5.54]], [pitchA, pitchB, [-1.136, -1.085, 45.823],
  [-1.607, -0.040, 54.735], [-1.034, 1.215, 42.641]]);
const plusTransept = roofed([[2.758, 0.24], [12.319, 0.24], [12.78, 11.46],
  [12.311, 12.31], [2.758, 12.252]], [[1.702, 0.002, 9.817], [-1.690, -0.001, 35.853],
  [0.011, -1.640, 34.594]]);
const minusTransept = roofed([[2.871, -11.32], [12.817, -11.179], [12.82, -0.19],
  [2.88, -0.19]], [[1.702, 0.002, 9.817], [-1.688, 0.001, 35.895],
  [-0.006, 1.686, 33.472]]);

// De oude zijbeuken zijn na de verbouwing lager afgedekt en dragen dakterrassen.
const westTerrace = roofed([[-23.124, 5.13], [3.100, 5.06], [3.110, 12.252],
  [-20.861, 12.111], [-20.95, 7.951], [-21.569, 8.474], [-23.125, 8.453]],
  [[-0.002, -0.007, 10.251]]);
const eastTerrace = roofed([[-21.08, -9.13], [-20.755, -11.14], [3.17, -11.107],
  [3.17, -4.015], [-19.90, -4.14], [-21.08, -5.12]], [[0.002, 0.016, 10.358]]);
const westSideRoom = roofed([[12.07, 6.21], [13.924, 6.31], [16.54, 6.14], [19.72, 7.05],
  [19.77, 12.36], [12.31, 12.31]], [[1.983, 0.061, -15.524], [0.021, -1.368, 25.711],
  [-0.968, -0.713, 35.231], [-1.117, 0.346, 29.079], [-0.040, 2.292, -2.113]]);
const westSideLink = roofed(rect(12.13, 11.45, 18.95, 12.31), [[-0.007, 0.010, 10.164]]);
const eastSideRoom = roofed([[12.62, -10.97], [18.633, -10.94], [20.45, -5.35], [18.68, -4.48],
  [14.92, -4.27], [12.62, -4.87]], [[0.018, -2.141, 0.194], [-1.072, -0.724, 26.436],
  [-1.102, 0.583, 35.784], [-0.008, 1.342, 24.441], [1.73, 0, -11.10]]);
const westRoomJoin = roofed(rect(12.06,5.19,19.785,7.36), [[-0.017, 0.006, 5.57]]);
const eastSideLink = prism(rect(12.65, -11.07, 18.59, -9.75), base, nap(10.16));

const westYardWing = roofed([[18.54, 5.16], [26.201, 5.13], [26.177, 11.734], [26.503, 11.723],
  [26.525, 12.393], [25.876, 12.384], [25.856, 12.099], [19.757, 12.146], [19.747, 12.355],
  [18.64, 12.348]], [[-0.022, 0.010, 5.626]]);
const eastYardWing = roofed([[18.22, -10.94], [26.298, -10.731], [26.274, -5.667],
  [27.365, -5.651], [27.401, -3.954], [26.374, -3.974], [19.60, -3.90], [18.22, -4.57]],
  [[-0.014, 0.016, 5.664]]);
const backPassage = roofed([[21.55, -4.16], [26.38, -4.065], [26.473, -2.282],
  [26.485, 1.886], [26.201, 1.881], [26.20, 7.59], [19.87, 7.60], [19.87, 2.30]],
  [[-0.039, -0.018, 5.035]]);

const details = [];
// Daklichten en groter dakraamreliëf, op de actuele schuine dakvlakken.
for (const [x, y, width, length, plane] of [
  [-20.4, -3.27, 2.25, 0.63, pitchA], [-11.47, -3.24, 2.22, 0.59, pitchA],
  [-2.79, -3.23, 2.23, 0.66, pitchA], [-17.51, 1.53, 1.03, 0.74, pitchB],
  [-7.16, 1.88, 1.04, 0.72, pitchB], [0.26, 2.84, 0.86, 0.84, pitchB],
  [4.25, 7.72, 0.78, 0.91, [1.702, 0.002, 9.817]],
  [4.19, 9.51, 0.75, 0.96, [1.702, 0.002, 9.817]],
  [4.25, -8.78, 0.76, 0.93, [1.702, 0.002, 9.817]],
  [14.2, 1.33, 1.18, 0.80, pitchB], [18.83, -2.29, 1.00, 0.77, pitchA],
]) {
  const [a, b, c] = plane;
  const roofHeight = a * x + b * y + c;
  details.push(roofed(rect(x - width / 2, y - length / 2, x + width / 2, y + length / 2),
    [[a, b, c + 0.18]], nap(roofHeight - 1.31)));
}
// Aan weerszijden van de voorgevel staat een achthoekig bouwdeel.
const smallTurret = [[-22.80,-4.286],[-24.241,-5.129],[-24.958,-6.81],[-24.097,-8.945],
  [-22.121,-9.528],[-20.732,-8.902],[-20.408,-7.33],[-20.55,-5.11]];
const smallPeak = [-22.46,-6.95];
details.push(prism(smallTurret, base, nap(10.25)),
  taper(smallTurret, circle(smallPeak, 0.21, 8, Math.PI / 8), 10.17, 13.66));

const towerPlan = [[-23.32,5.25],[-24.066,5.989],[-24.056,7.307],[-23.125,8.453],[-21.569,8.474],
  [-20.95,7.951],[-20.89,6.28],[-21.674,5.22]];
const towerCentre = [-22.52,6.75];
const ring = (factor) => towerPlan.map(p => p.map((v, i) => towerCentre[i] + factor * (v - towerCentre[i])));
const spire = r => circle(towerCentre, r, 8, Math.PI / 8);
const spireTopNap = 30.15;
details.push(prism(towerPlan, base, nap(19.76)),
  hull([...ring3(towerPlan, nap(19.44)), ...ring3(ring(1.055), nap(19.73)),
    ...ring3(ring(1.055), nap(19.95))]),
  taper(ring(1.036), spire(1.41), 19.92, 21.08),
  taper(spire(1.395), spire(0.58), 21.03, 26.59),
  taper(spire(0.572), spire(0.16), 26.55, spireTopNap));

// De oorspronkelijke tuit op de voorgevel en de steenprofielen staan boven de kap.
details.push(prism(rect(-25.73,0.27,-25.15,0.82), nap(21.33), nap(23.37)),
  prism(rect(-26.04,4.87,-25.49,5.42), base, nap(15.27)),
  prism(rect(-26.11,-4.42,-25.53,-3.85), base, nap(15.16)),
  taper(rect(-26.72,-1.23,-25.53,2.38), rect(-25.96,-1.14,-25.53,2.28), groundNap, 1.01),
  prism(rect(25.86, 11.72, 26.46, 12.35), base, nap(10.0)));

for (const [side, edge, top] of [[1, 12.14, 10.77], [-1, -11.11, 10.74]]) {
  const [a, b] = [edge - 0.38 * side, edge + 0.11 * side].sort((a,b) => a-b);
  details.push(prism(rect(-20.79, a, 2.79, b), base, nap(top)));
  for (const x of [-19.92, -15.47, -10.92, -6.39, -1.83, 2.61]) {
    const [y0,y1] = [edge - 0.20 * side, edge + 0.24 * side].sort((a,b) => a-b);
    details.push(prism(rect(x - 0.27, y0, x + 0.27, y1), base, nap(top + 0.09)));
  }
  for (const x of [-18.04, -8.97, -4.43]) {
    const [y0,y1] = [5.06 * side, (Math.abs(edge) - 0.04) * side].sort((a,b) => a-b);
    details.push(prism(rect(x - 0.13, y0, x + 0.13, y1), nap(10.08), nap(10.52)));
  }
}
details.push(prism(rect(-20.79, 7.98, -20.32, 12.07), nap(10.05), nap(10.78)),
  prism(rect(-20.77, -11.11, -20.29, -8.92), nap(10.02), nap(10.73)));

function recess([x, y], [nx, ny], width, foot, head, depth, crown) {
  const r = width / 2;
  const spring = head - crown;
  const outline = [[-r, foot], [r, foot], [r, spring], [r * 0.79, spring + 0.48 * crown],
    [r * 0.43, spring + 0.79 * crown], [0, head],
    [-r * 0.43, spring + 0.79 * crown], [-r * 0.79, spring + 0.48 * crown], [-r, spring]];
  const rim = (d, drop) => outline.map(([v, h]) => [
    x + nx * d - ny * v, y + ny * d + nx * v, nap(h - (h > foot ? drop : 0)),
  ]);
  return hull([...rim(0.69, -0.91), ...rim(-depth, 1.35 * depth)]);
}

const windows = [
  recess([-25.82, 0.53], [-1,0], 3.01, 0.96, 6.51, 0.65, 1.91),
  recess([-25.82, 0.54], [-1,0], 2.27, 8.55, 16.02, 0.65, 1.62),
  recess([-25.82, -1.34], [-1,0], 1.04, 8.54, 13.00, 0.66, 0.84),
  recess([-25.80, 2.47], [-1,0], 1.04, 8.55, 13.14, 0.66, 0.84),
  recess([-25.76, 0.58], [-1,0], 1.17, 17.36, 20.48, 0.54, 0.78),
  recess([-23.92, -7.94], [-0.94,-0.342], 0.89, 5.36, 9.02, 0.40, 0.68),
  recess([-20.93, 10.17], [-1,0], 1.32, 0.76, 3.75, 0.43, 0.74),
];
for (const [edge, normal] of [[12.18, [0,1]], [-11.12, [0,-1]]]) {
  for (const x of [-18.17, -13.66, -9.08, -4.53, 0.08]) {
    windows.push(recess([x, edge], normal, 2.21, 2.06, 8.96, 0.49, 1.08));
  }
}
for (const [edge, normal] of [[12.27, [0,1]], [-11.25, [0,-1]]]) {
  windows.push(recess([7.75, edge], normal, 2.91, 4.11, 13.35, 0.59, 1.43),
    recess([13.91, edge], normal, 1.46, 2.57, 8.66, 0.38, 0.90),
    recess([16.78, edge], normal, 1.41, 2.72, 8.32, 0.38, 0.91));
}
for (const [p, normal] of [[[23.37,-2.36],[0.59,-0.81]], [[24.80,0.33],[1,0]], [[23.61,3.71],[0.72,0.7]]]) {
  windows.push(recess(p, normal, 1.86, 5.05, 14.19, 0.52, 1.12));
}
for (let i = 0; i < towerPlan.length; i++) {
  const p = towerPlan[i];
  const q = towerPlan[(i + 1) % towerPlan.length];
  const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
  const normal = [(p[1] - q[1]) / len, (q[0] - p[0]) / len];
  const centre = [(p[0] + q[0]) * 0.5, (p[1] + q[1]) * 0.5];
  windows.push(recess(centre, normal, Math.min(0.55, len * 0.59), 16.08, 18.82, 0.30, 0.51));
  if (normal[0] < -0.15 || normal[1] > 0.15) {
    for (const z of [4.34, 9.86, 12.60]) {
      windows.push(recess(centre, normal, 0.30, z - 0.47, z + 0.42, 0.22, 0.13));
    }
  }
}

const church = union([nave, choir, plusTransept, minusTransept, westTerrace, eastTerrace,
  westSideRoom, eastSideRoom, westSideLink, westRoomJoin, eastSideLink, westYardWing, eastYardWing, backPassage,
  ...details]).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume, gevonden ' + church.decompose().length +
    ' delen en genus ' + church.genus());
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:elbakerk', church]],
  catalog: {
    name: 'Elisabeth en Barbara (Haarlem)',
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-28,0],[-28,5],[-25,9],[-23,11],[-18,13.2],[-10,13.2],[-3,13.2],
      [4,13.3],[12,13.3],[20,13.3],[27,13.3],[29,-4.5],[27.5,-8],[20,-12],[-25,-8]],
    replacesBuildings: ['NL.IMBAG.Pand.0392100000048014'],
    description: 'Voormalige Elbakerk in Haarlem, met kruisende kappen, achtzijdige traptoren en dakterrassen van de woonverbouwing.',
    realWorld: {
      naveRidgeMetresAboveNap: 23.0, towerCorniceMetresAboveNap: 19.95,
      estimatedSpireMetresAboveNap: spireTopNap, referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000048014',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0071.php',
      'https://www.funda.nl/detail/koop/haarlem/appartement-paul-krugerstraat-41-r/43212029/',
      'https://www.funda.nl/en/detail/koop/haarlem/appartement-paul-krugerstraat-41-j/43373801/',
      'https://www.fundainbusiness.nl/kantoor/haarlem/object-43171239-paul-krugerstraat-41/',
    ],
  },
});
