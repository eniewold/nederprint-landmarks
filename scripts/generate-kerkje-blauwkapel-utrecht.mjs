import {
  downFaces, hull, prism, rect, ring3, union, writeLandmark,
} from './efteling-kit.mjs';

const slug = 'kerkje-blauwkapel-utrecht';
const origin = [138034, 458612];
const angle = -19.45 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.08;
const base = Math.fround(-0.49);
const z = (nap) => nap - groundNap;

// BAG walls in the longitudinal ridge system.
const footprint = prism([
  [14.72, 3.53], [12.19, 3.52], [12.20, 5.76], [12.48, 6.19], [12.09, 6.45],
  [11.66, 6.08], [9.23, 6.09], [8.99, 6.44], [8.60, 6.18], [8.94, 5.77],
  [8.98, 3.56], [6.45, 3.56], [6.45, 3.99], [5.97, 3.99], [5.97, 3.56],
  [3.43, 3.57], [3.43, 3.99], [2.95, 4.00], [2.94, 3.57], [0.49, 3.57],
  [0.49, 4.00], [0.01, 4.00], [0.01, 3.57], [-2.61, 3.57], [-2.91, 3.90],
  [-3.27, 3.56], [-2.91, 3.22], [-2.93, 1.50], [-4.51, 1.51], [-4.46, -0.97],
  [-2.92, -0.94], [-2.96, -2.59], [-3.34, -2.93], [-3.04, -3.25], [-2.67, -2.92],
  [-0.03, -2.84], [-0.04, -3.26], [0.43, -3.26], [0.44, -2.84], [2.99, -2.85],
  [2.99, -3.27], [3.46, -3.28], [3.46, -2.86], [5.89, -2.87], [5.89, -3.29],
  [6.36, -3.29], [6.36, -2.87], [8.90, -2.88], [8.96, -5.03], [8.56, -5.47],
  [8.87, -5.77], [9.22, -5.41], [11.78, -5.42], [12.13, -5.74], [12.45, -5.41],
  [12.24, -5.16], [12.29, -2.88], [14.82, -2.89], [14.94, -3.25], [15.44, -3.11],
  [15.25, -2.70], [16.87, -1.22], [17.27, -1.34], [17.41, -0.88], [16.94, -0.76],
  [16.91, 1.46], [17.21, 1.61], [17.05, 2.02], [16.65, 1.86], [15.19, 3.35],
  [15.31, 3.77], [14.90, 3.92],
], base, z(21));

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, height]) => {
    const normal = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / normal, b / normal, -1 / normal], -z(height) / normal);
  }, prism(outline, base, z(21))).intersect(footprint);
}

const northNave = [0.004, -1.423, 11.999];
const southNave = [-0.002, 1.401, 11.033];
const nave = roofed(rect(-3.40, -3.32, 13.77, 4.04), [northNave, southNave]);
const choir = roofed(rect(13.71, -3.30, 17.45, 4.02), [
  northNave, southNave, [-1.198, 1.112, 28.256], [-1.301, -1.204, 30.81],
  [-1.780, -0.033, 36.927],
]);
const northChapel = roofed(rect(8.54, 2.68, 12.52, 6.48), [
  [1.408, 0.032, -5.63], [-1.390, 0.089, 23.456],
]);
const southChapel = roofed(rect(8.48, -5.82, 12.51, -2.43), [
  [1.404, -0.040, -5.474], [-1.356, -0.053, 23.289],
]);

function taper(lower, bottom, upper, top) {
  return hull([...ring3(lower, bottom), ...ring3(upper, top)]);
}

const shaftFoot = [[-4.505, -0.972], [-2.38, -0.955], [-2.38, 1.506], [-4.51, 1.51]];
const shaftTop = rect(-4.42, -0.91, -2.18, 1.43);
const cornice = rect(-4.53, -1.02, -2.07, 1.55);
const tower = [
  taper(shaftFoot, base, shaftTop, z(12.54)),
  taper(rect(-4.419, -0.909, -2.181, 1.429), z(12.52), cornice, z(12.82)),
  hull([
    ...ring3(rect(-4.526, -1.016, -2.074, 1.546), z(12.816)),
    [-3.45, 0.24, z(16.68)],
  ]),
];

function facePoints([x, y], [nx, ny], shape, depth) {
  return shape.map(([u, nap]) => [x - u * ny + depth * nx, y + u * nx + depth * ny, z(nap)]);
}

function arch(point, normal, width, sill, spring, tip, depth = 0.34) {
  const w = width / 2;
  const shape = [
    [-w, sill], [w, sill], [w, spring], [0.72 * w, spring + 0.56 * (tip - spring)],
    [0, tip], [-0.72 * w, spring + 0.56 * (tip - spring)], [-w, spring],
  ];
  const tilt = ([u, h], offset) => [u, h > sill + 0.02 ? h + offset : h];
  return hull([
    ...facePoints(point, normal, shape.map((p) => tilt(p, -1.53 * depth)), -depth),
    ...facePoints(point, normal, shape, 0),
    ...facePoints(point, normal, shape.map((p) => tilt(p, 0.69)), 0.53),
  ]);
}

const recesses = [];
for (const [direction, y] of [[1, 3.565], [-1, -2.85]]) {
  for (const x of [-1.18, 1.72, 4.62, 7.59]) {
    recesses.push(arch([x, y], [0, direction], 0.99, 2.77, 5.49, 6.09));
  }
}

for (const [p, normal] of [
  [[10.49, 6.09], [0, 1]], [[10.57, -5.42], [0, -1]],
  [[16.92, 0.38], [1, 0]], [[16.02, 2.69], [0.716, 0.698]],
  [[16.05, -1.95], [0.674, -0.739]],
]) {
  recesses.push(arch(p, normal, 0.99, 2.89, 5.55, 6.28, 0.36));
}

recesses.push(arch([-4.48, 0.26], [-1, 0], 0.91, 1.13, 2.59, 2.94, 0.43));
recesses.push(arch([-4.46, 0.26], [-1, 0], 0.87, 3.28, 6.12, 6.77, 0.36));
for (const [p, normal] of [
  [[-4.43, 0.25], [-1, 0]], [[-2.21, 0.25], [1, 0]],
  [[-3.39, -0.92], [0, -1]], [[-3.39, 1.45], [0, 1]],
]) {
  recesses.push(arch(p, normal, 0.56, 11.40, 12.05, 12.28, 0.29));
}

const church = union([nave, choir, northChapel, southChapel, ...tower])
  .subtract(union(recesses)).simplify(0.0014);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Onverwachte volumes: ' + JSON.stringify(church.decompose().map(part => [part.volume(), part.boundingBox()])));
}
const unsupported = downFaces(church, base).filter(({ area }) => area > 0.02);
if (unsupported.length) throw new Error('Steunvlakken boven het maaiveld: ' + JSON.stringify(unsupported));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Kerkje van Blauwkapel (Utrecht)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-5.50, -1.20], [-5.55, 1.60], [-2.70, 4.52], [1.30, 4.53],
      [5.54, 4.61], [8.20, 6.20], [12.82, 6.10], [16.18, 4.23], [18.14, 1.12], [18.16, -1.82],
      [14.88, -3.92], [11.62, -6.31], [8.44, -6.32], [5.82, -3.91], [1.38, -3.84], [-2.53, -3.94]],
    replacesBuildings: ['NL.IMBAG.Pand.0344100000068856'],
    description: 'Laatgotisch kerkje met één schip, een gedeeltelijk ingebouwde westtoren met vierzijdig tentdak, twee smalle dwarskapellen en een driezijdig gesloten koor. Lokale x-as van toren naar koor.',
    realWorld: {
      address: 'Kapeldwarsweg 21, 3566 MP Utrecht', monument: 'rijksmonument 36182',
      construction: 'vermoedelijk begin 16e eeuw', restoration: '1959–1960',
      bagRecordedYear: 1959, groundNapM: groundNap, naveRidgeNapM: 11.52,
      highestLocalAHNNapM: 16.99, estimatedSpireTipNapM: 16.68,
    },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/36182',
      'https://erfgoed.utrecht.nl/verhalen/kerkje-van-blauwkapel',
      'https://oud-utrecht.nl/images/pdf-bestanden/Bijlagen/Restauraties%20in%20stad%20en%20provincie.pdf#page=1',
      'https://www.avondwandelingen.nl/Wandeling22.html',
      'https://www.openstreetmap.org/way/300213484',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000068856',
      'https://www.ahn.nl/ahn-viewer',
    ],
  },
});

