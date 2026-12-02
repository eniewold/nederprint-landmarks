// Dorpskerk aan Dorpsstraat 36 in Amstelveen, gemeentelijk monument.
// Eenbeukig schip uit 1866, dwarsschip, lager koor en de huidige westtoren.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'dorpskerk-amstelveen';
const origin = [118168, 479525];
const angle = Math.atan2(-0.098, 1);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -0.12;
const base = 0;
const nap = z => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 30);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, nap(low)), ...ring3(upper, nap(high))]);
}

// Hoofd- en dwarskap komen op de viering in twee kilgotenparen samen.
const nave = roofed([
  [-14.27, -4.30], [0.26, -4.31], [0.38, -4.73], [10.70, -4.67],
  [10.70, 6.29], [0.35, 6.28], [0.30, 5.73], [-14.27, 5.73],
], [[0.003, 0.846, 12.218], [0.003, -0.846, 13.553]]);
const transept = roofed([
  [0.28, -9.34], [10.43, -9.32], [10.28, 10.85], [0.28, 10.83],
], [[0.832, 0.001, 8.407], [-0.838, -0.001, 17.437]]);

const choir = roofed([
  [10.35, -4.99], [13.93, -4.95], [13.90, -2.40],
  [15.94, -0.59], [15.91, 2.22], [13.88, 4.17], [13.86, 6.70], [10.22, 6.66],
], [[-0.218, 0.700, 9.99], [-0.109, -0.756, 9.89], [-0.769, 0.005, 17.44]]);

const northEntry = roofed([
  [3.39, 10.60], [7.17, 10.60], [7.15, 11.53], [6.40, 11.59],
  [6.34, 11.23], [4.21, 11.22], [4.15, 11.59], [3.39, 11.55],
], [[0, -1.087, 17.31]]);
const southEntry = roofed([
  [3.46, -10.04], [4.21, -10.04], [4.22, -9.16],
  [6.45, -9.16], [6.47, -10.00], [7.26, -9.99], [7.28, -9.11], [3.46, -9.13],
], [[0, 1.03, 14.49]]);

function buttress([x, y], [nx, ny], width, out, high) {
  const shape = (w, d) => [[-0.35, -w / 2], [d, -w / 2], [d, w / 2], [-0.35, w / 2]]
    .map(([u, v]) => [x + nx * u - ny * v, y + ny * u + nx * v]);
  const foot = shape(width, out);
  const mid = shape(width, 0.71 * out);
  return union([
    taper(foot, foot, groundNap, high - 1.43),
    taper(foot, mid, high - 1.43, high - 0.94),
    taper(mid, shape(width * 0.94, 0.21 * out), high - 0.94, high),
  ]);
}
const supports = [
  ...[-13.85, -9.03, -4.19].map(x => buttress([x, 5.72], [0, 1], 0.80, 0.90, 8.23)),
  ...[-13.79, -8.97, -4.16].map(x => buttress([x, -4.29], [0, -1], 0.79, 0.89, 8.19)),
  buttress([-14.14, 5.17], [-1, 0], 0.77, 0.43, 9.22),
  buttress([-14.13, -3.92], [-1, 0], 0.76, 0.41, 9.38),
];

// De bakstenen westtoren heeft vlakke gevels, twee galmgleuven per zijde en een tentkap.
const tx = -15.58;
const ty = 0.78;
const towerFoot = rect(-17.10, -1.11, -14.17, 2.69);
const towerTop = rect(-17.02, -1.07, -14.05, 2.65);
const tower = taper(towerFoot, towerTop, groundNap, 20.86);
const towerButtresses = [
  buttress([-16.91, -0.97], [-0.69, -0.724], 0.78, 1.02, 9.77),
  buttress([-16.92, 2.55], [-0.70, 0.714], 0.79, 1.04, 9.81),
];
const clockBelt = rect(-17.09, -1.10, -13.99, 2.70);
const clockCornice = rect(-17.19, -1.23, -13.88, 2.81);
const clockCollar = union([
  taper(rect(-17.00, -1.05, -14.08, 2.63), clockCornice, 20.54, 20.84),
  taper(clockCornice, clockBelt, 20.84, 21.02),
  taper(clockBelt, clockBelt, 21.02, 22.20),
]);
const eaves = rect(-17.14, -1.17, -13.93, 2.74);
const towerCap = union([
  taper(clockBelt, eaves, 22.03, 22.24),
  taper(eaves, rect(tx - 0.10, ty - 0.10, tx + 0.10, ty + 0.10), 22.24, 27.35),
]);

function niche([x, y], [nx, ny], width, sill, head, depth, crown) {
  const w = width / 2;
  const outline = [[-w, sill], [w, sill], [w, head - crown], [0.73 * w, head - 0.27 * crown],
    [0, head], [-0.73 * w, head - 0.27 * crown], [-w, head - crown]];
  const ring = (d, drop) => outline.map(([side, z]) => [
    x + nx * d - ny * side, y + ny * d + nx * side, nap(z === sill ? z : z - drop),
  ]);
  return hull([...ring(0.61, -0.73), ...ring(-depth, 1.50 * depth)]);
}

const naveWindows = [-11.50, -6.64, -1.82].flatMap(x => [
  niche([x, -4.30], [0, -1], 1.43, 3.08, 7.64, 0.40, 0.83),
  niche([x, 5.73], [0, 1], 1.45, 3.10, 7.66, 0.40, 0.79),
]);
const transeptWindows = [
  niche([5.31, 10.85], [0, 1], 2.28, 5.02, 9.96, 0.42, 0.93),
  niche([5.31, -9.32], [0, -1], 2.26, 4.89, 9.92, 0.42, 0.92),
  niche([5.27, 11.22], [0, 1], 1.59, 0.60, 3.61, 0.43, 0.22),
  niche([5.34, -9.16], [0, -1], 1.53, 0.54, 3.67, 0.41, 0.24),
  niche([0.28, 8.45], [-1, 0], 1.51, 2.96, 7.43, 0.35, 0.67),
  niche([0.28, -6.91], [-1, 0], 1.53, 3.02, 7.45, 0.36, 0.68),
  niche([10.28, 8.75], [1, 0], 1.30, 2.76, 7.35, 0.33, 0.67),
  niche([10.40, -7.37], [1, 0], 1.31, 2.88, 7.22, 0.33, 0.68),
];
const choirWindows = [
  niche([15.92, 0.82], [1, 0], 1.18, 2.43, 4.72, 0.31, 0.41),
  niche([14.84, -1.52], [0.665, -0.747], 1.21, 2.36, 4.67, 0.32, 0.48),
  niche([14.84, 3.23], [0.690, 0.724], 1.21, 2.36, 4.69, 0.33, 0.48),
  niche([12.33, 6.67], [0, 1], 1.15, 1.31, 2.91, 0.31, 0.12),
  niche([12.35, -4.97], [0, -1], 1.09, 1.34, 2.95, 0.31, 0.12),
];

function clock([x, y], [nx, ny]) {
  const rim = (d, drop) => circle([0, 21.54], 0.58, 12).map(([v, z]) =>
    [x + nx * d - ny * v, y + ny * d + nx * v, nap(z - drop)]);
  return hull([...rim(0.54, -0.58), ...rim(-0.26, 0.43)]);
}
const towerFaces = [
  [[-17.02, ty], [-1, 0]], [[tx, -1.07], [0, -1]], [[-14.05, ty], [1, 0]], [[tx, 2.65], [0, 1]],
];
const belfry = towerFaces.flatMap(([[x, y], n]) => [-0.41, 0.41].map(v =>
  niche([x - n[1] * v, y + n[0] * v], n, 0.61, 15.92, 20.29, 0.39, 0.15)));
const clocks = [
  clock([-17.09, ty], [-1, 0]), clock([tx, -1.10], [0, -1]),
  clock([-13.99, ty], [1, 0]), clock([tx, 2.70], [0, 1]),
];
const towerEntries = [
  niche([-17.10, ty], [-1, 0], 2.25, 0.59, 4.69, 0.49, 0.97),
  niche([tx, -1.10], [0, -1], 0.53, 5.92, 7.80, 0.25, 0.30),
  niche([tx, 2.67], [0, 1], 0.54, 9.80, 11.35, 0.28, 0.29),
];

const church = union([nave, choir, transept, northEntry, southEntry, ...supports,
  tower, ...towerButtresses, clockCollar, towerCap])
  .subtract(union([...naveWindows, ...transeptWindows, ...choirWindows, ...belfry, ...clocks, ...towerEntries]));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Dorpskerk (Amstelveen)',
    origin, xAxis, groundOffsetMetres: -0.31,
    groundSamplePoints: [[-20, 1], [-18, 6], [-16, 8], [-11, 8], [-6, 8], [-2, 8], [-2, 11], [3, 13], [9, 13],
      [14, 9], [17, 5], [18, 1], [17, -3], [14, -7], [10, -12], [5, -12], [0, -11], [-3, -8], [-8, -7], [-13, -7]],
    replacesBuildings: ['NL.IMBAG.Pand.0362100001056666'],
    description: 'Dorpskerk aan Dorpsstraat 36. Eenbeukig schip, dwarskap, lager driezijdig koor en aangebouwde ongelede westtoren met steile leien tentkap. De lokale +X-as wijst van de toren naar het koor.',
    realWorld: {
      naveRidgeMetresAboveNap: 12.92, transeptRidgeMetresAboveNap: 12.88,
      towerRoofMetresAboveNap: 27.35, referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0362100001056666',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://amstelveen.bestuurlijkeinformatie.nl/Document/View/eeca060e-a4fb-4706-8fab-73abf781e70d#page=5',
      'https://www.urbanusparochienes.nl/pdf/Kerkenvisie-Amstelveen.pdf#page=41',
      'https://www.amstelveenweb.com/fotodisp&fotodisp=4104',
      'https://commons.wikimedia.org/wiki/File:Dorpskerk_Nieuwer_Amstel.JPG',
    ],
  },
});
