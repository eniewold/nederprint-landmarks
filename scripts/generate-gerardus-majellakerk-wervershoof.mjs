import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gerardus-majellakerk-wervershoof';
const origin = [138177, 528564];
const angle = 37.22 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -.88;
const base = -.72;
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

// Twee even hoge, dwars op elkaar staande kappen snijden elkaar in kilgoten.
const naveRidge = 13.99;
const naveY = 2.31;
const navePitch = 1.01;
const navePlanes = [[0, navePitch, naveRidge - navePitch * naveY],
  [0, -navePitch, naveRidge + navePitch * naveY]];
const nave = roofed([[-24.74,-5.45], [-9.36,-5.45], [12.73,-5.63], [12.78,9.92],
  [-9.18,9.91], [-24.55,9.96]], navePlanes);
const crossRidge = 13.94;
const crossX = -1.38;
const crossPitch = .981;
const crossPlanes = [[crossPitch, 0, crossRidge - crossPitch*crossX],
  [-crossPitch, 0, crossRidge + crossPitch*crossX]];
const transept = roofed([[-9.30,-6.99], [3.47,-7.00], [3.47,-7.70], [6.11,-7.38],
  [6.70,-6.55], [6.69,11.47], [-9.17,11.47]], crossPlanes);
const gables = [
  roofed([[-24.81,-5.45],[-24.42,-5.45],[-24.37,9.95],[-24.62,9.95]],
    navePlanes.map(([a,b,c]) => [a,b,c+.17])),
  roofed(rect(12.54,-5.62,12.79,9.91), navePlanes.map(([a,b,c]) => [a,b,c+.16])),
  roofed(rect(-9.17,11.14,6.67,11.48), crossPlanes.map(([a,b,c]) => [a,b,c+.20])),
  roofed(rect(-9.27,-7.02,3.54,-6.73), crossPlanes.map(([a,b,c]) => [a,b,c+.16])),
];

// De veelhoekige koorkap, de twee lage zijruimten en de parochiezaal.
const apseOutline = [
  [12.49,-3.17], [15.07,-3.14], [17.71,-.65], [18.43,.97],
  [18.62,4.87], [15.82,6.69], [12.68,6.93],
];
const apse = roofed(apseOutline, [[-.291,.996,13.43], [-.066,-1.041,15.10],
  [-.976,.160,25.07], [-.598,-.798,21.91]]);
const northSacristy = roofed([[12.60,6.73],[15.75,6.51],[18.61,4.90],
  [18.64,9.92],[12.72,9.92]], [[.007,-.003,3.466]]);
const southSacristy = roofed([[3.46,-10.95], [13.53,-10.93], [13.50,-5.56],
  [11.62,-5.40], [6.65,-5.54], [3.45,-6.72]], [[.003,.008,2.985]]);
const parishHall = roofed([[12.45,-9.76],[25.80,-9.82],[25.87,1.18],
  [18.58,1.22],[18.57,4.86],[17.71,4.87],[15.13,-.41],[12.45,-3.14]],
  [[-.005,-.001,3.712]]);
const rearShed = roofed([[18.38,1.00],[22.29,1.11],[22.25,6.31],[18.25,6.59]],
  [[-.18,.007,4.98]]);

// De vierkante schoorsteen bij de koorsluiting is meetbaar in het AHN.
const chimney = loft([
  [rect(15.91,-2.05,16.98,-.95), floor],
  [rect(15.91,-2.05,16.98,-.95), 14.66],
  [rect(15.86,-2.09,17.04,-.91), 14.86],
  [rect(15.86,-2.09,17.04,-.91), 15.04],
]);

// De slanke toren staat rechts van de voorgevel. Het zadeldak heeft een
// dwars op de nok van de kerk liggende noklijn.
const tower = { west:-24.75, east:-20.66, south:-5.46, north:-2.76 };
const towerRidge = 28.02;
const shaft = box(tower.west,tower.south,base,tower.east,tower.north,z(25.62));
const bellCornice = loft([
  [rect(-24.73,-5.44,-20.68,-2.78), 25.19],
  [rect(-24.90,-5.61,-20.49,-2.61), 25.43],
  [rect(-24.90,-5.61,-20.49,-2.61), 25.65],
]);
const towerRoof = loft([
  [rect(-24.89,-5.60,-20.50,-2.62), 25.63],
  [[[-22.67,-5.60],[-22.67,-2.62]], towerRidge],
]);
const entranceStep = box(-25.08,.72,base,-24.39,3.89,z(-.41));

function face(x, y, nx, ny) {
  return (u, depth) => [x - ny*u + nx*depth, y + nx*u + ny*depth];
}

function edgeFace(a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const length = Math.hypot(dx, dy);
  return face((a[0]+b[0])/2, (a[1]+b[1])/2, dy/length, -dx/length);
}

function recess(project, profile, depth) {
  return hull([-depth,.56].flatMap(d => profile.map(([u, nap]) =>
    [...project(u,d), z(nap + 1.23*d)])));
}

function arch(project, width, sill, spring, tip, depth = .34) {
  const half = width / 2;
  const rise = tip - spring;
  return recess(project, [
    [-half,sill],[half,sill],[half,spring],[.70*half,spring+.49*rise],
    [.34*half,spring+.80*rise],[0,tip],[-.34*half,spring+.80*rise],
    [-.70*half,spring+.49*rise],[-half,spring],
  ], depth);
}

function panel(project, width, bottom, top, depth) {
  const half = width/2;
  return recess(project,[[-half,bottom],[half,bottom],[half,top],[-half,top]],depth);
}

const towerY = -4.11;
const towerX = -22.67;
const towerSides = [
  face(tower.west,towerY,-1,0),face(tower.east,towerY,1,0),
  face(towerX,tower.south,0,-1),face(towerX,tower.north,0,1),
];
const cuts = [
  panel(face(-24.80,2.30,-1,0),2.50,-.27,2.88,.47),
  arch(face(-24.80,2.30,-1,0),1.81,3.02,3.46,4.16,.27),
  panel(face(-24.75,towerY,-1,0),1.12,-.29,2.73,.41),
  ...towerSides.flatMap(project => [
    arch(project,1.10,17.56,21.15,22.07,.42),
    recess(project,circle([0,24.0],.78,14),.25),
  ]),
  ...[-4.82,-3.36].map(y => panel(face(-24.75,y,-1,0),.78,3.30,17.17,.23)),
  ...[5.72,9.31,13.0].map(h => arch(face(towerX,tower.south,0,-1),.43,h,h+.78,h+1.08,.18)),
  ...[6.1,10.3,14.4].map(h => arch(face(tower.east,towerY,1,0),.46,h,h+.76,h+1.10,.18)),
  panel(face(22.28,5.08,1,0),.95,-.80,.99,.31),
  panel(face(25.84,-7.86,1,0),.95,-.39,2.65,.32),
  panel(face(13.53,-9.74,1,0),.91,-.41,1.90,.26),
];
for (const [offset, height] of [[-2.37,7.48],[-1.18,8.78],[0,10.02],[1.18,8.78],[2.37,7.48]]) {
  cuts.push(arch(face(-24.79,2.31+offset,-1,0),.91,4.46,height-.66,height,.42));
}
for (const [offset, height] of [[-2.57,8.54],[-1.28,9.88],[0,11.17],[1.28,9.88],[2.57,8.54]]) {
  cuts.push(arch(face(crossX+offset,11.48,0,1),.99,1.55,height-.89,height,.46));
  cuts.push(arch(face(crossX+offset,-7.02,0,-1),.96,2.01,height-.99,height-.15,.42));
}
for (const x of [-21.26,-18.48,-15.58,-12.63,9.08,11.61]) {
  const isWest = x < -9.3;
  const yNorth = isWest ? 9.94 : 9.92;
  const ySouth = isWest ? -5.46 : -5.63;
  cuts.push(arch(face(x,yNorth,0,1),1.05,1.71,4.76,5.43,.35));
  if (x>-20) cuts.push(arch(face(x,ySouth,0,-1),1.05,1.68,4.71,5.41,.36));
}
for (const [a,b] of [
  [[15.07,-3.14],[17.71,-.65]], [[17.71,-.65],[18.43,.97]],
  [[18.43,.97],[18.62,4.87]], [[18.62,4.87],[15.82,6.69]], [[15.82,6.69],[12.68,6.93]],
]) {
  cuts.push(arch(edgeFace(a,b),.95,4.19,5.80,6.44,.34));
}
for (const y of [-6.65,-5.49,-4.33,-3.17]) {
  cuts.push(panel(face(25.84,y,1,0),.91,.73,2.76,.31));
}
for (const x of [14.08,15.35]) {
  cuts.push(arch(face(x,9.92,0,1),.94,.41,2.34,2.86,.34));
}

const silhouette = union([nave,transept,...gables,apse,northSacristy,southSacristy,
  parishHall,rearShed,chimney,shaft,bellCornice,towerRoof,entranceStep]);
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
    name: 'Gerardus Majellakerk (Onderdijk)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-25.93,-6.43],[-25.93,-2.27],[-25.93,2.48],[-25.94,7.13],
      [-25.41,10.89],[-20.74,11.10],[-15.17,11.10],[-10.39,11.15],[-7.88,12.60],
      [-2.43,12.66],[3.58,12.60],[7.81,11.20],[12.19,11.18],[17.97,11.13],
      [19.78,8.42],[22.92,6.98],[23.25,3.38],[26.85,2.29],[27.01,-1.42],
      [27.00,-5.63],[26.94,-10.67],[23.72,-10.77],[18.62,-10.72],[14.58,-11.65],
      [9.56,-11.31],[3.14,-11.94],[2.34,-8.19],[-3.70,-8.23],[-9.82,-8.07],
      [-14.04,-6.72],[-19.56,-6.70]],
    replacesBuildings: ['NL.IMBAG.Pand.0459100000006074'],
    description: 'Kruiskerk in Onderdijk met zadeldaktoren rechts naast de voorgevel, veelhoekige koorkap, schoorsteen en lage parochiezaal.',
    realWorld: {
      address: 'Nes 134, 1693 CK Wervershoof', village: 'Onderdijk', municipality: 'Medemblik',
      construction: '1928–1929', architect: 'H.P.J. de Vries', parishHallExtension: '2000',
      bagFootprintM2: 866.33, groundNapM: groundNap, naveRidgeNapM: naveRidge,
      towerRidgeNapM: towerRidge, ahnHighestTowerReturnNapM: 29.534, chimneyTopNapM: 15.04,
    },
    sources: [
      'https://www.bisdomhaarlem-amsterdam.nl/pdf/sk201302.pdf#page=7',
      'https://www.colliers.com/nl-nl/properties/nes-134-onderdijk-wervershoof/nld-134-nes-wervershoof-1693-ck/nld61001032',
      'https://www.fundainbusiness.nl/religieus/wervershoof/object-43361333-nes-134/',
      'https://www.rodi.nl/medemblik/historie/411801/fototentoonstelling-oud-onderdijk-in-dorpshuis',
      'https://commons.wikimedia.org/wiki/Category:Gerardus_Majellakerk_(Onderdijk)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0459100000006074',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
