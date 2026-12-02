// Hervormde kerk aan Kerkplein 2 in Uitwijk, rijksmonument 39623.
// Eenbeukig schip, driezijdig koor en massieve westtoren binnen één BAG-pand.
// BAG en AHN bepalen de kapvlakken en torenmaten; foto's bepalen het reliëf.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'protestantse-gemeente-uitwijk-waardhuizen';
const origin = [128847, 421918];
const angle = 8.48 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.68;
const base = 0;
const nap = (z) => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 27);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

const nave = roofed([
  [-7.88, -3.58], [-7.72, -4.60], [5.89, -4.61], [5.88, 4.50], [-7.82, 4.51], [-7.85, 3.40],
], [[-0.011, 1.376, 13.233], [-0.029, -1.327, 12.882]]);

const choir = roofed([
  [5.73, -3.94], [12.83, -3.88], [15.78, -2.27], [16.03, -1.92], [16.03, 1.46],
  [15.93, 1.91], [12.97, 3.73], [5.73, 3.73],
], [
  [-0.011, 1.376, 13.233], [-0.029, -1.327, 12.882], [-0.621, -1.094, 19.765],
  [-1.383, -0.030, 29.884], [-0.705, 1.085, 21.275],
]);

function taper(outlineLow, outlineHigh, low, high) {
  return hull([...ring3(outlineLow, nap(low)), ...ring3(outlineHigh, nap(high))]);
}

const towerFoot = rect(-13.60, -3.54, -7.76, 3.42);
const towerTop = rect(-13.51, -3.50, -7.80, 3.39);
const shaft = taper(towerFoot, towerTop, groundNap, 14.91);
const tx = -11.02;
const ty = -0.08;
const spireFoot = rect(-13.60, -3.57, -7.75, 3.46);
const octagonal = (r) => circle([tx, ty], r, 8, Math.PI / 8);
const spire = union([
  taper(towerTop, spireFoot, 14.61, 15.07),
  taper(spireFoot, octagonal(1.98), 15.07, 16.61),
  taper(octagonal(1.98), octagonal(1.12), 16.61, 20.48),
  taper(octagonal(1.12), octagonal(0.18), 20.48, 26.40),
]);
const towerDormer = roofed(rect(-13.12, -0.57, -11.53, 0.43), [
  [0, 1.04, 16.95], [0, -1.04, 16.80],
], nap(14.55));

const waterCourse = [5.28, 11.46].map(z => union([
  taper(towerTop, rect(-13.67, -3.61, -7.69, 3.52), z - 0.28, z + 0.03),
  taper(rect(-13.67, -3.61, -7.69, 3.52), towerTop, z + 0.03, z + 0.18),
]));

function support([x, y], [nx, ny], width, out, high) {
  const shape = (depth) => [[-0.21, -width / 2], [depth, -width / 2],
    [depth, width / 2], [-0.21, width / 2]].map(([u, v]) => [x + nx * u - ny * v, y + ny * u + nx * v]);
  return taper(shape(out), shape(out * 0.30), groundNap, high);
}
const buttresses = [
  support([12.59, -3.92], [0, -1], 0.57, 0.50, 7.48),
  support([12.71, 3.73], [0, 1], 0.57, 0.50, 7.34),
  support([15.89, -2.13], [0.83, -0.55], 0.54, 0.61, 7.32),
  support([15.98, 1.73], [0.83, 0.55], 0.56, 0.56, 7.23),
];

function niche([x, y], [nx, ny], width, foot, head, depth, crown = 0.66) {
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

function clockFace() {
  const rim = (distance, drop) => circle([-1.28, 13.18], 0.63, 12).map(([v, h]) => [
    -13.53 - distance, v, nap(h - drop),
  ]);
  return hull([...rim(0.54, -0.62), ...rim(-0.31, 0.46)]);
}

const windows = [
  niche([-13.58, -0.03], [-1, 0], 2.48, 1.88, 5.48, 0.44, 0.84),
  niche([-13.56, -0.05], [-1, 0], 1.00, 7.61, 9.05, 0.33, 0.48),
  clockFace(),
  ...[0.17, 0.95].map(y => niche([-13.53, y], [-1, 0], 0.58, 12.13, 14.02, 0.37, 0.42)),
  ...[-11.53, -10.62].flatMap(x => [
    niche([x, 3.40], [0, 1], 0.68, 12.20, 14.12, 0.35, 0.42),
    niche([x, -3.51], [0, -1], 0.68, 12.23, 14.08, 0.35, 0.42),
  ]),
  ...[-0.55, 0.42].map(y => niche([-7.79, y], [1, 0], 0.61, 12.18, 14.08, 0.34, 0.42)),
  niche([-10.94, 3.41], [0, 1], 0.62, 7.85, 8.96, 0.29, 0.39),
  niche([-10.96, -3.50], [0, -1], 0.64, 7.89, 8.95, 0.30, 0.40),
  niche([-13.12, -0.10], [-1, 0], 0.55, 15.32, 16.50, 0.28, 0.13),
  ...[-5.47, -1.42, 2.67].flatMap(x => [
    niche([x, 4.50], [0, 1], 1.29, 3.55, 6.43, 0.35, 0.81),
    niche([x, -4.60], [0, -1], 1.26, 3.62, 6.44, 0.35, 0.79),
  ]),
  niche([4.90, 4.50], [0, 1], 1.15, 2.13, 4.91, 0.41, 0.12),
  ...[8.41, 11.31].flatMap(x => [
    niche([x, 3.72], [0, 1], 1.30, 3.42, 7.01, 0.39, 0.98),
    niche([x, -3.94], [0, -1], 1.28, 3.47, 7.03, 0.39, 0.98),
  ]),
  niche([16.03, -0.21], [1, 0], 1.25, 3.61, 7.04, 0.28, 0.89),
  niche([14.48, 2.82], [0.526, 0.850], 1.24, 3.49, 6.93, 0.38, 0.90),
  niche([14.42, -3.01], [0.474, -0.880], 1.23, 3.47, 6.89, 0.38, 0.88),
];

const church = union([nave, choir, shaft, spire, towerDormer, ...waterCourse, ...buttresses])
  .subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Onondersteunde neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Protestantse gemeente Uitwijk-Waardhuizen',
    origin, xAxis,
    groundOffsetMetres: -0.27,
    groundSamplePoints: [[-17, 0], [-15, -6], [-9, -7], [5, -7], [12, -7], [18, -4], [18, 6], [12, 7], [4, 7], [-3, 7], [-10, 7], [-15, 5]],
    replacesBuildings: ['NL.IMBAG.Pand.0874100000001660'],
    description: 'Middeleeuwse kerk op het Kerkplein in Uitwijk met zware westtoren, ingesnoerde spits en driezijdig gesloten koor. +X loopt van de westtoren naar het koor.',
    realWorld: {
      naveRidgeMetresAboveNap: 13.20, westSpireMetresAboveNap: 26.40, referenceGroundMetresAboveNap: 1.68,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0874100000001660',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/39623',
      'https://www.uw-kerk.nl/onze-kerk/uitwijk.html',
      'https://open.gemeentealtena.nl/fileadmin/Altena_bestanden/woo/Actief_openbare_informatie/Onderzoeken/Altena_KerkenPaspoort_klein.pdf#page=53',
      'https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk,_Uitwijk',
    ],
  },
});
