// Het Witte Kerkje in Huis ter Heide. Het zadeldak, de ingebouwde
// westtoren met vier klokbogen en de steunberen zijn afzonderlijke bouwdelen.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'het-witte-kerkje-huis-ter-heide';
const origin = [146176, 458428];
const angle = 24.3 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 10.27;
const base = -.54;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const d = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / d, b / d, -1 / d], -z(c) / d);
  }, prism(outline, base, z(30)));
}

const hall = roofed([
  [-13.53, -4.93], [-.10, -5.02], [15.35, -5.06],
  [15.38, 4.82], [4.06, 4.85], [-13.53, 4.93],
], [[.002, -.805, 21.514], [.004, .806, 21.680]]);

function curvedCap(x0, x1, y0, y1) {
  const centreX = (x0 + x1) / 2;
  const centreY = (y0 + y1) / 2;
  const clockArch = [[-1, 25.76], [-.88, 26.36], [-.64, 26.94], [-.32, 27.39],
    [0, 27.52], [.32, 27.39], [.64, 26.94], [.88, 26.36], [1, 25.76]];
  const alongX = clockArch.flatMap(([t, nap]) => {
    const x = centreX + t * (x1 - x0) / 2;
    return [[x, y0, z(nap)], [x, y1, z(nap)]];
  });
  const alongY = clockArch.flatMap(([t, nap]) => {
    const y = centreY + t * (y1 - y0) / 2;
    return [[x0, y, z(nap)], [x1, y, z(nap)]];
  });
  const baseRing = ring3(rect(x0, y0, x1, y1), z(25.54));
  const leadCrown = hull([
    ...ring3(rect(centreX - 1.13, centreY - 1.13, centreX + 1.13, centreY + 1.13), z(26.87)),
    ...ring3(rect(centreX - .46, centreY - .46, centreX + .46, centreY + .46), z(27.96)),
  ]);
  return union([hull([...baseRing, ...alongX]), hull([...baseRing, ...alongY]), leadCrown]);
}

const tower = prism(rect(-13.55, -1.96, -10.02, 1.73), base, z(25.76));
const towerTop = curvedCap(-13.55, -10.02, -1.96, 1.73);
const towerFrontPiers = [-1.62, 1.62].map(y => hull([
  ...ring3(rect(-13.90, y - .43, -13.27, y + .43), base),
  ...ring3(rect(-13.90, y - .43, -13.27, y + .43), z(21.43)),
  ...ring3(rect(-13.49, y - .43, -13.19, y + .43), z(22.21)),
]));

function buttress(x, y, side) {
  const inner = y - side * .24;
  const lower = y + side * .43;
  const upper = y + side * .26;
  const shape = (minX, maxX, outer) =>
    rect(minX, Math.min(inner, outer), maxX, Math.max(inner, outer));
  return hull([
    ...ring3(shape(x - .34, x + .34, lower), base),
    ...ring3(shape(x - .34, x + .34, lower), z(13.93)),
    ...ring3(shape(x - .31, x + .31, upper), z(17.39)),
  ]);
}
const southPiers = [-8.96, -4.62, -.38, 4.02, 8.40, 11.59].map(x => buttress(x, -5.02, -1));
const northPiers = [-8.93, -4.55, -.29, 4.05, 8.46, 11.50].map(x => buttress(x, 4.88, 1));

const eastPiers = [
  roofed([[14.29, -5.06], [15.18, -5.91], [15.71, -5.37], [15.24, -4.89]],
    [[0, 1.04, 23.79], [0, 0, 18.20]]),
  roofed([[14.63, 4.78], [15.19, 5.30], [15.73, 4.78], [15.23, 4.29]],
    [[0, -.99, 22.56], [0, 0, 18.20]]),
];

const face = (x, y, nx, ny) =>
  (u, depth) => [x - ny * u + nx * depth, y + nx * u + ny * depth];

function cut(at, u, edges, depth) {
  const rise = (depth + .38) * .75;
  const row = (d, h) => edges.map(([side, nap, lintel]) =>
    [...at(u + side, d), z(nap + (lintel ? h : 0))]);
  return hull([...row(-depth, -rise), ...row(.38, rise)]);
}

function opening(at, u, width, sill, shoulder, head, depth) {
  const r = width / 2;
  if (head === shoulder) {
    return cut(at, u, [[-r, sill], [r, sill], [r, head, true], [-r, head, true]], depth);
  }
  return cut(at, u, [[-r, sill], [r, sill], [r, shoulder, true], [.72 * r, shoulder + .72 * (head - shoulder), true],
    [0, head, true], [-.72 * r, shoulder + .72 * (head - shoulder), true], [-r, shoulder, true]], depth);
}

function oculus(at, u, nap, radius, depth) {
  const edges = Array.from({ length: 14 }, (_, i) => {
    const a = i * Math.PI / 7;
    return [radius * Math.cos(a), nap + radius * Math.sin(a), i > 0 && i < 7];
  });
  return cut(at, u, edges, depth);
}

function stoneTrim(at, u0, u1, lower, upper) {
  const rows = [
    [u0, lower - .25, -.20], [u0, lower, .17], [u0, lower + .18, .17], [u0, lower + .18, -.20],
    [u1, upper - .25, -.20], [u1, upper, .17], [u1, upper + .18, .17], [u1, upper + .18, -.20],
  ];
  return hull(rows.map(([u, nap, d]) => [...at(u, d), z(nap)]));
}

const west = face(-13.55, -.11, -1, 0);
const east = face(15.36, -.12, 1, 0);
const southTower = face(-11.80, -1.96, 0, -1);
const northTower = face(-11.80, 1.73, 0, 1);
const rearTower = face(-10.02, -.11, 1, 0);
const portal = [
  stoneTrim(west, -1.02, 0, 14.81, 15.88),
  stoneTrim(west, 0, 1.02, 15.88, 14.81),
  prism(rect(-14.18, -1.14, -13.39, .94), base, z(10.98)),
];

const westOpenings = [
  opening(west, 0, 1.63, 10.90, 13.41, 14.17, .54),
  opening(west, 0, .56, 14.43, 14.93, 15.13, .29),
  opening(west, 0, 1.16, 16.66, 17.83, 17.83, .46),
  opening(west, 0, .99, 19.03, 23.34, 24.11, .38),
  ...[-3.40, 3.40].map(u => opening(west, u, 1.31, 12.54, 15.51, 16.32, .42)),
];
const south = face(0, -5.02, 0, -1);
const north = face(0, 4.88, 0, 1);
const wallOpenings = [
  ...[-11.26, -6.75, -2.47, 1.79, 10.11, 13.42].map(x =>
    opening(south, x, 1.57, x > 8 ? 14.17 : 12.94, 15.63, 16.49, .43)),
  opening(south, 5.36, .92, 14.26, 15.43, 16.18, .36),
  opening(south, 6.85, 1.29, 14.12, 15.53, 16.31, .41),
  opening(south, 6.85, 1.14, 11.35, 13.39, 13.39, .34),
  opening(south, 10.11, 1.43, 10.52, 12.82, 13.57, .54),
  opening(south, 13.42, 1.15, 11.28, 13.34, 13.34, .35),
  ...[-11.24, -6.70, -2.42, 1.82, 6.28, 10.04, 13.43].map(u =>
    opening(north, -u, 1.53, 12.96, 15.53, 16.37, .42)),
  ...[-11.24, -6.70].map(u => opening(north, -u, 2.45, 10.98, 11.19, 11.57, .24)),
  ...[-2.45, 2.45].flatMap(u => [
    opening(east, u, 1.37, 14.53, 16.04, 16.80, .42),
    opening(east, u, 1.21, 11.16, 13.63, 13.63, .35),
  ]),
  oculus(east, 0, 19.27, .73, .36),
];

const towerOpenings = [
  oculus(west, 0, 26.24, .81, .26),
  ...[northTower, southTower, rearTower].flatMap(at => [
    oculus(at, 0, 26.24, .81, .26),
    opening(at, 0, .95, 22.42, 23.99, 24.48, .33),
  ]),
];

const building = union([
  hall, tower, towerTop, ...towerFrontPiers, ...southPiers, ...northPiers, ...eastPiers, ...portal,
]);
const church = [...westOpenings, ...wallOpenings, ...towerOpenings]
  .reduce((mesh, cutout) => mesh.subtract(cutout), building);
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
    name: 'Het Witte Kerkje (Huis ter Heide)', origin, xAxis, groundOffsetMetres: -.05,
    groundSamplePoints: [
      [-16.08, -1.20], [-16.10, 1.00], [-16.01, 3.30], [-15.72, 5.37], [-15.16, 7.14], [-12.86, 7.14],
      [-11.02, 7.60], [-8.71, 7.53], [-6.47, 7.53], [-4.17, 7.50], [-1.93, 7.41], [.37, 7.48],
      [2.61, 7.47], [4.91, 7.46], [7.18, 7.42], [9.48, 7.42], [11.77, 7.40], [13.95, 7.26],
      [15.53, 8.05], [17.18, 6.45], [17.57, 3.05], [17.57, .75], [17.56, -1.55], [17.55, -3.86],
      [17.00, -7.19], [15.39, -8.84], [13.71, -7.65], [11.41, -7.70], [9.18, -7.67], [6.88, -7.67],
      [4.73, -7.60], [2.43, -7.75], [.37, -7.61], [-1.94, -7.69], [-4.15, -7.60], [-6.45, -7.55],
      [-8.76, -7.57], [-11.06, -7.63], [-12.79, -7.12], [-15.09, -7.13], [-15.72, -5.43], [-16.12, -3.51],
    ],
    replacesBuildings: ['NL.IMBAG.Pand.0355100000720839'],
  },
  title: 'Het Witte Kerkje in Huis ter Heide',
});
