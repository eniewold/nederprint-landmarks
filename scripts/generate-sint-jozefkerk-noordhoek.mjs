// Sint-Jozefkerk van Dom Paul Bellot in Noordhoek, rijksmonument 521700.
// De pseudobasiliek is opgebouwd uit afzonderlijke dakvlakken, dakkapellen,
// geveltoren, koor en aansluitende nevenruimten binnen het BAG-pand.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-jozefkerk-noordhoek';
const origin = [95850, 406248];
const angle = -14.56 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.88;
const base = 0;
const nap = (z) => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 23);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

const nave = roofed([
  [-17.37, -8.34], [-10.58, -8.23], [-2.98, -8.06], [9.05, -7.97],
  [13.35, -7.94], [13.37, 8.82], [9.00, 8.74], [1.58, 8.72],
  [-14.14, 8.75], [-17.31, 8.75],
], [[0.003, 1.372, 18.187], [-0.002, -1.380, 19.045]]);
const tower = roofed([
  [-17.45, -1.55], [-14.07, -1.55], [-14.07, 2.26], [-17.35, 2.26],
], [[0, 1.331, 21.78], [0, -1.289, 22.57]]);
const portal = roofed(rect(-19.71, -1.44, -17.04, 2.25), [
  [-0.003, 0.512, 5.065], [-0.004, -0.499, 5.357],
]);
const northTurret = roofed([
  [-17.33, 8.33], [-14.09, 8.26], [-14.04, 10.77],
  [-14.92, 11.66], [-16.41, 11.66], [-17.28, 10.74],
], [[0.706, -0.151, 19.383], [-0.683, -0.068, -3.276]]);
const southwestWing = roofed([
  [-17.37, -8.13], [-9.47, -8.04], [-9.48, -9.15], [-10.58, -9.14],
  [-10.61, -17.10], [-12.25, -18.73], [-15.48, -15.49],
  [-16.73, -16.73], [-18.62, -14.71], [-17.43, -13.59],
], [
  [0.903, -0.018, 20.525], [-0.922, 0.019, -4.600],
  [-0.505, 0.629, 10.585], [0.009, -0.795, -1.608],
]);

const choir = roofed([
  [12.93, -3.79], [19.42, -3.78], [19.98, -4.15], [20.49, -4.15],
  [20.44, 4.68], [19.05, 4.65], [12.94, 4.65],
], [[0.007, 1.230, 15.156], [-0.004, -1.213, 15.901], [-1.086, 0.004, 32.986]]);
const southFlat = roofed(rect(9.03, -10.23, 13.80, -7.64), [[-0.013, -0.001, 5.624]]);
const sacristy = roofed([
  [13.27, -10.21], [18.90, -10.19], [19.43, -9.07], [19.42, -3.55], [13.28, -3.55],
], [[0.945, 0, -7.092], [-0.947, -0.006, 23.899]]);
const southeastEntry = roofed([
  [18.70, -9.83], [21.86, -9.83], [21.92, -5.46], [20.49, -5.40],
  [20.49, -3.37], [18.69, -3.37],
], [[-0.239, 0.011, 7.769]]);
const northWing = roofed([
  [8.98, 8.41], [13.35, 8.42], [13.26, 4.35], [20.47, 4.35],
  [20.44, 6.24], [18.83, 6.23], [18.81, 9.63], [9.00, 9.59],
], [[-0.941, 0.010, 23.790], [0.948, -0.001, -7.177]]);
const northFlat = roofed(rect(8.99, 8.42, 14.00, 9.59), [[0.010, 0.05, 5.02]]);
const southEntry = roofed(rect(4.67, -12.05, 8.38, -7.74), [[-0.003, 0.017, 5.434]]);

const capFronts = [
  [-11.59, -5.64, -1, 23.705, 6.584], [-2.37, -5.68, -1, 16.997, 13.565],
  [6.82, -5.42, -1, 10.232, 20.373], [-11.58, 6.16, 1, 23.822, 6.639],
  [-2.36, 6.10, 1, 16.980, 13.379], [6.86, 6.10, 1, 10.013, 20.253],
];
const dormers = capFronts.map(([x, y, side, west, east]) =>
  roofed(rect(x - 3.12, Math.min(y, 0.1 * side), x + 3.12, Math.max(y, 0.1 * side)), [
    [0.738, side * 0.026, west], [-0.742, side * 0.026, east],
  ], nap(8.45)));

const ridgeTurret = hull([
  ...ring3(rect(12.47, -0.06, 13.27, 0.73), nap(17.64)),
  ...ring3(rect(12.49, -0.04, 13.29, 0.72), nap(19.13)),
  ...ring3(rect(12.75, 0.22, 13.05, 0.46), nap(19.52)),
]);

function niche([x, y], [nx, ny], width, foot, head, depth, form = 'pointed') {
  const half = width / 2;
  const crowns = {
    pointed: [[half, head - 0.62], [0, head], [-half, head - 0.62]],
    flat: [[half, head], [-half, head]],
    circle: [[half, head - half], [0.7 * half, head - 0.29 * half],
      [0, head], [-0.7 * half, head - 0.29 * half], [-half, head - half]],
    parabola: [1, 0.87, 0.65, 0.34, 0, -0.34, -0.65, -0.87, -1]
      .map(t => [t * half, foot + (head - foot) * (1 - t * t)]),
  };
  const corners = [[-half, foot], [half, foot], ...crowns[form]];
  return hull([0.66, -depth].flatMap(d => corners.map(([s, h]) => [
    x - ny * s + nx * d, y + nx * s + ny * d,
    nap(h - (h > foot ? -1.56 * d : 0)),
  ])));
}

const front = [-17.37, 0.36];
const facade = union([nave, tower]).subtract(niche(front, [-1, 0], 10.25, 1.03, 12.90, 0.36, 'parabola'));
const windows = [
  ...[-1.28, 0.37, 2.03].map((y, i) => niche([-17.04, y], [-1, 0], 1.15, 5.59,
    i === 1 ? 10.75 : 10.10, 0.33)),
  ...[-3.40, 4.15].map(y => niche([-17.05, y], [-1, 0], 1.32, 4.66, 8.35, 0.31)),
  niche([-17.37, 0.32], [-1, 0], 1.44, 14.36, 15.78, 0.30, 'circle'),
  niche([-19.70, 0.31], [-1, 0], 2.00, 0.89, 4.60, 0.46, 'circle'),
  ...[-0.82, 0.31, 1.44].flatMap(y => [
    niche([-17.39, y], [-1, 0], 0.70, 17.12, 19.64, 0.34),
    niche([-14.07, y], [1, 0], 0.70, 17.39, 19.52, 0.27),
  ]),
  ...[-16.97, -15.78, -14.60].flatMap(x => [
    niche([x, 2.26], [0, 1], 0.70, 17.38, 19.10, 0.27),
    niche([x, -1.55], [0, -1], 0.70, 17.38, 19.16, 0.27),
  ]),
  ...capFronts.flatMap(([x, y, side]) => [-1.47, 0, 1.47].map((dx, i) =>
    niche([x + dx, y], [0, side], 0.87, 11.42, i === 1 ? 14.05 : 13.67, 0.36))),
  ...[-7.10, -3.93, -0.68, 2.82].map(x => niche([x, -8.09], [0, -1], 1.27, 2.47, 5.36, 0.33)),
  ...[-10.93, -6.73, -2.94, 1.04, 5.20].map(x => niche([x, 8.74], [0, 1], 1.27, 2.42, 5.27, 0.34)),
  ...[-2.20, -0.50, 1.20, 2.90].map(y => niche([20.45, y], [1, 0], 0.84, 5.79, 10.14, 0.35)),
  ...[14.19, 16.02, 17.87].map(x => niche([x, -10.20], [0, -1], 0.88, 2.19, 4.95, 0.28)),
  niche([6.50, -12.05], [0, -1], 1.52, 0.90, 3.66, 0.35, 'flat'),
  ...[-15.65, -13.36, -11.10].map(y => niche([-10.60, y], [1, 0], 0.84, 2.15, 4.71, 0.30)),
];

const church = union([
  facade, portal, northTurret, southwestWing, choir, northWing, northFlat, sacristy,
  southFlat, southeastEntry, southEntry, ...dormers, ridgeTurret,
]).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Onondersteunde neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Sint-Jozefkerk',
    origin, xAxis,
    groundOffsetMetres: -0.10,
    groundSamplePoints: [[-22, 0], [-13, 14], [-4, 12], [4, 12], [14, 12], [23, 1], [24, -12], [10, -15], [-3, -12]],
    replacesBuildings: ['NL.IMBAG.Pand.1709100000013591'],
    description: 'Expressionistische pseudobasiliek van Dom Paul Bellot met paraboolboog, geveltoren en zes dakkapellen. +X loopt van de westgevel naar het koor.',
    realWorld: {
      naveRidgeMetresAboveNap: 18.58, facadeTowerMetresAboveNap: 22.18, referenceGroundMetresAboveNap: 0.88,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1709100000013591',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.monumenten.nl/monument/521700',
      'https://www.moerdijk.nl/app/uploads/2025/01/Toelichting_Cultuurhistoriekaart.pdf#page=71',
      'https://www.visitmoerdijk.nl/nl/locaties/3169671233/h-joseph-kerk',
      'https://commons.wikimedia.org/wiki/Category:Sint_Josefkerk,_Noordhoek_(Moerdijk)',
    ],
  },
});
