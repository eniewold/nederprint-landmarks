import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-bavokerk-ursem';
const origin = [121337, 515553];
const angle = -25.90 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -1.60;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const loft = sections => hull(sections.flatMap(([poly, nap]) => ring3(poly, z(nap))));

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -z(c) / n);
  }, prism(outline, base, z(28)));
}

// Doorlopend zadeldak over het schip en beide zijbeuken. De gemetselde
// kopgevels tekenen zich iets boven de pannen af.
const naveRidge = 16.65;
const naveY = -2.135;
const incline = 1.294;
const naveRoof = [[0, incline, naveRidge - incline * naveY], [0, -incline, naveRidge + incline * naveY]];
const nave = roofed([[-15.63, -11.88], [-2.58, -11.92], [11.64, -12.02],
  [11.70, 7.72], [-2.23, 7.63], [-15.64, 7.54]], naveRoof);
const gables = [
  roofed(rect(-15.76, -11.88, -15.36, 7.54), naveRoof.map(([a, b, c]) => [a, b, c + .26])),
  roofed(rect(11.43, -12.02, 11.76, 7.72), naveRoof.map(([a, b, c]) => [a, b, c + .25])),
];

// De driezijdige sluiting heeft een eigen schildkap met een lagere nok
// en een flauwer vlak op de kop. De lage sacristie sluit aan op de noordflank.
const apseOutline = [[11.49, -7.78], [14.86, -7.78], [17.36, -5.10],
  [17.37, .82], [15.03, 2.98], [11.49, 3.36]];
const apse = roofed(apseOutline, [
  [-.52, .81, 19.42],
  [-.337, -1.259, 13.277],
  [-1.12, 0, 25.11],
]);
const apseEnd = roofed(apseOutline, [
  [-.201, .364, 12.335], [-.108, -.453, 9.501], [-.502, -.011, 15.331],
]);
const sacristy = roofed([[10.74, 3.08], [13.63, 2.89], [15.08, 2.98], [15.96, 3.91],
  [15.97, 10.02], [11.70, 10.54], [10.80, 9.37]], [
  [.829, 0, -6.82], [-.897, 0, 16.71], [-.018, -1.18, 15.15],
]);
const northRooms = [
  roofed(rect(-2.20, 7.32, 3.23, 14.43), [[.010, -.005, 2.12]]),
  roofed([[3.16, 7.31], [11.60, 7.31], [11.73, 9.72], [15.97, 9.96], [15.97, 15.72],
    [6.36, 14.82], [3.16, 14.43]], [[.025, .014, .99]]),
  roofed([[6.35, 7.36], [10.86, 7.36], [11.08, 10.29], [9.08, 11.25],
    [6.29, 11.19]], [[-.006, -.053, 2.60]]),
];

// Het zijportaal aan de Drechterlandsedijk staat met de eigen nok
// dwars op het schip. Aan de andere kant ligt het lagere dienstportaal.
const southPortal = roofed(rect(-2.60, -15.44, 2.41, -11.55),
  [[1.117, 0, 3.53], [-1.128, 0, 3.57]]);
const eastGableFinial = loft([
  [rect(11.17, -2.51, 11.68, -1.76), 15.32],
  [rect(11.17, -2.53, 11.97, -1.74), 17.76],
  [rect(11.35, -2.38, 11.80, -1.89), 18.00],
]);

const tower = { west: -20.01, south: -4.29, east: -15.42, north: .22 };
const tc = [-17.72, -2.06];
const square = half => rect(tc[0] - half, tc[1] - half, tc[0] + half, tc[1] + half);
const towerShaft = box(tower.west, tower.south, base, tower.east, tower.north, z(24.68));
const westEntry = roofed(rect(-20.62, -4.27, -19.80, .19), [[1.16, 0, 27.13]]);
const towerCornice = loft([
  [rect(-19.99, -4.27, -15.44, .20), 24.13],
  [rect(-20.24, -4.54, -15.18, .46), 24.46],
  [rect(-20.24, -4.54, -15.18, .46), 24.70],
]);
const spire = loft([[square(1.43), 24.67], [square(.10), 33.25], [[tc], 33.65]]);

// Veelhoekige traptorens flankeren de ingang. Hun drie naar buiten
// gekeerde dakvlakken komen samen aan de schacht van de hoofdtoren.
const southStair = [[-20.05, -4.22], [-20.05, -6.28], [-18.78, -7.47],
  [-15.51, -7.48], [-15.52, -4.22]];
const northStair = [[-20.00, .14], [-15.56, .14], [-15.55, 3.20],
  [-18.72, 3.21], [-19.99, 2.27]];
const stairTowers = [
  loft([[southStair, floor], [southStair, 5.37], [[[-16.95, -4.28]], 8.59]]),
  loft([[northStair, floor], [northStair, 5.31], [[[-16.84, .19]], 8.50]]),
];

function face(x, y, nx, ny) {
  return (u, depth) => [x - ny * u + nx * depth, y + nx * u + ny * depth];
}

function edgeFace(a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const length = Math.hypot(dx, dy);
  return face((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, dy / length, -dx / length);
}

function pier(project, width, reach, shoulder, head) {
  const section = (half, front) => [
    project(-half, -.22), project(half, -.22), project(half, front), project(-half, front),
  ];
  return loft([
    [section(width / 2, reach), floor],
    [section(width / 2, reach), shoulder],
    [section(width / 2, -.06), head],
  ]);
}

const buttresses = [
  ...[-3.89, -.21].flatMap(y => [
    pier(face(-20.00, y, -1, 0), 1.10, .57, 6.42, 7.24),
    pier(face(-19.98, y, -1, 0), .90, .28, 12.92, 14.52),
  ]),
  ...[-11.87, -5.81, 5.12, 10.60].map(x =>
    pier(face(x, -11.93, 0, -1), 1.00, .47, 2.34, 4.12)),
  ...[-11.91, -5.70, 3.95, 10.48].map(x =>
    pier(face(x, 7.57, 0, 1), .97, .44, 2.27, 4.36)),
];

// Blinde nissen: het plafond loopt naar buiten omhoog. Ook de bovenrand
// van een ronde nis blijft daardoor steiler dan de printhoek.
function blindCut(project, profile, depth) {
  return hull([-depth, .50].flatMap(d => profile.map(([u, nap]) =>
    [...project(u, d), z(nap + 1.22 * d)])));
}

function arch(project, width, sill, spring, tip, depth = .34) {
  const h = width / 2;
  const r = tip - spring;
  return blindCut(project, [
    [-h, sill], [h, sill], [h, spring], [.83*h, spring + .57*r],
    [.48*h, spring + .89*r], [0, tip], [-.48*h, spring + .89*r],
    [-.83*h, spring + .57*r], [-h, spring],
  ], depth);
}

const towerFaces = [
  face(-20.01, tc[1], -1, 0), face(-15.42, tc[1], 1, 0),
  face(tc[0], -4.29, 0, -1), face(tc[0], .22, 0, 1),
];
const cuts = [
  arch(face(-20.62, tc[1], -1, 0), 2.20, -1.48, 1.53, 2.85, .58),
  arch(towerFaces[0], 1.15, 8.47, 9.27, 10.00, .40),
  arch(towerFaces[0], 1.63, 4.02, 4.89, 5.79, .40),
  ...towerFaces.flatMap(project => [
    arch(project, 1.12, 16.48, 20.10, 20.87, .43),
    blindCut(project, circle([0,22.64], 1.03, 14, Math.PI/14), .34),
  ]),
  arch(face(-.07, -15.44, 0, -1), 2.07, -1.52, .67, 2.38, .44),
  arch(face(13.13, 10.25, .10, .995), 1.06, -.89, .78, 1.55, .28),
];
for (const project of [
  face(-20.04, -5.22, -1, 0), edgeFace(southStair[1], southStair[2]),
  face(-16.99, -7.48, 0, -1), face(-19.99, 1.19, -1, 0),
  edgeFace(northStair[3], northStair[4]), face(-16.87, 3.20, 0, 1),
]) {
  cuts.push(arch(project, .95, 3.04, 4.24, 4.82));
}
for (const x of [-13.61, -8.78, -4.45, 4.71, 8.59]) {
  for (const offset of [-1.00, 0, 1.00]) {
    const southY = -11.94 - (x + 2.5) * .006;
    cuts.push(arch(face(x + offset, southY, 0, -1), .90, .49, 2.33, 2.95, .34));
    if (x + offset < -2.40) {
      cuts.push(arch(face(x + offset, 7.56, 0, 1), .91, .58, 2.46, 3.11, .33));
    }
  }
}
for (const [a, b] of [
  [[14.86, -7.78], [17.36, -5.10]], [[17.36, -5.10], [17.37, .82]],
  [[17.37, .82], [15.03, 2.98]],
]) {
  const project = edgeFace(a, b);
  const step = Math.hypot(b[0] - a[0], b[1] - a[1]) > 5 ? 1.34 : 1.06;
  for (const shift of [-step, 0, step]) {
    cuts.push(arch((u, depth) => project(u + shift, depth), .90, 4.12, 4.95, 5.47, .37));
  }
}

const silhouette = union([nave, ...gables, apse, apseEnd, sacristy, ...northRooms,
  southPortal, eastGableFinial, towerShaft, westEntry, towerCornice, spire,
  ...stairTowers, ...buttresses]);
const landmark = silhouette.subtract(union(cuts));
if (landmark.status() !== 'NoError' || landmark.decompose().length !== 1 || landmark.genus() !== 0) {
  throw Error(JSON.stringify({ status: landmark.status(), genus: landmark.genus(),
    parts: landmark.decompose().map(part => [part.volume(), part.boundingBox()]) }));
}
const tooSteep = downFaces(landmark, base);
if (tooSteep.length) throw Error(JSON.stringify(tooSteep));

await writeLandmark({
  slug, base, nodes: [['building:kerk', landmark]],
  catalog: {
    name: 'Sint-Bavokerk (Ursem)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-21.75,-3.85],[-21.70,.30],[-20.85,3.54],[-17.77,4.27],
      [-16.30,8.94],[-11.67,9.16],[-6.58,9.10],[-3.40,9.45],[-3.26,14.82],
      [1.71,15.51],[6.08,15.84],[12.15,16.78],[16.77,15.69],[17.04,10.07],
      [18.43,1.33],[18.45,-4.58],[15.42,-8.70],[12.78,-11.03],[12.67,-12.94],
      [7.64,-13.21],[3.77,-13.46],[3.40,-16.31],[-2.96,-16.48],[-4.08,-12.93],
      [-9.34,-13.21],[-15.55,-12.93],[-16.64,-10.07],[-19.45,-8.58],[-21.03,-6.34]],
    replacesBuildings: ['NL.IMBAG.Pand.1598100000010594'],
    description: 'Driebeukige Sint-Bavokerk met doorlopend zadeldak, westtoren met naaldspits, twee veelhoekige traptorens, een lager driezijdig koor en zijportaal.',
    realWorld: {
      address: 'Noorddijkerweg 1, Ursem', construction: '1920–1921', architect: 'A. J. Kropholler',
      monumentStatus: 'provinciaal monument', bagFootprintM2: 825.04,
      groundNapM: groundNap, naveRidgeNapM: naveRidge, towerCorniceNapM: 24.70,
      spireTipNapM: 33.65, ahnHighestTowerReturnNapM: 33.568,
    },
    sources: [
      'https://cuatro.sim-cdn.nl/koggenland/uploads/kerkenvisie_koggenland.pdf#page=36',
      'https://www.monumenten.nl/monument/p-150122',
      'https://commons.wikimedia.org/wiki/Category:Sint_Bavokerk_(Ursem)',
      'https://westfriesgenootschap.nl/de-rooms-katholieke-kerk-in-ursem',
      'https://www.historischekringursem.nl/wp-content/uploads/2015/08/tentoonstelling-2010.pdf',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1598100000010594',
      'https://lfn-luchtfotografie-nederland.jouwweb.nl/u',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
