// God is Liefde in Hekendorp. De historische kerkzaal, het lage
// tussenlid en De Wingerd volgen hun eigen BAG-contouren en dakvlakken.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'god-is-liefde-hekendorp';
const origin = [115314, 447498];
const angle = -93.8 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.60;
const base = -.62;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const d = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / d, b / d, -1 / d], -z(c) / d);
  }, prism(outline, base, z(15)));
}

const hall = roofed([
  [-10.52, -3.19], [-3.52, -3.63], [1.76, -3.73], [4.26, -2.82],
  [5.34, -1.48], [5.34, 2.20], [4.01, 3.63], [1.68, 4.38], [-10.55, 4.38],
], [
  [-.013, .985, 11.135], [-.013, -.971, 11.601], [-.688, -.712, 12.744],
  [-.688, .683, 12.271], [-.889, -.072, 12.594],
]);
const link = roofed([
  [5.18, -5.47], [9.51, -5.48], [9.63, -4.42], [9.63, 2.01], [5.20, 2.08],
], [[-.007, -.002, 5.601]]);
const wingerd = roofed([
  [8.52, 1.94], [9.45, 1.94], [9.49, -4.62], [25.68, -4.49],
  [25.71, 6.93], [8.51, 6.96],
], [
  [-.001, -.002, 9.938], [-.993, .006, 32.905], [.993, -.004, -1.883],
  [-.002, -.992, 13.391], [0, .992, 11.977],
]);

const dormers = [
  hull([
    ...ring3(rect(12.88, 3.86, 15.36, 5.63), z(7.23)),
    ...ring3(rect(12.88, 3.86, 15.36, 5.63), z(9.19)),
    ...ring3(rect(12.88, 3.86, 15.36, 4.12), z(9.77)),
  ]),
  hull([
    ...ring3(rect(19.22, 3.91, 21.69, 5.67), z(7.22)),
    ...ring3(rect(19.22, 3.91, 21.69, 5.67), z(9.19)),
    ...ring3(rect(19.22, 3.91, 21.69, 4.15), z(9.76)),
  ]),
  hull([
    ...ring3(rect(23.01, -.02, 25.03, 2.77), z(7.77)),
    ...ring3(rect(23.01, -.02, 25.03, 2.77), z(9.58)),
    ...ring3(rect(23.01, -.02, 23.29, 2.77), z(10.03)),
  ]),
];

const face = (x, y, nx, ny) => (u, depth) => [x - ny * u + nx * depth, y + nx * u + ny * depth];

function opening(at, u, width, sill, shoulder, head, depth) {
  const edges = [[-1, sill], [1, sill], [1, shoulder], [.71, shoulder + .72 * (head - shoulder)],
    [0, head], [-.71, shoulder + .72 * (head - shoulder)], [-1, shoulder]];
  const rise = (depth + .38) * .70;
  const row = (d, h) => edges.map(([side, nap], i) => [...at(u + side * width / 2, d), z(nap + (i >= 2 ? h : 0))]);
  return hull([...row(-depth, -rise), ...row(.38, rise)]);
}

function band(at, width, nap, projection) {
  const row = (d, h) => ring3([at(-width / 2, d), at(width / 2, d)], z(h));
  return hull([...row(-.19, nap - .52), ...row(projection, nap),
    ...row(projection, nap + .10), ...row(-.19, nap + .33)]);
}

function pilaster(y, top) {
  const core = prism(rect(-10.93, y - .48, -10.26, y + .48), base, z(top));
  const pierFace = face(-10.93, y, -1, 0);
  return union([core, ...[2.98, 3.63, 4.28, 4.93, 5.58, 6.23, 6.88]
    .map(nap => band(pierFace, .92, nap, .12))]);
}

const front = face(-10.55, .50, -1, 0);
const portal = prism(rect(-10.84, -.83, -10.38, 1.84), base, z(5.58));
const threshold = prism(rect(-11.15, -.68, -10.44, 1.69), base, z(2.40));

function octagon(radius) {
  return Array.from({ length: 8 }, (_, i) => {
    const a = i * Math.PI / 4 + Math.PI / 8;
    return [-8.38 + radius * Math.cos(a), .22 + radius * Math.sin(a)];
  });
}

const belfry = hull([
  ...ring3(octagon(.71), z(10.47)), ...ring3(octagon(.71), z(12.45)),
  ...ring3(octagon(.75), z(12.60)),
]);
const cap = hull([
  ...ring3(octagon(.72), z(12.56)), ...ring3(octagon(.75), z(12.61)),
  ...ring3(octagon(.67), z(12.87)),
  ...ring3(octagon(.49), z(13.60)),
]);
const belfrySlots = [0, Math.PI / 2, Math.PI, 3 * Math.PI / 2].map(a => {
  const dx = Math.cos(a), dy = Math.sin(a);
  return opening(face(-8.38 + .656 * dx, .22 + .656 * dy, dx, dy), 0, .53, 11.84, 12.27, 12.35, .14);
});

const openings = [
  opening(face(-10.84, .50, -1, 0), 0, 1.80, 2.40, 4.72, 5.03, .44),
  ...[-2.15, 2.15].map(u => opening(front, u, 1.22, 4.61, 7.40, 8.41, .40)),
  opening(front, 0, 1.18, 9.46, 10.02, 10.47, .29),
  ...[-8.23, -4.42, -.62].map(x => opening(face(x, 4.38, 0, 1), 0, 1.40, 3.51, 6.27, 7.00, .47)),
  ...[[-8.23, -3.33], [-4.42, -3.57], [-.62, -3.69]]
    .map(([x, y]) => opening(face(x, y, .064, -.998), 0, 1.40, 3.51, 6.49, 7.16, .47)),
  opening(face(2.97, 3.96, .31, .951), 0, 1.20, 3.48, 6.30, 7.22, .39),
  opening(face(3.12, -3.23, .343, -.939), 0, 1.20, 3.48, 6.30, 7.22, .39),
  ...[10.34, 13.14, 15.83, 18.59, 21.29, 23.88].map(x => opening(face(x, 6.94, 0, 1), 0, 1.42, 3.11, 5.77, 5.91, .35)),
  ...[13.12, 17.12, 21.08].map(x => opening(face(x, -4.58, 0, -1), 0, 1.60, 3.04, 5.67, 5.81, .32)),
  ...[-2.91, 1.28, 4.41].map(y => opening(face(25.70, y, 1, 0), 0, 1.19, 3.22, 5.91, 6.03, .31)),
  opening(face(25.70, -.91, 1, 0), 0, 1.06, 2.14, 5.05, 5.19, .38),
  opening(face(8.52, 4.34, -1, 0), 0, 1.42, 3.18, 5.57, 5.72, .35),
  opening(face(7.06, 2.05, 0, 1), 0, 2.04, 2.17, 4.24, 4.37, .33),
  opening(face(14.12, 5.63, 0, 1), 0, 1.60, 8.21, 8.86, 8.93, .26),
  opening(face(20.46, 5.67, 0, 1), 0, 1.60, 8.19, 8.84, 8.91, .26),
  opening(face(25.03, 1.37, 1, 0), 0, 1.74, 8.62, 9.18, 9.25, .26),
  ...belfrySlots,
];

const building = union([
  hall, link, wingerd, ...dormers, pilaster(-3.06, 7.52), pilaster(4.21, 7.61), portal, threshold,
  band(face(-10.84, .50, -1, 0), 2.67, 5.53, .14), belfry, cap,
]);
const church = openings.reduce((mesh, cut) => mesh.subtract(cut), building);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({
    status: church.status(), genus: church.genus(),
    parts: church.decompose().map(part => [part.volume(), part.boundingBox()]),
  }));
}
const unsupported = downFaces(church, base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'God is Liefde (Hekendorp)', origin, xAxis, groundOffsetMetres: -.05,
    groundSamplePoints: [
      [-12.59, -5.04], [-12.64, -2.37], [-12.68, .30], [-12.72, 2.96], [-12.77, 5.63],
      [-11.07, 6.58], [-3.07, 6.58], [-.40, 6.58], [2.25, 6.51], [4.79, 5.69],
      [6.31, 5.02], [6.31, 7.69], [7.50, 9.17], [10.17, 9.16], [12.84, 9.16],
      [15.50, 9.15], [18.17, 9.14], [20.84, 9.14], [23.50, 9.13], [26.17, 9.13],
      [27.91, 8.20], [6.35, -7.68],
    ],
    replacesBuildings: ['NL.IMBAG.Pand.0589100000250177'],
  },
  title: 'God is Liefde in Hekendorp',
});
