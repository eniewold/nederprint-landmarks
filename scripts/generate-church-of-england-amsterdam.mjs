// Christ Church aan Groenburgwal 42 in Amsterdam, rijksmonument 1269.
// De neogotische grachtgevel staat voor twee geschakelde kappen en lage dakvelden.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'church-of-england-amsterdam';
const origin = [121658, 486861];
const angle = Math.atan2(0.482, -0.876);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.45;
const base = 0;
const nap = z => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 19);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, nap(low)), ...ring3(upper, nap(high))]);
}

const hall = roofed([
  [-3.47, -3.27], [0.85, -3.27], [16.70, -3.32], [16.76, 3.94], [-2.27, 3.79], [-3.47, 3.83],
], [[0.008, 1.580, 14.664], [0.006, -1.649, 15.137]]);

const front = y => -10.425 + 0.031 * y;
const streetFoot = [
  [front(-3.25), -3.25], [-3.48, -3.27], [-2.25, -2.13], [-2.27, 3.76],
  [-2.30, 7.72], [front(7.81), 7.81],
];
const frontDeck = roofed(streetFoot, [[0, 0.012, 8.04]]);
const frontRoof = roofed([
  [front(-2.20), -2.20], [-3.47, -2.19], [-2.22, 1.96], [-2.26, 6.09], [front(6.11), 6.11],
], [[0.037, 1.271, 11.042], [-0.030, -1.299, 15.859]]);
const shortRoofReturn = roofed(rect(-3.46, 6.04, -2.29, 7.72), [[-0.058, 0.076, 8.60]]);
const northDormer = roofed([
  [10.22, 3.86], [10.73, 2.67], [10.93, 2.67], [12.26, 3.10], [12.06, 3.89],
], [[0.008, -0.080, 10.99]], nap(7.5));

// Grachtgevel met vier gelede penanten en smalle, veelhoekige pinakels.
const gable = roofed([
  [front(-3.23) - 0.04, -3.23], [front(-3.23) + 0.55, -3.23],
  [front(7.76) + 0.55, 7.76], [front(7.76) - 0.04, 7.76],
], [[0, 1.215, 10.958], [0, -1.238, 16.357]]);
const facadePlinth = taper([
  [front(-3.25), -3.25], [front(-3.25) + 0.30, -3.25],
  [front(7.79) + 0.30, 7.79], [front(7.79), 7.79],
], [
  [front(-3.25) - 0.07, -3.25], [front(-3.25) + 0.27, -3.25],
  [front(7.79) + 0.27, 7.79], [front(7.79) - 0.07, 7.79],
], groundNap, 1.59);

function pinnacle(x, y, shoulder, top) {
  const ring = radius => circle([x, y], radius, 8, Math.PI / 8);
  const shaft = ring(0.48);
  const cornice = ring(0.53);
  const strips = [4.23, ...(shoulder > 10 ? [8.14] : [])].map(z => union([
    taper(shaft, cornice, z - 0.14, z),
    taper(cornice, shaft, z, z + 0.16),
  ]));
  return union([
    taper(shaft, shaft, groundNap, shoulder - 0.13),
    taper(shaft, cornice, shoulder - 0.30, shoulder),
    taper(cornice, ring(0.40), shoulder, shoulder + 0.39),
    taper(ring(0.40), ring(0.11), shoulder + 0.39, top),
    ...strips,
  ]);
}
const pinnacles = [
  pinnacle(-10.34, -2.87, 8.09, 11.10),
  pinnacle(-10.23, 0.34, 12.02, 15.24),
  pinnacle(-10.11, 4.22, 11.94, 15.13),
  pinnacle(-10.00, 7.38, 8.03, 11.08),
];
const gableCrest = taper(
  rect(-10.35, 1.93, -9.93, 2.60),
  rect(-10.29, 2.14, -10.08, 2.37),
  13.02, 14.36,
);

const gardenWallY = x => 3.80 + 0.0083 * x;
const gardenPiers = [4.23, 9.51].map(x => {
  const shape = (width, projection) => rect(x - width / 2, gardenWallY(x) - 0.29,
    x + width / 2, gardenWallY(x) + projection);
  const pierBase = shape(0.94, 0.32);
  const pierTop = shape(0.82, 0.18);
  return union([
    taper(pierBase, pierBase, groundNap, 3.62),
    taper(pierBase, pierTop, 3.62, 3.86),
    taper(pierTop, pierTop, 3.86, 7.42),
    taper(pierTop, shape(0.76, 0.04), 7.42, 7.78),
  ]);
});

function opening(width, sill, head, depth, crown, project) {
  const w = width / 2;
  const outline = [[-w, sill], [w, sill], [w, head - crown], [0.68 * w, head - 0.31 * crown],
    [0, head], [-0.68 * w, head - 0.31 * crown], [-w, head - crown]];
  const ring = (d, drop) => outline.map(([side, z]) => [
    ...project(side, d), nap(z === sill ? z : z - drop),
  ]);
  return hull([...ring(0.64, -0.86), ...ring(-depth, 1.50 * depth)]);
}
const pointedNiche = (y, width, sill, head, depth, crown) =>
  opening(width, sill, head, depth, crown, (side, d) => [front(y + side) - d, y + side]);
const gardenOpenings = [1.71, 6.90, 12.26].map(x =>
  opening(1.42, 2.98, 7.04, 0.36, 0.76, (side, d) => [x + side, gardenWallY(x + side) + d]));

const facadeOpenings = [
  pointedNiche(2.12, 1.66, 0.35, 4.41, 0.91, 1.00),
  pointedNiche(2.14, 2.29, 6.02, 11.98, 0.42, 1.43),
  pointedNiche(-1.28, 1.58, 2.66, 7.74, 0.38, 1.03),
  pointedNiche(5.68, 1.55, 2.65, 7.68, 0.39, 1.02),
  pointedNiche(2.13, 1.92, 4.89, 5.45, 0.19, 0.08),
];

const church = union([hall, frontDeck, frontRoof, shortRoofReturn, northDormer, gable,
  facadePlinth, gableCrest, ...pinnacles, ...gardenPiers]).subtract(union([...facadeOpenings, ...gardenOpenings]));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Church of England (Christ Church, Amsterdam)',
    origin, xAxis, groundOffsetMetres: -0.25,
    groundSamplePoints: [[-12, -4], [-12, 2], [-12, 6], [-12, 8], [-12, 10], [-13, -3], [-13, 1], [-13, 7],
      [-1, 5], [3, 5], [7, 5], [12, 5], [18, 1], [18, 5], [19, -1]],
    replacesBuildings: ['NL.IMBAG.Pand.0363100012171165'],
    description: 'Christ Church, Groenburgwal 42. Neogotische grachtgevel met vier pinakels, drie spitsboogvensters en verdiept portaal, gevolgd door gekoppelde hellende kappen. Lokale +X-as wijst van de gracht naar het binnenhof.',
    realWorld: {
      hallRidgeMetresAboveNap: 15.05, frontRidgeMetresAboveNap: 13.40,
      estimatedPinnacleMetresAboveNap: 15.24, referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012171165',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/1269',
      'https://kennis.cultureelerfgoed.nl/index.php/Monumenten/1269',
      'https://stadsherstel.nl/monumenten/groenburgwal-42-christchurch/',
      'https://commons.wikimedia.org/wiki/Category:English_Episcopal_Church_(Amsterdam)',
    ],
  },
});
