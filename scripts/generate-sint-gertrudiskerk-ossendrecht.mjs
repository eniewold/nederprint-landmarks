// Sint-Gertrudiskerk aan Dorpsstraat 1 in Ossendrecht, P.J. van Genk, 1897.
// Schip, dwarskap en koor volgen BAG en AHN/LoD2.2. Historische hoogte en
// schuine gevelbeelden bepalen de beide spitsen boven de AHN-retouren.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-gertrudiskerk-ossendrecht';
const origin = [80908, 378869];
const angle = -23.75 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 11.13;
const base = 0;
const nap = (z) => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 58.2);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

const nave = roofed(rect(-19.12, -3.09, 12.77, 6.87), [
  [-0.004, 1.369, 28.334], [0, -1.348, 34.362],
]);
const southAisle = roofed([
  [-18.60, -6.98], [-10.33, -6.99], [-10.32, -7.97], [-6.82, -8.05], [-6.82, -7.02],
  [-3.78, -7.03], [2.28, -7.02], [6.45, -7.01], [7.03, -3.00], [-18.62, -3.00],
], [[-0.004, 0.516, 21.994]]);
const northAisle = roofed([
  [-18.70, 6.64], [7.16, 6.63], [7.17, 11.61], [2.18, 11.60], [-18.70, 11.60],
], [[-0.003, -0.534, 24.513]]);
const aisleNorthCorner = roofed(rect(-18.79, 6.52, -18.44, 11.58), [[0, -0.534, 24.48]]);
const southVestibule = roofed(rect(-3.78, -10.66, 2.45, -6.90), [[0.001, 0.004, 14.595]]);
const southConnector = roofed(rect(2.16, -10.94, 7.30, -2.96), [[0.514, -0.041, 16.963]]);
const northConnector = roofed(rect(2.10, 7.48, 7.30, 15.43), [[0.514, 0.015, 17.149]]);
const southProjection = roofed(rect(-10.33, -8.05, -6.82, -6.83), [[-0.014, -0.032, 14.215]]);

const transept = roofed([
  [6.30, -10.94], [9.83, -10.95], [9.83, -12.58], [13.39, -12.58],
  [13.38, -10.96], [17.82, -10.94], [17.04, 15.39], [6.33, 15.50],
], [[1.370, 0, 15.52], [-1.370, 0, 47.15]]);
const choir = roofed([
  [15.67, -5.95], [20.90, -5.95], [20.89, -2.76],
  [22.92, -2.76], [25.27, -1.37], [26.58, 0.94], [26.57, 3.57],
  [25.24, 5.94], [23.40, 7.00], [21.37, 7.56], [15.68, 7.60],
], [[-0.019, -1.350, 34.652], [-0.021, 1.342, 28.724],
  [-0.932, -0.467, 51.197], [-0.911, 0.466, 48.718]]);
const choirSouth = roofed(rect(15.85, -11.30, 21.14, -5.70), [[-0.025, -0.004, 16.563]]);
const choirSouthLink = roofed(rect(15.81, -7.82, 21.10, -2.90), [[-0.004, 0.517, 21.995]]);
const choirNorthLink = roofed(rect(15.86, 6.34, 21.46, 11.13), [[0.014, -0.559, 24.530]]);
const choirNorthPassage = roofed(rect(20.37, 6.81, 23.41, 11.13), [[-0.015, -0.008, 15.007]]);
const choirNorthWing = roofed(rect(15.69, 10.77, 23.41, 17.72), [[-0.018, 0, 16.556]]);
const northVestibule = roofed(rect(9.74, 15.18, 15.83, 17.08), [[0.003, -0.048, 15.993]]);

function tapered(outlineLow, outlineHigh, low, high) {
  return hull([...ring3(outlineLow, nap(low)), ...ring3(outlineHigh, nap(high))]);
}

const tx = -20.72;
const ty = 2.29;
const towerFoot = rect(-23.71, -0.60, -17.90, 5.15);
const towerMid = rect(-23.71, -0.22, -17.86, 4.93);
const towerCrown = rect(-23.51, -0.53, -17.91, 5.10);
const westTower = union([
  tapered(towerFoot, towerMid, groundNap, 29.65),
  tapered(towerMid, towerCrown, 29.65, 36.88),
  tapered(towerCrown, towerCrown, 36.88, 41.48),
]);
const gables = [
  roofed(rect(-23.49, -0.42, -20.61, 5.05), [[0, 1.15, 41.63], [0, -1.11, 46.81]], nap(38.33)),
  roofed(rect(-20.83, -0.42, -17.94, 5.05), [[0, 1.15, 41.63], [0, -1.11, 46.81]], nap(38.33)),
  roofed(rect(-23.48, -0.49, -17.94, 2.37), [[1.13, 0, 67.77], [-1.16, 0, 20.25]], nap(38.33)),
  roofed(rect(-23.48, 2.27, -17.94, 5.07), [[1.13, 0, 67.77], [-1.16, 0, 20.25]], nap(38.33)),
];

function spireProfile([x, y], rings) {
  const ring = ([z, radius]) => circle([x, y], radius, 8, Math.PI / 8);
  return union(rings.slice(1).map((current, i) =>
    tapered(ring(rings[i]), ring(current), rings[i][0], current[0])));
}
const spire = spireProfile([tx, ty], [[40.43, 2.97], [43.88, 2.63], [56.92, 0.96], [66.60, 0.22]]);
const stairTower = spireProfile([-20.22, 5.38], [[groundNap, 1.70], [25.38, 1.65], [25.73, 1.68], [31.75, 0.25]]);
const crossing = spireProfile([11.74, 2.19], [
  [29.25, 1.22], [31.35, 1.22], [34.18, 1.02],
  [34.47, 1.17], [39.34, 0.51], [42.45, 0.16],
]);
const portalWings = [
  roofed([
    [-21.98, -2.07], [-18.39, -2.07], [-18.39, 6.85], [-21.34, 6.88],
    [-22.00, 6.17], [-22.00, 4.99], [-21.97, -0.34],
  ], [[0, 0, 18.87]]),
  roofed(rect(-21.95, -2.02, -18.31, -0.49), [[0, -0.65, 17.98]]),
];
const buttresses = [];
for (const x of [-17.2, -11.7, -5.6, 0.2, 5.50]) {
  buttresses.push(tapered(rect(x - 0.38, 11.35, x + 0.38, 12.04),
    rect(x - 0.38, 11.35, x + 0.38, 11.70), groundNap, 18.56));
  if (x < -3.9) buttresses.push(tapered(rect(x - 0.37, -7.51, x + 0.37, -6.83),
    rect(x - 0.37, -7.21, x + 0.37, -6.83), groundNap, 18.42));
}

function niche([x, y], [nx, ny], width, foot, head, depth, crown = 0.86) {
  const half = width / 2;
  const outline = [[-half, foot], [half, foot], [half, head - crown],
    [half * 0.65, head - crown * 0.37], [0, head],
    [-half * 0.65, head - crown * 0.37], [-half, head - crown]];
  const rim = (distance, drop) => outline.map(([side, z]) => [
    x - ny * side + nx * distance, y + nx * side + ny * distance,
    nap(z - (z > foot ? drop : 0)),
  ]);
  return hull([...rim(0.52, -0.72), ...rim(-depth, 1.45 * depth)]);
}

function clockFace([x, y], [nx, ny]) {
  const rim = (distance, drop) => circle([0, 41.34], 0.74, 12).map(([v, z]) => [
    x + nx * distance - ny * v, y + ny * distance + nx * v, nap(z - drop),
  ]);
  return hull([...rim(0.55, -0.68), ...rim(-0.31, 0.49)]);
}

const windows = [
  niche([-23.71, ty], [-1, 0], 2.65, 11.14, 19.40, 0.47, 1.93),
  ...[ty - 0.82, ty + 0.82].map(y => niche([-23.71, y], [-1, 0], 1.11, 21.06, 28.73, 0.42, 0.98)),
  ...[[[-23.54, ty], [-1, 0]], [[-17.91, ty], [1, 0]],
    [[tx, -0.53], [0, -1]], [[tx, 5.10], [0, 1]]].flatMap(([at, out]) => [
    clockFace(at, out),
    ...[-0.86, 0.86].map(side => niche([at[0] - out[1] * side, at[1] + out[0] * side],
      out, 1.09, 32.07, 39.73, 0.46, 0.90)),
  ]),
  ...[-13.55, -7.88, -2.28, 3.21].flatMap(x => [-1, 0, 1].flatMap((step) => [
    niche([x + step * 0.86, -3.09], [0, -1], 0.72, 21.28, step === 0 ? 24.22 : 23.90, 0.35),
    niche([x + step * 0.86, 6.87], [0, 1], 0.72, 21.11, step === 0 ? 23.91 : 23.62, 0.36),
  ])),
  ...[-14.28, -8.68, -2.88, 0.96].map(x => niche([x, 11.60], [0, 1], 1.57, 13.47, 17.68, 0.39)),
  ...[-14.48, -12.10, -5.50].map(x => niche([x, -7.01], [0, -1], 1.28, 13.43, 17.52, 0.34)),
  ...[8.89, 11.55, 14.25].flatMap((x, i) => [
    niche([x, 15.44], [0, 1], 1.60, 16.22, i === 1 ? 25.77 : 24.10, 0.44, 1.22),
    niche([x, i === 1 ? -12.58 : -10.94], [0, -1], 1.60, 16.20, i === 1 ? 25.82 : 24.25, 0.44, 1.22),
  ]),
  ...[10.56, 11.55, 12.57].flatMap(x => [
    niche([x, 15.45], [0, 1], 0.63, 26.45, 28.54, 0.30),
    niche([x, -12.58], [0, -1], 0.63, 26.45, 28.54, 0.30),
  ]),
  ...[[[26.57, 2.25], [1, 0]], [[25.93, 4.79], [0.87, 0.49]], [[25.94, -0.22], [0.87, -0.49]],
    [[24.23, 6.53], [0.5, 0.87]], [[24.09, -2.10], [0.51, -0.86]]]
    .map(([at, out]) => niche(at, out, 1.26, 18.54, 24.24, 0.36, 1.03)),
  niche([17.82, 17.72], [0, 1], 1.44, 11.17, 14.76, 0.32),
  niche([19.88, 17.72], [0, 1], 1.44, 12.49, 14.78, 0.31),
];

const church = union([
  nave, southAisle, northAisle, aisleNorthCorner, transept, choir, southVestibule,
  southConnector, northConnector, southProjection, choirSouth, choirSouthLink,
  choirNorthLink, choirNorthPassage, choirNorthWing, northVestibule, westTower,
  ...gables, ...portalWings, spire, stairTower, crossing, ...buttresses,
]).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Onondersteunde neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Sint-Gertrudiskerk',
    origin, xAxis,
    groundOffsetMetres: -0.58,
    groundSamplePoints: [[-27, 3], [-25, -5], [-19, -10], [-13, -11], [-6, -12], [4, -15], [12, -16], [20, -14], [26, -7], [30, 3], [25, 12], [22, 21], [14, 20], [5, 18], [-15, 14], [-24, 9]],
    replacesBuildings: ['NL.IMBAG.Pand.0873100000427782'],
    description: 'Neogotische driebeukige kruisbasiliek in Ossendrecht met achtkantige westspits, vieringruiter en veelzijdig koor. +X loopt van Dorpsstraat naar het koor.',
    realWorld: {
      naveRidgeMetresAboveNap: 31.42, westSpireMetresAboveNap: 66.60,
      crossingSpireMetresAboveNap: 42.45, referenceGroundMetresAboveNap: 11.13,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0873100000427782',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.woensdrecht.nl/rk-parochiekerk-st-gertrudis-ossendrecht',
      'https://www.hkk-zuidkwartier.nl/files_static/tijding/1997-1.pdf#page=23',
      'https://commons.wikimedia.org/wiki/Category:Exterior_of_Sint_Gertrudiskerk,_Ossendrecht',
    ],
  },
});
