// Heilig Hartkerk aan Kromstraat 109 in Oss, gebouwd in 1921.
// De laat-neogotische kruiskerk is opgebouwd uit schip, zijbeuken, dwarskap,
// koor, ingangsgebouwen en twee afzonderlijk bemeten torenprofielen.
import { circle, downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'heilig-hartkerk-oss';
const origin = [163533, 419287];
const angle = 68.65 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 6.94;
const base = 0;
const nap = (z) => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 36);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

const longRoof = [[0, 1.195, 32.974], [0, -1.194, 29.146]];
const nave = roofed(rect(-25.10, -9.89, 15.18, 5.65), longRoof);
const leftAisle = roofed([
  [-26.00, 4.31], [0.72, 4.31], [0.72, 10.37], [-5.59, 10.22],
  [-23.92, 10.26], [-26.00, 10.53],
], [[0, -0.476, 19.345]]);
const rightAisle = roofed([
  [-25.88, -13.94], [-24.64, -13.91], [-24.63, -14.26], [-23.78, -14.26],
  [-23.78, -13.28], [-6.07, -13.28], [-6.08, -14.26], [-5.29, -14.27],
  [-2.05, -13.91], [-1.62, -7.52], [-25.88, -7.52],
], [[0, 0.475, 20.783]]);
const transept = roofed([
  [0.40, -11.94], [3.59, -18.18], [8.91, -18.28], [12.16, -15.02],
  [13.20, -14.37], [13.20, 11.93], [12.43, 11.92], [10.48, 13.92],
  [10.46, 15.23], [2.16, 15.23], [2.22, 13.76], [0.49, 11.99],
  [-0.50, 11.35], [-0.66, -13.05],
], [
  [1.191, 0, 23.628], [-1.192, 0, 38.43],
  [0.079, -1.990, 53.031], [0.010, 2.019, 60.365],
]);

const choir = roofed([
  [13.90, -7.62], [21.54, -7.62], [25.51, -6.40], [27.66, -3.48],
  [27.57, 0.36], [25.53, 3.29], [22.96, 4.39], [13.89, 5.04],
], [...longRoof, [-1.231, 0.031, 58.22], [-1.038, -0.705, 52.32], [-0.909, 0.865, 52.00]]);

const choirLeft = roofed([
  [12.35, 4.44], [18.62, 4.45], [18.35, 12.10], [12.43, 11.92],
], [[0.033, -0.472, 19.571], [0, 0, 17.22]]);
const choirRight = roofed([
  [12.11, -15.02], [17.47, -15.01], [17.46, -16.00], [18.27, -16.01],
  [18.65, -14.56], [18.72, -7.55], [12.10, -7.54],
], [[0.021, 0.486, 21.478]]);

const apsidalLeft = roofed([
  [17.77, 3.37], [25.53, 3.29], [25.51, 14.77], [17.99, 14.77], [17.78, 12.09],
], [[1.074, 0.024, -6.69], [-1.057, 0.012, 39.307]]);
const apsidalRight = roofed([
  [18.14, -14.56], [25.56, -14.47], [25.51, -6.39], [18.15, -6.39],
], [[1.167, -0.051, -9.313], [-1.127, -0.024, 40.816]]);
const leftLink = roofed(rect(2.12, 14.66, 10.39, 22.25), [[-0.001, -0.003, 10.578]]);
const leftDoor = roofed(rect(-0.88, 15.16, 2.28, 18.39), [[0.161, 0.004, 9.006]]);
const rightDoor = roofed(rect(4.31, -21.74, 8.29, -17.90), [
  [0.929, -0.320, 0.123], [-0.965, -0.045, 17.672],
]);

const leftCrossBay = roofed([
  [-5.67, 8.35], [-0.09, 8.36], [0.55, 11.84], [-1.51, 13.02], [-3.92, 12.28], [-5.61, 10.22],
], [[1.68, -0.304, 27.155], [0.597, -1.604, 36.191], [-1.593, -0.907, 23.875], [0.582, 1.736, 5.603]]);
const rightCrossBay = roofed([
  [-6.06, -13.32], [-5.29, -14.27], [-4.31, -15.42], [-1.74, -16.14], [0.27, -15.01],
  [1.32, -9.60], [-5.64, -9.60],
], [[1.262, 1.398, 40.688], [-0.715, 1.290, 33.527], [-1.396, -0.933, 4.299], [0.693, -1.514, 2.476]]);

const entry = roofed(rect(-28.62, -4.19, -24.57, 0.66), [
  [0, 1.215, 17.34], [0, -1.368, 13.44],
]);
const leftLobby = roofed(rect(-28.62, 0.46, -24.92, 8.65), [
  [1.449, -0.044, 55.743], [-1.349, 0.026, -19.222], [0.027, -1.519, 25.917], [0.014, 1.215, 11.424],
]);
const rightLobby = roofed(rect(-28.62, -11.97, -24.92, -4.02), [
  [1.519, 0.014, 57.606], [-1.330, 0.015, -18.472], [0.022, 1.611, 30.712], [-0.055, -1.714, 3.897],
]);

function towerProfile([cx, cy], rings, facets = 8) {
  const ring = ([z, radius]) => circle([cx, cy], radius, facets, Math.PI / facets)
    .map(([x, y]) => [x, y, nap(z)]);
  return union(rings.slice(1).map((current, i) => hull([
    ...ring(rings[i]), ...ring(current),
  ])));
}

const frontChapelLeft = towerProfile([-26.82, 9.25], [
  [groundNap, 2.57], [13.10, 2.57], [13.42, 2.60], [16.84, 0.22],
]);
const frontChapelRight = towerProfile([-28.62, -11.95], [
  [groundNap, 2.63], [13.07, 2.63], [13.43, 2.65], [16.93, 0.22],
]);
const stair = towerProfile([-25.20, -6.39], [
  [groundNap, 1.55], [27.72, 1.55], [28.21, 1.49],
  [31.16, 1.21], [31.43, 1.31], [33.10, 0.22],
]);
const crossing = towerProfile([6.34, -1.60], [
  [28.78, 1.23], [31.42, 1.23], [31.77, 1.33], [34.35, 1.13],
  [34.81, 1.32], [35.34, 0.90], [37.82, 0.56], [40.60, 0.32], [42.40, 0.15],
]);

function niche([x, y], [nx, ny], width, foot, head, depth, crown = 0.85) {
  const half = width / 2;
  const outline = [[-half, foot], [half, foot], [half, head - crown],
    [half * 0.65, head - crown * 0.36], [0, head],
    [-half * 0.65, head - crown * 0.36], [-half, head - crown]];
  const rim = (distance, drop) => outline.map(([side, z]) => [
    x - ny * side + nx * distance, y + nx * side + ny * distance,
    nap(z - (z > foot ? drop : 0)),
  ]);
  return hull([...rim(0.52, -0.70), ...rim(-depth, 1.42 * depth)]);
}

function clockFace() {
  const rim = (distance, drop) => circle([-1.67, 27.01], 0.65, 12).map(([y, z]) => [
    -25.10 - distance, y, nap(z - drop),
  ]);
  return hull([...rim(0.52, -0.55), ...rim(-0.31, 0.42)]);
}

const windows = [
  clockFace(),
  niche([-25.10, -1.67], [-1, 0], 5.50, 15.98, 25.55, 0.46, 2.92),
  ...[-4.67, -3.18, 0.0, 1.46].map((y, i) =>
    niche([-25.10, y], [-1, 0], 0.92, 25.85 - (i === 0 || i === 3 ? 0.79 : 0),
      i === 0 || i === 3 ? 27.37 : 28.32, 0.25)),
  niche([-28.62, -1.68], [-1, 0], 2.55, 6.96, 13.47, 0.47, 1.66),
  niche([-28.62, 4.06], [-1, 0], 1.60, 6.96, 12.45, 0.42, 1.21),
  niche([-28.62, -8.05], [-1, 0], 1.60, 6.96, 12.43, 0.41, 1.21),
  ...[[-29.18, 9.26], [-31.07, -11.96]].map(at => niche(at, [-1, 0], 0.92, 8.94, 12.72, 0.30)),
  ...[-21.45, -16.75, -12.02, -7.36, -2.57].flatMap(x => [
    niche([x, 5.65], [0, 1], 2.12, 17.65, 21.91, 0.39, 1.14),
    niche([x, -9.89], [0, -1], 2.05, 17.63, 21.06, 0.39, 1.09),
  ]),
  ...[-21.45, -16.75, -12.02, -7.36].flatMap(x => [
    niche([x, 10.25], [0, 1], 1.41, 9.15, 13.70, 0.35),
    niche([x, -13.28], [0, -1], 1.31, 9.16, 13.82, 0.35),
  ]),
  ...[3.95, 6.30, 8.74].flatMap((x, i) => [
    niche([x, 15.23], [0, 1], 1.59, 13.45, i === 1 ? 21.30 : 19.95, 0.42, 1.33),
    niche([x, -18.25], [0, -1], 1.54, 13.52, i === 1 ? 20.42 : 19.20, 0.42, 1.27),
  ]),
  ...[-2.07, -0.84].map(y => niche([27.61, y], [1, 0], 0.91, 15.05, 21.89, 0.34)),
  niche([26.39, 2.06], [0.8, 0.6], 1.27, 15.20, 21.83, 0.34, 1.05),
  niche([26.47, -5.08], [0.81, -0.59], 1.27, 15.22, 21.81, 0.34, 1.05),
  ...[3.34, 5.29, 7.25, 9.21].map(x => niche([x, 22.25], [0, 1], 1.00, 8.06, 9.88, 0.34, 0.16)),
  ...[[[-26.36, -6.39], [-1, 0]], [[-25.20, -7.54], [0, -1]]].map(([at, out]) =>
    niche(at, out, 0.73, 28.40, 30.88, 0.29, 0.65)),
  ...[[[5.22, -1.60], [-1, 0]], [[7.46, -1.60], [1, 0]], [[6.34, -2.72], [0, -1]],
    [[6.34, -0.48], [0, 1]]].map(([at, out]) => niche(at, out, 0.75, 32.09, 34.18, 0.46, 0.60)),
];

const church = union([
  nave, leftAisle, rightAisle, transept, choir, choirLeft, choirRight, apsidalLeft, apsidalRight,
  leftLink, leftDoor, rightDoor, leftCrossBay, rightCrossBay, entry, leftLobby, rightLobby,
  frontChapelLeft, frontChapelRight, stair, crossing,
]).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Onondersteunde neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Heilig Hartkerk',
    origin, xAxis,
    groundOffsetMetres: -0.10,
    groundSamplePoints: [[-33, 0], [-34, -15], [-25, -17], [-14, -16], [-6, -18], [5, -24], [13, -20], [23, -17], [29, -8], [30, 4], [25, 18], [15, 17], [-3, 20]],
    replacesBuildings: ['NL.IMBAG.Pand.0828100001454885'],
    description: 'Laat-neogotische kruiskerk in Oss met slanke vieringruiter, veelzijdige koorsluiting, lage portieken en traptoren. +X loopt van de Kromstraat naar het koor.',
    realWorld: {
      naveRidgeMetresAboveNap: 31.10, stairsTowerMetresAboveNap: 33.10,
      crossingSpireMetresAboveNap: 42.40, referenceGroundMetresAboveNap: 6.94,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0828100001454885',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://parochiewillibrordus.nl/?ids=kerk_heilighart&p=kerkpagina',
      'https://data.oss.nl/sites/default/files/open-data/17-rapport-toelichting-bij-chwk-oss-deel2.pdf#page=71',
      'https://commons.wikimedia.org/wiki/Category:Heilig_Hartkerk_(Oss)',
    ],
  },
});
