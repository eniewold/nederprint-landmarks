// Klooster Heilige Profeet Elias, Nimrod 15 in Sint Hubert.
// De boerderij heeft een lang zadeldak, twee dakkapellen en een schoorsteen.
// De voorgevel volgt de kloosterfoto en de opname van Jan Nabuurs bij BHIC.
import { downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'klooster-heilige-profeet-elias-sint-hubert';
const origin = [183838, 409913];
const angle = 51.94 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 11.81;
const base = 0;
const nap = (z) => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 9.0);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

const farmhouse = roofed([
  [-13.30, -4.20], [13.13, -4.20], [13.11, 5.84],
  [-4.12, 5.86], [-4.06, 3.35], [-13.33, 3.34],
], [[-0.005, -0.756, 18.401], [-0.002, 0.811, 19.065]]);

const streetDormer = roofed(rect(-9.43, -3.09, -4.34, -1.12), [
  [-0.005, 0.125, 17.80],
], nap(16.08));
const gardenDormer = roofed(rect(-7.74, 1.03, -4.75, 3.29), [
  [-0.006, -0.099, 17.79],
], nap(15.27));
const chimney = roofed(rect(-3.59, -0.77, -2.63, 0.19), [[0, 0, 19.71]], nap(18.14));

const skylights = [[1.82, -2.36], [6.43, -2.67]].map(([x, y]) =>
  roofed(rect(x - 0.47, y - 0.43, x + 0.47, y + 0.43), [
    [-0.002, 0.811, 19.20],
  ], nap(16.10)));

function niche([x, y], [nx, ny], width, foot, head, depth, crown = 0.06) {
  const half = width / 2;
  const outline = [[-half, foot], [half, foot], [half, head - crown],
    [half * 0.66, head - crown * 0.39], [0, head],
    [-half * 0.66, head - crown * 0.39], [-half, head - crown]];
  const rim = (distance, drop) => outline.map(([side, z]) => [
    x - ny * side + nx * distance, y + nx * side + ny * distance,
    nap(z - (z > foot ? drop : 0)),
  ]);
  return hull([...rim(0.52, -0.70), ...rim(-depth, 1.42 * depth)]);
}

const relief = [
  niche([-10.63, -4.20], [0, -1], 2.34, 12.62, 14.94, 0.39, 0.08),
  niche([-6.82, -4.20], [0, -1], 1.30, 11.83, 14.36, 0.38, 0.09),
  niche([-2.93, -4.20], [0, -1], 2.36, 12.58, 14.95, 0.39, 0.08),
  ...[2.62, 5.61].map(x => niche([x, -4.20], [0, -1], 0.94, 12.60, 13.79, 0.36, 0.35)),
  niche([9.07, -4.20], [0, -1], 1.64, 11.85, 14.56, 0.43, 0.14),
  niche([11.83, -4.20], [0, -1], 1.68, 11.85, 14.55, 0.42, 0.13),
  ...[-8.75, -7.80, -6.86, -5.91, -4.97].map(x =>
    niche([x, -3.09], [0, -1], 0.72, 16.57, 17.38, 0.30)),
  ...[-7.03, -5.73].map(x => niche([x, 3.29], [0, 1], 0.87, 16.33, 17.38, 0.30)),
  niche([-4.12, 4.52], [-1, 0], 1.16, 11.84, 14.19, 0.34),
  ...[1.87, 7.72].map(x => niche([x, 5.85], [0, 1], 1.76, 12.26, 13.42, 0.33)),
];

const corpus = union([farmhouse, streetDormer, gardenDormer, chimney, ...skylights]);
const church = corpus.subtract(union(relief));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Onondersteunde neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Klooster Heilige Profeet Elias',
    origin, xAxis,
    groundOffsetMetres: -0.16,
    groundSamplePoints: [[-15, 0], [-13, -7], [-8, -7], [0, -7], [8, -7], [15, -4], [15, 1], [15, 8], [-6, 7], [-12, 6]],
    replacesBuildings: ['NL.IMBAG.Pand.0815100000001130'],
    description: 'Voormalige langgevelboerderij aan de Nimrod in Sint Hubert, sinds 1972 klooster en orthodoxe kerk. +X loopt langs de nok naar het noordoosten.',
    realWorld: {
      farmRidgeMetresAboveNap: 18.74, chimneyMetresAboveNap: 19.71, referenceGroundMetresAboveNap: 11.81,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0815100000001130',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.eliasklooster.nl/home/over-ons/',
      'https://www.eliasklooster.nl/home/kloosterfeest-2026/',
      'https://www.bhic.nl/ontdekken/verhalen/klooster-van-de-h-profeet-elias-in-sint-hubert',
      'https://www.bhic.nl/media/klooster_st-hubert_elias_nabuurs.jpg',
      'https://www.eliasklooster.nl/home/50-jaar-klooster-heilige-profeet-elias/',
    ],
  },
});
