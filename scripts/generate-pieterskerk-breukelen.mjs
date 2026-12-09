import {
  circle, downFaces, hull, prism, rect, ring3, union, writeLandmark,
} from './efteling-kit.mjs';

const slug = 'pieterskerk-breukelen';
const origin = [128601, 464916];
const angle = 6.54 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.17;
const base = Math.fround(-0.56);
const z = (nap) => nap - groundNap;

// PDOK BAG, 0311100000005695, transformed from RD to the direction of the nave ridge.
const outline = [
  [-24.88, 3.80], [-24.93, -3.43], [-18.75, -3.47], [-18.79, -4.46], [-19.95, -5.19],
  [-19.37, -5.92], [-19.36, -8.40], [-19.12, -9.23], [-18.38, -10.45], [-17.62, -10.91],
  [-14.81, -10.93], [-14.05, -10.49], [-13.32, -9.24], [-13.06, -6.50], [-12.59, -6.51],
  [-12.54, -5.35], [1.59, -5.56], [1.52, -10.25], [0.95, -10.82], [1.36, -11.28],
  [1.95, -10.75], [10.59, -10.75], [11.13, -11.31], [11.74, -10.82], [11.13, -10.26],
  [11.11, -8.82], [15.40, -8.75], [16.88, -7.29], [16.86, -5.97], [17.81, -5.97],
  [17.82, -4.92], [20.23, -4.92], [20.30, -5.95], [20.95, -5.94], [20.95, -4.85],
  [23.11, -4.20], [23.76, -5.10], [24.31, -4.71], [23.73, -3.74], [25.15, -1.97],
  [26.12, -2.34], [26.13, 1.82], [25.16, 1.50], [24.39, 2.51], [23.80, 3.40],
  [24.44, 4.27], [23.92, 4.66], [23.27, 3.78], [21.15, 4.58], [21.10, 5.56],
  [20.50, 5.62], [20.47, 4.60], [17.92, 4.60], [17.95, 5.66], [17.34, 5.66],
  [17.48, 10.23], [11.66, 10.29], [11.96, 10.58], [11.50, 11.06], [10.88, 10.52],
  [2.26, 10.61], [1.74, 11.20], [1.22, 10.74], [1.79, 10.11], [1.77, 9.04],
  [-1.71, 9.12], [-2.14, 9.62], [-2.49, 9.27], [-1.96, 8.76], [-6.72, 8.87],
  [-7.55, 8.04], [-7.56, 6.67], [-8.39, 6.68], [-8.42, 5.53], [-12.48, 5.61],
  [-18.20, 5.72], [-19.38, 6.41], [-19.84, 5.60], [-18.65, 4.86], [-18.67, 3.69],
];
const footprint = prism(outline, base, z(50));

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, height]) => {
    const normal = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / normal, b / normal, -1 / normal], -z(height) / normal);
  }, prism(outline, base, z(50))).intersect(footprint);
}

const northNave = [0.002, -1.403, 18.203];
const southNave = [0.020, 1.416, 18.248];
const nave = roofed(rect(-19.99, -6.52, 6.79, 6.50), [northNave, southNave]);
const choir = roofed(rect(6.39, -5.96, 25.22, 5.83), [
  [-0.001, -1.432, 18.424], southNave, [-1.177, -0.733, 42.08], [-1.279, 0.627, 44.501],
]);
const northArm = roofed(rect(1.11, -0.37, 12.09, 11.22), [
  [1.471, -0.013, 9.108], [-1.429, 0.093, 27.178],
]);
const southArm = roofed(rect(0.82, -11.35, 12.36, 0.38), [
  [1.490, -0.039, 8.985], [-1.391, -0.037, 26.923],
]);

// Each lower wing has its own roof. Values are simplified from the 3D BAG planes.
const northChapel = roofed(rect(11.45, 5.30, 17.50, 10.32), [
  [0, -1.709, 22.725], [-0.020, 1.666, -3.886],
  [-1.185, 0.031, 25.548], [1.155, -0.048, -7.083],
]);
const northLink = roofed(rect(10.98, 4.56, 17.48, 7.30), [[0, 0, 5.37]]);
const southChapel = roofed(rect(10.99, -8.94, 17.88, -4.60), [
  [0.035, -1.573, -1.458], [-1.325, 0.354, 30.878], [-0.054, 1.301, 18.170],
]);
const vestry = roofed(rect(-8.52, 4.99, 1.89, 9.68), [
  [0, 0.91, 4.31], [0, -1.03, 19.03], [0, 0, 10.15],
]);
const vestryGable = roofed(rect(-2.51, 6.08, 1.88, 9.66), [
  [2.233, -0.034, 11.744], [-2.152, -0.135, 11.512], [-0.104, -2.461, 29.012],
]);

function taper(lower, bottom, upper, top) {
  return hull([...ring3(lower, bottom), ...ring3(upper, top)]);
}

// The octagonal Gunterstein burial chapel and its rounded slate roof.
const chapelCentre = [-16.24, -7.88];
const chapelRing = (radius) => circle(chapelCentre, radius, 8, Math.PI / 8);
const gunterstein = [
  prism(chapelRing(3.43), base, z(8.35)).intersect(footprint),
  taper(chapelRing(3.40), z(8.28), chapelRing(2.94), z(9.32)).intersect(footprint),
  taper(chapelRing(2.93), z(9.30), chapelRing(1.96), z(10.45)).intersect(footprint),
  taper(chapelRing(1.95), z(10.43), chapelRing(0.85), z(11.17)).intersect(footprint),
  hull([...ring3(chapelRing(0.84), z(11.15)), [chapelCentre[0], chapelCentre[1], z(11.55)]]),
];

const towerCentre = [-21.89, 0.18];
const baseShaft = rect(-24.93, -3.47, -18.29, 3.81);
const middleShaft = rect(-24.82, -3.38, -18.40, 3.69);
const upperShaft = rect(-24.61, -3.14, -18.59, 3.49);
const cornice = rect(-24.81, -3.35, -18.40, 3.68);
const octagon = (r) => circle(towerCentre, r, 8, Math.PI / 8);
const tower = [
  taper(baseShaft, base, middleShaft, z(17.46)),
  taper(middleShaft, z(17.41), upperShaft, z(28.89)),
  taper(upperShaft, z(28.78), cornice, z(29.67)),
  taper(rect(-24.80, -3.34, -18.41, 3.67), z(29.66), octagon(2.15), z(35.72)),
  hull([...ring3(octagon(2.15), z(35.70)), [-21.87, 0.23, z(45.75)]]),
];

function facePoints([x, y], [nx, ny], shape, depth) {
  return shape.map(([u, nap]) => [x - u * ny + depth * nx, y + u * nx + depth * ny, z(nap)]);
}

function niche(point, normal, width, sill, head, rise, depth = 0.38) {
  const w = width / 2;
  const spring = head - rise;
  const shape = [
    [-w, sill], [w, sill], [w, spring], [0.73 * w, spring + 0.58 * rise],
    [0, head], [-0.73 * w, spring + 0.58 * rise], [-w, spring],
  ];
  const tilt = ([u, h], offset) => [u, h > sill + 0.02 ? h + offset : h];
  return hull([
    ...facePoints(point, normal, shape.map((p) => tilt(p, -1.40 * depth)), -depth),
    ...facePoints(point, normal, shape, 0),
    ...facePoints(point, normal, shape.map((p) => tilt(p, 0.94)), 0.70),
  ]);
}

const facade = [];
const recesses = [];
for (const [y, direction, windowXs] of [
  [5.64, 1, [-16.51, -12.02, -9.65]], [-5.47, -1, [-11.61, -7.39, -2.61]],
]) {
  for (const x of windowXs) recesses.push(niche([x, y], [0, direction], 1.67, 2.62, 9.38, 1.30));
}
for (const [p, normal] of [
  [[6.51, 10.58], [0, 1]], [[6.14, -10.75], [0, -1]], [[1.63, -8.19], [-1, 0]],
  [[19.29, 4.62], [0, 1]], [[22.14, 4.18], [0.32, 0.947]],
  [[24.56, 2.60], [0.83, 0.558]], [[25.14, -0.11], [1, 0]],
  [[24.56, -2.81], [0.83, -0.558]], [[22.10, -4.44], [0.30, -0.954]],
  [[19.15, -4.91], [0, -1]],
]) {
  recesses.push(niche(p, normal, 1.50, p[0] > 24 ? 4.75 : 2.62, 9.11, 1.27));
}
for (const [p, normal] of [
  [[16.06, -8.11], [0.707, -0.707]],
  [[14.39, 10.23], [0, 1]],
  [[-16.24, -10.91], [0, -1]],
  [[-19.32, -7.55], [-1, 0]],
]) {
  recesses.push(niche(p, normal, 0.98, 2.25, 6.35, 0.65));
}
for (const [p, normal] of [
  [[-24.65, 0.18], [-1, 0]], [[-18.52, 0.18], [1, 0]],
  [[-21.75, -3.18], [0, -1]], [[-21.75, 3.55], [0, 1]],
]) {
  recesses.push(niche(p, normal, 1.06, 21.29, 25.91, 0.63, 0.45));
  const clock = circle([0, 27.29], 0.76, 18);
  recesses.push(hull([
    ...facePoints(p, normal, clock.map(([u, nap]) => [u, nap - 0.32]), -0.30),
    ...facePoints(p, normal, clock, 0),
    ...facePoints(p, normal, clock.map(([u, nap]) => [u, nap + 0.60]), 0.54),
  ]));
  if (normal[0] !== 1) recesses.push(niche(p, normal, 0.94, 7.30, 10.69, 0.64, 0.65));
}

function supportPier(point, normal, width, depth, height) {
  const w = width / 2;
  const floor = groundNap + base;
  return hull([
    ...facePoints(point, normal, rect(-w, floor, w, height), -0.16),
    ...facePoints(point, normal, rect(-w, floor, w, height - 1.60 * depth), depth),
  ]);
}

for (const [p, normal, width, depth, height] of [
  [[-24.67, -2.75], [-1, 0], 0.86, 0.38, 15.58],
  [[-24.67, 2.95], [-1, 0], 0.86, 0.38, 15.58],
  [[-13.35, 5.57], [0, 1], 0.67, 0.48, 7.92],
  [[-17.45, 5.64], [0, 1], 0.67, 0.45, 7.92],
  [[-8.51, -5.38], [0, -1], 0.69, 0.48, 7.88],
  [[-4.45, -5.43], [0, -1], 0.69, 0.48, 7.88],
  [[0.08, -5.50], [0, -1], 0.69, 0.48, 7.88],
]) {
  facade.push(supportPier(p, normal, width, depth, height));
}

// Low classical portal set into the east face of the polygonal choir.
const eastPortal = roofed(rect(24.72, -2.36, 26.15, 1.86), [[-0.45, 0, 18.15], [0, 0, 6.31]]);
facade.push(eastPortal);
recesses.push(niche([26.10, -0.25], [1, 0], 1.74, 1.20, 4.85, 0.74, 0.59));
recesses.push(niche([-24.87, 0.08], [-1, 0], 1.52, 1.12, 4.36, 0.66, 0.51));

const church = union([
  nave, choir, northArm, southArm, northChapel, northLink, southChapel,
  vestry, vestryGable, ...gunterstein, ...tower, ...facade,
]).subtract(union(recesses)).simplify(0.0025);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Onverwachte volumes: ' + JSON.stringify(church.decompose().map(part => [part.volume(), part.boundingBox()])));
}
const unsupported = downFaces(church, base).filter(({ area }) => area > 0.02);
if (unsupported.length) throw new Error('Steunvlakken boven het maaiveld: ' + JSON.stringify(unsupported));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Pieterskerk (Breukelen)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-26.1, -3.8], [-26.1, 3.6], [-15.5, 6.9], [-4.5, 10.0], [5.5, 12.5],
      [14.0, 12.3], [20.1, 6.6], [26.9, 2.1], [27.2, -3.6], [20.5, -7.1],
      [14.3, -10.4], [6.8, -12.6], [-5.5, -6.8], [-15.8, -12.1]],
    replacesBuildings: ['NL.IMBAG.Pand.0311100000005695'],
    description: 'Laatgotische Pieterskerk met twee transeptarmen, polygonale koorsluiting, westtoren met naaldspits, aangebouwde kapellen en een achthoekige grafkapel met koepeldak. Lokale x-as van de toren naar het koor.',
    realWorld: {
      address: 'Straatweg 59, 3621 BH Breukelen',
      monument: 'rijksmonument 10609', medievalWork: '15e eeuw',
      westTower: 1705, bagRecordedYear: 1930, groundNapM: groundNap,
      naveRidgeNapM: 18.24, transeptRidgeNapM: 18.68, highestAHNNapM: 46.05,
    },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/10609',
      'https://www.stichtsevecht.nl/fileadmin/stichtsevecht_website/Over_de_gemeente/Gemeentelijke_organisatie/Ambities/Kerkenvisie_Stichtse_Vecht.pdf#page=56',
      'https://www.pieterskerk.info/gebouwhuur-orgel/',
      'https://vriendenvandepieterskerk.nl/nieuwe-wijzerplaten-op-de-pieterskerk/',
      'https://www.openstreetmap.org/way/285244028',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0311100000005695',
      'https://www.ahn.nl/ahn-viewer',
    ],
  },
});

