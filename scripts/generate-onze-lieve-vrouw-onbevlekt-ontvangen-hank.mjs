// Onze-Lieve-Vrouw Onbevlekt Ontvangen in Hank (J. van Groenendael, 1912–1915).
// BAG en AHN/LoD2.2 bepalen de plattegrond en dakvlakken. Het torenprofiel
// volgt AHN-doorsneden, de 60 m uit het parochiearchief en buitenfoto's.
import {
  box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark,
} from './efteling-kit.mjs';

const slug = 'onze-lieve-vrouw-onbevlekt-ontvangen-hank';
const origin = [120970, 416347];
const angle = -59.14 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.75;
const base = 0;
const nap = (z) => z - groundNap;

function roofed(outline, planes) {
  let solid = prism(outline, base, 27);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function hippedPavilion(outline, center, eave, peak) {
  return union([
    prism(outline, base, nap(eave)),
    hull([...ring3(outline, nap(eave - 0.06)), [...center, nap(peak)]]),
  ]);
}

const nave = roofed(rect(-6.12, -5.72, 21.60, 4.59), [
  [-0.010, -0.808, 19.34], [-0.010, 0.809, 20.25],
]);
const choirOutline = [
  [-5.59, 4.68], [-15.10, 4.96], [-18.16, 4.96], [-20.54, 2.57], [-20.57, -1.80],
  [-18.30, -4.47], [-17.96, -5.89], [-12.64, -6.31], [-5.54, -5.72],
];
const choir = roofed(choirOutline, [
  [0.010, 0.821, 20.16], [-0.010, -0.829, 19.28],
  [0.702, 0.467, 31.39], [0.649, -0.481, 30.01],
]);
const transept = roofed([
  [-10.71, -12.64], [-0.16, -12.69], [0.55, -9.60], [0.62, 11.23],
  [-9.92, 11.23], [-10.37, 8.67], [-10.84, 5.79], [-10.77, -5.60],
], [[-0.836, 0.014, 15.58], [0.830, -0.013, 23.75]]);

const positiveAisle = roofed([
  [0.44, 4.14], [20.52, 4.04], [21.54, 6.40], [20.39, 8.70], [19.25, 8.70],
  [19.28, 9.44], [14.32, 9.62], [0.46, 9.61],
], [[-0.001, -0.492, 13.74]]);
const negativeAisle = roofed([
  [0.04, -9.70], [13.92, -10.10], [14.08, -9.77], [17.36, -8.57],
  [20.64, -9.45], [22.90, -8.31], [23.06, -5.70], [21.42, -5.49], [0.04, -5.39],
], [[0.008, 0.489, 14.31]]);
const choirAislePositive = roofed([
  [-15.64, 4.54], [-9.69, 4.51], [-9.64, 8.00], [-10.48, 9.75],
  [-12.23, 9.42], [-15.62, 9.47],
], [[-0.020, -0.510, 13.70]]);
const choirAisleNegative = roofed([
  [-17.74, -5.09], [-10.25, -5.25], [-10.66, -8.49], [-16.63, -8.55], [-17.75, -7.93],
], [[-0.011, 0.565, 15.18]]);

const vestry = roofed([
  [-16.36, 8.72], [-10.43, 8.62], [-8.78, 11.23], [-8.78, 14.21], [-16.36, 14.21],
], [
  [-0.019, -1.09, 21.63], [-1.67, -0.005, -8.38], [1.55, -0.019, 32.58], [0, 0.99, -0.96],
]);
const southAnnex = roofed([
  [-16.81, -14.89], [-8.65, -15.15], [-8.63, -14.73], [-8.44, -8.31], [-16.65, -8.29],
], [[0, 0, 7.13]]);
const lowAnnex = roofed([
  [-9.03, -15.16], [-8.62, -14.70], [-2.97, -14.92], [-3.01, -16.20], [-1.91, -16.24],
  [-1.94, -17.10], [-0.35, -17.11], [-0.14, -11.81], [-8.95, -11.78],
], [[0, 0, 5.25]]);

const choirStair = hippedPavilion([
  [-17.48, -5.20], [-19.58, -6.02], [-18.99, -8.10], [-16.64, -9.89],
  [-15.81, -8.54], [-15.70, -5.84],
], [-17.36, -7.13], 9.28, 13.79);
const southChapel = hippedPavilion([
  [13.88, -9.80], [13.83, -12.48], [15.92, -14.58], [18.75, -14.67],
  [20.77, -12.65], [20.86, -10.32], [18.83, -8.33], [15.97, -8.32],
], [17.18, -11.26], 9.42, 13.34);
const northChapel = hippedPavilion([
  [19.20, 4.30], [20.63, 3.14], [22.32, 3.54], [23.56, 4.79],
  [23.64, 6.98], [22.01, 8.61], [19.50, 8.72], [18.83, 7.68],
], [20.79, 6.11], 8.24, 11.99);
const southTowerLink = roofed(rect(18.14, -8.55, 23.16, -3.48), [[-0.25, 0.42, 16.23]]);
const northTowerLink = roofed(rect(19.25, 1.92, 23.06, 5.03), [[-0.21, -0.38, 15.59]]);

function taper(center, ringSpecs, count, turn = 0) {
  const ring = ([z, radius]) => circle(center, radius, count, turn)
    .map(([x, y]) => [x, y, nap(z)]);
  return union(ringSpecs.slice(1).map((current, i) => hull([
    ...ring(ringSpecs[i]), ...ring(current),
  ])));
}

const towerCenter = [23.53, -0.72];
const [tx, ty] = towerCenter;
const towerFoot = rect(20.20, -4.17, 26.92, 2.71);
const towerFloor = rect(20.37, -4.01, 26.78, 2.56);
const towerGallery = rect(20.53, -3.86, 26.59, 2.39);
const tower = union([
  prism(towerFoot, base, nap(19.38)),
  hull([...ring3(towerFoot, nap(19.20)), ...ring3(towerFloor, nap(20.02))]),
  prism(towerFloor, nap(19.88), nap(30.79)),
  hull([...ring3(towerFloor, nap(30.62)), ...ring3(towerGallery, nap(31.27))]),
  prism(towerGallery, nap(31.05), nap(37.56)),
]);
const steeple = taper(towerCenter, [
  [36.96, 2.91], [38.38, 2.61], [52.39, 1.12], [55.84, 0.55],
  [56.76, 0.88], [57.35, 1.02], [58.35, 0.71], [59.24, 0.39], [61.75, 0.33],
], 8, Math.PI / 8);

const pinnacles = [];
for (const x of [20.75, 26.34]) {
  for (const y of [-3.59, 2.16]) {
    pinnacles.push(taper([x, y], [
      [34.62, 0.27], [35.34, 0.72], [37.90, 0.72], [39.86, 0.33],
    ], 4, Math.PI / 4));
  }
}
const rider = taper([-4.78, -0.57], [
  [18.66, 0.91], [20.18, 1.19], [21.55, 0.96], [22.41, 0.96],
  [22.90, 1.30], [24.32, 0.48], [25.39, 0.34],
], 8, Math.PI / 8);

function buttress([x, y], [nx, ny], width, out, high) {
  return hull([[-0.27, groundNap], [out, groundNap], [out, high - 1.38],
    [0.56 * out, high - 0.64], [-0.27, high]].flatMap(([d, h]) =>
    [-width / 2, width / 2].map((s) => [x - ny * s + nx * d, y + nx * s + ny * d, nap(h)])));
}

// Blinde nissen met oplopende bovenvlakken, voor staal en glas dat op de schaal massief is.
function facadeCutter([x, y], [nx, ny], ring, depth) {
  const rim = (d, drop) => ring.map(([s, h, top = false]) => [
    x - ny * s + nx * d, y + nx * s + ny * d, nap(h - (top ? drop : 0)),
  ]);
  return hull([...rim(0.58, -0.73), ...rim(-depth, 1.40 * depth)]);
}

function lancet(at, normal, width, foot, head, depth = 0.39) {
  const half = width / 2;
  const shoulder = head - 1.05 * half;
  return facadeCutter(at, normal, [
    [-half, foot], [half, foot], [half, shoulder, true], [0.77 * half, shoulder + 0.47 * half, true],
    [0.39 * half, shoulder + 0.85 * half, true], [0, head, true],
    [-0.39 * half, shoulder + 0.85 * half, true], [-0.77 * half, shoulder + 0.47 * half, true],
    [-half, shoulder, true],
  ], depth);
}

const piers = [
  buttress([26.78, -3.95], [Math.SQRT1_2, -Math.SQRT1_2], 0.99, 1.06, 30.02),
  buttress([26.72, 2.36], [Math.SQRT1_2, Math.SQRT1_2], 0.99, 1.13, 30.15),
];
const recesses = [
  lancet([26.92, ty], [1, 0], 2.31, 7.78, 17.56, 0.59),
  lancet([26.92, ty], [1, 0], 2.18, 2.22, 6.64, 0.55),
];
for (const [x, n] of [[20.53, -1], [26.59, 1]]) {
  for (const s of [-2.10, -0.66, 0.66, 2.10]) {
    recesses.push(lancet([x, ty + s], [n, 0], 0.92, 32.07, 36.06, 0.43));
  }
}
for (const [y, n] of [[-3.86, -1], [2.39, 1]]) {
  for (const s of [-2.03, -0.65, 0.65, 2.03]) {
    recesses.push(lancet([tx + s, y], [0, n], 0.92, 32.08, 36.04, 0.43));
  }
}
for (const s of [-2.04, -0.68, 0.68, 2.03]) {
  recesses.push(lancet([26.78, ty + s], [1, 0], 0.79, 25.55, 29.97, 0.26));
}
recesses.push(facadeCutter([25.69, ty], [1, 0],
  circle([0, 41.06], 0.86, 14).map(([s, h]) => [s, h, h >= 41.06]), 0.25));

for (const [y, n] of [[-9.83, -1], [9.61, 1]]) {
  for (const x of [2.98, 6.63, 10.37, 13.78]) {
    if (n > 0 || x < 13) recesses.push(lancet([x, y], [0, n], 1.60, 3.42, 8.57, 0.35));
    if (x < 13.5) piers.push(buttress([x + 1.80, y - 0.12 * n], [0, n], 0.87, 0.53, 8.77));
  }
}
for (const [y, n] of [[-5.72, -1], [4.59, 1]]) {
  for (const x of [2.36, 6.61, 10.78, 14.83, 18.21]) {
    if (n > 0 || x < 16) recesses.push(lancet([x, y], [0, n], 1.46, 11.85, 14.79, 0.30));
  }
}
for (const x of [-7.47, -5.28, -3.09]) {
  recesses.push(lancet([x, 11.23], [0, 1], 1.20, 8.31, 15.26, 0.53));
  recesses.push(lancet([x, -12.66], [0, -1], 1.20, 8.30, 15.30, 0.50));
}
for (const [i, j] of [[2, 3], [3, 4], [4, 5]]) {
  const [ax, ay] = choirOutline[i];
  const [bx, by] = choirOutline[j];
  const dx = bx - ax;
  const dy = by - ay;
  const length = Math.hypot(dx, dy);
  const normal = [dy / length, -dx / length];
  recesses.push(lancet([(ax + bx) / 2, (ay + by) / 2], normal, 1.47, 5.81, 14.29, 0.41));
  piers.push(buttress([ax, ay], normal, 0.70, 0.40, 14.13));
}
for (const x of [-15.16, -12.59]) {
  recesses.push(lancet([x, 14.21], [0, 1], 1.14, 2.71, 5.90, 0.35));
}
for (const x of [16.68, 18.16]) {
  recesses.push(lancet([x, -14.60], [0, -1], 1.10, 3.29, 8.37, 0.28));
}
recesses.push(lancet([23.55, 5.89], [1, 0], 1.05, 2.80, 7.29, 0.33));

const church = union([
  nave, choir, transept, positiveAisle, negativeAisle, choirAislePositive, choirAisleNegative,
  vestry, southAnnex, lowAnnex, choirStair, southChapel, northChapel, southTowerLink, northTowerLink,
  tower, steeple, ...pinnacles, rider, ...piers,
]).subtract(union(recesses));

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden kerk: ' + church.decompose().length + ' delen, genus ' + church.genus());
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Onondersteunde neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Onze-Lieve-Vrouw Onbevlekt Ontvangen',
    origin, xAxis,
    groundOffsetMetres: -0.70,
    groundSamplePoints: [[30, -1], [28, 5], [26, -7], [6, 12], [5, -12], [-18, -14], [-22, 0], [15, 11], [14, -14]],
    replacesBuildings: ['NL.IMBAG.Pand.0870100000039635'],
    description: 'Neogotische kruisbasiliek in Hank, gebouwd in 1912–1915, met veelhoekig koor, vieringtoren en de hoofdtoren uit 1957–1958. +X wijst naar de hoofdtoren.',
    realWorld: {
      naveRidgeMetresAboveNap: 19.70, riderTopMetresAboveNap: 25.39,
      towerTipMetresAboveGround: 60, referenceGroundMetresAboveNap: 1.75,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0870100000039635',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://open.gemeentealtena.nl/fileadmin/Altena_bestanden/woo/Actief_openbare_informatie/Onderzoeken/Altena_KerkenPaspoort_klein.pdf#page=36',
      'https://www.sintelisabethparochie.nl/parochie/kernen/kern-hank/',
      'https://commons.wikimedia.org/wiki/Category:Onze-Lieve-Vrouw_Onbevlekt_Ontvangenkerk_(Hank)',
    ],
  },
});
