// Lutherse Kerk in Leerdam. De gezwenkte gevel sluit vóór het zadeldak.
// Het lage tussenlid verbindt de kerkzaal met de dwarse achterbouw.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'lutherse-kerk-leerdam';
const origin = [134607, 433696];
const angle = -70.8 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.80;
const base = -.65;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const d = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / d, b / d, -1 / d], -z(c) / d);
  }, prism(outline, base, z(14)));
}

const hall = roofed([
  [1.97, -3.18], [13.07, -3.21], [13.12, 3.90], [1.96, 3.94],
  [1.96, 2.67], [1.56, 2.67], [1.56, -1.86], [1.97, -1.86],
], [[.011, -1.140, 11.973], [.009, 1.108, 10.462]]);

const rearWing = roofed([
  [-8.59, -4.63], [-.96, -4.65], [-1.00, 5.25], [-8.56, 5.27],
], [[.455, .002, 8.867], [-.369, -.001, 4.639]]);
const link = roofed([
  [-1.15, -1.88], [2.13, -1.89], [2.12, 2.70], [-1.15, 2.71],
], [[-.159, -.005, 4.984]]);
const rearRidgeCap = hull([
  ...ring3(rect(1.58, .19, 2.51, 1.13), z(10.49)),
  ...ring3(rect(1.58, .19, 2.51, 1.13), z(11.45)),
  ...ring3(rect(1.59, .21, 2.43, 1.10), z(11.77)),
]);

// De contour volgt de gemeten gevelbreedte en de verhoudingen op de buitenfoto.
const frontX = 13.31;
const frontCentre = .35;
const shoulderToCrown = [
  [3.55, 7.72], [3.50, 8.15], [3.32, 8.59], [3.07, 8.91], [2.76, 9.16],
  [2.37, 9.39], [2.01, 9.66], [1.77, 9.96], [1.67, 10.25], [1.65, 10.66],
  [1.42, 11.05], [1.04, 11.40], [.56, 11.61], [0, 11.69],
];
const gableProfile = [
  [frontCentre - 3.55, base], [frontCentre + 3.55, base],
  ...shoulderToCrown.map(([offset, nap]) => [frontCentre + offset, z(nap)]),
  ...shoulderToCrown.slice(0, -1).reverse().map(([offset, nap]) => [frontCentre - offset, z(nap)]),
];
const streetGable = prism(gableProfile, 0, .48).rotate([90, 0, 90])
  .translate([frontX - .48, 0, 0]);

const face = (x, y, nx, ny) =>
  (u, depth) => [x - ny * u + nx * depth, y + nx * u + ny * depth];
const front = face(frontX, frontCentre, 1, 0);

function relief(at, u, edges, depth) {
  const rise = (depth + .38) * .68;
  const row = (d, h) => edges.map(([side, nap, lintel]) =>
    [...at(u + side, d), z(nap + (lintel ? h : 0))]);
  return hull([...row(-depth, -rise), ...row(.38, rise)]);
}

function opening(at, u, width, sill, shoulder, head, depth) {
  const r = width / 2;
  if (head === shoulder) {
    return relief(at, u, [[-r, sill], [r, sill], [r, head, true], [-r, head, true]], depth);
  }
  return relief(at, u, [[-r, sill], [r, sill], [r, shoulder, true], [.72 * r, shoulder + .72 * (head - shoulder), true],
    [0, head, true], [-.72 * r, shoulder + .72 * (head - shoulder), true], [-r, shoulder, true]], depth);
}

function oculus(at, nap, radius) {
  const points = Array.from({ length: 14 }, (_, i) => {
    const a = i * Math.PI / 7;
    return [radius * Math.cos(a), nap + radius * Math.sin(a), i > 0 && i < 7];
  });
  return relief(at, 0, points, .34);
}

function cornice(width, nap, projection) {
  const row = (d, h) => ring3([front(-width / 2, d), front(width / 2, d)], z(h));
  return hull([...row(-.19, nap - .55), ...row(projection, nap),
    ...row(projection, nap + .18), ...row(-.19, nap + .13)]);
}

function pediment(width, nap) {
  const row = (d, h) => [
    [...front(-width / 2, d), z(nap - .15 + h)], [...front(width / 2, d), z(nap - .15 + h)],
    [...front(0, d), z(nap + .48 + h)],
  ];
  return hull([...row(-.28, -.38), ...row(.35, .29)]);
}

const entrance = [
  prism(rect(13.13, -.67, 13.52, 1.37), base, z(5.43)),
  prism(rect(13.30, -.56, 13.69, 1.26), base, z(2.16)),
  pediment(2.32, 5.48),
  cornice(3.20, 10.50, .23),
];
const entryFace = face(13.52, frontCentre, 1, 0);

const openings = [
  opening(entryFace, 0, 1.52, 2.17, 4.67, 4.67, .49),
  opening(entryFace, 0, 1.52, 4.77, 5.25, 5.25, .34),
  ...[-1.85, 1.85].map(u => opening(front, u, 1.43, 4.56, 6.87, 7.55, .50)),
  oculus(front, 8.60, .69),
  ...[3.43, 6.49, 9.55].map(x =>
    opening(face(x, -3.20, 0, -1), 0, 1.35, 3.84, 5.82, 6.55, .44)),
  ...[3.49, 6.55, 9.61].map(x =>
    opening(face(x, 3.92, 0, 1), 0, 1.38, 4.11, 6.24, 6.97, .44)),
];

const building = union([hall, rearWing, link, rearRidgeCap, streetGable, ...entrance]);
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
    name: 'Lutherse Kerk (Leerdam)', origin, xAxis, groundOffsetMetres: -.05,
    groundSamplePoints: [
      [-1.69, -6.85], [-5.38, -6.84], [-7.22, -6.84], [-9.07, -6.83], [-10.78, -6.70],
      [-10.78, -4.85], [-10.77, -3.01], [1.44, 6.13], [3.29, 6.13], [5.13, 6.12], [6.98, 6.12],
      [8.82, 6.11], [10.67, 6.11], [12.51, 6.10], [14.36, 6.10], [15.54, 5.43],
      [15.53, 3.59], [15.53, 1.74], [15.52, -.10], [15.52, -1.95], [15.51, -3.79],
      [15.29, -5.42], [13.44, -5.42], [11.60, -5.41], [9.75, -5.41], [7.91, -5.40],
      [6.07, -5.40], [4.22, -5.39], [2.38, -5.39], [1.26, -6.11], [.16, -6.86],
    ],
    replacesBuildings: ['NL.IMBAG.Pand.0545100000338440'],
  },
  title: 'Lutherse Kerk in Leerdam',
});
