import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-vincentiuskerk-volendam';
const origin = [133947, 500979];
const angle = 63.97 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -.60;
const base = -.84;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const loft = sections => hull(sections.flatMap(([poly, nap]) => ring3(poly, z(nap))));

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -z(c) / n);
  }, prism(outline, base, z(26)));
}

const naveRidge = 18.54;
const naveY = -2.30;
const navePitch = 1.081;
const navePlanes = [[0, navePitch, naveRidge - navePitch * naveY],
  [0, -navePitch, naveRidge + navePitch * naveY]];
const nave = roofed(rect(-21.09, -10.37, 23.62, 5.67), [
  ...navePlanes, [-.88, 0, 39.19],
]);
const westGable = roofed(rect(-21.30, -10.40, -20.95, 5.72),
  navePlanes.map(([a, b, c]) => [a, b, c + .24]));

const northAisle = roofed([[-22.42, 5.52], [-21.06, 5.52], [9.74, 5.48],
  [9.75, 11.63], [9.17, 11.65], [9.17, 12.73], [8.64, 12.85], [6.05, 12.85],
  [6.03, 12.65], [5.04, 12.66], [5.04, 11.85], [-6.20, 11.84], [-6.22, 12.83],
  [-10.54, 12.67], [-10.54, 13.77], [-12.30, 14.45], [-14.14, 13.93],
  [-14.20, 11.84], [-21.49, 11.84], [-21.51, 11.60], [-22.42, 11.58]], [
  [0, 1.054, 3.92], [0, -1.066, 22.07], [-1.32, 0, 22.85],
]);
const southAisle = roofed([[-22.34, -16.10], [-20.01, -16.10], [-19.15, -16.09],
  [-15.10, -16.09], [-14.24, -16.09], [-10.17, -16.10], [-8.52, -16.11],
  [-4.42, -16.11], [-.36, -16.12], [.51, -16.12], [4.57, -16.13], [9.73, -16.11],
  [9.76, -10.11], [-22.34, -10.11]], [
  [0, -1.056, -.94], [0, 1.077, 27.18], [-1.33, 0, 22.88],
]);

// De naar voren stekende zijkapellen hebben driezijdige sluitingen.
const westChapels = [
  roofed([[-21.45, 5.53], [-22.41, 5.53], [-24.16, 7.27], [-24.12, 9.81],
    [-22.37, 11.58], [-21.40, 11.57]], [
    [.99, 0, 34.00], [.66, .72, 20.48], [.95, -.49, 37.12], [0, -1.066, 22.07],
  ]),
  roofed([[-21.30, -16.08], [-22.25, -16.08], [-24.08, -14.23], [-24.13, -11.74],
    [-22.34, -9.97], [-21.30, -9.97]], [
    [.98, 0, 33.37], [.75, .73, 38.10], [.99, -.27, 30.02], [0, 1.077, 27.18],
  ]),
];

// Kruisbeuken en hun gemetselde kopgevels. De noordelijke kap volgt de
// gemeten kaprichting aan de zijde van het kerkhof.
const transeptRidge = 18.77;
const transeptX = 14.14;
const transeptPlanes = [[1.100, 0, transeptRidge - 1.100 * transeptX],
  [-1.078, 0, transeptRidge + 1.078 * transeptX]];
const transept = roofed([[9.54, -15.96], [17.71, -15.97], [18.50, -16.91],
  [19.30, -16.31], [18.51, -15.28], [19.33, 11.43], [9.57, 11.63]], transeptPlanes);
const crossGables = [
  roofed(rect(9.63, 11.28, 19.29, 11.63), transeptPlanes.map(([a,b,c]) => [a,b,c + .19])),
  roofed(rect(9.63, -16.04, 18.30, -15.70), transeptPlanes.map(([a,b,c]) => [a,b,c + .19])),
];

const apseOutline = [[22.12, -6.60], [27.64, -6.04], [26.42, -5.97],
  [28.37, -2.15], [26.50, 1.48], [27.61, 1.49], [22.10, 2.92]];
const apse = roofed(apseOutline, [...navePlanes, [-.938, -.410, 39.52],
  [-.95, .48, 41.98], [-.83, 0, 37.94]]);
const choirChapels = [
  roofed([[18.25, 2.06], [22.90, 2.07], [22.88, 6.37], [18.40, 6.38]],
    [[0, -.866, 11.88]]),
  roofed([[18.29, -11.18], [22.50, -11.16], [22.47, -6.58], [18.35, -6.61]],
    [[0, .865, 16.51]]),
  roofed([[21.64, 1.48], [27.61, 1.48],
    [27.59, 9.03], [22.07, 8.97], [22.02, 6.21], [21.64, 6.25]], [
    [.907, 0, -15.65], [-.927, 0, 29.64], [0, -.964, 12.80],
  ]),
  roofed([[21.81, -11.20], [26.77, -11.15], [27.63, -9.68],
    [27.64, -6.03], [22.00, -6.53]], [
    [.834, .090, -13.18], [-.904, .029, 29.29], [0, .89, 13.95],
  ]),
];
const serviceRooms = [
  roofed(rect(-20.15, 11.45, -14.10, 17.99), [[-.018, .016, 2.08]]),
  roofed([[-14.28, 11.68], [-10.52, 11.69], [-10.54, 13.78], [-12.31, 14.47], [-14.14, 13.93]],
    [[-.018, .016, 2.08]]),
  roofed(rect(-8.58, -17.37, -4.46, -15.86), [[0, .115, 4.65]]),
  roofed(rect(4.58, -17.40, 10.77, -15.91), [[.005, .122, 4.50]]),
  roofed([[18.45, 5.90], [21.63, 6.31], [20.55, 8.98], [20.52, 10.25],
    [18.51, 10.35], [18.53, 11.44], [17.77, 11.46]], [[.101, -.028, 1.91]]),
  roofed(rect(20.37, 6.20, 27.58, 9.06), [[-.011, .018, 4.01]]),
  roofed(rect(18.47, -15.36, 22.66, -10.80), [[-.019, .01, 5.86]]),
  roofed(rect(22.40, -15.36, 27.51, -10.40), [[-.002, .048, 4.66]]),
  roofed([[21.53, -9.79], [23.53, -8.24], [22.21, -7.01], [21.33, -7.85]],
    [[-1.24, -.43, 30.15]]),
];

// AHN-residu ten opzichte van het dakvlak geeft tien dakkapellen aan.
const dormerPositions = [
  [-17.96, -8.24, 13.85, .86], [-17.58, -5.40, 16.63, .76],
  [-6.86, -5.45, 16.62, .72], [-2.96, -5.48, 16.78, .74], [7.78, -5.42, 16.83, .78],
  [-17.94, 3.68, 13.94, .88], [-17.63, .89, 16.87, .78],
  [-6.91, .86, 16.60, .75], [-2.99, .82, 16.57, .74], [7.75, .86, 16.74, .78],
];
const dormers = dormerPositions.map(([x, y, ridge, half]) => {
  const uphill = Math.sign(naveY - y);
  const front = y - uphill * .56;
  const back = y + uphill * 2.06;
  return roofed(rect(x - half, Math.min(front, back), x + half, Math.max(front, back)), [
    [1.32, 0, ridge - 1.32 * x], [-1.32, 0, ridge + 1.32 * x],
  ]);
});

const towerCenter = [-22.68, -2.29];
const square = half => rect(towerCenter[0] - half, towerCenter[1] - half,
  towerCenter[0] + half, towerCenter[1] + half);
const octagon = across => circle(towerCenter, across / Math.cos(Math.PI / 8), 8, Math.PI / 8);
const lowerTower = loft([
  [rect(-24.95, -4.43, -20.36, -.05), floor],
  [rect(-24.95, -4.43, -20.36, -.05), 13.65],
  [rect(-24.77, -4.32, -20.63, -.25), 14.13],
]);
const upperTower = box(-24.77, -4.32, z(14.03), -20.63, -.25, z(24.68));
const cornice = loft([
  [rect(-24.75, -4.29, -20.65, -.27), 24.25],
  [rect(-25.02, -4.57, -20.34, -.01), 24.67],
  [rect(-25.02, -4.57, -20.34, -.01), 24.94],
]);
const spireFoot = loft([[square(2.07), 24.90], [octagon(1.43), 28.19]]);
const needle = loft([
  [octagon(1.43), 28.13], [octagon(.43), 34.64], [octagon(.095), 37.64], [[towerCenter], 38.25],
]);
const spireDormer = loft([
  [rect(-24.22, -2.77, -23.76, -1.81), 27.22],
  [rect(-24.24, -2.79, -23.70, -1.79), 28.26],
  [[[-24.16,-2.29],[-23.62,-2.29]], 28.84],
]);

function face(x, y, nx, ny) {
  return (u, depth) => [x - ny * u + nx * depth, y + nx * u + ny * depth];
}

function edgeFace(a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const length = Math.hypot(dx, dy);
  return face((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, dy / length, -dx / length);
}

function pier(project, width, reach, shoulder, head) {
  const section = (half, front) => [
    project(-half, -.30), project(half, -.30), project(half, front), project(-half, front),
  ];
  return loft([
    [section(width / 2, reach), floor],
    [section(width / 2, reach), shoulder],
    [section(width * .43, .22), head - .60],
    [section(width * .43, -.10), head],
  ]);
}

const buttresses = [
  ...[-19.60, -14.69, -9.76, -.04, 4.97, 8.94].map(x =>
    pier(face(x, -16.10, 0, -1), .92, .99, 6.66, 10.04)),
  ...[-20.85, -15.74, -10.60, -5.48, -.35, 4.75, 8.31].map(x =>
    pier(face(x, 11.81, 0, 1), .96, .78, 6.53, 9.82)),
  ...[10.05,18.64].map(x => pier(face(x, 11.61, 0, 1), 1.05, .73, 9.2, 13.1)),
  ...[10.05,18.02].map(x => pier(face(x, -15.98, 0, -1), 1.04, .72, 9.0, 13.0)),
  ...[-4.18,-.34].map(y => pier(face(-24.91, y, -1, 0), .94, .28, 5.28, 9.93)),
];

function recess(project, profile, depth) {
  return hull([-depth, .59].flatMap(d => profile.map(([u, nap]) =>
    [...project(u, d), z(nap + 1.25 * d)])));
}

function arch(project, width, sill, spring, tip, depth = .36) {
  const h = width / 2;
  const r = tip - spring;
  return recess(project, [[-h,sill],[h,sill],[h,spring],[.84*h,spring+.55*r],
    [.50*h,spring+.87*r],[0,tip],[-.50*h,spring+.87*r],[-.84*h,spring+.55*r],
    [-h,spring]], depth);
}

const west = face(-24.95, towerCenter[1], -1, 0);
const belfryFaces = [
  face(-24.77, towerCenter[1], -1, 0), face(-20.63, towerCenter[1], 1, 0),
  face(towerCenter[0], -4.32, 0, -1), face(towerCenter[0], -.25, 0, 1),
];
const offset = (project, u0) => (u, d) => project(u + u0, d);
const cuts = [
  arch(west, 2.27, .05, 2.77, 3.61, .52),
  recess(west, circle([0,5.47], .68, 12), .34),
  ...[-.49,.49].map(u => arch(offset(west,u),.97,8.48,11.31,12.19,.40)),
  ...[-.45,.45].map(u => arch(offset(belfryFaces[0],u),.90,14.74,16.40,16.89,.38)),
  ...belfryFaces.flatMap(project => [
    arch(project, 2.27, 20.52, 22.86, 23.77, .22),
    ...[-.58,.58].map(u => arch(offset(project, u), .90, 20.80, 22.52, 23.22, .47)),
  ]),
  ...[belfryFaces[0], belfryFaces[2], belfryFaces[3]].map(project =>
    recess(project, [[0,19.74],[1.04,18.70],[0,17.66],[-1.04,18.70]], .34)),
  arch(face(-21.28, -7.77, -1, 0), 2.20, .04, 3.23, 4.33, .44),
  arch(face(-21.28, 3.25, -1, 0), 2.20, .06, 3.25, 4.36, .44),
  recess(face(-21.28, -7.78, -1, 0), circle([0,6.67], .82, 12), .36),
  recess(face(-21.28, 3.24, -1, 0), circle([0,6.77], .82, 12), .36),
  arch(face(transeptX, 11.63, 0, 1), 3.58, 1.68, 10.62, 12.88, .49),
  arch(face(transeptX, -16.04, 0, -1), 3.55, 1.76, 10.59, 12.91, .49),
  arch(face(transeptX, 11.63, 0, 1), 1.90, -.30, 1.04, 1.66, .39),
  arch(face(transeptX, -16.04, 0, -1), 1.90, -.25, 1.08, 1.69, .39),
  arch(face(transeptX, 11.63, 0, 1), .93, 14.14, 15.55, 16.26, .37),
  arch(face(transeptX, -16.04, 0, -1), .93, 14.10, 15.48, 16.19, .37),
];
for (const x of [-17.12,-12.20,-7.32,-2.37,2.52,7.36]) {
  cuts.push(arch(face(x,-16.10,0,-1), 2.47, 2.61, 7.36, 8.91, .43));
}
for (const x of [-18.25,-13.21,-8.12,-2.90,2.11,6.84]) {
  cuts.push(arch(face(x,x < -10.5 ? 11.80 : 11.84,0,1),2.34,2.65,7.40,8.95,.43));
}
for (const [a,b] of [
  [[-24.16,9.81],[-24.16,7.27]],[[-24.16,7.27],[-22.41,5.53]],
  [[-22.37,11.58],[-24.16,9.81]],[[-24.13,-11.74],[-24.13,-14.23]],
  [[-24.13,-14.23],[-22.25,-16.08]],[[-22.34,-9.97],[-24.13,-11.74]],
]) {
  cuts.push(arch(edgeFace(a,b),1.31,3.54,6.52,7.39,.40));
}
for (const [a,b] of [
  [[26.42,-5.97],[28.37,-2.15]],[[28.37,-2.15],[26.50,1.48]],
]) {
  const project = edgeFace(a,b);
  cuts.push(arch(project,2.15,5.43,8.66,10.06,.43));
  cuts.push(arch(project,1.16,10.69,11.94,12.72,.35));
}
for (const side of [-1,1]) {
  cuts.push(arch(face(27.59,side > 0 ? 4.94 : -8.18,1,0),1.26,.00,2.62,3.20,.32));
  const windowY = side > 0 ? 6.54 : -9.60;
  cuts.push(arch(face(27.59,windowY,1,0),1.05,1.02,2.50,3.10,.32));
}

const silhouette = union([nave, westGable, northAisle, southAisle, ...westChapels,
  transept, ...crossGables, apse, ...choirChapels, ...serviceRooms, ...dormers,
  lowerTower, upperTower, cornice, spireFoot, needle, spireDormer, ...buttresses]);
const landmark = silhouette.subtract(union(cuts));
if (landmark.status() !== 'NoError' || landmark.decompose().length !== 1 || landmark.genus() !== 0) {
  throw Error(JSON.stringify({ status: landmark.status(), genus: landmark.genus(),
    parts: landmark.decompose().map(part => [part.volume(), part.boundingBox()]) }));
}
const tooSteep = downFaces(landmark, base);
if (tooSteep.length) throw Error(JSON.stringify(tooSteep));

await writeLandmark({
  slug, base, nodes: [['building:kerk',landmark]],
  catalog: {
    name: 'Sint Vincentiuskerk (Volendam)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-25.89,-4.72],[-25.96,.14],[-25.30,5.91],[-25.22,10.40],
      [-23.38,12.94],[-17.01,19.32],[-13.20,17.03],[-9.17,14.77],[-6.08,13.93],
      [-1.43,13.53],[3.32,13.55],[7.35,14.18],[11.68,13.00],[15.51,13.02],
      [19.60,12.87],[23.81,10.07],[28.55,9.82],[29.21,2.27],[29.61,-2.18],
      [28.81,-7.32],[28.65,-13.11],[27.83,-16.54],[22.24,-16.54],[19.85,-17.29],
      [15.25,-17.28],[11.26,-18.54],[6.79,-18.48],[2.99,-17.57],[-2.23,-17.64],
      [-6.92,-18.52],[-11.52,-17.65],[-16.41,-17.62],[-21.08,-17.34],
      [-23.80,-16.26],[-25.26,-13.74],[-25.40,-8.51]],
    replacesBuildings: ['NL.IMBAG.Pand.0385100000006354'],
    description: 'Driebeukige Sint Vincentiuskerk met westtoren, twee driezijdige westkapellen, dakkapellen, kruisbeuken en een tweezijdige koorsluiting.',
    realWorld: {
      address: 'Kerkepad 1, Volendam', construction: '1860, 1880–1882 en 1907–1908',
      architects: 'Theo Molkenboer en A. C. Bleijs', monumentStatus: 'gemeentelijk monument',
      bagFootprintM2: 1444.33, groundNapM: groundNap, naveRidgeNapM: naveRidge,
      transeptRidgeNapM: transeptRidge, towerCorniceNapM: 24.94,
      spireTipNapM: 38.25, ahnHighestTowerReturnNapM: 38.202,
    },
    sources: [
      'https://www.edam-volendam.nl/download/regelgeving/Overig/Kerkenvisie%20Edam-Volendam%2028%20september%202023.pdf#page=39',
      'https://www.openmonumentendag.nl/monument/rk-vincentiuskerk/',
      'https://commons.wikimedia.org/wiki/Category:Sint-Vincentiuskerk_(Volendam)',
      'https://www.nieuw-volendam.nl/dronefotos-van-edam-en-volendam/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0385100000006354',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
