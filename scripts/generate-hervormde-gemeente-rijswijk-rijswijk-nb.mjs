// Hervormde kerk aan Maasdijk 27 in Rijswijk (Noord-Brabant).
// De historische zaalkerk en de modernbouw delen één BAG-pand. De koperen
// tonkap is een uitgetrokken dwarsprofiel uit AHN-metingen, aangevuld uit foto's.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-gemeente-rijswijk-rijswijk-nb';
const origin = [130088, 423479];
const angle = 28.65 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.90;
const base = 0;
const nap = (z) => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 24.5);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

const hall = roofed([
  [-10.49, -11.13], [4.52, -11.12], [4.55, -10.67], [5.06, -10.66],
  [4.85, -4.74], [5.49, -2.80], [3.71, -1.99], [2.41, -2.46], [2.31, -1.40],
  [-7.87, -2.63], [-7.88, -2.87], [-10.44, -2.86],
], [[-0.006, 1.099, 22.871], [-0.004, -1.052, 7.723]]);

const towerBase = roofed([
  [-12.94, -4.10], [-12.89, -9.91], [-10.18, -9.91], [-10.10, -4.11],
], [[0.003, 0.007, 14.92]]);
const fronton = roofed(rect(-12.87, -9.35, -10.02, -4.63), [
  [0.015, 1.06, 25.75], [0.015, -1.05, 10.77], [0, 0, 18.02],
], nap(11.62));

const lowSide = roofed([
  [3.88, -2.26], [3.90, -6.75], [4.58, -10.65],
  [10.41, -10.68], [10.48, 1.02], [7.73, 1.37], [5.84, -2.81],
], [[-0.008, 0.006, 8.552]]);
const newWing = roofed([
  [-11.74, 8.10], [-11.63, 7.72], [-11.12, 7.86], [-8.67, -1.23],
  [-7.88, -1.26], [-7.89, -2.74], [0.82, -3.25], [2.48, -3.61],
  [3.72, -3.41], [5.65, -3.86], [6.16, -3.85], [8.52, 0.61],
  [12.32, 0.87], [8.78, 13.55],
], [[0.005, -0.001, 8.899]]);
const lowerService = roofed([
  [8.68, 13.10], [12.18, 0.93], [12.40, 0.90], [12.41, 6.91], [10.57, 6.89],
  [8.78, 13.55],
], [[0.015, 0, 4.842]]);

// Een reeks raakvlakken beschrijft de ronding van het tongewelf over X.
// De kap sluit bij negatieve Y aan op het historische zadeldak.
const vaultProfile = [
  [-8.10, 8.89], [-7.53, 10.13], [-7.02, 10.83], [-6.03, 11.78], [-5.01, 12.47],
  [-4.02, 12.77], [-3.02, 12.91], [-2.00, 12.84], [-1.00, 12.53], [0.00, 12.02],
  [0.98, 11.32], [1.73, 10.33], [2.50, 8.91],
];
const vaultPlanes = vaultProfile.slice(1).map(([x, roof], i) => {
  const [previousX, previousRoof] = vaultProfile[i];
  const slope = (roof - previousRoof) / (x - previousX);
  return [slope, -0.002, roof - slope * x];
});
const vault = roofed([
  [-8.10, -2.73], [-7.88, -4.36], [-3.25, -5.05], [0.78, -3.81],
  [2.50, -2.49], [2.52, 6.43], [-7.81, 6.75], [-7.99, -1.24],
], vaultPlanes);

const tx = -11.42;
const ty = -7.10;
function cap(low, high) {
  const ring = ([z, half]) => ring3(rect(tx - half, ty - half, tx + half, ty + half), nap(z));
  return hull([...ring(low), ...ring(high)]);
}
const bellcote = union([
  cap([15.73, 1.26], [18.06, 1.36]),
  cap([18.06, 1.36], [19.08, 1.28]),
  cap([19.08, 1.28], [21.37, 1.27]),
  cap([21.37, 1.27], [21.81, 1.52]),
  cap([21.81, 1.52], [22.56, 1.06]),
  cap([22.56, 1.06], [24.42, 0.19]),
]);

function niche([x, y], [nx, ny], width, foot, head, depth, crown = 0.68) {
  const half = width / 2;
  const outline = [[-half, foot], [half, foot], [half, head - crown],
    [half * 0.66, head - crown * 0.39], [0, head],
    [-half * 0.66, head - crown * 0.39], [-half, head - crown]];
  const rim = (distance, drop) => outline.map(([side, z]) => [
    x - ny * side + nx * distance, y + nx * side + ny * distance,
    nap(z - (z > foot ? drop : 0)),
  ]);
  return hull([...rim(0.52, -0.72), ...rim(-depth, 1.43 * depth)]);
}

const windows = [
  niche([-12.91, -7.11], [-1, 0], 1.86, 5.57, 9.40, 0.42, 1.00),
  niche([-12.92, -7.12], [-1, 0], 1.13, 11.42, 14.16, 0.34, 0.70),
  ...[-7.96, -4.42, -0.79, 2.82].map(x =>
    niche([x, -11.13], [0, -1], 1.28, 6.84, 10.24, 0.39)),
  ...[
    [[tx - 1.27, ty], [-1, 0]], [[tx + 1.27, ty], [1, 0]],
    [[tx, ty - 1.27], [0, -1]], [[tx, ty + 1.27], [0, 1]],
  ].map(([at, out]) => niche(at, out, 1.42, 18.64, 21.42, 0.37, 0.55)),
  niche([-2.77, 6.64], [0, 1], 5.68, 6.12, 10.76, 0.33, 0.09),
  ...[-8.72, -6.79, -4.82].map(x => niche([x, 0.266 * x + 11.23], [-0.257, 0.966],
    0.82, 2.77, 5.68, 0.34, 0.09)),
  niche([1.62, 11.67], [-0.257, 0.966], 5.98, 4.62, 7.66, 0.36, 0.10),
  niche([5.78, 12.78], [-0.257, 0.966], 2.15, 2.18, 4.85, 0.39, 0.11),
  ...[-6.72, -3.88, -1.07].map(y => niche([10.44, y], [1, 0], 0.86, 5.62, 7.39, 0.35, 0.11)),
];

const church = union([hall, towerBase, fronton, lowSide, newWing, lowerService, vault, bellcote])
  .subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Onondersteunde neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Hervormde Gemeente Rijswijk',
    origin, xAxis,
    groundOffsetMetres: -3.15,
    groundSamplePoints: [[-15, -8], [-15, -3], [-13, 0], [-13, 6], [-10, 11], [-3, 14], [5, 15], [11, 12], [15, 5], [14, -3], [13, -10], [2, -14], [-7, -14]],
    replacesBuildings: ['NL.IMBAG.Pand.0874100000009255'],
    description: 'Neoclassicistische zaalkerk op de Maasdijk in Rijswijk met voorgeveltoren en moderne kerkzaal onder een koperen tonkap. +X loopt langs de historische kerk naar het noordoosten.',
    realWorld: {
      hallRidgeMetresAboveNap: 15.17, bellcoteMetresAboveNap: 24.42,
      barrelVaultMetresAboveNap: 12.91, referenceGroundMetresAboveNap: 1.90,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0874100000009255',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://open.gemeentealtena.nl/fileadmin/Altena_bestanden/woo/Actief_openbare_informatie/Onderzoeken/Altena_KerkenPaspoort_klein.pdf#page=45',
      'https://www.hervormdrijswijknb.nl/wie-zijn-wij/kerkgebouw/meer-informatie',
      'https://duizer.nl/portfolio/hervormde-kerk-rijswijk/',
      'https://commons.wikimedia.org/wiki/File:Rijswijk_GM_Maasdijk_27_Hervormde_kerk_03062024.jpg',
    ],
  },
});
