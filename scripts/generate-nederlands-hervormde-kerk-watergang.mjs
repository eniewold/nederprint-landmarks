import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nederlands-hervormde-kerk-watergang';
const origin = [125466, 494748];
const angle = -1.85 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -.60;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const loft = sections => hull(sections.flatMap(([poly, nap]) => ring3(poly, z(nap))));

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -z(c) / n);
  }, prism(outline, base, z(24)));
}

// Eén doorlopend zadeldak. De vijfzijdige sluiting bestaat uit de drie
// aflopende koorschilden en de uiteinden van de twee langsdakvlakken.
const naveRidge = 14.35;
const naveY = -.34;
const navePlanes = [[-.004, 1.362, naveRidge - 1.362 * naveY],
  [-.004, -1.331, naveRidge + 1.331 * naveY]];
const nave = roofed([[-11.53, -5.88], [3.51, -5.93], [3.53, 5.29],
  [-3.34, 5.42], [-10.62, 5.40], [-11.50, 5.32]], navePlanes);
const gable = roofed([[-11.58, -5.88], [-11.23, -5.88], [-11.23, 5.65], [-11.49, 5.62]],
  navePlanes.map(([a, b, c]) => [a,b,c + .22]));
const apseOutline = [
  [3.12,-5.93], [3.49,-5.88], [5.91,-4.86], [8.25,-2.36],
  [8.48,-1.62], [8.46,2.20], [6.74,3.93], [6.15,4.40], [3.54,5.30], [3.12,5.35],
];
const apse = roofed(apseOutline, [...navePlanes, [-1.083,.977,18.19],
  [-1.038,-.883,17.42], [-1.334,-.099,18.52]]);
const annex = roofed([[8.22,-1.13],[12.17,-1.05],[12.09,2.32],[8.16,2.23]],
  [[-.006,-.052,2.11]]);

const towerCenter = [-9.74, -.33];
const towerRect = (halfX, halfY = halfX) => rect(
  towerCenter[0]-halfX, towerCenter[1]-halfY, towerCenter[0]+halfX, towerCenter[1]+halfY,
);
const towerOctagon = half => circle(towerCenter, half/Math.cos(Math.PI/8), 8, Math.PI/8);
const baseTower = loft([[towerRect(1.48,1.43), 11.18], [towerRect(1.48,1.43), 16.65]]);
const shoulder = loft([
  [towerRect(1.46,1.41), 16.28], [towerRect(1.65,1.59), 16.53], [towerRect(1.55,1.49), 16.83],
]);
const bellChamber = loft([
  [towerRect(1.47,1.42), 16.62], [towerRect(1.47,1.42), 19.48],
]);
const bellCornice = loft([
  [towerRect(1.45,1.40), 19.15], [towerRect(1.59,1.54), 19.45], [towerRect(1.58,1.53), 19.68],
]);
const spireFoot = loft([[towerRect(1.54,1.49), 19.64], [towerOctagon(1.04), 21.23]]);
const spire = loft([[towerOctagon(1.05), 21.18], [towerOctagon(.41), 24.09],
  [towerOctagon(.12), 26.10], [[towerCenter], 26.62]]);

function face(x, y, nx, ny) {
  return (u, depth) => [x - ny * u + nx * depth, y + nx * u + ny * depth];
}

function edgeFace(a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const length = Math.hypot(dx, dy);
  return face((a[0]+b[0])/2, (a[1]+b[1])/2, dy/length, -dx/length);
}

function buttress(project, width, reach, shoulderNap, topNap) {
  const section = (half, front) => [
    project(-half, -.27), project(half, -.27), project(half, front), project(-half, front),
  ];
  return loft([
    [section(width/2, reach), floor],
    [section(width/2, reach), shoulderNap],
    [section(width*.43, .23), topNap-.65],
    [section(width*.43, -.10), topNap],
  ]);
}

const buttresses = [
  ...[-7.40,-3.97,-.39,3.10].map(x =>
    buttress(face(x,-5.91,0,-1), .92,.78,5.86,7.37)),
  ...[-7.34,-3.83,-.35,3.14].map(x =>
    buttress(face(x,5.38,0,1), .92,.76,5.81,7.39)),
  buttress(face(-11.50,-5.76,-1,0), .96,.41,5.78,7.68),
  buttress(face(-11.47,5.45,-1,0), 1.02,.37,5.81,7.51),
  ...[-2.08,1.52].map(y => buttress(face(-11.54,y,-1,0), 1.00,1.08,5.31,7.50)),
  buttress(face(6.11,-4.66,.58,-.81), .90,.65,5.94,7.27),
  buttress(face(8.35,-2.19,.92,-.38), .91,.68,5.92,7.22),
  buttress(face(6.52,4.23,.56,.83), .90,.67,5.95,7.25),
  buttress(face(8.35,2.18,.88,.475), .90,.57,5.68,6.99),
];

const entranceSteps = [
  box(-12.98,-1.42,base,-11.33,.81,z(-.17)),
  box(-12.48,-1.35,base,-11.31,.76,z(.10)),
  box(-12.00,-1.25,base,-11.30,.65,z(.38)),
];

function recess(project, profile, depth) {
  return hull([-depth,.52].flatMap(d => profile.map(([u, nap]) =>
    [...project(u,d), z(nap + 1.23*d)])));
}

function arch(project, width, sill, spring, tip, depth = .34) {
  const h = width / 2;
  const r = tip - spring;
  return recess(project, [
    [-h,sill],[h,sill],[h,spring],[.81*h,spring+.49*r],
    [.49*h,spring+.79*r],[0,tip],[-.49*h,spring+.79*r],
    [-.81*h,spring+.49*r],[-h,spring],
  ], depth);
}

const shift = (project, u0) => (u,d) => project(u+u0,d);
const front = face(-11.57,-.31,-1,0);
const belfryFaces = [
  face(-11.21,-.33,-1,0), face(-8.27,-.33,1,0),
  face(-9.74,-1.75,0,-1), face(-9.74,1.09,0,1),
];
const cuts = [
  arch(front, 1.77,.35,2.55,3.45,.49),
  recess(front, circle([0,8.77], .55, 12), .31),
  ...belfryFaces.flatMap(project => [
    arch(shift(project,-.58),.91,17.16,18.31,18.94,.37),
    arch(shift(project,.58),.91,17.16,18.31,18.94,.37),
  ]),
  ...[face(-11.22,-.33,-1,0),face(-9.74,-1.76,0,-1),face(-9.74,1.10,0,1)].map(project =>
    recess(project, [[-.68,14.30],[.68,14.30],[.68,15.77],[-.68,15.77]], .25)),
  arch(face(-8.26,-.33,1,0),.97,14.26,15.33,15.94,.32),
  arch(face(12.13,.53,1,0),.96,.14,1.10,1.59,.30),
];
for (const x of [-9.45,-5.70,-2.17,1.36]) {
  cuts.push(arch(face(x,-5.92,0,-1),1.75,2.91,5.66,6.83,.40));
  cuts.push(arch(face(x,5.40,0,1),1.73,2.94,5.67,6.81,.40));
}
for (const [a,b] of [
  [[3.48,-5.87],[5.91,-4.86]], [[5.91,-4.86],[8.25,-2.36]],
  [[8.48,-1.62],[8.46,2.20]], [[8.46,2.20],[6.74,3.93]],
  [[6.15,4.40],[3.54,5.30]],
]) {
  cuts.push(arch(edgeFace(a,b),1.33,2.98,5.59,6.72,.38));
}

const silhouette = union([nave,gable,apse,annex,baseTower,shoulder,bellChamber,
  bellCornice,spireFoot,spire,...buttresses,...entranceSteps]);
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
    name: 'Nederlands Hervormde Kerk Watergang (Watergang)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-14.14,-3.43],[-13.83,.37],[-13.55,3.55],[-12.56,6.76],
      [-9.06,7.23],[-5.34,7.11],[-1.95,7.23],[1.33,7.05],[4.32,6.15],[6.97,5.89],
      [9.58,3.57],[12.47,3.20],[13.17,1.46],[13.22,-1.50],[10.49,-2.28],[7.98,-4.82],
      [5.42,-6.61],[2.10,-7.41],[-1.98,-7.38],[-5.48,-7.45],[-8.75,-7.36],[-11.50,-7.96]],
    replacesBuildings: ['NL.IMBAG.Pand.0852100000007737'],
    description: 'Zeventiende-eeuwse zaalkerk met vijfzijdige koorsluiting, houten geveltoren met dubbele galmnissen, gemetselde steunberen en lage oostelijke aanbouw.',
    realWorld: {
      address: 'Dorpsstraat 37, Watergang', construction: '1642', westFacade: '1832', bellTowerRebuilt: '1985',
      monumentStatus: 'Rijksmonument 23824', bagFootprintM2: 234.35, groundNapM: groundNap,
      naveRidgeNapM: naveRidge, bellCorniceNapM: 19.68, spireTipNapM: 26.62,
      ahnHighestTowerReturnNapM: 27.144,
    },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/23824',
      'https://www.monumenten.nl/monument/23824',
      'https://www.waterland.nl/file/monumentenlijst-waterland-2024pdf',
      'https://www.markernieuws.com/2024/images/18830_Kerkenvisie_Waterland.pdf#page=74',
      'https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk,_Watergang',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0852100000007737',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
