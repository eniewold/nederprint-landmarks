// Sint-Pancratiuskerk aan de Sloterweg in Sloten, rijksmonument 526706.
// Basiliek met vijf traveeën, aangebouwde toren en afzonderlijk geregistreerd koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'pancratiuskerk-amsterdam';
const origin = [114980, 483921];
const angle = Math.atan2(0.964, 1);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -1.60;
const base = 0;
const nap = z => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 38);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, nap(low)), ...ring3(upper, nap(high))]);
}

// Middenschip, lagere zijbeuken en het lager aangezette rechthoekige koor.
const nave = roofed([
  [-12.22, -5.57], [15.91, -5.62], [15.87, 5.77], [-12.08, 5.76],
], [[-0.002, 1.409, 16.227], [-0.001, -1.424, 16.999]]);
const northAisle = roofed([
  [-15.11, 3.78], [-11.83, 3.76], [15.89, 5.54], [15.86, 7.77], [-15.11, 7.78],
], [[-0.004, -0.490, 9.477], [1.451, -0.038, 24.66]]);
const southAisle = roofed([
  [-12.31, -5.04], [15.91, -5.45], [15.90, -7.13], [-12.24, -7.09],
], [[0.003, 0.319, 7.966]]);
const southPorch = roofed(rect(-10.68, -8.42, -7.50, -6.97), [
  [0.002, 0.434, 9.02],
]);
const choir = roofed([
  [15.79, -3.97], [20.99, -3.96], [20.97, 4.70], [15.79, 4.69],
], [[0.008, 1.442, 13.855], [-0.006, -1.401, 14.786]]);
const choirAnnex = roofed(rect(15.85, -6.96, 20.48, -3.89), [[-0.011, 0.626, 6.889]]);
const choirHighPart = roofed([
  [15.86, -5.39], [18.64, -5.68], [20.29, -3.92], [15.86, -3.91],
], [[-0.015, 0.032, 4.69]]);

function aislePier(x, side) {
  const edge = side === 1 ? 7.77 : 7.105;
  const shape = (wid, inner, outer) => {
    const y1 = side * inner;
    const y2 = side * outer;
    return rect(x - wid / 2, Math.min(y1, y2), x + wid / 2, Math.max(y1, y2));
  };
  const lower = shape(0.55, edge - 0.32, edge + 0.45);
  const mid = shape(0.55, edge - 0.38, edge + 0.28);
  const roof = shape(0.50, 5.52, 5.94);
  return union([
    taper(lower, lower, groundNap, 4.46),
    taper(lower, mid, 4.46, 5.08),
    taper(shape(0.55, 5.52, edge + 0.23), roof, 5.08, 8.13),
  ]);
}
const supports = [-11.99, -6.32, -0.81, 4.69, 10.21, 15.58].flatMap(x => [
  aislePier(x, 1), aislePier(x + 0.04, -1),
]);

const tx = -15.52;
const ty = 0.40;
const towerFoot = rect(-18.84, -3.14, -11.88, 3.87);
const towerTop = rect(-18.77, -3.08, -11.93, 3.79);
const tower = taper(towerFoot, towerTop, groundNap, 17.99);
const eaves = rect(-18.91, -3.22, -11.80, 3.93);
const towerCornice = union([
  taper(rect(-18.73, -3.05, -11.95, 3.77), eaves, 17.70, 18.06),
  taper(eaves, eaves, 18.06, 18.18),
]);
const octagon = (x, y, radius) => circle([x, y], radius, 8, Math.PI / 8);
const spireRing = r => octagon(tx, ty, r);
const spire = union([
  taper(eaves, spireRing(2.64), 18.18, 20.23),
  taper(spireRing(2.64), spireRing(0.68), 20.23, 31.72),
  taper(spireRing(0.68), spireRing(0.50), 31.72, 32.49),
  taper(spireRing(0.50), spireRing(0.51), 32.49, 33.25),
  taper(spireRing(0.51), spireRing(0.77), 33.25, 33.70),
  taper(spireRing(0.77), spireRing(0.62), 33.70, 34.58),
  taper(spireRing(0.62), spireRing(0.10), 34.58, 35.76),
]);

const sx = -15.29;
const sy = -3.99;
const stairBase = octagon(sx, sy, 1.33);
const stairTop = octagon(sx, sy, 1.27);
const stairCap = octagon(sx, sy, 1.39);
const stairTower = union([
  taper(stairBase, stairTop, groundNap, 11.74),
  taper(stairTop, stairCap, 11.60, 11.85),
  taper(stairCap, octagon(sx, sy, 0.11), 11.85, 14.88),
]);
const rearCrest = roofed(rect(14.95, -0.28, 15.87, 0.90), [
  [0, 0.83, 18.15], [0, -0.83, 18.68],
], nap(15.25));

const dormers = [-8.41, -0.47, 7.36].flatMap(x => [
  roofed(rect(x - 0.48, 2.92, x + 0.48, 4.16), [
    [0.54, -0.28, 14.92 - 0.54 * x], [-0.54, -0.28, 14.92 + 0.54 * x],
  ], nap(10.68)),
  roofed(rect(x - 0.48, -3.63, x + 0.48, -2.40), [
    [0.54, 0.27, 14.75 - 0.54 * x], [-0.54, 0.27, 14.75 + 0.54 * x],
  ], nap(10.88)),
]);

function niche([x, y], [nx, ny], width, sill, head, depth, crown) {
  const w = width / 2;
  const outline = [[-w, sill], [w, sill], [w, head - crown], [0.73 * w, head - 0.28 * crown],
    [0, head], [-0.73 * w, head - 0.28 * crown], [-w, head - crown]];
  const ring = (d, drop) => outline.map(([side, z]) => [
    x + nx * d - ny * side, y + ny * d + nx * side, nap(z === sill ? z : z - drop),
  ]);
  return hull([...ring(0.61, -0.73), ...ring(-depth, 1.50 * depth)]);
}

function roundNiche([x, y], [nx, ny], height, radius, depth, sides = 12) {
  const ring = (d, drop) => circle([0, height], radius, sides, Math.PI / 2).map(([v, z]) =>
    [x + nx * d - ny * v, y + ny * d + nx * v, nap(z - drop)]);
  return hull([...ring(0.50, -0.66), ...ring(-depth, 1.47 * depth)]);
}
const arcade = [-9.10, -3.55, 1.92, 7.47, 12.91];
const aisleWindows = [
  ...arcade.map(x => roundNiche([x, 7.77], [0, 1], 3.27, 0.81, 0.38)),
  ...arcade.slice(1).map(x => roundNiche([x, -7.11], [0, -1], 3.28, 0.80, 0.38)),
];
const clerestory = arcade.flatMap(x => [-0.92, 0, 0.92].flatMap(v => [
  niche([x + v, 5.76], [0, 1], 0.60, 6.47, 8.17, 0.32, 0.49),
  niche([x + v, -5.58], [0, -1], 0.60, 6.48, 8.18, 0.32, 0.48),
]));
const choirWindows = [
  ...[-1.40, 0.34, 2.02].map((y, i) =>
    niche([20.98, y], [1, 0], 0.80, 2.29, i === 1 ? 8.73 : 7.68, 0.42, 0.60)),
  roundNiche([18.48, 4.70], [0, 1], 5.19, 0.78, 0.34),
  roundNiche([18.69, -3.96], [0, -1], 5.23, 0.81, 0.35),
  niche([20.47, -5.45], [1, 0], 0.93, -0.43, 2.89, 0.38, 0.14),
  niche([-7.51, -7.88], [1, 0], 1.03, -0.38, 2.91, 0.36, 0.57),
  niche([15.85, 0.34], [1, 0], 0.61, 16.05, 17.87, 0.34, 0.31),
];

const towerFaces = [
  [[-18.79, ty], [-1, 0]], [[tx, -3.09], [0, -1]],
  [[-11.92, ty], [1, 0]], [[tx, 3.81], [0, 1]],
];
const shift = ([x, y], [nx, ny], delta) => [x - ny * delta, y + nx * delta];
const belfry = towerFaces.flatMap(([p, n], i) => [
  ...[-0.93, 0.93].map(v => niche(shift(p, n, v), n, 1.35, i === 2 ? 14.55 : 11.76, 16.09, 0.36, 0.82)),
  ...[-2.15, 0, 2.15].map(v => roundNiche(shift(p, n, v), n, 16.91, 0.43, 0.24)),
]);
const entry = [
  niche([-18.84, ty], [-1, 0], 2.65, -0.39, 5.15, 0.56, 1.39),
  roundNiche([-18.80, ty], [-1, 0], 9.65, 1.10, 0.31, 4),
  niche([sx, -5.22], [0, -1], 0.31, 8.35, 10.43, 0.27, 0.34),
  niche([sx, -5.22], [0, -1], 0.30, 4.83, 6.63, 0.26, 0.31),
  niche([sx, -5.22], [0, -1], 0.32, 0.36, 2.13, 0.26, 0.35),
];

// Vereenvoudigd muurvast reliëf van Pancratius met console en baldakijn.
const statueBase = rect(-19.09, -2.77, -18.38, -2.05);
const statueSmall = rect(-18.79, -2.70, -18.38, -2.13);
const statue = union([
  taper(statueSmall, statueBase, 3.93, 4.28),
  taper(statueBase, rect(-18.98, -2.70, -18.37, -2.12), 4.28, 6.09),
  taper(rect(-18.80, -2.64, -18.37, -2.19), statueBase, 6.01, 6.40),
  taper(statueBase, statueSmall, 6.40, 6.75),
]);

const church = union([nave, northAisle, southAisle, southPorch, choir, choirAnnex, choirHighPart,
  ...supports, tower, towerCornice, spire, stairTower, rearCrest, ...dormers, statue])
  .subtract(union([...aisleWindows, ...clerestory, ...choirWindows, ...belfry, ...entry]));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Pancratiuskerk (Amsterdam-Sloten)',
    origin, xAxis, groundOffsetMetres: -0.75,
    groundSamplePoints: [[-21, 0], [-20, 5], [-18, 10], [-13, 10], [-8, 10], [-2, 10], [4, 10], [10, 10], [17, 10],
      [23, 3], [23, -1], [22, -5], [16, -9], [6, -9], [-4, -10], [-10, -10], [-16, -9], [-21, -5]],
    replacesBuildings: ['NL.IMBAG.Pand.0363100012165936', 'NL.IMBAG.Pand.0363100012186706', 'NL.IMBAG.Pand.0363100012186705'],
    description: 'Sint-Pancratiuskerk te Sloten, basiliek van Jan Stuyt uit 1899–1901 met hoge lichtbeuk, ronde zijbeukvensters, lager koor en achtzijdige torenspits. Lokale +X-as wijst van de toren naar het koor.',
    realWorld: {
      naveRidgeMetresAboveNap: 16.59, choirRidgeMetresAboveNap: 14.36,
      stairSpireMetresAboveNap: 14.88, estimatedSpireMetresAboveNap: 35.76, referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012165936',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012186706',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012186705',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/526706',
      'https://slotenoudosdorp.nl/de-sint-pancratiuskerk-in-het-dorp-sloten/',
      'https://slotenoudosdorp.nl/toren-slotense-pancratiuskerk-prachtig-hersteld/',
      'https://commons.wikimedia.org/wiki/Category:Sint-Pancratiuskerk_(Sloten)',
    ],
  },
});
