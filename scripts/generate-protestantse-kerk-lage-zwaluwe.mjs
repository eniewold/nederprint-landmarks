// Protestantse Kerk aan Kerkstraat 49 in Lage Zwaluwe.
// BAG bepaalt de contour; AHN en 3DBAG leveren de peilen van de afzonderlijke kappen.
// De bakstenen toren, lantaarn, rondboogramen en daklijsten volgen de schuine foto's.
import {
  circle, downFaces, hull, prism, rect, ring3, union, writeLandmark,
} from './efteling-kit.mjs';

const slug = 'protestantse-kerk-lage-zwaluwe';
const origin = [107664, 413827];
const angle = -33.30 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.55;
const base = 0;
const nap = (z) => z - groundNap;

function roofed(outline, planes) {
  let solid = prism(outline, base, 19.1);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

const hall = roofed([
  [-10.70, 0.23], [9.50, 0.22], [9.29, 7.60], [9.31, 10.69],
  [-10.58, 10.89], [-10.61, 6.90], [-10.70, 4.17],
], [
  [0, 0.495, 9.63], [0, -0.472, 14.66],
  [-0.785, 0, 16.87], [0.72, 0, 18.22],
]);
const gallery = roofed([
  [-6.41, -7.95], [4.97, -7.84], [4.97, -7.14], [5.72, -7.15],
  [5.70, 5.25], [-6.39, 5.25],
], [
  [0.451, 0.021, 12.32], [-0.429, 0.021, 11.76], [0, 0.701, 15.18],
]);
const rearWing = roofed([
  [-4.04, -16.16], [2.52, -16.11], [2.50, -7.57], [-3.95, -7.57],
], [[-0.017, 0.022, 6.65]]);
const rearLink = roofed([
  [2.40, -12.19], [5.01, -12.14], [4.97, -7.04], [2.40, -7.17],
], [[0.008, 0.019, 5.02]]);
const eastLink = roofed([
  [4.84, -6.73], [8.01, -6.73], [8.04, -1.12], [6.31, -1.11],
  [6.79, -0.70], [6.71, 0.11], [6.27, 0.52], [4.84, 0.52],
], [[0.006, -0.056, 4.27]]);

const shaft = roofed([
  [-11.99, 4.26], [-8.68, 4.19], [-8.65, 6.93], [-11.97, 6.90],
], [[0, 0, 13.72]]);
const tx = -10.43;
const ty = 5.41;
function squareCap([low, lowX, lowY], [high, highX, highY]) {
  const ring = (elevation, halfX, halfY) => ring3(
    rect(tx - halfX, ty - halfY, tx + halfX, ty + halfY),
    nap(elevation),
  );
  return hull([...ring(low, lowX, lowY), ...ring(high, highX, highY)]);
}
function onion(rings) {
  const ring = ([z, radius]) => circle([tx, ty], radius, 10).map(([x, y]) => [x, y, nap(z)]);
  return union(rings.slice(1).map((current, index) => hull([
    ...ring(rings[index]), ...ring(current),
  ])));
}

const lantern = union([
  squareCap([13.37, 1.03, 1.02], [13.98, 1.54, 1.33]),
  squareCap([13.94, 1.47, 1.29], [16.84, 1.47, 1.29]),
  squareCap([16.67, 1.40, 1.21], [17.08, 1.53, 1.34]),
  squareCap([17.08, 1.53, 1.34], [17.45, 0.47, 0.47]),
  onion([[17.35, 0.41], [17.88, 0.59], [18.24, 0.48], [18.80, 0.20]]),
]);

function recess([x, y], [nx, ny], width, foot, head, depth, round = true) {
  const half = width / 2;
  const arch = round
    ? [[half, head - half], [0.707 * half, head - 0.293 * half], [0, head],
       [-0.707 * half, head - 0.293 * half], [-half, head - half]]
    : [[half, head], [-half, head]];
  const outline = [[-half, foot], [half, foot], ...arch];
  const rim = (distance, drop) => outline.map(([side, z]) => [
    x - ny * side + nx * distance, y + nx * side + ny * distance,
    nap(z - (z > foot ? drop : 0)),
  ]);
  return hull([...rim(0.48, -0.63), ...rim(-depth, 1.42 * depth)]);
}

const windows = [
  ...[2.26, 8.73].map(y => recess([-10.65, y], [-1, 0], 1.48, 4.49, 8.54, 0.37)),
  recess([-11.98, 5.54], [-1, 0], 1.34, 1.84, 4.31, 0.36),
  ...[-7.43, -2.40, 2.64, 6.71].map(x =>
    recess([x, 10.79 - 0.01 * x], [0, 1], 1.57, 4.53, 8.42, 0.37)),
  ...[2.43, 7.76].map(y => recess([9.39, y], [1, 0], 1.51, 4.42, 8.44, 0.36)),
  recess([-7.93, 0.25], [0, -1], 1.49, 4.39, 8.46, 0.34),
  recess([-0.32, -7.90], [0, -1], 0.83, 6.72, 7.79, 0.27, false),
  ...[-4.95, -1.91].map(y => recess([-6.40, y], [-1, 0], 1.49, 4.40, 8.46, 0.34)),
  recess([-4.00, -13.27], [-1, 0], 1.55, 2.58, 5.40, 0.35, false),
  recess([-4.00, -9.83], [-1, 0], 1.32, 1.64, 4.70, 0.31, false),
  ...[-1.95, -0.70, 0.55].map(x => recess([x, -16.13], [0, -1], 0.98, 2.51, 5.45, 0.32, false)),
  recess([-11.98, 5.55], [-1, 0], 1.49, 11.46, 13.42, 0.31, false),
  recess([-10.35, 4.24], [0, -1], 1.13, 11.51, 13.31, 0.30, false),
  ...[
    [[tx - 1.47, ty], [-1, 0]], [[tx + 1.47, ty], [1, 0]],
    [[tx, ty - 1.29], [0, -1]], [[tx, ty + 1.29], [0, 1]],
  ].map(([center, direction]) => recess(center, direction, 0.97, 14.29, 16.74, 0.38, false)),
];

const church = union([hall, gallery, rearWing, rearLink, eastLink, shaft, lantern])
  .subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Onondersteunde neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Protestantse Kerk',
    origin, xAxis,
    groundOffsetMetres: -0.70,
    groundSamplePoints: [[0, 12.5], [-10, 12.5], [6, -17], [-1, -18], [-7, -13], [-9, -6], [-14, 1], [-13, 5], [-13, 9], [7, 13]],
    replacesBuildings: ['NL.IMBAG.Pand.1719100000020437'],
    description: 'Protestantse zaalkerk in Lage Zwaluwe met galerij, lage aanbouwen en een vierkante klokkenlantaarn. +X loopt langs de zaal naar het zuidoosten.',
    realWorld: {
      hallRidgeMetresAboveNap: 12.22, lanternRoofMetresAboveNap: 18.80,
      referenceGroundMetresAboveNap: 1.55,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1719100000020437',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://pkn-terheijdenwagenberg.nl/contact',
      'https://www.dbnl.org/tekst/sten009monu02_01/sten009monu02_01_0098.php',
      'https://breda-en-omgeving.nl/fotos-lage-zwaluwe.htm',
      'https://commons.wikimedia.org/wiki/Category:Protestantse_Kerk,_Lage_Zwaluwe',
    ],
  },
});
