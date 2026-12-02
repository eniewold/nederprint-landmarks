// Gerardus Majellakerk aan Wassenaerlaan 34 in Tilburg, Jos en Pierre Cuypers jr.
// De driebeukige kerk, klokkentoren en aangebouwde pastorie delen één BAG-pand.
// Dakvlakken en dakkapellen volgen AHN en 3DBAG; gevelwerk volgt schuine foto's.
import { circle, downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gerardus-majellakerk-tilburg';
const origin = [133649, 395634];
const angle = -1.24 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 13.65;
const base = 0;
const nap = (z) => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 21.3);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

const nave = roofed(rect(-16.40, -10.02, 20.86, 10.63), [
  [0, 0.890, 30.632], [-0.002, -0.885, 33.797],
]);
const northAisle = roofed([
  [-16.18, 10.13], [22.17, 10.16], [21.54, 13.23], [6.88, 13.24], [6.88, 14.24],
  [3.15, 14.24], [3.14, 13.25], [-5.14, 13.25], [-5.14, 14.25], [-8.86, 14.26],
  [-8.86, 13.26], [-16.18, 13.27],
], [[-0.001, -0.586, 27.012]]);
const southAisle = roofed(rect(-16.27, -10.25, 21.47, -6.79), [[0, 0.569, 24.805]]);
const southSideRooms = roofed(rect(-4.33, -13.27, 21.63, -9.83), [[-0.001, -0.001, 16.622]]);
const rear = roofed([
  [20.10, -3.58], [26.34, -3.58], [26.37, 7.22], [20.33, 7.27],
], [[0.010, 0.912, 25.084], [-0.009, -0.906, 28.675]]);

const rearSouth = roofed([
  [19.25, -13.27], [26.34, -13.27], [26.35, -3.38], [20.15, -3.38],
], [
  [-1.056, -0.001, 46.921], [0.006, -0.986, 12.617],
  [0, 1.028, 32.910], [1.063, -0.007, -2.083],
]);
const rearSouthLink = roofed(rect(19.99, -6.89, 26.35, -3.10), [
  [-0.090, -0.012, 21.330], [-0.363, -0.020, 27.565],
]);
const rearNorth = roofed([
  [20.44, 6.85], [26.37, 6.83], [26.38, 13.22], [20.51, 13.22],
], [[1.197, -0.008, -5.354], [-0.003, 1.141, 11.223],
  [-0.013, -1.156, 34.622], [-1.169, -0.007, 49.945]]);

const front = roofed([
  [-19.60, -3.51], [-16.13, -3.50], [-16.20, 7.11], [-19.57, 7.06],
], [[-0.008, 0.846, 26.450], [-0.008, -0.847, 29.799]]);
const portal = roofed(rect(-19.89, -1.70, -18.60, 5.34), [
  [0, 1.180, 19.29], [0, -1.180, 23.61],
]);
const clergyHouse = roofed([
  [-16.39, -25.14], [-4.36, -25.19], [-4.32, -13.29], [-7.93, -10.20],
  [-15.91, -9.57], [-15.92, -19.49], [-16.37, -19.49],
], [[-0.007, 1.011, 46.555], [0.009, -0.983, 5.655],
  [1.220, 0.001, 39.545], [-0.972, 0.010, 17.140]]);
const clergyLink = roofed(rect(-15.86, -15.96, -8.13, -9.72), [[0.007, -0.003, 17.726]]);
const clergyGable = roofed(rect(-9.96, -17.48, -5.00, -9.91), [
  [0.983, 0.002, 29.746], [-1.018, 0.002, 16.86],
]);

const tower = roofed([
  [24.19, 4.55], [26.38, 4.55], [26.38, 7.63], [24.19, 7.63],
], [[0, 0, 30.42]]);
const towerCap = roofed(rect(24.19, 4.55, 26.38, 7.63), [
  [0, 1.345, 24.868], [0, -1.514, 42.366],
], nap(29.63));

const northDormers = [-6.91, 2.08, 11.09].map(x =>
  roofed(rect(x - 0.87, 6.34, x + 0.87, 7.83), [
    [0.57, -0.023, 28.18 - 0.57 * x], [-0.57, -0.023, 28.18 + 0.57 * x],
  ], nap(26.55)));
const southDormers = [-7.05, 2.20, 11.04].map(x =>
  roofed(rect(x - 0.76, -4.43, x + 0.76, -2.93), [
    [0.53, 0.10, 28.13 - 0.53 * x], [-0.53, 0.10, 28.13 + 0.53 * x],
  ], nap(26.42)));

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

function oculus(x, y, z, radius) {
  const rim = (distance, drop) => circle([y, z], radius, 16).map(([v, h]) => [
    x + distance, v, nap(h - drop),
  ]);
  return hull([...rim(0.58, -0.67), ...rim(-0.43, 0.59)]);
}

const windows = [
  niche([-19.88, 1.84], [-1, 0], 3.24, 13.67, 19.26, 0.47, 1.47),
  ...[-3, -2, -1, 0, 1, 2, 3].map(step =>
    niche([-19.60, 1.81 + step * 0.88], [-1, 0], 0.57, 21.81, 26.18 - 0.31 * Math.abs(step), 0.35, 0.52)),
  ...[-7.60, 10.43].map(y => niche([-16.21, y], [-1, 0], 1.18, 14.89, 18.40, 0.31, 0.08)),
  oculus(26.36, 1.88, 22.09, 1.34),
  ...[-10.84, -8.82, -6.68, 8.18, 10.20, 12.19].map(y =>
    niche([26.37, y], [1, 0], 0.88, 15.74, 18.72, 0.37, 0.48)),
  ...[[[26.37, 6.08], [1, 0]], [[24.19, 6.08], [-1, 0]],
    [[25.23, 4.55], [0, -1]], [[25.23, 7.63], [0, 1]]].map(([at, d]) =>
    niche(at, d, 1.15, 29.65, 31.52, 0.39, 0.46)),
  ...[5.65, 6.47].map(y => niche([26.37, y], [1, 0], 0.47, 25.61, 28.37, 0.24, 0.26)),
  ...[-13.94, -9.52, -5.10, -0.68, 3.74, 8.16, 12.58, 17.00].flatMap(x =>
    [-1, 0, 1].map(step => niche([x + 0.91 * step, 10.63], [0, 1], 0.67, 21.08, 23.92, 0.35, 0.49))),
  ...[-0.68, 3.74, 8.16, 12.58, 17.00].flatMap(x =>
    [-1, 0, 1].map(step => niche([x + 0.91 * step, -10.02], [0, -1], 0.67, 19.48, 21.08, 0.35, 0.43))),
  ...[-13.80, -10.20, -3.33, 0.08, 9.16, 13.05, 16.85].map(x =>
    niche([x, 13.25], [0, 1], 0.85, 15.18, 17.61, 0.32, 0.42)),
  ...[-13.59, -10.23, -7.17].map(x => niche([x, -25.16], [0, -1], 1.28, 15.55, 19.35, 0.35, 0.11)),
  ...[-22.1, -18.57].map(y => niche([-16.29, y], [-1, 0], 1.27, 15.31, 19.53, 0.36, 0.10)),
];

const church = union([
  nave, northAisle, southAisle, southSideRooms, rear, rearSouth, rearSouthLink, rearNorth,
  front, portal, clergyHouse, clergyLink, clergyGable, tower, towerCap, ...northDormers, ...southDormers,
]).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Onondersteunde neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Gerardus Majellakerk',
    origin, xAxis,
    groundOffsetMetres: -0.18,
    groundSamplePoints: [[-23, 0], [-20, 14], [-9, 17], [2, 17], [13, 17], [24, 17], [30, 7], [29, -16], [18, -17], [8, -17], [-2, -20], [-20, -21]],
    replacesBuildings: ['NL.IMBAG.Pand.0855100000196040'],
    description: 'Driebeukige bakstenen kerk van Jos en Pierre Cuypers jr. in Tilburg, met hoog westportaal, klokkentoren aan het koor en aansluitende voormalige pastorie. +X loopt langs de nok naar het koor.',
    realWorld: {
      naveRidgeMetresAboveNap: 32.23, bellTowerMetresAboveNap: 33.10, referenceGroundMetresAboveNap: 13.65,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0855100000196040',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://parochiedegoedeherder.nl/over-ons/locaties/h-gerardus-majella-trouwlaan/',
      'https://www.monumententilburg.nl/monumenten/kerk-wassenaerlaan/',
      'https://commons.wikimedia.org/wiki/Category:Gerardus_Majellakerk_(Tilburg)',
    ],
  },
});
