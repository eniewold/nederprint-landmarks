// Onze-Lieve-Vrouw-Hemelvaartkerk in Hoogerheide, uitgebreid in 1910.
// Wanden, zeven dwarskappen aan weerszijden en het transept volgen BAG en AHN/LoD2.2.
// Het torenprofiel boven de gemeten spitsvoet volgt de verhoudingen op buitenfoto's.
import {
  box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark,
} from './efteling-kit.mjs';

const slug = 'onze-lieve-vrouw-hemelvaartkerk-hoogerheide';
const origin = [80948, 382077];
const angle = -7.90 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 21.15;
const base = 0;
const nap = (z) => z - groundNap;

function roofed(outline, planes) {
  let solid = prism(outline, base, 24);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function gableY(x, peak, slope) {
  return [[-slope, 0, peak + slope * x], [slope, 0, peak - slope * x]];
}

function hipY(x, peak, slope, lowY, highY) {
  return [...gableY(x, peak, slope), [0, slope, peak - slope * lowY], [0, -slope, peak + slope * highY]];
}

const nave = roofed(rect(-16.41, -7.08, 21.87, 3.72), [[-0.017, 1.455, 42.43], [0.016, -1.445, 36.92]]);
const choirOutline = [
  [-28.91, -6.73], [-27.50, -7.45], [-16.31, -7.30], [-14.14, 3.38], [-28.92, 3.35],
  [-28.90, -0.29], [-29.37, -0.05], [-29.74, -0.86], [-29.08, -1.16],
  [-29.08, -4.25], [-29.66, -4.47], [-29.38, -5.26], [-28.92, -5.08],
];
const choir = roofed(choirOutline, [[-0.012, 1.442, 42.43], [0.007, -1.450, 36.50], [1.417, 0.248, 74.42]]);
const transept = roofed([
  [-19.58, -16.38], [-10.22, -16.34], [-10.23, -10.97], [-9.71, 3.53],
  [-10.43, 7.32], [-10.47, 11.84], [-19.70, 11.83], [-19.49, 5.57], [-19.47, -8.73],
], [[1.441, 0.013, 61.23], [-1.439, -0.012, 18.00]]);
const rearNorthAnnex = roofed(rect(-29.16, 3.08, -23.59, 12.20), hipY(-26.36, 29.43, 1.307, 6.24, 9.18));
const rearSouthAnnex = roofed(rect(-28.94, -15.58, -23.24, -6.99), hipY(-26.15, 29.31, 1.29, -12.75, -10.69));
const rearNorthLink = box(-23.76, 2.98, base, -19.35, 11.84, nap(25.81));
const rearSouthLink = box(-23.49, -15.52, base, -19.22, -6.83, nap(25.66));
const rearMiddlePorch = box(-29.10, -5.30, base, -26.92, 2.27, nap(24.89));
const rearNorthBay = roofed(rect(-23.71, 3.52, -19.18, 7.86), [...gableY(-21.0, 33.02, 1.45), [0, -1.3, 39.05]]);
const rearSouthBay = roofed(rect(-23.37, -11.42, -19.13, -7.65), [...gableY(-20.45, 33.07, 1.39), [0, 1.34, 44.86]]);

const northBays = [
  [-8.12, -10.48, -5.58, 7.43, 33.26],
  [-3.08, -5.60, -0.59, 7.43, 33.26],
  [1.88, -0.61, 4.43, 8.16, 33.18],
  [6.90, 4.41, 9.35, 8.16, 33.16],
  [11.81, 9.32, 14.34, 8.16, 33.16],
  [16.80, 14.30, 19.34, 7.34, 33.18],
  [21.83, 19.29, 24.36, 7.30, 33.18],
];
const southBays = [
  [-7.95, -10.25, -5.43, -11.09, 33.27],
  [-2.91, -5.46, -0.41, -11.09, 33.27],
  [2.09, -0.43, 4.58, -11.09, 33.23],
  [7.05, 4.54, 9.50, -11.09, 33.24],
  [11.99, 9.46, 14.45, -11.09, 33.18],
  [16.96, 14.41, 19.48, -11.09, 33.24],
  [21.97, 19.43, 24.85, -11.08, 33.17],
];

const sideBays = [
  ...northBays.map(([center, min, max, outer, peak]) =>
    roofed(rect(min - 0.015, 2.58, max + 0.015, outer), gableY(center, peak, 1.38))),
  ...southBays.map(([center, min, max, outer, peak]) =>
    roofed(rect(min - 0.015, outer, max + 0.015, -5.89), gableY(center, peak, 1.38))),
];
const northSideLink = roofed(rect(22.18, 7.12, 26.38, 10.85), gableY(24.31, 26.13, 1.08));
const southSideChapelOutline = [
  [24.71, -10.95], [26.98, -10.25], [28.43, -8.96], [28.45, -6.14],
  [27.05, -5.58], [24.70, -5.81],
];
const southSideChapel = union([
  prism(southSideChapelOutline, base, nap(26.55)),
  hull([...ring3(southSideChapelOutline, nap(26.49)), [25.87, -7.82, nap(30.58)]]),
]);

function taper(center, ringSpecs, count, turn = 0) {
  const ring = ([z, radius]) => circle(center, radius, count, turn).map(([x, y]) => [x, y, nap(z)]);
  return union(ringSpecs.slice(1).map((current, i) => hull([
    ...ring(ringSpecs[i]), ...ring(current),
  ])));
}

const [tx, ty] = [23.85, -1.51];
const footing = rect(19.34, -6.15, 28.45, 3.23);
const shaft = rect(19.49, -5.98, 28.27, 3.03);
const tower = union([
  prism(footing, base, nap(35.81)),
  hull([...ring3(footing, nap(35.69)), ...ring3(shaft, nap(36.31))]),
  prism(shaft, nap(36.20), nap(49.84)),
]);
const steeple = taper([tx, ty], [
  [49.34, 4.34], [51.23, 3.80], [62.68, 2.25], [71.50, 1.03], [77.58, 0.42], [78.35, 0.32],
], 8, Math.PI / 8);
const rider = taper([-14.95, -2.00], [
  [38.41, 0.85], [39.78, 1.03], [41.38, 0.91], [42.10, 0.77], [47.24, 0.34], [47.80, 0.29],
], 8, Math.PI / 8);
const cornerPinnacles = [];
for (const x of [19.97, 27.77]) {
  for (const y of [-5.47, 2.51]) {
    cornerPinnacles.push(taper([x, y], [
      [47.72, 0.37], [48.68, 0.82], [50.22, 0.76], [51.59, 0.32],
    ], 4, Math.PI / 4));
  }
}

function buttress([x, y], [nx, ny], width, out, high) {
  return hull([[-0.31, groundNap], [out, groundNap], [out, high - 1.11],
    [0.57 * out, high - 0.62], [-0.31, high]].flatMap(([d, h]) =>
    [-width / 2, width / 2].map((s) => [x - ny * s + nx * d, y + nx * s + ny * d, nap(h)])));
}

function facadeCutter([x, y], [nx, ny], profile, depth) {
  const rim = (d, drop) => profile.map(([s, h, top = false]) => [
    x - ny * s + nx * d, y + nx * s + ny * d, nap(h - (top ? drop : 0)),
  ]);
  return hull([...rim(0.56, -0.73), ...rim(-depth, 1.40 * depth)]);
}

function lancet(at, normal, width, foot, head, depth = 0.35) {
  const half = width / 2;
  const shoulder = head - 1.12 * half;
  return facadeCutter(at, normal, [
    [-half, foot], [half, foot], [half, shoulder, true], [0.78 * half, shoulder + 0.48 * half, true],
    [0.39 * half, shoulder + 0.85 * half, true], [0, head, true],
    [-0.39 * half, shoulder + 0.85 * half, true], [-0.78 * half, shoulder + 0.48 * half, true],
    [-half, shoulder, true],
  ], depth);
}

const piers = [
  buttress([28.27, -5.56], [Math.SQRT1_2, -Math.SQRT1_2], 0.99, 0.68, 49.89),
  buttress([28.22, 2.50], [Math.SQRT1_2, Math.SQRT1_2], 0.99, 0.68, 49.89),
  buttress([19.58, -5.64], [-Math.SQRT1_2, -Math.SQRT1_2], 0.90, 0.48, 49.87),
  buttress([19.58, 2.57], [-Math.SQRT1_2, Math.SQRT1_2], 0.90, 0.48, 49.87),
];
const recesses = [
  lancet([28.45, ty], [1, 0], 2.24, 21.65, 27.43, 0.50),
  lancet([28.45, ty], [1, 0], 2.02, 28.64, 34.58, 0.43),
];
for (const [x, n] of [[19.49, -1], [28.27, 1]]) {
  for (const y of [-3.64, -1.51, 0.64]) {
    recesses.push(lancet([x, y], [n, 0], 1.17, 41.45, 46.40, 0.47));
  }
}
for (const [y, n] of [[-5.98, -1], [3.03, 1]]) {
  for (const x of [21.73, 23.85, 25.97]) {
    recesses.push(lancet([x, y], [0, n], 1.17, 41.45, 46.40, 0.47));
  }
  recesses.push(lancet([23.85, y], [0, n], 0.90, 34.84, 38.41, 0.29));
}
for (const [at, n] of [[[28.27, ty], [1, 0]], [[tx, -5.98], [0, -1]], [[tx, 3.03], [0, 1]]]) {
  recesses.push(facadeCutter(at, n,
    circle([0, 47.45], 1.05, 16).map(([s, z]) => [s, z, z >= 47.45]), 0.32));
}

for (const [bays, dir] of [[northBays, 1], [southBays, -1]]) {
  for (const [center, min, max, y, peak] of bays) {
    recesses.push(lancet([center, y], [0, dir], 1.65, 23.15, 30.50, 0.43));
    if (max < 23) piers.push(buttress([max - 0.19, y - 0.12 * dir], [0, dir], 0.72, 0.39, peak - 3.45));
  }
}

for (const [y, sign] of [[-16.36, -1], [11.83, 1]]) {
  const normal = [0, sign];
  recesses.push(lancet([-14.95, y], normal, 3.34, 24.08, 35.17, 0.54));
  for (const x of [-18.67, -11.15]) piers.push(buttress([x, y - 0.12 * sign], normal, 0.89, 0.49, 32.76));
}
for (const y of [-5.38, -2.21, 0.93]) recesses.push(lancet([-28.96, y], [-1, 0], 1.43, 27.13, 33.14, 0.39));
recesses.push(lancet([28.43, -7.71], [1, 0], 1.20, 22.87, 26.73, 0.32));

const church = union([
  nave, choir, transept, rearNorthAnnex, rearSouthAnnex, rearNorthLink, rearSouthLink, rearMiddlePorch,
  rearNorthBay, rearSouthBay, ...sideBays, northSideLink, southSideChapel,
  tower, steeple, rider, ...cornerPinnacles, ...piers,
]).subtract(union(recesses));

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw: ' + church.decompose().length + ' delen, genus ' + church.genus());
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Onondersteunde neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Onze-Lieve-Vrouw-Hemelvaartkerk',
    origin, xAxis,
    groundOffsetMetres: -0.18,
    groundSamplePoints: [[30, -1], [30, -9], [29, 7], [20, 12], [-16, 16], [-30, 1], [-32, -11], [-21, -18], [19, -13]],
    replacesBuildings: ['NL.IMBAG.Pand.0873100000428155'],
    description: 'Neogotische kruiskerk in Hoogerheide met zeven dwarse zijbeukkappen aan weerszijden, hoge naaldspits en dakruiter. +X wijst naar de hoofdtoren.',
    realWorld: {
      naveRidgeMetresAboveNap: 39.70, spireFootMetresAboveNap: 49.84,
      estimatedTowerTipMetresAboveGround: 57.20, estimatedRiderTipMetresAboveNap: 47.80,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0873100000428155',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.woensdrecht.nl/rk-kerk-onze-lieve-vrouw-hemelvaartkerk-hoogerheide',
      'https://www.bhic.nl/ontdekken/verhalen/de-o-l-v-hemelvaartkerk-in-hoogerheide',
      'https://www.zuidwestupdate.nl/nieuws/Kerk-in-Hoogerheide-krijgt-zijn-uurwerken-weer-terug/',
      'https://commons.wikimedia.org/wiki/Category:Onze-Lieve-Vrouw-Hemelvaartkerk_(Hoogerheide)',
    ],
  },
});
