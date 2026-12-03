// Zeventiende-eeuwse kruiskerk met vlak afgetopte toren en lage aanbouw.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-stompetoren';
const origin = [116543, 513882];
const angle = 159.867253 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -1.48;
const base = -1.05;
const z = nap => nap - groundNap;

function roof(plan, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(plan, base, z(26)));
}
const navePlanes = [[0, 1.49, 19.42], [0, -1.50, 8.06]];
const crossPlanes = [[1.63, 0, 16.83], [-1.62, 0, 10.64]];
const nave = roof([
  [-16.18, -6.03], [-13, -8.38], [12.10, -8.38], [12.10, .52],
  [-13.28, .52], [-16.18, -2.13],
], [...navePlanes, [1.94, 0, 37.82]]);
const transept = roof(rect(-6.25, -12.23, 2.34, 4.58), crossPlanes);
const gables = [
  roof(rect(-6.35, -12.42, 2.44, -11.88), crossPlanes.map(([a, b, c]) => [a, b, c + .37])),
  roof(rect(-6.37, 4.23, 2.46, 4.76), crossPlanes.map(([a, b, c]) => [a, b, c + .42])),
];

const sideWing = roof([
  [-6.25, 4.23], [.84, 4.24], [.84, 11.03], [.22, 14.19], [-4.94, 14.19],
  [-4.94, 5.12], [-6.25, 5.12],
], [[1.55, .02, 8.87], [-1.54, -.02, 3.19], [0, -1.55, 27.01]]);
const transverseWing = roof([
  [-3.88, 7.35], [11.43, 7.49], [11.30, 13.10], [9.18, 13.12], [9.07, 14.18], [-3.88, 14.18],
], [[-.025, 1.34, -8.32], [.03, -1.34, 19.12]]);

const tower = prism(rect(10.27, -5.95, 14.38, -1.97), base, z(21.33));
const towerCrown = hull([
  ...ring3(rect(10.29, -5.94, 14.37, -1.98), z(21.19)),
  ...ring3(rect(10.18, -6.05, 14.48, -1.87), z(21.43)),
  ...ring3(rect(10.18, -6.05, 14.48, -1.87), z(21.83)),
]);

function facade(x, y, nx, ny) {
  return (u, depth) => [x - ny * u + nx * depth, y + nx * u + ny * depth];
}
function arched(at, width, sill, spring, rise, depth) {
  const radius = width / 2;
  const outline = [[-radius, sill], [radius, sill], ...Array.from({ length: 7 }, (_, i) => [
    radius * Math.cos(i * Math.PI / 6), spring + rise * Math.sin(i * Math.PI / 6),
  ])];
  const section = (d, drop) => outline.map(([u, h], i) => [...at(u, d), z(h - (i >= 2 ? drop : 0))]);
  return hull([...section(.35, -.48), ...section(-depth, depth + .16)]);
}
function molding(at, halfWidth, height, projection) {
  const section = (d, h) => [[...at(-halfWidth, d), z(h)], [...at(halfWidth, d), z(h)]];
  return hull([
    ...section(-.22, height - projection - .40), ...section(-.22, height + .20),
    ...section(projection, height), ...section(projection, height + .20),
  ]);
}
function pier(at, width, extension, top) {
  const section = (d, w, h) => [[...at(-w / 2, d), z(h)], [...at(w / 2, d), z(h)]];
  return hull([
    ...section(-.31, width, groundNap + base), ...section(extension, width, groundNap + base),
    ...section(extension, width, top - .75), ...section(-.18, width * .8, top),
  ]);
}

const relief = [];
const recesses = [];
for (const [cy, normal] of [[-8.38, -1], [.52, 1]]) {
  for (const x of [-10.34, -7.58, 4.13, 6.95, 9.77]) {
    recesses.push(arched(facade(x, cy, 0, normal), 1.73, .82, 5.15, .95, .38));
  }
  for (const x of [-12.20, -9.0, -6.12, 2.50, 5.54, 8.35, 11.56]) {
    relief.push(pier(facade(x, cy, 0, normal), .60, .30, 6.72));
  }
}

const angledChoir = [
  { start: [-16.18, -2.13], end: [-13.28, .52], nx: -.674, ny: .739 },
  { start: [-16.18, -6.03], end: [-16.18, -2.13], nx: -1, ny: 0 },
  { start: [-13, -8.38], end: [-16.18, -6.03], nx: -.594, ny: -.805 },
];
for (const { start, end, nx, ny } of angledChoir) {
  const x = (start[0] + end[0]) / 2;
  const y = (start[1] + end[1]) / 2;
  recesses.push(arched(facade(x, y, nx, ny), 2.21, .71, 5.23, 1.01, .40));
  relief.push(pier(facade((start[0] * 8 + end[0]) / 9, (start[1] * 8 + end[1]) / 9, nx, ny), .62, .28, 6.6));
}

for (const [cy, ny] of [[-12.42, -1], [4.76, 1]]) {
  recesses.push(arched(facade(-1.95, cy, 0, ny), 3.63, .85, 8.57, 1.40, .37));
  recesses.push(arched(facade(-1.95, cy, 0, ny), .99, 10.62, 11.13, .52, .26));
  for (const x of [-5.95, 2.06]) relief.push(pier(facade(x, cy, 0, ny), .69, .40, 6.65));
  const peak = facade(-1.94, cy, 0, ny);
  relief.push(hull([
    [...peak(-.38, -.43), z(12.88)], [...peak(.38, -.43), z(12.88)],
    [...peak(-.33, .09), z(13.45)], [...peak(.33, .09), z(13.45)],
    [...peak(-.31, .06), z(14.20)], [...peak(.31, .06), z(14.20)],
    [...peak(-.31, -.40), z(14.20)], [...peak(.31, -.40), z(14.20)],
  ]));
}

for (const [nx, ny] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
  const at = facade(12.325 + nx * 2.055, -3.96 + ny * 1.99, nx, ny);
  for (const offset of [-.90, .90]) {
    const opening = (u, d) => at(u + offset, d);
    recesses.push(arched(opening, 1.29, 16.35, 18.15, .55, .43));
  }
  relief.push(molding(at, 1.90, 15.92, .17));
}
recesses.push(arched(facade(14.38, -3.96, 1, 0), 1.88, -.8, 2.48, .72, .55));

for (const x of [-2.30, 1.39, 3.55, 5.70, 7.87]) {
  recesses.push(arched(facade(x, 14.18, 0, 1), 1.02, -.59, 1.39, .24, .26));
}
recesses.push(arched(facade(11.42, 10.20, 1, 0), 1.05, -.74, 1.73, .18, .24));

const body = union([nave, transept, ...gables, sideWing, transverseWing, tower, towerCrown, ...relief])
  .subtract(union(recesses));
const parts = body.decompose();
if (body.status() !== 'NoError' || body.genus() !== 0 || parts.length !== 1) {
  throw new Error(JSON.stringify({
    genus: body.genus(), parts: parts.map(part => [part.volume(), part.boundingBox()]),
  }));
}
const steepFaces = downFaces(body, base);
if (steepFaces.length) throw new Error(JSON.stringify(steepFaces));

await writeLandmark({
  slug, base, nodes: [['building:kerk', body]],
  catalog: {
    name: 'Hervormde Kerk (Stompetoren)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [
      [-17.2, -7.4], [-17.5, -4.1], [-17.1, -.4], [-14.1, 1.7], [-8.1, 2.0],
      [-7.8, 7.9], [-6.4, 12.5], [-5.6, 15.5], [-1.1, 15.7], [3.7, 15.8],
      [8.6, 15.4], [12.5, 14.6], [13.1, 10.1], [12.8, 5.9], [9.5, 5.6],
      [6.9, 2.2], [12.6, 2.5], [15.7, -.6], [16, -3.8], [15.6, -7.3],
      [12.0, -9.7], [7, -9.8], [3.7, -10.0], [3.5, -13.6], [-.3, -13.7], [-5.2, -13.7],
      [-7.7, -12.9], [-8.0, -9.9], [-11.4, -10.0], [-14.6, -9.6],
    ],
    replacesBuildings: ['NL.IMBAG.Pand.0458100000001810'],
    description: 'Kruiskerk met een driezijdige koorsluiting, een vlak afgetopte westtoren met dubbele galmgaten en een aangebouwde lage vleugel.',
    realWorld: {
      construction: '1662–1663', protection: 'rijksmonumenten 33111 en 33112',
      groundNapM: groundNap, naveRidgeNapM: 13.72, towerTopNapM: 21.83, bagFootprintM2: 442.25,
    },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/33111',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/33112',
      'https://www.erfgoedalkmaar.nl/monumentenkaart/hervormde-kerk-stompetoren-de-ark/',
      'https://www.kerkstompetoren.nl/geschiedenis.html',
      'https://www.herbestemming.nl/projecten/zeventiende-eeuwse-kerk-wordt-veelzijdig-centrum-voor-activiteiten-en-bijeenkomsten',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0458100000001810',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
