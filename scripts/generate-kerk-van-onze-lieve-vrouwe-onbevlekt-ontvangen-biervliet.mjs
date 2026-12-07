import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'kerk-van-onze-lieve-vrouwe-onbevlekt-ontvangen-biervliet';
const origin = [36617, 372860];
const angle = -5.20 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.20;
const base = -.54;
const bag = 'NL.IMBAG.Pand.0715100000037159';
const height = nap => nap - groundNap;

function rectangle(x0, x1, y0, y1) {
  return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(35)));
}

function facade(start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const length = Math.hypot(dx, dy);
  return (u, depth) => [start[0] + (u * dx + depth * dy) / length,
    start[1] + (u * dy - depth * dx) / length];
}

function opening(face, centre, profile, depth) {
  return hull(profile.flatMap(([dx, z, header]) => [-depth, .78].map(d =>
    [...face(centre + dx, d), height(z + (header ? 1.24 * d : 0))])));
}

function lintel(face, centre, width, sill, head, depth) {
  const r = width / 2;
  return opening(face, centre, [[-r, sill], [r, sill], [r, head, true], [-r, head, true]], depth);
}

function arch(face, centre, width, sill, spring, tip, depth) {
  const r = width / 2;
  const shoulder = spring + .74 * (tip - spring);
  return opening(face, centre, [[-r, sill], [r, sill], [r, spring, true], [.62*r, shoulder, true],
    [0, tip, true], [-.62*r, shoulder, true], [-r, spring, true]], depth);
}

function band(face, from, to, sill, head, projection) {
  const strip = (inside, outside) => [face(from, inside), face(to, inside),
    face(to, outside), face(from, outside)];
  return hull([
    ...ring3(strip(-.40, -.10), height(sill)),
    ...ring3(strip(-.36, projection), height(head - .12)),
    ...ring3(strip(-.36, projection), height(head)),
  ]);
}

function pointed(face, centre, width, sill, spring, tip, depth) {
  const r = width / 2;
  const mid = spring + .65 * (tip - spring);
  return opening(face, centre, [[-r,sill],[r,sill],[r,spring,true],
    [.65*r,mid,true],[0,tip,true],[-.65*r,mid,true],[-r,spring,true]], depth);
}

function oculus(face, centre, nap, radius, depth) {
  const profile = Array.from({length: 12}, (_, i) => {
    const angle = 2 * Math.PI * i / 12;
    return [radius * Math.cos(angle), nap + radius * Math.sin(angle), true];
  });
  return opening(face, centre, profile, depth);
}

function pier(face, u, width, foot, head) {
  const section = [[-.23,base],[foot,base],[foot,height(head)-.62],[-.15,height(head)]];
  return hull(section.flatMap(([depth,z]) => [
    [...face(u-width/2,depth),z],[...face(u+width/2,depth),z],
  ]));
}

const naveAndChoir = roofed([[-11.73,-6.84],[3.38,-7.0],[6.02,-5.70],[8.65,-5.44],
  [8.52,-2.62],[12.88,-2.66],[15.21,-.94],[15.20,2.23],[12.82,3.85],
  [8.80,4.35],[8.81,6.42],[3.39,8.52],[-11.66,8.59]],
  [[.012,-.985,16.598],[0,1.033,15.376],[-1.170,-.114,30.435],[-.672,1.012,23.729]]);
const northWings = [
  [-11.66,-6.19,[.937,.008,18.611],[-.987,.021,1.824]],
  [-6.30,-1.41,[1.012,.024,14.308],[-1.021,.021,6.507]],
  [-1.52,3.44,[.992,.028,9.418],[-.999,.021,11.369]],
  [3.34,8.31,[1.034,.019,4.496],[-.980,.001,16.244]],
].map(([x0,x1,left,right]) => roofed(rectangle(x0,x1,5.48,11.49),[left,right]));
const southWings = [
  [-11.68,-6.17,[.893,-.001,18.191],[-.905,-.022,2.376]],
  [-6.29,-1.35,[.959,-.009,14.104],[-.936,-.018,6.705]],
  [-1.46,3.42,[.963,-.009,9.470],[-.990,-.027,11.252]],
  [3.30,8.37,[.963,-.011,4.829],[-.914,0,15.764]],
].map(([x0,x1,left,right]) => roofed(rectangle(x0,x1,-10.31,-5.22),[left,right]));
const southFlat = roofed([[8.11,-10.305],[9.76,-10.304],[9.76,-9.96],[12.89,-9.96],
  [12.88,-5.24],[8.30,-5.18]], [[.006,.009,5.834]]);
const northFlat = roofed([[8.04,6.52],[12.82,6.60],[12.81,11.49],[8.03,11.49]], [[-.002,-.009,5.978]]);
const southRearBay = roofed([[8.16,-5.44],[12.88,-5.39],[12.88,-2.66],[13.84,-1.95],
  [12.46,-1.98],[8.16,-2.53]], [[.023,.673,9.188]]);
const northRearBay = roofed([[8.72,4.24],[9.86,3.44],[12.82,3.85],[12.82,6.77],
  [8.48,6.74]], [[.032,-.74,10.467]]);
const northVestibule = roofed([[-14.13,2.43],[-11.11,2.42],[-11.13,5.65],[-11.65,5.68],
  [-11.65,6.69],[-13.49,5.68],[-14.13,5.69]], [[1.262,-.059,24.259],[.001,-1.162,12.673]]);
const southVestibule = roofed([[-13.99,-5.27],[-11.68,-5.27],[-11.17,-4.05],[-11.24,-1.27],
  [-13.98,-1.40]], [[.032,1.123,11.319],[1.226,.011,23.506]]);

const towerX = -12.84;
const towerY = .57;
function octagon(cx, cy, r) {
  const k = .50*r;
  return [[cx-r,cy-k],[cx-k,cy-r],[cx+k,cy-r],[cx+r,cy-k],
    [cx+r,cy+k],[cx+k,cy+r],[cx-k,cy+r],[cx-r,cy+k]];
}
const tower = prism([[-14.78,-1.72],[-13.99,-1.72],[-13.55,-1.88],[-11.10,-1.80],
  [-10.83,-1.03],[-10.83,2.47],[-11.35,2.86],[-13.49,2.98],[-14.13,2.67],[-14.78,2.67]],
  base,height(20.96));
const eave = hull([
  ...ring3(rectangle(-14.67,-11.15,-1.54,2.47),height(20.22)),
  ...ring3(rectangle(-14.87,-10.95,-1.81,2.79),height(20.87)),
  ...ring3(rectangle(-14.87,-10.95,-1.81,2.79),height(21.05)),
]);
const spireFoot = hull([
  ...ring3(octagon(towerX-.008,towerY+.013,1.58),height(20.94)),
  ...ring3(octagon(towerX-.008,towerY+.013,1.25),height(22.69)),
]);
const spire = hull([
  ...ring3(octagon(towerX+.014,towerY+.007,1.24),height(22.48)),
  [towerX,towerY,height(32.76)],
]);

const west = facade([-14.78,2.67],[-14.78,-1.72]);
const towerNorth = facade([-11.35,2.86],[-14.13,2.67]);
const towerSouth = facade([-13.55,-1.88],[-11.10,-1.80]);
const towerEast = facade([-10.83,-1.03],[-10.83,2.47]);
const north = facade([8.18,11.49],[-11.66,11.49]);
const south = facade([-11.67,-10.31],[8.22,-10.31]);
const choirEast = facade([15.21,-.94],[15.20,2.23]);
const choirSouth = facade([12.88,-2.66],[15.21,-.94]);
const choirNorth = facade([15.20,2.23],[12.82,3.85]);
const porchNorth = facade([-14.13,5.69],[-14.13,2.43]);
const porchSouth = facade([-13.99,-1.40],[-13.99,-5.27]);
const cuts = [
  pointed(west,2.14,1.98,2.37,4.52,5.98,.59),
  oculus(west,2.14,7.23,.60,.48),
  pointed(west,2.14,1.49,10.00,12.33,13.69,.55),
  oculus(porchNorth,1.65,5.17,.54,.35),
  oculus(porchSouth,2.28,5.16,.54,.35),
  pointed(choirEast,1.58,1.76,6.08,9.73,11.18,.49),
  pointed(choirSouth,1.38,1.55,5.94,9.45,10.87,.48),
  pointed(choirNorth,1.42,1.54,5.90,9.43,10.84,.48),
];
for (const [face,centres] of [[west,[1.30,3.00]],[towerNorth,[.76,2.01]],
  [towerSouth,[.63,1.83]],[towerEast,[.92,2.60]]]) {
  for (const centre of centres) cuts.push(arch(face,centre,.98,17.00,18.95,19.65,.43));
}
for (const [face,centres] of [[north,[2.45,7.24,12.03,16.83]],[south,[2.99,7.83,12.69,17.45]]]) {
  for (const centre of centres) {
    cuts.push(pointed(face,centre,1.91,4.59,7.17,8.76,.49),
      lintel(face,centre,1.64,2.39,4.10,.36));
  }
}
cuts.push(lintel(facade([12.81,11.49],[8.03,11.49]),2.31,1.62,2.47,4.78,.41),
  lintel(facade([9.76,-9.96],[12.89,-9.96]),1.51,1.58,2.48,4.74,.38));

const ribs = [
  pier(west,.36,.91,.26,16.05),pier(west,4.02,.91,.26,16.05),
  ...[.37,4.77,9.58,14.43,19.35].map(u => pier(north,u,.92,.21,8.11)),
  ...[.59,5.45,10.25,15.10,19.46].map(u => pier(south,u,.92,.20,8.13)),
];
const ledges = [
  band(west,.16,4.25,8.21,8.83,.24),band(west,.17,4.24,14.68,15.30,.22),
  band(west,.09,4.26,20.18,20.83,.21),
];

const building = union([naveAndChoir,...northWings,...southWings,southFlat,northFlat,
  southRearBay,northRearBay,northVestibule,southVestibule,tower,eave,spireFoot,spire,
  ...ribs,...ledges]).subtract(union(cuts));
const overhangs = downFaces(building, base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Kerk van Onze Lieve Vrouwe Onbevlekt Ontvangen (Biervliet)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-16.5,.4],[-16,-3.4],[-16.3,4],[-11,-12],[-6,-12],
      [-1,-12],[4,-12],[10,-12],[16.4,-3.3],[7,13],[-3,13],[-10,13]],
    replacesBuildings: [bag],
    description: 'Pseudobasiliek van P.J. Soffers met een ingesnoerde achtzijdige torenspits, twee reeksen dwarskappen en driezijdig gesloten koor. Tegenwoordig KerkHotel Biervliet.',
    realWorld: {
      address: 'Noordstraat 46, Biervliet', construction: '1857–1858',
      bagRegisteredYear: 1875, bagFootprintM2: 574.12, groundNapM: groundNap,
      mainRidgeNapM: 16.07, nearSpirePeakAhn5NapM: 32.14, spirePeakNapM: 32.76,
    },
    sources: ['https://www.terneuzen.nl/app/uploads/2026/02/2024-10-30-Kerkenvisie-Terneuzen.pdf#page=63',
      'https://www.biervliet.nl/toeristeninfo/bezienswaardigheden/',
      'https://www.kerkhotel-biervliet.nl/hotel',
      'https://commons.wikimedia.org/wiki/File:Biervliet_-_Onze-Lieve-Vrouw_Onbevlekt_Ontvangenkerk_1.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0715100000037159',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
