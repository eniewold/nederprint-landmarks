// Hervormde kerk aan Patronaatstraat 27 in Made (rijksmonument 28088).
// Zaal en koorsluiting volgen de BAG-contour en dakvlakken van 3DBAG en AHN.
// Steunberen, ingangen en de dakruiter volgen de schuine foto's.
import {
  circle, downFaces, hull, prism, ring3, union, writeLandmark,
} from './efteling-kit.mjs';

const slug = 'hervormde-kerk-made';
const origin = [114257, 410223];
const angle = -9.62 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.91;
const base = 0;
const nap = (z) => z - groundNap;

function roofed(outline, planes) {
  let solid = prism(outline, base, 24.5);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

const hall = roofed([
  [-11.15, -4.92], [-3.36, -5.00], [7.84, -4.92], [8.50, -4.67],
  [10.52, -2.58], [10.84, -1.95], [10.86, 1.01], [10.60, 1.74], [8.54, 3.90],
  [7.89, 4.17], [-3.14, 4.04], [-10.96, 3.92],
], [
  [0.002, 1.251, 17.002], [0.002, -1.217, 15.691], [1.712, -0.008, 30.158],
  [-0.846, 1.195, 23.299], [-1.780, 0.229, 30.172], [-1.324, -0.971, 26.043],
]);

const vestry = roofed([
  [-3.15, 3.87], [0.87, 3.88], [0.76, 9.74], [-2.93, 9.68],
  [-2.88, 6.81], [-3.18, 6.81],
], [[1.228, -0.020, 10.131], [-1.255, 0.001, 7.244]]);

const entrance = roofed([
  [-3.36, -4.70], [0.11, -4.70], [0.10, -7.75], [-3.27, -7.74],
], [[0.451, 0.004, 7.766], [-0.463, -0.007, 6.201]]);

function localFace([x, y], [nx, ny], width, inner, outer) {
  return [
    [inner, -width / 2], [outer, -width / 2],
    [outer, width / 2], [inner, width / 2],
  ].map(([distance, side]) => [x + nx * distance - ny * side, y + ny * distance + nx * side]);
}

function buttress(center, direction, width, reach, shoulder, top) {
  const foot = localFace(center, direction, width, -0.34, reach);
  const ledge = localFace(center, direction, width, -0.34, reach * 0.81);
  const cap = localFace(center, direction, width * 0.93, -0.34, 0.10);
  return union([
    hull([...ring3(foot, base), ...ring3(foot, nap(shoulder - 0.6)), ...ring3(ledge, nap(shoulder))]),
    hull([...ring3(ledge, nap(shoulder)), ...ring3(ledge, nap(top - 0.58)), ...ring3(cap, nap(top))]),
  ]);
}
const supports = [
  ...[-7.17, -2.64, 3.03].map(x => buttress([x, -4.94], [0, -1], 0.79, 0.46, 6.22, 10.68)),
  ...[-7.52, 2.87].map(x => buttress([x, 4.02], [0, 1], 0.77, 0.50, 6.28, 10.59)),
  buttress([8.18, -4.79], [0.37, -0.929], 0.74, 1.22, 6.40, 10.72),
  buttress([10.71, -2.34], [0.872, -0.489], 0.75, 1.32, 6.37, 10.68),
  buttress([10.76, 1.37], [0.928, 0.373], 0.76, 1.28, 6.31, 10.56),
  buttress([8.30, 4.01], [0.381, 0.924], 0.73, 1.18, 6.40, 10.61),
];

const tx = -0.13;
const ty = -0.40;
function roofTurret(rings) {
  const ring = ([z, radius]) => circle([tx, ty], radius, 8, Math.PI / 8)
    .map(([x, y]) => [x, y, nap(z)]);
  return union(rings.slice(1).map((current, i) => hull([
    ...ring(rings[i]), ...ring(current),
  ])));
}
const turret = roofTurret([
  [14.12, 1.13], [17.02, 1.14], [17.50, 1.15], [19.10, 1.10],
  [19.60, 1.38], [19.80, 1.41], [20.45, 0.88], [21.72, 0.53],
  [22.96, 0.31], [23.80, 0.16],
]);

function recess([x, y], [nx, ny], width, foot, head, depth, top = 'round') {
  const half = width / 2;
  const arch = top === 'round'
    ? [[half, head - half], [0.707 * half, head - 0.293 * half], [0, head],
       [-0.707 * half, head - 0.293 * half], [-half, head - half]]
    : top === 'pointed' ? [[half, head - 1.1], [0, head], [-half, head - 1.1]]
      : [[half, head], [-half, head]];
  const outline = [[-half, foot], [half, foot], ...arch];
  const rim = (distance, drop) => outline.map(([side, z]) => [
    x - ny * side + nx * distance, y + nx * side + ny * distance,
    nap(z - (z > foot ? drop : 0)),
  ]);
  return hull([...rim(0.52, -0.67), ...rim(-depth, 1.39 * depth)]);
}

const windows = [
  ...[-9.21, -4.85, 1.46, 5.94].map(x => recess([x, -4.95], [0, -1], 1.33, 5.87, 9.22, 0.38)),
  ...[-8.37, -5.05, 2.54, 5.63].map(x => recess([x, 4.07], [0, 1], 1.28, 5.91, 9.12, 0.36)),
  recess([9.57, -3.64], [0.716, -0.698], 1.44, 5.88, 9.45, 0.38),
  recess([10.85, -0.47], [1, 0], 1.45, 5.91, 9.84, 0.23, 'pointed'),
  recess([9.56, 2.83], [0.72, 0.694], 1.40, 5.91, 9.41, 0.38),
  recess([-11.04, -2.48], [-1, 0], 0.93, 2.96, 4.88, 0.32, 'flat'),
  recess([-1.61, -7.75], [0, -1], 1.65, 2.91, 5.66, 0.38, 'flat'),
  recess([-3.29, -6.21], [-1, 0], 0.80, 4.36, 5.66, 0.27, 'flat'),
  recess([0.11, -6.24], [1, 0], 0.80, 4.35, 5.63, 0.27, 'flat'),
  recess([-1.10, 9.71], [0, 1], 1.26, 4.25, 6.02, 0.31, 'flat'),
  recess([tx, ty - 1.04], [0, -1], 0.81, 16.52, 17.42, 0.23),
  ...[
    [[tx - 1.03, ty], [-1, 0]], [[tx + 1.03, ty], [1, 0]],
    [[tx, ty - 1.03], [0, -1]], [[tx, ty + 1.03], [0, 1]],
  ].map(([center, direction]) => recess(center, direction, 0.93, 17.77, 19.23, 0.35)),
];

const church = union([hall, vestry, entrance, turret, ...supports]).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Onondersteunde neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Hervormde Kerk',
    origin, xAxis,
    groundOffsetMetres: -0.05,
    groundSamplePoints: [[-13, 0], [-13, -7], [-7, -8], [-1, -10], [3, -8], [11, -6], [14, 0], [11, 7], [3, 7], [-6, 7], [-2, 11]],
    replacesBuildings: ['NL.IMBAG.Pand.1719100000013826'],
    description: 'Laatgotische zaalkerk in Made met driezijdig koor, steunberen en een slanke dakruiter. +X loopt van het westelijke schilddak naar het koor.',
    realWorld: {
      naveRidgeMetresAboveNap: 16.34, spireMetresAboveNap: 23.80,
      referenceGroundMetresAboveNap: 2.91,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1719100000013826',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.monumenten.nl/monument/28088',
      'https://protestantsekerkmadedrimmelen.nl/41/geschiedenis-kerk-made',
      'https://www.bhic.nl/ontdekken/verhalen/over-het-lui-deurtje-in-de-hervormde-kerk-van-made',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Made',
    ],
  },
});
