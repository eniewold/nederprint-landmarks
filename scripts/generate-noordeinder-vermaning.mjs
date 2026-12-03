// Noordeinder Vermaning, Noordeinde 18.
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'noordeinder-vermaning';
const origin = [117629, 509468];
const angle = -9.15 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -1.42;
const base = -1.05;
const z = nap => nap - groundNap;
const hallPlan = [[-9.61, -4.30], [6.50, -4.30], [6.52, 4.60], [-9.61, 4.61]];
const hallPlanes = [[.004, .760, 9.444], [0, -.751, 9.849]];

function roof(plan, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(plan, base, z(11)));
}

const hall = roof(hallPlan, hallPlanes);
const vestry = roof([[6.35, -3.17], [10.45, -3.16], [10.51, 3.49], [6.35, 3.49]], [
  [-.010, .831, 5.069], [-.007, -.803, 5.494], [-1.283, .002, 15.955],
]);

// De topgevels lopen enkele decimeters voor de pannen en boven de dakvlakken.
const gablePlanes = hallPlanes.map(([a, b, c]) => [a, b, c + .19]);
const westGable = roof(rect(-9.78, -4.27, -9.25, 4.56), gablePlanes);
const eastGable = roof(rect(6.23, -4.28, 6.66, 4.58), gablePlanes);

function ornament(x, y, foot, tip) {
  return hull([
    ...ring3(rect(x - .46, y - .46, x + .46, y + .46), z(foot)),
    ...ring3(rect(x - .45, y - .45, x + .45, y + .45), z(foot + .34)),
    [x, y, z(tip)],
  ]);
}
const pilasters = [
  box(-10.00, -4.50, base, -9.02, -3.55, z(6.58)),
  box(-10.0, 3.82, base, -9.02, 4.78, z(6.69)),
  box(6.08, -4.45, base, 6.72, -3.77, z(6.55)),
  box(6.09, 4.09, base, 6.72, 4.74, z(6.66)),
];
for (const x of [-6.65, -3.40, -.23, 3.04]) {
  pilasters.push(
    box(x - .45, -4.48, base, x + .45, -4.09, z(6.09)),
    box(x - .45, 4.36, base, x + .45, 4.78, z(6.32)),
  );
}

function facade(x, y, nx, ny) {
  return (u, depth) => [x - ny * u + nx * depth, y + nx * u + ny * depth];
}
function arched(at, width, sill, spring, rise, depth) {
  const radius = width / 2;
  const contour = [[-radius, sill], [radius, sill], ...Array.from({ length: 7 }, (_, i) => {
    const angle = i * Math.PI / 6;
    return [radius * Math.cos(angle), spring + rise * Math.sin(angle)];
  })];
  const section = (outside, drop) => contour.map(([u, h], i) => [
    ...at(u, outside), z(h - (i >= 2 ? drop : 0)),
  ]);
  return hull([...section(.29, -.34), ...section(-depth, depth + .12)]);
}
function rectangular(at, width, sill, top, depth) {
  const half = width / 2;
  const section = (outside, drop) => [
    [...at(-half, outside), z(sill)], [...at(half, outside), z(sill)],
    [...at(half, outside), z(top - drop)], [...at(-half, outside), z(top - drop)],
  ];
  return hull([...section(.31, -.34), ...section(-depth, depth + .11)]);
}

const roseFace = facade(-9.78, .24, -1, 0);
const rose = hull([.28, -.41].flatMap(d => Array.from({ length: 16 }, (_, i) => {
  const theta = 2 * Math.PI * i / 16;
  const upper = Math.sin(theta);
  const height = 7.30 + .93 * upper - (d < 0 ? .86 : 0);
  return [...roseFace(.90 * Math.cos(theta), d), z(height)];
})));
const recesses = [
  rose,
  arched(facade(-9.78, .21, -1, 0), 1.89, -.90, 2.00, .78, .53),
  arched(facade(-9.78, -2.29, -1, 0), 1.30, 1.27, 3.79, .61, .44),
  arched(facade(-9.78, 2.70, -1, 0), 1.33, 1.27, 3.79, .62, .44),
  rectangular(facade(10.49, -1.14, 1, -.009), .97, .35, 2.65, .34),
  rectangular(facade(10.49, .96, 1, -.009), .97, .35, 2.65, .34),
  rectangular(facade(8.42, 3.49, 0, 1), .92, .35, 2.57, .34),
  rectangular(facade(7.46, -3.17, 0, -1), 1.01, -.98, 1.53, .37),
];
for (const x of [-5.00, -1.80, 1.42, 4.72]) {
  recesses.push(
    arched(facade(x, -4.30, 0, -1), 1.40, 1.26, 4.16, .69, .43),
    arched(facade(x, 4.605, 0, 1), 1.40, 1.28, 4.18, .69, .43),
  );
}
const step = box(-10.48, -1.02, base, -9.46, 1.46, z(-.98));
const body = union([
  hall, vestry, westGable, eastGable, step, ...pilasters,
  ornament(-9.31, .24, 8.79, 10.36),
  ornament(-9.51, -4.02, 6.35, 7.25),
  ornament(-9.51, 4.30, 6.46, 7.35),
]).subtract(union(recesses));

const pieces = body.decompose();
if (body.status() !== 'NoError' || body.genus() !== 0 || pieces.length !== 1) {
  throw new Error(JSON.stringify({
    genus: body.genus(), pieces: pieces.map(part => [part.volume(), part.boundingBox()]),
  }));
}
const steepFaces = downFaces(body, base);
if (steepFaces.length) throw new Error(JSON.stringify(steepFaces));

await writeLandmark({
  slug, base, nodes: [['building:vermaning', body]],
  catalog: {
    name: 'Noordeinder Vermaning (Noordeinde)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-11.5, -2.6], [-11.5, 0], [-11.5, 2.9], [-8, -6.0], [-5, -6.1],
      [-2, -6.2], [1, -6.1], [4, -6.1], [7, -5.7], [10, -5.5], [12.4, -2.9], [12.3, .1],
      [12.3, 2.9], [9, 5.1], [6, 6.1], [3, 6.2], [-3, 6.0], [-8, 6.1]],
    replacesBuildings: ['NL.IMBAG.Pand.0365100000000603'],
    description: 'Doopsgezinde zaalkerk met drie gevelbekroningen, roosvenster, rondboogvensters en lagere consistorie onder schilddak.',
    realWorld: {
      construction: '1874, J.H. Lehman', protection: 'rijksmonument 506481',
      groundNapM: groundNap, ridgeNapM: 9.66, vestryRidgeNapM: 5.22, frontTipNapM: 10.36, bagFootprintM2: 169.94,
    },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/506481',
      'https://www.erfgoedalkmaar.nl/kerkenvisies/noordeinder-vermaning-kerkenpaspoort/',
      'https://www.erfgoedalkmaar.nl/monumenten/fotogalerij-noordeinder-vermaning/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0365100000000603',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
