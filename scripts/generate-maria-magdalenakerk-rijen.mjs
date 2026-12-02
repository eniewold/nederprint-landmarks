// Maria Magdalenakerk aan Hoofdstraat 60 in Rijen, H. van Groenendael 1905–1906.
// Dakvlakken volgen BAG, 3DBAG en AHN. Het foto- en AHN-profiel van de westtoren
// vult de onvolledige PDOK-reconstructie aan met galmgaten, pinakels en leien spits.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'maria-magdalenakerk-rijen';
const origin = [122542, 400347];
const angle = 4.46 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 8.59;
const base = 0;
const nap = (z) => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 60);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

const nave = roofed(rect(-20.48, -3.52, 11.20, 6.85), [
  [-0.011, -1.355, 34.789], [0.011, 1.350, 30.345],
]);
const northAisle = roofed([
  [-20.95, 6.46], [6.25, 6.42], [6.26, 12.02], [-3.88, 12.00],
  [-3.85, 12.66], [-19.70, 12.79], [-19.71, 11.57], [-20.96, 11.56],
], [[-0.004, -0.538, 24.207]]);
const southAisle = roofed([
  [-22.62, -3.43], [6.50, -3.42], [6.51, -9.23], [-3.28, -9.12],
  [-19.85, -9.18], [-19.84, -8.19], [-22.28, -8.28],
], [[0.004, 0.538, 22.412]]);
const northBay = roofed(rect(-0.21, 11.74, 5.86, 15.01), [[0.019, -0.410, 18.453]]);
const southBay = roofed(rect(-0.38, -11.70, 5.47, -8.87), [[0.016, 0.415, 17.198]]);
const southEntry = roofed(rect(-3.28, -11.44, -0.27, -8.93), [[-0.028, 0.149, 12.94]]);

const transept = roofed([
  [4.57, -11.57], [5.35, -11.55], [5.35, -12.37], [15.90, -12.35],
  [16.66, 11.41], [16.61, 14.54], [15.63, 14.55], [15.64, 15.54],
  [5.57, 15.53], [5.56, 14.96], [4.57, 14.96],
], [[1.360, 0, 18.350], [-1.355, 0, 46.737]]);
const choir = roofed([
  [14.00, -4.09], [25.43, -4.19], [27.62, -4.53], [27.82, -3.25],
  [29.73, -2.20], [30.10, -1.78], [31.15, -0.22], [31.38, 0.42],
  [31.38, 2.43], [31.21, 3.07], [30.22, 4.79], [29.73, 5.27],
  [27.37, 6.46], [25.54, 6.45], [23.49, 7.24], [14.00, 7.18],
], [
  [0.002, 1.355, 30.466], [-0.010, -1.354, 34.823],
  [-1.083, 0.831, 59.734], [-1.152, -0.830, 64.181], [-1.349, 0.05, 67.989],
]);

const northChoirAisle = roofed([
  [15.73, 6.49], [21.64, 6.48], [23.53, 7.96], [23.50, 11.25],
  [20.58, 11.39], [16.65, 11.41], [15.69, 10.77],
], [[-0.002, -0.557, 24.307]]);
const northChoirChapel = roofed([
  [21.20, 6.48], [25.54, 6.45], [25.89, 8.19], [25.89, 8.87],
  [25.29, 10.22], [23.49, 11.25], [21.21, 11.32],
], [[2.498, -0.016, -33.299], [-2.194, -0.648, 79.910],
  [-1.022, -2.236, 66.773], [0.830, -2.325, 24.678 + 1.05]]);
const southChoirAisle = roofed([
  [15.35, -8.83], [21.12, -8.87], [22.12, -8.38], [22.61, -5.34],
  [23.07, -3.48], [15.35, -3.47],
], [[0.007, 0.549, 22.375]]);
const sacristyLink = roofed(rect(15.30, -12.34, 22.72, -8.15), [[0.009, 0.474, 19.540]]);
const sacristy = roofed([
  [22.17, -12.35], [29.98, -12.26], [30.13, -5.14], [27.61, -5.13],
  [27.60, -3.66], [22.10, -3.66],
], [[-0.007, -1.129, 10.337], [0.018, 1.129, 29.748]]);
const southChapel = roofed(rect(19.95, -12.35, 24.67, -8.51), [
  [1.663, -0.025, -17.286], [-1.577, 0.004, 55.570],
]);

const northWestChapel = roofed([
  [-25.12, 8.55], [-24.36, 6.69], [-24.33, 5.81], [-19.68, 5.80],
  [-19.71, 11.60], [-21.35, 12.24], [-23.84, 11.50], [-24.34, 11.06], [-25.10, 9.22],
], [[1.768, 0.565, 57.001], [-1.588, -0.876, -2.933], [1.087, -1.588, 61.341], [-1.456, 1.544, -20.864]]);
const southWestChapel = roofed([
  [-24.41, -4.88], [-23.80, -3.45], [-19.65, -3.45], [-19.85, -8.21], [-22.00, -8.10],
  [-23.35, -7.54], [-23.83, -7.01], [-24.42, -5.58],
], [[2.102, -0.873, 64.653], [2.005, 0.930, 71.826],
  [-2.264, 0.327, -23.127], [-0.810, 2.106, 17.370], [-0.953, 1.038, 10.444]]);

function taper(outlineLow, outlineHigh, low, high) {
  return hull([...ring3(outlineLow, nap(low)), ...ring3(outlineHigh, nap(high))]);
}

const tx = -23.85;
const ty = 1.87;
const towerFoot = rect(-28.45, -2.36, -19.65, 5.95);
const towerLower = rect(-28.38, -2.27, -19.70, 5.89);
const towerMid = rect(-27.83, -1.91, -20.10, 5.59);
const towerUpper = rect(-27.10, -1.39, -20.58, 5.11);
const towerCrown = rect(-26.86, -1.18, -20.84, 4.92);
const tower = union([
  taper(towerFoot, towerLower, groundNap, 22.57),
  taper(towerLower, towerMid, 22.57, 37.66),
  taper(towerMid, towerUpper, 37.66, 47.40),
  taper(towerUpper, towerCrown, 47.40, 53.46),
]);

function octagonalProfile([x, y], rings) {
  const shape = ([z, radius]) => circle([x, y], radius, 8, Math.PI / 8);
  return union(rings.slice(1).map((current, i) =>
    taper(shape(rings[i]), shape(current), rings[i][0], current[0])));
}
const spire = octagonalProfile([tx, ty], [
  [51.83, 3.09], [54.24, 2.78], [59.43, 2.19], [62.44, 1.69],
  [63.02, 1.32], [66.11, 0.93], [68.80, 0.52], [71.20, 0.17],
]);
const crossing = octagonalProfile([10.57, 1.57], [
  [29.55, 1.14], [33.44, 1.08], [36.61, 0.94], [37.16, 1.13],
  [40.90, 0.48], [45.19, 0.15],
]);
const portalWings = [
  roofed(rect(-29.16, -2.39, -26.78, 6.09), [[0, 0, 15.50]]),
  roofed(rect(-29.17, 0.06, -27.30, 3.77), [[0, 1.73, 15.96], [0, -1.73, 22.55]]),
];

const cornerPiers = [];
for (const [x, y] of [[-27.62, -2.40], [-27.62, 6.08], [-20.33, -2.28], [-20.34, 5.97]]) {
  cornerPiers.push(
    taper(rect(x - 1.01, y - 1.01, x + 1.01, y + 1.01),
      rect(x - 0.66, y - 0.67, x + 0.66, y + 0.67), groundNap, 36.2),
    taper(rect(x - 0.66, y - 0.67, x + 0.66, y + 0.67),
      rect(x - 0.07, y - 0.07, x + 0.07, y + 0.07), 36.2, 39.05),
  );
}
for (const [dx, dy] of [[-2.67, -2.65], [-2.67, 2.65], [2.67, -2.65], [2.67, 2.65]]) {
  const x = tx + dx;
  const y = ty + dy;
  cornerPiers.push(octagonalProfile([x, y], [[46.19, 0.70], [51.30, 0.69], [54.28, 0.20]]));
}

function support([x, y], [nx, ny], width, out, high) {
  const outline = (depth) => [[-0.25, -width / 2], [depth, -width / 2],
    [depth, width / 2], [-0.25, width / 2]].map(([u, v]) => [x + nx * u - ny * v, y + ny * u + nx * v]);
  return taper(outline(out), outline(out * 0.25), groundNap, high);
}
const buttresses = [
  ...[-17.85, -12.68, -7.62, -3.92].map(x => support([x, 12.66], [0, 1], 0.82, 0.47, 17.91)),
  ...[-18.05, -12.34, -6.99].map(x => support([x, -9.16], [0, -1], 0.83, 0.40, 17.72)),
  ...[
    [[29.72, -2.18], [0.66, -0.75]], [[31.12, 0.13], [0.965, -0.264]],
    [[31.12, 2.69], [0.965, 0.264]], [[29.94, 5.05], [0.65, 0.76]],
    [[27.91, 6.25], [0.30, 0.954]],
  ].map(([at, out]) => support(at, out, 0.80, 1.29, 23.70)),
];

function niche([x, y], [nx, ny], width, foot, head, depth, crown = 0.89) {
  const half = width / 2;
  const outline = [[-half, foot], [half, foot], [half, head - crown],
    [half * 0.65, head - crown * 0.36], [0, head],
    [-half * 0.65, head - crown * 0.36], [-half, head - crown]];
  const rim = (distance, drop) => outline.map(([side, z]) => [
    x - ny * side + nx * distance, y + nx * side + ny * distance,
    nap(z - (z > foot ? drop : 0)),
  ]);
  return hull([...rim(0.65, -0.88), ...rim(-depth, 1.43 * depth)]);
}

function clockFace([x, y], [nx, ny]) {
  const rim = (distance, drop) => circle([0, 49.13], 0.76, 12).map(([v, z]) => [
    x + nx * distance - ny * v, y + ny * distance + nx * v, nap(z - drop),
  ]);
  return hull([...rim(0.65, -0.75), ...rim(-0.39, 0.54)]);
}

const windows = [
  niche([-29.16, ty], [-1, 0], 2.79, 8.61, 17.22, 0.53, 2.06),
  niche([-28.34, ty], [-1, 0], 3.43, 19.22, 28.81, 0.52, 2.38),
  ...[-1.28, 1.23].map(y => niche([-27.91, ty + y], [-1, 0], 1.55, 31.32, 38.83, 0.44, 1.05)),
  ...[[[-26.92, ty], [-1, 0]], [[-20.72, ty], [1, 0]],
    [[tx, -1.28], [0, -1]], [[tx, 5.01], [0, 1]]].flatMap(([at, out]) => [
    clockFace(at, out),
    ...[-0.86, 0.86].map(side => niche([at[0] - out[1] * side, at[1] + out[0] * side],
      out, 1.09, 41.03, 47.83, 0.45, 1.08)),
  ]),
  ...[-17.06, -11.91, -6.71, -1.41, 3.62].flatMap(x => [
    niche([x, 6.85], [0, 1], 1.88, 21.22, 25.32, 0.41, 1.19),
    niche([x, -3.52], [0, -1], 1.84, 21.15, 25.36, 0.41, 1.15),
  ]),
  ...[-15.17, -10.13, -4.97, -1.79].flatMap(x => [
    niche([x, 12.69], [0, 1], 1.47, 12.50, 17.20, 0.34, 1.05),
    niche([x, -9.17], [0, -1], 1.49, 12.48, 17.35, 0.34, 1.04),
  ]),
  ...[[-24.49, 10.64, -1, 0], [-24.06, -6.22, -1, 0]].map(([x, y, nx, ny]) =>
    niche([x, y], [nx, ny], 1.32, 13.41, 19.52, 0.36, 1.03)),
  niche([10.54, 15.53], [0, 1], 3.90, 15.45, 28.40, 0.47, 2.23),
  niche([10.48, -12.35], [0, -1], 3.88, 15.10, 28.37, 0.47, 2.26),
  ...[[[31.38, 1.40], [1, 0]], [[30.74, 3.91], [0.86, 0.50]],
    [[30.66, -0.94], [0.85, -0.53]], [[28.74, 5.80], [0.47, 0.88]],
    [[28.86, -2.72], [0.48, -0.88]]].map(([at, out]) =>
    niche(at, out, 1.32, 17.25, 24.00, 0.38, 1.03)),
  ...[24.69, 27.01].map(x => niche([x, -12.29], [0, -1], 1.44, 11.64, 15.47, 0.34)),
];

const church = union([
  nave, northAisle, southAisle, northBay, southBay, southEntry, transept, choir, northChoirAisle,
  northChoirChapel, southChoirAisle, sacristyLink, sacristy, southChapel,
  northWestChapel, southWestChapel, tower, ...portalWings, spire, crossing, ...cornerPiers, ...buttresses,
]).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Onondersteunde neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Maria Magdalenakerk',
    origin, xAxis,
    groundOffsetMetres: -0.35,
    groundSamplePoints: [[-33, 0], [-30, -12], [-21, -13], [-12, -13], [-4, -15], [8, -16], [19, -16], [31, -16], [35, -4], [35, 8], [29, 14], [18, 18], [9, 18], [-3, 17], [-12, 16], [-24, 16], [-31, 12]],
    replacesBuildings: ['NL.IMBAG.Pand.0784100000001612'],
    description: 'Neogotische kruisbasiliek in Rijen met gelede westtoren, achtkantige spits, vieringruiter en zevenzijdige koorsluiting. +X loopt van Hoofdstraat naar het koor.',
    realWorld: {
      naveRidgeMetresAboveNap: 32.60, westSpireMetresAboveNap: 71.20,
      crossingSpireMetresAboveNap: 45.19, referenceGroundMetresAboveNap: 8.59,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0784100000001612',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.gilzerijen.nl/overzicht-gemeentelijke-monumenten-rijen',
      'https://www.parochieheiligegeest.nl/wp-content/uploads/2014/01/Geschiedenis-MMKerk.pdf#page=2',
      'https://commons.wikimedia.org/wiki/Category:Exterior_of_Maria_Magdalenakerk_(Rijen)',
    ],
  },
});
