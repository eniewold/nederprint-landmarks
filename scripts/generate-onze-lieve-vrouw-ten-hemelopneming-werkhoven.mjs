import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'onze-lieve-vrouw-ten-hemelopneming-werkhoven';
const origin = [145274, 448606];
const angle = 10.4 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 4.59;
const base = -.54;
const bag = 'NL.IMBAG.Pand.0312100000001970';
const height = nap => nap - groundNap;

function rectangle(x0, x1, y0, y1) {
  return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(53)));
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
  return opening(face, centre, [[-r,sill],[r,sill],[r,spring,true],
    [0,tip,true],[-r,spring,true]], depth);
}

function oculus(face, centre, nap, radius, depth) {
  const profile = Array.from({length: 12}, (_, i) => {
    const angle = 2 * Math.PI * i / 12;
    return [radius * Math.cos(angle), nap + radius * Math.sin(angle), i > 0 && i < 6];
  });
  return opening(face, centre, profile, depth);
}

function octagon(cx, cy, r, k = r * .46) {
  return [[cx-r,cy-k],[cx-k,cy-r],[cx+k,cy-r],[cx+r,cy-k],
    [cx+r,cy+k],[cx+k,cy+r],[cx-k,cy+r],[cx-r,cy+k]];
}

const longNave = roofed([[-14.01,-2.36],[8.40,-2.46],[15.25,-2.48],[17.46,-.29],
  [17.58,2.52],[14.93,5.47],[11.62,5.53],[8.29,5.79],[-13.42,6.07],[-13.13,3.8]],
  [[.001,-1.502,25.28],[-.005,1.502,20.276],[-1.287,1.01,38.561],[-1.328,-1.055,42.698]]);
const northAisle = roofed([[-17.63,6.74],[-16.96,4.52],[-13.31,4.49],[7.60,4.42],
  [7.54,9.34],[2.43,9.37],[-2.61,9.44],[-2.76,10.96],[-8.02,10.98],[-8.22,9.31],
  [-12.64,9.35],[-16.29,9.32],[-17.13,8.94]], [[.001,-.564,17.273]]);
const southAisle = roofed([[-18.44,-6.84],[-18.42,-4.26],[-17.25,-1.33],[-13.62,.21],
  [-13.48,-1.61],[8.26,-1.63],[8.22,-4.34],[7.37,-6.84],[2.03,-6.89],
  [-2.24,-6.89],[-2.43,-8.67],[-7.46,-8.66],[-7.81,-6.83],[-10.28,-6.80]],
  [[-.002,.554,15.362]]);
const westChapel = roofed([[-20.05,6.71],[-19.10,4.82],[-18.54,4.42],[-16.93,4.80],[-16.83,5.99],
  [-16.95,8.94],[-19.08,8.89]], [[1.225,.191,32.532],[.31,-1.175,26.193]]);
const northChoirChapel = roofed([[7.30,5.55],[11.62,5.51],[12.60,7.39],[11.62,9.19],
  [9.13,10.08],[7.44,9.35],[7.32,8.14]],
  [[-1.34,-.039,27.967],[.424,-1.169,19.944],[1.258,.34,1.477]]);
const southChoirChapel = roofed([[7.28,-4.81],[8.00,-2.31],[12.89,-2.48],
  [11.92,-5.51],[11.15,-6.13],[10.80,-6.82],[7.37,-6.84]],
  [[-1.25,.462,28.708],[.505,1.182,15.416],[-.462,1.079,23.699],[1.386,-.239,2.049]]);
const hallLink = roofed([[1.92,-6.76],[2.20,-10.68],[9.04,-10.67],[9.52,-9.74],
  [12.13,-9.78],[12.15,-5.52],[11.78,-5.21]], [[.008,.015,7.549]]);
const southSacristy = roofed([[12.04,-13.06],[16.60,-13.06],[16.62,-7.14],
  [17.17,-7.12],[17.18,-4.56],[16.28,-4.11],[14.65,-2.26],[12.25,-2.23],[11.81,-3.04],[11.84,-5.61]],
  [[-1.102,.003,26.675],[1.075,0,-4.528],[-.029,-1.477,3.123],[.002,1.281,24.747]]);
const eastLink = roofed([[14.42,-5.12],[17.15,-5.11],[17.17,-4.60],[19.46,-5.69],
  [19.47,-.28],[17.42,-.29],[14.65,-2.18]], [[.03,-.008,7.184]]);
const eastAnnex = roofed([[16.99,-7.14],[19.46,-7.13],[19.46,-5.15],
  [17.22,-4.32],[16.99,-4.38]], [[-.009,.217,7.56]]);
const southwestAnnex = roofed([[-16.10,-10.01],[-10.17,-10.01],[-10.27,-6.57],[-16.12,-6.55]],
  [[-.008,-1.276,-1.393],[-.896,-.029,-1.514],[.93,-.068,22.546],[0,1.03,20.33]]);

const towerX = -16.43;
const towerY = 1.70;
const half = 3.333;
const shaftOutline = rectangle(towerX - half, towerX + half, towerY - half, towerY + half);
const shaft = prism(shaftOutline, base, height(28.08));
const bellTransition = hull([
  ...ring3(rectangle(-19.70,-13.14,-1.58,4.98),height(27.06)),
  ...ring3(rectangle(-19.847,-13.009,-1.721,5.121),height(27.62)),
  ...ring3(octagon(towerX + .009,towerY + .016,3.115),height(31.48)),
]);
const spireShoulder = hull([
  ...ring3(octagon(towerX - .013,towerY + .017,3.061),height(30.68)),
  ...ring3(octagon(towerX - .013,towerY + .017,3.260),height(31.22)),
  ...ring3(octagon(towerX,towerY,2.231),height(34.85)),
]);
const spire = hull([
  ...ring3(octagon(towerX + .011,towerY - .012,2.202),height(34.61)),
  [towerX,towerY,height(49.16)],
]);
const stairX = -18.64;
const stairY = -2.37;
const stair = prism(octagon(stairX,stairY,1.53),base,height(20.64));
const stairCap = hull([
  ...ring3(octagon(stairX + .011,stairY - .007,1.504),height(20.27)),
  [stairX,stairY,height(24.68)],
]);

const west = facade([-19.763,5.033],[-19.763,-1.633]);
const east = facade([-13.097,-1.633],[-13.097,5.033]);
const north = facade([-13.097,5.033],[-19.763,5.033]);
const south = facade([-19.763,-1.633],[-13.097,-1.633]);
const clockWest = facade([-19.535,3.145],[-19.535,.285]);
const clockEast = facade([-13.317,.285],[-13.317,3.145]);
const clockNorth = facade([-15.0,4.825],[-17.86,4.825]);
const clockSouth = facade([-17.86,-1.395],[-15.0,-1.395]);

const northUpper = facade([8.22,5.785],[-13.42,6.063]);
const southUpper = facade([-13.83,-2.365],[14.55,-2.475]);
const northWall = facade([7.24,9.347],[-16.23,9.337]);
const southWall = facade([-18.33,-6.825],[7.27,-6.855]);
const northBay = facade([-2.77,10.963],[-8.01,10.979]);
const southBay = facade([-7.45,-8.663],[-2.44,-8.670]);
const choirNorth = facade([17.57,2.52],[14.93,5.47]);
const choirEast = facade([17.46,-.29],[17.58,2.52]);
const choirSouth = facade([15.25,-2.48],[17.46,-.29]);

const recesses = [
  pointed(west,3.36,2.10,4.91,7.47,8.06,.53),
  pointed(west,3.36,2.72,9.71,14.23,16.33,.65),
  pointed(northBay,2.58,1.53,6.68,9.14,10.16,.46),
  pointed(southBay,2.50,1.61,6.51,8.89,10.01,.46),
  pointed(choirNorth,1.96,1.82,8.31,13.50,15.38,.54),
  pointed(choirEast,1.47,1.49,8.16,12.41,13.98,.49),
  pointed(choirSouth,1.55,1.80,8.21,12.94,14.50,.51),
  pointed(facade([-19.08,8.89],[-20.05,6.71]),1.06,1.02,6.22,8.34,9.21,.39),
  pointed(facade([-19.34,-3.90],[-17.94,-3.90]),.70,.96,16.79,18.86,19.72,.35),
  lintel(facade([19.47,-7.13],[19.47,-.28]),4.16,1.60,4.85,6.79,.4),
];
for (const face of [west,east,north,south]) {
  for (const centre of [2.03,4.65]) {
    recesses.push(pointed(face,centre,1.39,22.75,25.49,27.17,.69));
  }
}
for (const face of [west,north,south]) {
  for (const centre of [1.73,2.79,4.03,5.08]) {
    recesses.push(arch(face,centre,.94,16.81,20.60,21.67,.32));
  }
}
for (const centre of [1.56,6.31,11.38,16.41,21.55,26.30]) {
  recesses.push(oculus(southUpper,centre,15.16,.71,.37));
}
for (const centre of [1.63,6.27,11.26,16.19,20.61]) {
  recesses.push(oculus(northUpper,centre,15.52,.76,.45));
}
for (const centre of [3.43,8.38,19.68,22.44]) {
  recesses.push(pointed(northWall,centre,1.32,6.36,9.13,10.37,.47));
}
for (const centre of [1.78,8.60,17.05]) {
  recesses.push(pointed(southWall,centre,1.34,6.37,9.09,10.29,.50));
}

for (const face of [clockWest,clockEast,clockNorth,clockSouth]) {
  recesses.push(oculus(face,1.43,29.72,.94,.33));
}

const mouldings = [west,north,south].flatMap(face => [
  band(face,.10,6.56,15.73,16.45,.21),band(face,.10,6.56,21.98,22.70,.20),
]);

const buttresses = [];
for (const x of [-16.67,-12.95,2.08,7.10]) {
  buttresses.push(roofed(rectangle(x-.49,x+.49,8.92,10.43),[[0,-.96,20.50]]));
}
for (const x of [-17.69,-7.78,-2.25]) {
  buttresses.push(roofed(rectangle(x-.45,x+.45,-7.94,-6.43),[[0,.96,18.02]]));
}
for (const [x,y] of [[17.33,2.71],[14.98,5.34]]) {
  buttresses.push(roofed(rectangle(x-.48,x+.48,y-.52,y+.52),[[0,-.83,19.40]]));
}
const dormers = [];
for (const x of [-8.19,2.33]) {
  dormers.push(roofed(rectangle(x-.51,x+.51,4.64,5.68),
    [[1.08,-.14,19.87-1.08*x],[-1.08,-.14,19.87+1.08*x]],height(16.55)));
}
for (const x of [-4.26,5.80]) {
  dormers.push(roofed(rectangle(x-.51,x+.51,-1.98,-.84),
    [[1.08,.14,19.13-1.08*x],[-1.08,.14,19.13+1.08*x]],height(16.50)));
}
const spireDormers = [
  hull([
    ...ring3(rectangle(-17.89,-17.61,1.21,2.23),height(37.17)),
    ...ring3(rectangle(-18.53,-17.61,1.21,2.23),height(38.08)),
    [-18.48,1.72,height(39.49)],[-17.63,1.72,height(39.49)],
  ]),
  hull([
    ...ring3(rectangle(-16.94,-15.88,2.92,3.21),height(37.14)),
    ...ring3(rectangle(-16.94,-15.88,2.92,3.86),height(38.08)),
    [-16.41,3.82,height(39.51)],[-16.41,2.94,height(39.51)],
  ]),
];

const building = union([longNave,northAisle,southAisle,westChapel,northChoirChapel,
  southChoirChapel,hallLink,southSacristy,eastLink,eastAnnex,southwestAnnex,
  shaft,bellTransition,spireShoulder,spire,stair,stairCap,
  ...mouldings,...buttresses,...dormers,...spireDormers]).subtract(union(recesses));
const overhangs = downFaces(building, base);
console.log('Overhang', overhangs, 'verbonden delen', building.decompose().length, 'genus', building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Onze Lieve Vrouw ten Hemelopneming (Werkhoven)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-23.1,-.60],[-22.7,5.00],[-19.9,11.64],[-12.6,12.2],[-7.0,12.85],
      [3.1,12.20],[10.2,12.15],[15.7,8.76],[20.82,1.65],[15.7,-14.5],[1.8,-12.29]],
    replacesBuildings: [bag],
    description: 'Neogotische basiliek van Wolter te Riele met ronde lichtbeukvensters, vijfzijdig koor, een aangebouwde traptoren en een hoge ingesnoerde spits.',
    realWorld: {
      address: 'Herenstraat 9, Werkhoven', municipalMonument: '0312-WN056',
      construction: '1907–1908', bagRegisteredYear: 1908, bagFootprintM2: 695.92,
      groundNapM: groundNap, ridgeNapM: 22.81, nearSpirePeakAhn5NapM: 48.30, spirePeakNapM: 49.16,
    },
    sources: ['https://www.bunnik.nl/fileadmin/bestanden/Projecten/Kerkenvisie/Programma_Kerken_naar_de_Toekomst_-_bijlagen.pdf#page=27',
      'https://www.dakvanwerkhoven.nl/onze-kerk/historie/',
      'https://pj23.nl/kerken/werkhoven/',
      'https://commons.wikimedia.org/wiki/Category:OLV_Maria_Hemelvaart,_Werkhoven',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0312100000001970',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
