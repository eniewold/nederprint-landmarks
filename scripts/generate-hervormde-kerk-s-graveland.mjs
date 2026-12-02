// Hervormde kerk aan Noordereinde 14 in 's-Graveland, rijksmonument 17359.
// Kruisvormige zaal onder vier schildarmen met vierkante daklantaarn.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-s-graveland';
const origin = [136902, 472661];
const angle = Math.atan2(0.03025, 1);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.98;
const base = 0;
const nap = z => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 25);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, nap(low)), ...ring3(upper, nap(high))]);
}

// De twee doorgaande kappen snijden elkaar in de kilgoten van de viering.
const longPlan = [[-9.01, -3.49], [3.53, -3.49], [7.71, -3.37], [7.71, 4.85], [-9.01, 4.94]];
const crossPlan = [[-4.87, -7.54], [3.50, -7.54], [3.29, 8.77], [-4.95, 8.77]];
const longRoof = roofed(longPlan, [
  [1.020, -0.02, 20.25], [-1.0, -0.01, 18.64], [0.005, -1.141, 16.429], [0.003, 1.135, 14.812],
]);
const crossRoof = roofed(crossPlan, [
  [1.14, 0.002, 16.463], [-1.119, -0.003, 14.788], [0, -1.118, 20.978], [0, 1.076, 19.104],
]);

// Het bakstenen westportaal draagt een ondiep driehoekig fronton.
const westVestibule = roofed(rect(-10.22, -2.626, -8.88, 3.771), [
  [0, 0.504, 9.593], [0, -0.504, 10.170],
]);
const eastAnnex = roofed(rect(3.21, 4.82, 15.79, 10.98), [
  [0.003, 1.224, -0.48], [-0.002, -1.214, 18.74],
]);
const southLeanTo = roofed(rect(3.48, -5.71, 6.55, -3.28), [
  [0, 0.503, 6.80],
]);

function ledge(lower, upper, low, high) {
  return union([
    taper(lower, upper, low, high - 0.07),
    taper(upper, lower, high - 0.07, high),
  ]);
}
const longCornice = ledge(longPlan, [
  [-9.13, -3.60], [3.53, -3.61], [7.83, -3.49], [7.83, 4.97], [-9.13, 5.06],
], 10.32, 10.60);
const crossCornice = ledge(crossPlan, [
  [-4.99, -7.66], [3.62, -7.66], [3.41, 8.89], [-5.07, 8.89],
], 10.37, 10.65);
const vestibuleCourse = ledge(rect(-10.22, -2.626, -8.90, 3.77),
  rect(-10.34, -2.75, -8.90, 3.89), 8.10, 8.38);

function pilaster([x, y], widthX, widthY, top) {
  const shape = (wx, wy) => rect(x - wx / 2, y - wy / 2, x + wx / 2, y + wy / 2);
  return union([
    taper(shape(widthX, widthY), shape(widthX, widthY), groundNap, top - 0.40),
    taper(shape(widthX, widthY), shape(widthX * 0.76, widthY * 0.76), top - 0.40, top),
  ]);
}
const cornerPiers = [
  ...[[-8.81, -3.43], [-8.84, 4.86], [7.53, -3.31], [7.54, 4.79]]
    .map(p => pilaster(p, 0.56, 0.47, 10.55)),
  ...[[-4.79, -7.42], [3.43, -7.42], [-4.88, 8.67], [3.22, 8.65]]
    .map(p => pilaster(p, 0.48, 0.57, 10.60)),
];

// Houten vierkante lantaarn op de viering, in de leien gesloten piramidekap.
const tx = -0.79;
const ty = 0.74;
const lanternPlan = rect(-1.96, -0.46, 0.39, 1.96);
const lanternTop = rect(-1.93, -0.43, 0.36, 1.93);
const lantern = taper(lanternPlan, lanternTop, 13.78, 20.93);
const lanternEaves = rect(-2.16, -0.67, 0.58, 2.15);
const square = r => rect(tx - r, ty - r, tx + r, ty + r);
const cap = union([
  taper(lanternTop, lanternEaves, 20.65, 20.99),
  taper(lanternEaves, square(0.88), 20.99, 21.22),
  taper(square(0.88), square(0.46), 21.22, 21.77),
  taper(square(0.46), square(0.09), 21.77, 22.98),
]);
const lanternPilasters = [[-1.89, -0.37], [-1.89, 1.87], [0.31, -0.37], [0.31, 1.87]]
  .map(([x, y]) => taper(rect(x - 0.16, y - 0.16, x + 0.16, y + 0.16),
    rect(x - 0.13, y - 0.13, x + 0.13, y + 0.13), 13.78, 20.84));

function niche([x, y], [nx, ny], width, sill, head, depth, crown) {
  const w = width / 2;
  const outline = [[-w, sill], [w, sill], [w, head - crown], [0.72 * w, head - 0.25 * crown],
    [0, head], [-0.72 * w, head - 0.25 * crown], [-w, head - crown]];
  const ring = (d, drop) => outline.map(([side, z]) => [
    x + nx * d - ny * side, y + ny * d + nx * side, nap(z === sill ? z : z - drop),
  ]);
  return hull([...ring(0.62, -0.76), ...ring(-depth, 1.54 * depth)]);
}

function roundNiche([x, y], [nx, ny], height, radius, depth) {
  const ring = (d, drop) => circle([0, height], radius, 12).map(([v, h]) =>
    [x + nx * d - ny * v, y + ny * d + nx * v, nap(h - drop)]);
  return hull([...ring(0.54, -0.76), ...ring(-depth, 1.52 * depth)]);
}
const westFront = [
  niche([-10.22, 0.57], [-1, 0], 1.36, 1.08, 4.31, 0.40, 0.61),
  ...[-1.40, 2.54].map(y => niche([-10.22, y], [-1, 0], 1.34, 4.20, 7.30, 0.29, 0.52)),
  niche([-10.22, 0.57], [-1, 0], 1.35, 5.84, 7.25, 0.24, 0.10),
  roundNiche([-10.22, 0.57], [-1, 0], 8.97, 0.36, 0.24),
  ...[-6.02, 6.55].flatMap(y => [
    roundNiche([y < 0 ? -4.87 : -4.94, y], [-1, 0], 7.15, 0.55, 0.32),
    niche([y < 0 ? -4.87 : -4.94, y], [-1, 0], 0.78, 3.29, 4.37, 0.30, 0.14),
  ]),
];
const wingOpenings = [
  ...[-2.90, 1.56].flatMap(x => [
    niche([x, -7.54], [0, -1], 1.48, 3.05, 8.22, 0.34, 0.65),
    niche([x, 8.77], [0, 1], 1.50, 3.22, 8.09, 0.33, 0.63),
  ]),
  ...[-1.37, 2.69].map(y => niche([7.71, y], [1, 0], 1.48, 3.12, 8.19, 0.36, 0.65)),
  niche([7.71, 0.65], [1, 0], 0.92, 1.10, 3.42, 0.34, 0.45),
  niche([6.55, -4.54], [1, 0], 0.92, 1.10, 3.60, 0.31, 0.15),
];
const annexOpenings = [
  ...[6.28, 8.65, 11.15, 13.63].map(x =>
    niche([x, 10.98], [0, 1], 1.05, 2.12, 4.37, 0.31, 0.22)),
  niche([15.79, 7.72], [1, 0], 1.13, 1.12, 3.78, 0.35, 0.21),
  niche([15.79, 7.86], [1, 0], 1.03, 5.22, 6.44, 0.30, 0.18),
];
const belfryOpenings = [
  niche([-1.94, ty], [-1, 0], 0.89, 16.39, 19.48, 0.37, 0.50),
  niche([0.38, ty], [1, 0], 0.84, 16.43, 19.38, 0.35, 0.46),
  niche([tx, -0.44], [0, -1], 0.89, 16.40, 19.49, 0.38, 0.49),
  niche([tx, 1.94], [0, 1], 0.86, 16.42, 19.46, 0.35, 0.47),
  niche([-1.94, ty], [-1, 0], 0.73, 19.65, 20.38, 0.23, 0.12),
];

const church = union([longRoof, crossRoof, westVestibule, eastAnnex, southLeanTo,
  longCornice, crossCornice, vestibuleCourse, ...cornerPiers, lantern, cap, ...lanternPilasters])
  .subtract(union([...westFront, ...wingOpenings, ...annexOpenings, ...belfryOpenings]));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: "Hervormde Kerk ('s-Graveland)",
    origin, xAxis, groundOffsetMetres: -0.20,
    groundSamplePoints: [[-12, 0], [-11, 6], [-7, 10], [-1, 11], [3, 12], [8, 13], [16, 13], [18, 9],
      [14, 3], [10, -1], [10, -5], [7, -8], [1, -9], [-5, -9], [-8, -5], [-12, -4]],
    replacesBuildings: ['NL.IMBAG.Pand.1696100000004256'],
    description: 'Kruiskerk van Daniël Stalpaert uit 1657–1658, met vier schildarmen, een vierkante daklantaarn en een klassiek westfronton aan Noordereinde. +X loopt van het portaal naar de achterkant.',
    realWorld: {
      crossRidgeMetresAboveNap: 15.63, annexRidgeMetresAboveNap: 9.17,
      lanternRoofMetresAboveNap: 22.98, referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1696100000004256',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/17359',
      'https://www.hervormdegemeentesgraveland.nl/gebouw/',
      'https://dudokarchitectuurcentrum.nl/onderdeel/de-hervormde-kerk-1658-daniel-stalpaert/',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_\'s-Graveland',
    ],
  },
});
