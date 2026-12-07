import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-arnemuiden';
const origin = [36051, 391565];
const angle = 13.3 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 3.04;
const base = -.66;
const bag = 'NL.IMBAG.Pand.0687100000028869';
const height = nap => nap - groundNap;

function rectangle(x0, x1, y0, y1) {
  return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(40)));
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

function buttress(face, u, width, foot, head) {
  const section = [[-.30,base],[foot,base],[foot,height(head)-.69],[-.12,height(head)]];
  return hull(section.flatMap(([depth,z]) => [
    [...face(u-width/2,depth),z],[...face(u+width/2,depth),z],
  ]));
}

const nave = roofed([[-22.61,-12.05],[.35,-12.11],[4.09,-8.70],[4.25,-8.26],
  [4.19,-2.16],[-.34,1.33],[-13.08,1.35],[-13.08,1.10],[-22.50,1.10]],
  [[-.003,-.976,12.354],[0,.968,22.996],[-.734,.629,19.338],
    [-.679,-.669,12.219],[-.937,-.102,14.652]]);
const connector = roofed([[-13.08,.90],[-.26,1.02],[4.15,-2.41],[5.41,-2.85],[21.19,-2.60],
  [21.19,-1.97],[21.77,-1.98],[21.79,.18],[22.35,.17],[22.12,12.90],
  [11.11,15.85],[10.95,15.84],[10.98,5.55],[-3.48,6.41],[-3.51,5.86],[-13.08,5.81]],
  [[.010,0,6.335]]);
const eastEnd = roofed([[10.92,12.04],[22.14,12.65],[22.10,13.78],[10.94,16.76]],
  [[.010,0,6.335],[-.340,-1.292,30.713]]);
const hall = roofed([[-3.51,5.79],[11.3,5.49],[11.19,15.85],[10.95,15.86],
  [10.96,14.98],[-3.55,14.95]], [[.001,-1.006,22.377],[-.008,.993,1.781]]);
const eastGable = roofed([[3.91,-8.65],[4.08,-8.72],[10.83,-8.63],[11.28,-7.26],
  [11.03,-2.48],[5.41,-2.75],[4.03,-2.10],[4.19,-3.18]],
  [[-.008,.847,14.31],[-.001,-.850,4.774],[-1.27,.044,21.488]]);
const eastLowRoof = roofed([[10.78,-8.33],[11.18,-8.83],[21.20,-8.88],[21.19,-2.53],
  [10.71,-2.67]], [[-.011,.152,8.519],[-.010,-.217,6.568]]);
const rearRaisedRoom = roofed([[11.15,6.69],[13.62,7.16],[12.84,11.46],[11.16,11.24]],
  [[-.070,.007,7.878]]);
const glassEntrance = roofed([[-.34,1.33],[.63,2.23],[4.18,-.30],[4.18,-1.41],[3.03,-1.96],
  [-.57,.79]], [[-.024,-.026,5.684]]);

const towerX = -20.98;
const towerY = -5.46;
function octagon(cx, cy, r) {
  const k = .50*r;
  return [[cx-r,cy-k],[cx-k,cy-r],[cx+k,cy-r],[cx+r,cy-k],
    [cx+r,cy+k],[cx+k,cy+r],[cx-k,cy+r],[cx-r,cy+k]];
}
const tower = prism([[-23.03,-7.57],[-22.48,-7.57],[-22.48,-7.95],[-19.02,-8.01],
  [-18.83,-5.43],[-19.05,-3.78],[-19.90,-2.88],[-22.55,-3.22],[-22.56,-3.33],
  [-23.03,-3.48]],base,height(21.57));
const gallery = hull([
  ...ring3(rectangle(-22.84,-19.13,-7.52,-3.84),height(20.21)),
  ...ring3(rectangle(-23.19,-18.80,-7.90,-3.04),height(21.56)),
  ...ring3(rectangle(-23.19,-18.80,-7.90,-3.04),height(22.40)),
]);
const corners = [
  [-22.74,-7.45],[-19.27,-7.43],[-19.26,-3.52],[-22.73,-3.52],
].map(([x,y]) => prism(rectangle(x-.44,x+.44,y-.44,y+.44),height(22.17),height(22.83)));

const gableRise = 1.49;
const spireFootX = roofed(rectangle(towerX-1.52,towerX+1.52,towerY-1.37,towerY+1.37),
  [[0,gableRise,27.38-gableRise*towerY],[0,-gableRise,27.38+gableRise*towerY]],height(22.18));
const spireFootY = roofed(rectangle(towerX-1.38,towerX+1.38,towerY-1.54,towerY+1.54),
  [[gableRise,0,27.44-gableRise*towerX],[-gableRise,0,27.44+gableRise*towerX]],height(22.20));
const spire = hull([
  ...ring3(octagon(towerX+.014,towerY-.008,1.329),height(25.15)),
  [towerX,towerY,height(37.12)],
]);

const west = facade([-23.03,-3.48],[-23.03,-7.57]);
const gableWestNorth = facade([-22.50,1.10],[-22.55,-3.22]);
const gableWestSouth = facade([-22.48,-7.58],[-22.61,-12.05]);
const towerNorth = facade([-19.90,-2.88],[-22.55,-3.22]);
const towerSouth = facade([-22.48,-7.95],[-19.02,-8.01]);
const towerEast = facade([-19.02,-8.01],[-19.05,-3.78]);
const wallNorth = facade([-.34,1.33],[-22.50,1.10]);
const wallSouth = facade([-22.61,-12.05],[.35,-12.11]);
const hallFront = facade([-3.55,14.95],[-3.51,5.84]);
const nearLanding = facade([-13.08,5.81],[-13.08,1.10]);
const eastWall = facade([22.35,.17],[22.10,13.78]);
const recesses = [
  pointed(west,2.05,1.61,3.04,5.56,6.85,.64),
  pointed(west,2.05,1.67,8.78,12.85,15.11,.60),
  oculus(west,2.05,13.39,.60,.77),
  pointed(gableWestNorth,2.15,1.49,4.06,7.08,8.47,.31),
  pointed(gableWestSouth,2.31,1.48,4.06,7.08,8.46,.31),
  oculus(hallFront,4.67,9.24,.79,.43),
];
for (const [face,centre] of [[west,2.05],[towerNorth,1.32],[towerSouth,1.78],[towerEast,2.08]]) {
  recesses.push(pointed(face,centre,1.76,16.69,19.28,20.56,.60),
    oculus(face,centre,19.37,.55,.72));
}
for (const [face,centres] of [[wallNorth,[2.27,6.75,11.40,16.08,20.38]],
  [wallSouth,[2.29,6.97,11.62,16.26,21.00]]]) {
  for (const [index, centre] of centres.entries()) {
    const blind = face === wallNorth ? index === 4 : index === 0;
    recesses.push(pointed(face,centre,1.73,5.30,8.77,10.45,blind ? .30 : .52));
  }
}
for (const centre of [1.32,3.03,4.72,6.37,8.04]) {
  recesses.push(lintel(hallFront,centre,1.22,4.13,5.61,.39));
}
recesses.push(lintel(nearLanding,2.36,2.04,3.07,5.21,.48));
for (const centre of [2.83,6.54,10.16]) {
  recesses.push(lintel(eastWall,centre,1.54,4.05,5.51,.34));
}

const lancets = [
  facade([towerX-1.52,towerY+1.37],[towerX-1.52,towerY-1.37]),
  facade([towerX+1.52,towerY-1.37],[towerX+1.52,towerY+1.37]),
  facade([towerX+1.38,towerY+1.54],[towerX-1.38,towerY+1.54]),
  facade([towerX-1.38,towerY-1.54],[towerX+1.38,towerY-1.54]),
];
for (const side of lancets) {
  recesses.push(pointed(side,1.37,1.65,22.56,24.30,25.89,.57));
}

const buttresses = [
  ...[.52,4.58,9.06,13.72,18.34,21.59].map(u => buttress(wallNorth,u,.94,.46,11.42)),
  ...[.52,4.67,9.32,13.96,18.65,22.48].map(u => buttress(wallSouth,u,.94,.46,11.46)),
];
const details = [
  band(west,.18,3.92,7.77,8.54,.27),
  band(west,.23,3.87,15.00,15.53,.17),
  band(wallNorth,.58,21.58,10.73,11.31,.23),
  band(wallSouth,.46,22.46,10.73,11.32,.23),
];
const panels = [];
for (const x of [15.15,17.41,19.67]) {
  for (const y of [2.45,4.90,7.35,9.8]) {
    panels.push(roofed(rectangle(x-.76,x+.76,y-.95,y+.95),[[.010,.061,6.69-.061*y]],height(6.32)));
  }
}

const building = union([nave,connector,eastEnd,hall,eastGable,eastLowRoof,
  rearRaisedRoom,glassEntrance,tower,gallery,...corners,spireFootX,spireFootY,spire,
  ...buttresses,...details,...panels]).subtract(union(recesses));
const overhangs = downFaces(building, base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Hervormde Kerk (Arnemuiden)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-25,-5.7],[-25,-8.4],[-25,-2.8],[-23.6,-12.9],
      [-18,-13.6],[-12,-13.6],[-6,-13.6],[-16,2.2],[8,-10.4],[17,-10.4],[24,-2],[24,7],[8,16.9]],
    replacesBuildings: [bag],
    description: 'Zaalkerk aan de Markt met astronomisch getijdenuurwerk, houten lantaarn en naaldspits, verbonden met de lagere zaal en corridor.',
    realWorld: {
      address: 'Markt 10, Arnemuiden', monument: 8286, construction: '1858',
      bagRegisteredYear: 1858, bagFootprintM2: 923.40, groundNapM: groundNap,
      mainRidgeNapM: 17.72, nearSpirePeakAhn5NapM: 36.57, spirePeakNapM: 37.12,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/8286',
      'https://www.openmonumentendag.nl/monument/kerk-en-kerktoren-van-arnemuiden/',
      'https://www.zeeuwseankers.nl/verhaal/astronomische-getijdenklok-in-arnemuiden',
      'https://www.roosros.nl/project/kerk-arnemuiden/',
      'https://commons.wikimedia.org/wiki/Category:Dorpskerk,_Arnemuiden',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0687100000028869',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
