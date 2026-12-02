// Sint-Jan-Evangelistkerk in Elshout, H.J. van Tulder (1878–1879).
// BAG + AHN/LoD2.2 bepalen de plattegrond en dakvlakken. Foto’s geven het torenprofiel en reliëf.
import {
  box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark,
} from './efteling-kit.mjs';

const slug = 'sint-jan-evangelistkerk-elshout';
const origin = [137662.764, 412482.223];
const angle = 5.99 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.19;
const base = 0;
const nap = (z) => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 33);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function gableY(x, peak, slope) {
  return [[-slope, 0, peak + slope * x], [slope, 0, peak - slope * x]];
}

function gableX(y, peak, southSlope, northSlope) {
  return [[0, -northSlope, peak + northSlope * y], [0, southSlope, peak - southSlope * y]];
}

const nave = roofed(rect(-4.23, -25.1, 4.00, 0), gableY(-0.15, 24.72, 1.65));
const front = roofed(rect(-4.25, -1.5, 4.10, 3.32), gableY(-0.15, 25.65, 1.70));
const westAisle = roofed(rect(-8.63, -19.32, -3.92, -0.26), [[0.671, 0, 16.03]]);
const eastAisle = roofed(rect(3.62, -19.32, 8.34, -0.30), [[-0.688, 0, 16.00]]);
const entryAddition = box(-11.20, -5.13, base, -8.42, -0.22, nap(5.22));
const transept = roofed(rect(-10.92, -27.13, 10.32, -19.10), gableX(-22.95, 24.84, 1.59, 1.72));
const apseOutline = [
  [-4.26, -24.1], [4.02, -24.1], [4.02, -33.80],
  [5.66, -33.08], [1.64, -37.59], [-2.79, -37.60],
  [-5.91, -33.02], [-4.26, -33.65],
];
const choir = roofed(apseOutline, [
  ...gableY(-0.18, 24.72, 1.65),
  [0, 1.71, 83.04],
  [1.09, 1.06, 61.08],
  [-1.17, 1.05, 60.31],
]);

const westSacristy = roofed([
  [-10.90, -26.92], [-3.15, -26.45], [-3.15, -33.76], [-5.50, -33.76],
  [-5.90, -33.03], [-10.90, -33.01],
], [[0, 0, 8.62]]);
const eastSacristy = roofed([
  [3.13, -26.48], [10.33, -27.04], [10.33, -33.08], [5.66, -33.10],
  [5.11, -33.87], [3.13, -33.85],
], [[0, 0, 8.57]]);
const sacristyHoods = [
  roofed(rect(-8.76, -30.14, -4.17, -26.62), [
    ...gableY(-5.55, 12.35, 1.07), [0, 1.10, 43.08],
  ], nap(8.43)),
  roofed(rect(3.69, -29.82, 8.79, -26.67), [
    ...gableY(5.58, 12.21, 1.10), [0, 1.14, 43.28],
  ], nap(8.41)),
];

// De onderste toren gaat op in de puntgevel. Spitsvoet uit AHN, spitslengte uit foto's/bouwhistorie.
const towerCenter = [-0.18, 1.15];
const [tx, ty] = towerCenter;
const towerFoot = rect(tx - 2.23, ty - 2.16, tx + 2.23, ty + 2.16);
const tower = prism(towerFoot, base, nap(31.87));

function cornice(z, inside, outside) {
  const ring = (w, height) => ring3(rect(tx - w, ty - w, tx + w, ty + w), nap(height));
  return hull([...ring(inside, z - 0.39), ...ring(outside, z), ...ring(outside, z + 0.22)]);
}

function spireRing(center, radius, height, count = 8) {
  return circle(center, radius, count, Math.PI / 8).map(([x, y]) => [x, y, nap(height)]);
}

function taper(center, ringSpecs) {
  return union(ringSpecs.slice(1).map(([z, radius], i) => hull([
    ...spireRing(center, ringSpecs[i][1], ringSpecs[i][0]),
    ...spireRing(center, radius, z),
  ])));
}

const needle = taper(towerCenter, [
  [31.59, 2.09], [32.43, 1.92], [35.64, 1.39], [47.85, 0.52], [49.62, 0.32], [50.19, 0.29],
]);
const crossingFinial = taper([-0.18, -22.95], [
  [23.12, 0.42], [24.80, 0.59], [26.65, 0.38], [28.85, 0.29], [29.15, 0.27],
]);
const dormer = roofed(rect(-1.32, -37.22, -0.05, -35.35), gableY(-0.69, 23.06, 1.92), nap(19.05));

// Elke insnijding heeft een schuin bovenvlak ter ondersteuning van de eerstvolgende laag.
function facadeCutter([x, y], [nx, ny], ring, depth) {
  const rim = (d, drop) => ring.map(([s, h, top = false]) => [
    x - ny * s + nx * d, y + nx * s + ny * d, nap(h - (top ? drop : 0)),
  ]);
  return hull([...rim(0.54, -0.71), ...rim(-depth, 1.33 * depth)]);
}

function lancet(at, normal, width, foot, head, depth = 0.39) {
  const half = width / 2;
  const shoulder = head - 1.18 * half;
  return facadeCutter(at, normal, [
    [-half, foot], [half, foot], [half, shoulder, true], [0.78 * half, shoulder + 0.45 * half, true],
    [0.39 * half, shoulder + 0.86 * half, true], [0, head, true],
    [-0.39 * half, shoulder + 0.86 * half, true], [-0.78 * half, shoulder + 0.45 * half, true],
    [-half, shoulder, true],
  ], depth);
}

function buttress([x, y], [nx, ny], width, out, high) {
  return hull([[-0.27, groundNap], [out, groundNap], [out, high - 1.31],
    [0.66 * out, high - 0.69], [-0.27, high]].flatMap(([d, h]) =>
    [-width / 2, width / 2].map((s) => [x - ny * s + nx * d, y + nx * s + ny * d, nap(h)])));
}

const piers = [];
const recesses = [
  lancet([-0.16, 3.32], [0, 1], 2.47, 8.35, 18.18, 0.51),
  lancet([-2.81, 3.32], [0, 1], 1.01, 8.36, 14.85, 0.33),
  lancet([2.50, 3.32], [0, 1], 1.01, 8.36, 14.85, 0.33),
  lancet([-0.15, 3.32], [0, 1], 0.66, 19.18, 22.20, 0.24),
  lancet([-1.37, 3.32], [0, 1], 0.63, 18.69, 20.68, 0.24),
  lancet([1.07, 3.32], [0, 1], 0.63, 18.69, 20.68, 0.24),
  lancet([-6.66, -0.26], [0, 1], 1.19, 5.34, 9.55, 0.38),
  lancet([6.46, -0.30], [0, 1], 1.19, 5.34, 9.55, 0.38),
];
const porch = roofed(rect(-1.70, 2.90, 1.39, 3.94), gableY(-0.15, 8.61, 1.30));
recesses.push(lancet([-0.15, 3.94], [0, 1], 1.79, 2.85, 6.86, 0.50));

for (const [side, lowX, highX] of [[-1, -8.63, -4.23], [1, 8.34, 4.00]]) {
  for (const y of [-5.28, -9.83, -14.50]) {
    piers.push(buttress([lowX, y], [side, 0], 0.74, 0.88, 9.33));
  }
  for (const y of [-3.15, -7.52, -12.06, -16.68]) {
    if (side > 0 || y < -5.13) recesses.push(lancet([lowX, y], [side, 0], 1.60, 3.89, 8.89));
    recesses.push(lancet([highX, y], [side, 0], 1.29, 13.62, 16.99, 0.32));
  }
}

for (const [side, x] of [[-1, -10.92], [1, 10.32]]) {
  for (const y of [-19.49, -26.77]) {
    piers.push(buttress([x, y], [side, 0], 0.75, 0.53, 18.14));
  }
  recesses.push(lancet([x, -23.02], [side, 0], 3.36, 5.17, 17.73, 0.56));
  for (const [y, head] of [[-21.91, 21.20], [-23.02, 22.54], [-24.13, 21.20]]) {
    recesses.push(lancet([x, y], [side, 0], 0.67, 18.79, head, 0.27));
  }
}
for (const [x, side] of [[-10.90, -1], [10.33, 1]]) {
  recesses.push(lancet([x, -30.66], [side, 0], 1.33, 3.43, 7.98, 0.35));
}
for (const [x, y] of [[-8.06, -33.01], [7.71, -33.08]]) {
  recesses.push(lancet([x, y], [0, -1], 1.19, 3.43, 8.00, 0.35));
}

for (const [i, j] of [[4, 5], [5, 6], [6, 7]]) {
  const [ax, ay] = apseOutline[i];
  const [bx, by] = apseOutline[j];
  const dx = bx - ax;
  const dy = by - ay;
  const length = Math.hypot(dx, dy);
  const normal = [-dy / length, dx / length];
  if (i !== 6) recesses.push(lancet([(ax + bx) / 2, (ay + by) / 2], normal, 1.86, 5.6, 15.72, 0.43));
  piers.push(buttress([ax, ay], normal, 0.64, 0.33, 15.58));
}
piers.push(
  buttress([-2.79, -37.60], [-0.25, -0.9682458366], 0.72, 0.33, 15.75),
  buttress([-3.95, 3.26], [-0.7071067812, 0.7071067812], 0.83, 1.10, 18.70),
  buttress([3.80, 3.26], [0.7071067812, 0.7071067812], 0.83, 1.10, 18.70),
);
for (const [at, n] of [
  [[tx, ty + 2.16], [0, 1]], [[tx, ty - 2.16], [0, -1]],
  [[tx + 2.23, ty], [1, 0]], [[tx - 2.23, ty], [-1, 0]],
]) {
  for (const shift of [-0.92, 0.92]) {
    recesses.push(lancet([at[0] - n[1] * shift, at[1] + n[0] * shift], n, 1.22, 25.18, 29.60, 0.48));
  }
}
for (const [x, side] of [[tx - 2.23, -1], [tx + 2.23, 1]]) {
  for (const y of [0.03, 2.13]) {
    recesses.push(lancet([x, y], [side, 0], 0.80, 22.52, 24.85, 0.26));
  }
}
for (const [at, normal] of [[[tx, ty + 2.16], [0, 1]], [[tx, ty - 2.16], [0, -1]]]) {
  recesses.push(facadeCutter(at, normal,
    circle([0, 30.75], 0.58, 12).map(([s, z]) => [s, z, z >= 30.75]), 0.23));
}

const church = union([
  nave, front, westAisle, eastAisle, entryAddition, transept, choir, westSacristy, eastSacristy,
  ...sacristyHoods, tower, cornice(25.24, 2.04, 2.31), cornice(31.78, 2.12, 2.45),
  needle, crossingFinial, dormer, porch, ...piers,
]).subtract(union(recesses));

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden kerk: ' + church.decompose().length + ' delen, genus ' + church.genus());
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Onondersteunde neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Sint-Jan-Evangelistkerk',
    origin, xAxis,
    groundOffsetMetres: -0.15,
    groundSamplePoints: [[-7, 6], [-2, 7], [6, 8], [-13, -29], [13.2, -28], [12, -34], [12, -12], [-12, -5]],
    replacesBuildings: ['NL.IMBAG.Pand.0797100000003757'],
    description: 'Neogotische kruiskerk uit 1878–1879 in Elshout met achtkantige naaldspits, veelzijdige koorsluiting en sacristieën. +Y wijst naar de voorgevel aan de Kerkstraat.',
    realWorld: {
      naveRidgeMetresAboveNap: 24.72, spireFootMetresAboveNap: 32.43,
      towerTipMetresAboveGround: 48, crossingFinialTipMetresAboveNap: 29.15,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0797100000003757',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.openmonumentendag.nl/monument/rk-sint-jan-evangelist/',
      'https://www.bhic.nl/ontdekken/verhalen/de-kerk-van-st-jan-evangelist-in-elshout',
      'https://heusden.nieuws.nl/monumenten-heusden/monumenten-in-heusden-het-kerkgebouw-sint-johannes-evangelist-te-elshout',
      'https://commons.wikimedia.org/wiki/Category:Sint_Johannes_Evangelist,_Elshout',
    ],
  },
});
