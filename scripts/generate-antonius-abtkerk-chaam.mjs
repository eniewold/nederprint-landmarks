// Antonius Abtkerk in Chaam, met de herbouwde toren van W.J. Bunnik (1948).
// BAG geeft de voetafdruk. AHN 0,5 m en 3D BAG LoD2.2 geven de dakvlakken
// in RD; de dakruiter en torenspits zijn uit foto's en AHN gecombineerd.
import {
  box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark,
} from './efteling-kit.mjs';

const slug = 'antonius-abtkerk-chaam';
const origin = [118556, 390839];
const angle = 60.2 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 13.35;
const base = 0;
const nap = (z) => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 48);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function gableX(y, peak, slope) {
  return [[0, -slope, peak + slope * y], [0, slope, peak - slope * y]];
}

function gableY(x, peak, slope) {
  return [[-slope, 0, peak + slope * x], [slope, 0, peak - slope * x]];
}

function hipX(y, peak, slope, west, east, hipSlope = slope) {
  return [
    ...gableX(y, peak, slope),
    [hipSlope, 0, peak - hipSlope * west], [-hipSlope, 0, peak + hipSlope * east],
  ];
}

const nave = roofed(rect(-23.03, -8.67, 3.86, 5.11), gableX(-1.88, 34.93, 1.344));
const northAisle = roofed([
  [-22.55, 4.52], [-2.84, 4.52], [-2.84, 11.20],
  [-7.17, 11.78], [-7.20, 10.96], [-9.16, 11.03], [-9.18, 10.61],
  [-15.19, 11.00], [-15.17, 11.40], [-22.44, 11.72],
], gableX(7.46, 25.02, 0.995));
const southAisle = roofed([
  [-23.03, -15.08], [-22.30, -15.10], [-22.31, -15.75],
  [-15.48, -15.75], [-15.46, -15.39], [-8.98, -15.41],
  [-7.05, -15.42], [-7.03, -16.14], [-3.44, -16.14], [-3.42, -15.43],
  [-2.73, -15.43], [-2.73, -8.47], [-23.03, -8.47],
], gableX(-11.34, 25.05, 0.988));

const transeptRidge = 3.66;
const northTransept = roofed([
  [-3.45, -2.13], [10.47, -2.13], [10.49, 12.98],
  [5.96, 13.01], [5.95, 13.56], [2.46, 13.83], [2.39, 12.68],
  [-2.25, 12.96], [-2.31, 12.33], [-3.43, 12.36],
], gableY(transeptRidge, 34.96, 1.35));
const southTransept = roofed([
  [-3.58, -2.00], [-3.59, -15.49], [-2.39, -15.48], [-2.38, -17.11],
  [-1.66, -17.22], [2.60, -17.21], [2.60, -17.79], [6.11, -17.79],
  [6.11, -17.17], [10.86, -17.17], [10.86, -15.17], [10.44, -15.16],
  [10.45, -2.00],
], gableY(transeptRidge, 34.96, 1.35));

const choir = roofed([
  [3.39, -8.77], [18.13, -8.78], [23.35, -6.94], [25.22, -4.02],
  [25.31, -0.07], [23.63, 2.26], [23.68, 4.53],
  [21.19, 4.55], [19.43, 5.66], [17.02, 5.62], [15.39, 5.05],
  [12.10, 4.76], [11.30, 5.76], [3.39, 5.14],
], [
  ...gableX(-1.86, 34.89, 1.345),
  [-1.085, 0.780, 55.934], [-1.032, -0.889, 52.005], [-1.254, 0.052, 57.392],
]);

const southChoirAisle = roofed([
  [10.39, -15.20], [19.36, -15.18], [21.52, -13.27],
  [21.53, -10.39], [21.28, -9.72], [20.98, -8.60],
  [18.52, -8.53], [10.09, -8.53],
], [
  ...gableX(-11.19, 25.06, 0.971),
  [-0.788, -0.488, 33.36], [-0.640, 0.626, 43.015],
]);

const northChoirAisle = roofed([
  [10.26, 4.61], [15.38, 4.69], [17.86, 5.52],
  [16.73, 11.29], [15.59, 11.63], [13.09, 11.39],
  [13.04, 12.22], [10.47, 12.93], [10.25, 12.73],
], [
  ...gableX(7.53, 25.01, 0.989),
  [-0.957, -0.011, 37.524],
]);

const sacristy = roofed([
  [15.63, 6.28], [17.76, 4.32], [22.57, 4.22], [23.61, 4.19],
  [23.63, 13.54], [18.35, 13.53], [18.35, 14.02], [16.73, 14.03],
  [16.01, 13.52], [15.63, 11.57],
], [...gableY(19.89, 22.83, 1.027), [0, 1.19, 13.25]]);
const linkToSacristy = prism([
  [10.46, 10.88], [16.43, 10.88], [16.48, 13.73],
  [18.38, 13.72], [18.38, 15.94], [16.84, 15.94],
  [16.90, 19.48], [17.30, 19.47], [17.39, 20.25],
  [10.49, 20.03], [10.56, 19.31],
], base, nap(16.70));

const marianChapel = roofed([
  [-27.29, 6.08], [-27.29, 8.63], [-25.47, 10.43],
  [-22.45, 10.43], [-22.02, 11.71], [-21.80, 7.42],
  [-22.55, 4.28], [-25.47, 4.31],
], [[0.184, 1.365, 16.658], [0.173, -1.309, 36.210], [1.298, -0.200, 55.263]]);

// Woning en lage verbindingsdelen aan de noordwestzijde. De BAG-contour
// van het vervangen kerkgebouw omvat ook deze volumes.
const coveredLink = roofed([
  [9.23, 19.42], [17.32, 19.42], [17.49, 23.55], [9.24, 23.55],
], [[-0.01, 0.50, 6.91]]);
const residence = roofed([
  [4.46, 23.44], [12.78, 23.43], [12.86, 38.88], [4.61, 38.93],
], [
  ...gableY(8.53, 26.15, 0.977), [0, 1.051, -2.49], [0, -1.063, 63.60],
]);
const residenceBay = roofed(rect(4.05, 27.17, 5.59, 35.14), gableX(31.20, 23.85, 0.445));
const residenceWings = [
  prism([[12.31, 23.41], [17.49, 23.39], [17.66, 29.12], [12.60, 29.12]], base, nap(22.00)),
  prism([[12.61, 28.95], [17.29, 29.14], [17.81, 33.55], [12.81, 33.36]], base, nap(17.83)),
  prism([[12.63, 32.98], [17.80, 33.47], [17.85, 38.85], [12.71, 38.86]], base, nap(21.98)),
];

function loft(center, sections, count = 8, rotation = Math.PI / 8) {
  const ring = (radius, z) => circle(center, radius, count, rotation).map(([x, y]) => [x, y, nap(z)]);
  return union(sections.slice(1).map(([r1, z1], i) => {
    const [r0, z0] = sections[i];
    return hull([...ring(r0, z0), ...ring(r1, z1)]);
  }));
}

const tower = box(-30.43, -6.44, base, -21.46, 2.38, nap(43.55));
const towerCrown = loft([-25.88, -2.01], [
  [4.30, 43.38], [4.05, 43.75], [0.69, 56.53],
  [1.25, 57.16], [1.25, 57.85], [0.94, 58.55], [0.48, 59.14], [0.16, 59.46],
]);
const cornerTurrets = [[-29.53, -5.55], [-29.53, 1.48], [-22.34, -5.55], [-22.34, 1.48]]
  .map((center) => loft(center, [
    [0.90, 34.55], [1.13, 35.08], [1.13, 45.24], [1.04, 45.42],
    [0.50, 46.14], [0.54, 46.33], [0.51, 46.82], [0.16, 47.40],
  ]));
const bellcote = loft([3.68, -1.82], [
  [1.02, 33.96], [1.02, 37.60], [1.06, 37.83], [0.84, 38.12], [0.07, 43.00],
]);

function facadeCutter([x, y], [nx, ny], ring, depth) {
  const rim = (d, drop) => ring.map(([s, h, top = false]) => [
    x - ny * s + nx * d, y + nx * s + ny * d, nap(h - (top ? drop : 0)),
  ]);
  return hull([...rim(0.53, -0.68), ...rim(-depth, 1.28 * depth)]);
}

function lancet(at, normal, width, foot, head, depth = 0.37) {
  const half = width / 2;
  const shoulder = head - 1.06 * half;
  return facadeCutter(at, normal, [
    [-half, foot], [half, foot], [half, shoulder, true], [0.79 * half, shoulder + 0.43 * half, true],
    [0.40 * half, shoulder + 0.80 * half, true], [0, head, true],
    [-0.40 * half, shoulder + 0.80 * half, true], [-0.79 * half, shoulder + 0.43 * half, true],
    [-half, shoulder, true],
  ], depth);
}

function buttress([x, y], [nx, ny], width, out, high) {
  return hull([[-0.22, groundNap], [out, groundNap], [out, high - 1.19],
    [0.60 * out, high - 0.67], [-0.22, high]].flatMap(([d, h]) =>
    [-width / 2, width / 2].map((s) => [x - ny * s + nx * d, y + nx * s + ny * d, nap(h)])));
}

const piers = [];
const recesses = [];
const sideBays = [
  [-20.67, 11.67, -15.74], [-15.20, 11.38, -15.72],
  [-9.10, 10.75, -15.43], [-3.50, 11.50, -16.13],
];
for (const [x, north, south] of sideBays) {
  piers.push(buttress([x, north - 0.22], [0, 1], 0.90, 0.62, 20.19));
  piers.push(buttress([x, south + 0.24], [0, -1], 0.91, 0.63, 20.24));
}
for (const [x, north, south] of [
  [-18.16, 11.54, -15.75], [-12.03, 10.82, -15.40], [-6.30, 11.54, -16.14],
]) {
  recesses.push(lancet([x, north], [0, 1], 1.96, 15.56, 19.99));
  recesses.push(lancet([x, south], [0, -1], 1.96, 15.56, 19.99));
}
for (const [x, north] of [[-18.2, 5.11], [-12.0, 5.11], [-5.9, 5.11]]) {
  recesses.push(lancet([x, north], [0, 1], 1.28, 24.12, 25.48, 0.28));
  recesses.push(lancet([x, -8.67], [0, -1], 1.31, 24.16, 25.56, 0.27));
}

for (const [y, side, principal] of [[13.53, 1, 4.15], [-17.79, -1, 4.34]]) {
  recesses.push(lancet([principal, y], [0, side], 3.64, 17.73, 28.59));
  recesses.push(lancet([principal, y], [0, side], 0.95, 29.33, 31.38, 0.28));
  for (const x of [-2.14, 10.44]) {
    const pierY = side > 0 ? 12.99 : -17.03;
    piers.push(buttress([x, pierY], [0, side], 0.89, 0.64, 25.34));
  }
}
// Lancetten in het koor en de hoekvelden van de driezijdige sluiting.
for (const [at, normal, width, lo, hi] of [
  [[13.3, 5.05], [0, 1], 2.14, 25.1, 27.4],
  [[18.5, 5.60], [0, 1], 2.16, 21.3, 26.16],
  [[12.72, -15.18], [0, -1], 1.92, 15.5, 19.91],
  [[17.20, -15.18], [0, -1], 1.92, 15.5, 19.88],
  [[22.26, -7.33], [0.33, -0.94], 2.16, 17.58, 24.5],
  [[24.25, -5.49], [0.83, -0.55], 2.20, 17.58, 24.2],
  [[25.26, -2.02], [1, 0], 2.20, 17.56, 24.37],
  [[24.47, 1.07], [0.79, 0.61], 1.93, 17.54, 24.32],
  [[-27.29, 7.34], [-1, 0], 1.04, 14.96, 18.37],
  [[-25.93, 9.99], [-0.71, 0.71], 1.13, 14.94, 18.27],
]) recesses.push(lancet(at, normal, width, lo, hi, 0.35));

for (const [x, y, nx, ny] of [
  [23.34, -6.89, 0.65, -0.76], [25.20, -4.02, 0.82, -0.57],
  [25.29, -0.09, 0.83, 0.56], [23.65, 2.28, 0.77, 0.64],
]) {
  piers.push(buttress([x, y], [nx, ny], 0.93, 0.76, 24.91));
}

const towerFaces = [
  [[-30.43, -2.03], [-1, 0]], [[-21.46, -2.03], [1, 0]],
  [[-25.94, -6.44], [0, -1]], [[-25.94, 2.38], [0, 1]],
];
for (const [[x, y], [nx, ny]] of towerFaces) {
  for (const shift of [-1.05, 1.05]) {
    recesses.push(lancet([x - shift * ny, y + shift * nx], [nx, ny], 1.54, 35.62, 40.41, 0.44));
  }
  recesses.push(facadeCutter([x, y], [nx, ny],
    circle([0, 41.92], 0.89, 12).map(([s, z]) => [s, z, z > 41.92]), 0.25));
  if (nx !== 1) recesses.push(lancet([x, y], [nx, ny], 1.06, 27.27, 29.65, 0.29));
}
recesses.push(lancet([-30.43, -2.03], [-1, 0], 2.63, 19.28, 25.83, 0.45));
recesses.push(lancet([-30.43, -2.03], [-1, 0], 2.73, 13.69, 17.16, 0.51));
const porchSteps = [
  box(-31.25, -3.76, base, -30.29, -0.30, 0.25),
  box(-30.92, -3.56, base, -30.29, -0.52, 0.46),
];

// De schakering van de speklagen zit als reliëf bij de overgang naar de
// klokkenkamer. Een afgeschuinde onderzijde houdt de lijsten printbaar.
const towerBand = (z) => hull([
  ...ring3(rect(-30.39, -6.40, -21.52, 2.33), nap(z - 0.33)),
  ...ring3(rect(-30.68, -6.68, -21.22, 2.63), nap(z)),
  ...ring3(rect(-30.68, -6.68, -21.22, 2.63), nap(z + 0.25)),
]);

// Platte deur- en vensternissen in de woonvleugel en de lage sacristie.
function wallNiche(at, normal, width, low, high) {
  return facadeCutter(at, normal, [
    [-width / 2, low], [width / 2, low], [width / 2, high, true], [-width / 2, high, true],
  ], 0.33);
}
for (const [x, y] of [[4.48, 26.13], [4.05, 29.11], [4.05, 33.43], [4.58, 36.93]]) {
  recesses.push(wallNiche([x, y], [-1, 0], 1.16, 17.3, 19.95));
  recesses.push(wallNiche([x, y], [-1, 0], 1.16, 14.7, 16.68));
}
for (const x of [6.52, 9.28, 11.38]) {
  recesses.push(wallNiche([x, 38.90], [0, 1], 1.23, 17.39, 19.81));
}
for (const y of [7.03, 10.14, 12.35]) {
  recesses.push(lancet([23.63, y], [1, 0], 1.17, 14.66, 17.48, 0.30));
}

function roofVent(x, y, lower, top, direction) {
  const mm = (s, offset, z) => [x + s, y + direction * offset, nap(z)];
  return hull([
    mm(-0.49, -0.53, lower), mm(0.49, -0.53, lower),
    mm(-0.49, 0.58, lower), mm(0.49, 0.58, lower),
    mm(-0.46, 0.58, top - 0.75), mm(0.46, 0.58, top - 0.75),
    mm(0, 0.50, top), mm(0, -0.52, top),
  ]);
}
const roofVents = [
  roofVent(-11.75, -6.50, 27.20, 30.01, -1),
  roofVent(-14.35, 2.71, 27.42, 30.17, 1),
  roofVent(13.90, -6.57, 27.08, 29.66, -1),
  roofVent(6.84, -10.47, 29.22, 31.53, -1),
  roofVent(7.26, -14.53, 28.19, 30.88, -1),
  roofVent(7.07, 7.25, 28.33, 31.14, 1),
];

const church = union([
  nave, northAisle, southAisle, northTransept, southTransept, choir,
  southChoirAisle, northChoirAisle, sacristy, linkToSacristy,
  marianChapel, coveredLink, residence, residenceBay, ...residenceWings,
  tower, towerCrown, bellcote, ...cornerTurrets, ...porchSteps,
  towerBand(32.16), towerBand(43.39), ...piers, ...roofVents,
]).subtract(union(recesses));

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten, verbonden gebouwvolume: ' + church.decompose().length + ' delen, genus ' + church.genus());
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Niet-printbare ondervlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Antonius Abtkerk',
    origin, xAxis,
    groundOffsetMetres: -0.20,
    groundSamplePoints: [[-32.9, -2.8], [-30.3, 6.8], [-7.2, -17.9], [25.9, 8.0]],
    replacesBuildings: ['NL.IMBAG.Pand.1723100000009444'],
    description: 'Neogotische kruiskerk in Chaam met Mariakapel en de in 1948 herbouwde toren. +X volgt de nok van de toren naar het koor.',
    realWorld: {
      naveRidgeMetresAboveNap: 34.93, towerDeckMetresAboveNap: 43.55,
      towerCrownMetresAboveNap: 59.46, bellcoteTipMetresAboveNap: 43.00,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1723100000009444',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://beta.bhic.nl/verhalen/de-antonius-abtkerk-in-chaam',
      'https://alphenserfgoed.nl/rkkerkchaam/',
      'https://commons.wikimedia.org/wiki/File:Antonius_Abtkerk_(Chaam)_P1120191.jpg',
      'https://commons.wikimedia.org/wiki/File:Chaam_church.jpg',
      'https://breda-en-omgeving.nl/fotos-chaam-1.htm',
    ],
  },
});
