import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'dorps-of-ijsseldijkkerk-krimpen-aan-den-ijssel';
const origin = [100601,437444];
const angle = 128.80 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -1.37;
const base = -.60;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0542100000640694';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(28)));
}

function facade(start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const length = Math.hypot(dx, dy);
  return (u, depth) => [start[0] + (u * dx + depth * dy) / length,
    start[1] + (u * dy - depth * dx) / length];
}

function opening(face, centre, profile, depth) {
  const [x,y] = face(centre,0);
  const [u,v] = face(centre+1,0);
  const tx = u-x;
  const ty = v-y;
  // Het schuine boogplafond kan laag voor laag zonder steun worden geprint.
  return prism(profile.map(([dx,z]) => [dx,height(z)]),-depth,.78).transform([
    tx,ty,0,0, 0,0,1,0, ty,-tx,1.24,0, x,y,0,1,
  ]);
}

function lintel(face, centre, width, sill, head, depth) {
  const r = width / 2;
  return opening(face, centre, [[-r, sill], [r, sill], [r, head], [-r, head]], depth);
}

function roundArch(face, centre, width, sill, spring, rise, depth) {
  const r = width / 2;
  return opening(face,centre,[[-r,sill],[r,sill],[r,spring],
    [r*.71,spring+rise*.70],[0,spring+rise],
    [-r*.71,spring+rise*.70],[-r,spring]],depth);
}

function oculus(face,centre,nap,r,depth) {
  const profile = Array.from({length: 12},(_,i) => {
    const t = i*Math.PI/6;
    return [r*Math.cos(t),nap+r*Math.sin(t)];
  });
  return opening(face,centre,profile,depth);
}

const naveRoof = [[-.002,.541,11.921],[.003,-.530,11.030]];
const nave = roofed([[-.82,-7.95],[20.93,-7.92],[21.11,-7.45],
  [21.10,5.67],[20.62,6.19],[-.81,6.12]],naveRoof);
const frontGable = roofed(rectangle(20.76,21.13,-7.66,6.03),[
  [-.002,.541,12.148],[.003,-.530,11.257],
]);
const rearWing = roofed([[-11.73,-7.45],[-.68,-7.43],[-.675,6.18],[-11.74,6.08]],[
  [0,.578,7.861],[0,-.580,6.944],
]);
const rearFlat = roofed([[-18.28,-6.23],[-17.42,-6.23],[-17.41,-7.45],[-11.52,-7.44],
  [-11.47,6.92],[-18.26,7.03]],[[.012,.001,2.907]]);
const rearCanopy = roofed([[-15.72,6.73],[-11.43,6.72],[-11.42,9.24],[-15.71,9.28]],[
  [-.005,-.156,2.091],
]);
const northEntrance = roofed([[10.64,5.99],[20.39,6.05],[20.30,12.27],[13.82,12.20],
  [13.88,7.29],[10.70,7.25]],[[.004,-.009,1.609]]);
const chimney = roofed(rectangle(-1.88,-.75,-1.47,-.33),[[0,0,12.55]],height(6.91));

// De bakstenen toren staat half in de kopgevel. De voet volgt zijn eigen BAG-pand.
const lowerTower = hull([
  ...ring3(rectangle(18.64,21.91,-2.91,.86),base),
  ...ring3(rectangle(18.69,21.93,-2.89,.84),height(5.81)),
  ...ring3(rectangle(18.71,21.80,-2.72,.71),height(6.18)),
]);
const upperTower = hull([
  ...ring3(rectangle(18.77,21.68,-2.62,.65),height(5.92)),
  ...ring3(rectangle(18.71,21.72,-2.67,.70),height(14.86)),
]);
function rectangleCourse(x0,x1,y0,y1,nap,bevel) {
  return hull([
    ...ring3(rectangle(x0+bevel,x1-bevel,y0+bevel,y1-bevel),height(nap-bevel-.065)),
    ...ring3(rectangle(x0,x1,y0,y1),height(nap)),
    ...ring3(rectangle(x0,x1,y0,y1),height(nap+.12)),
    ...ring3(rectangle(x0+.07,x1-.07,y0+.07,y1-.07),height(nap+.23)),
  ]);
}
const towerCourses = [
  rectangleCourse(18.68,22.03,-3.00,.97,2.13,.19),
  rectangleCourse(18.59,22.01,-2.91,.89,6.14,.28),
  rectangleCourse(18.39,21.99,-2.99,.99,14.95,.38),
];
const facadeCourses = [
  rectangleCourse(20.37,21.24,-7.75,6.12,2.00,.14),
  rectangleCourse(20.38,21.25,-7.73,6.10,6.23,.15),
];

function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const capCentre = [20.038,-.877];
const vessel = (radius,nap) => ring3(octagon(...capCentre,radius),height(nap));
const lanternPodium = hull([
  ...vessel(1.11,14.95),...vessel(1.18,15.38),...vessel(1.13,16.21),
]);
const lantern = hull([
  ...vessel(1.03,16.00),...vessel(1.03,18.75),...vessel(1.08,19.09),
]);
const lanternCourse = hull([
  ...vessel(.995,18.49),...vessel(1.255,18.87),...vessel(1.30,19.02),
  ...vessel(1.30,19.14),...vessel(1.19,19.34),
]);
const cupola = hull([
  ...vessel(1.15,19.20),...vessel(1.19,19.50),...vessel(1.095,20.05),
  ...vessel(.855,20.54),...vessel(.615,20.94),...vessel(.35,21.17),
  ...vessel(.28,21.47),
]);
const capFinial = hull([
  ...vessel(.24,21.22),...vessel(.24,21.52),...vessel(.32,21.67),
  ...vessel(.22,21.91),[...capCentre,height(22.04)],
]);

const pilasters = [];
for (const x of [3.69,7.02,10.43,13.74,17.46]) {
  pilasters.push(roofed(rectangle(x-.38,x+.38,-8.63,-7.71),[[0,.40,10.77]]));
}
for (const x of [3.49,6.92,10.34,13.83,17.26]) {
  pilasters.push(roofed(rectangle(x-.36,x+.36,5.91,6.74),[[0,-.60,11.58]]));
}
for (const [x0,x1,y0,y1,z] of [[20.56,21.61,-8.48,-7.42,8.52],
  [20.51,21.54,5.64,6.75,8.52],[-.66,.35,-8.45,-7.42,8.20],
  [-.54,.46,5.60,6.70,8.19]]) {
  pilasters.push(roofed(rectangle(x0,x1,y0,y1),[[0,0,z]]),
    rectangleCourse(x0-.07,x1+.07,y0-.07,y1+.07,z+.13,.14));
}

const hollows = [];
const front = facade([21.12,-7.66],[21.12,6.03]);
for (const u of [2.26,11.21]) {
  hollows.push(roundArch(front,u,1.54,1.65,4.12,.88,.47));
}
const towerFront = facade([21.88,-2.89],[21.88,.84]);
hollows.push(roundArch(towerFront,1.87,1.61,-.77,1.57,.82,.59));
const upperFront = facade([21.71,-2.66],[21.71,.69]);
hollows.push(roundArch(upperFront,1.67,1.23,7.16,9.05,.70,.47),
  oculus(upperFront,1.67,12.69,.55,.29));
const towerNorth = facade([21.71,.70],[18.70,.70]);
const towerSouth = facade([18.70,-2.67],[21.71,-2.67]);
hollows.push(oculus(towerNorth,1.47,12.69,.52,.26),
  oculus(towerSouth,1.55,12.69,.52,.26));
for (const centre of [1.01,1.86,2.71]) {
  hollows.push(roundArch(towerFront,centre,.58,3.54,4.84,.26,.23));
}

const northWall = facade([20.62,6.19],[-.81,6.12]);
const southWall = facade([-.81,-7.95],[20.93,-7.92]);
for (const [face,positions] of [[northWall,[1.72,5.04,8.61,12.03,15.48,18.73]],
  [southWall,[2.32,6.18,9.54,13.05,16.60,20.05]]]) {
  for (const centre of positions) hollows.push(roundArch(face,centre,1.48,1.09,4.82,.91,.48));
}
const roofs = [facade([-17.41,-7.45],[-11.52,-7.44]),facade([-11.53,-7.45],[-.69,-7.43])];
for (const [i,face] of roofs.entries()) {
  for (const u of (i===0 ? [1.32,3.14,4.96] : [1.28,3.76,6.45,8.74])) {
    hollows.push(lintel(face,u,1.02,-.35,1.83,.24));
  }
}
const sideDoor = facade([20.30,12.27],[13.82,12.20]);
hollows.push(lintel(sideDoor,2.56,1.08,-.70,1.26,.34));

const lanternOutline = octagon(...capCentre,1.030);
for (const [i,a] of lanternOutline.entries()) {
  const b = lanternOutline[(i+1)%lanternOutline.length];
  const length = Math.hypot(b[0]-a[0],b[1]-a[1]);
  hollows.push(roundArch(facade(a,b),length/2,.61,16.38,18.04,.36,.25));
}

const building = union([nave,frontGable,rearWing,rearFlat,rearCanopy,northEntrance,
  chimney,lowerTower,upperTower,...towerCourses,...facadeCourses,
  lanternPodium,lantern,lanternCourse,cupola,capFinial,...pilasters]).subtract(union(hollows));

const unsupported = downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || unsupported.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Dorps-of IJsseldijkkerk (Krimpen aan den IJssel)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-20.19,-5.80],[-20.01,-1.90],[-20.18,1.60],[-20.07,5.71],
      [-18.84,8.51],[-16.72,9.83],[-12.75,10.07],[-9.35,9.25],[-6.05,8.83],
      [-1.57,8.48],[1.50,7.44],[5.00,7.77],[8.58,7.63],[11.75,8.41],
      [12.69,11.39],[13.84,13.75],[17.78,13.68],[20.50,13.62],[21.82,11.53],
      [21.95,8.84],[22.88,6.93],[23.43,3.89],[23.29,.33],[23.31,-3.23],
      [23.38,-6.85],[21.44,-9.60],[17.68,-9.67],[13.65,-9.72],[9.90,-9.71],
      [6.32,-9.72],[2.83,-9.67],[-.96,-9.51],[-4.87,-8.91],[-8.23,-8.99],
      [-12.29,-8.98],[-15.78,-8.95],[-18.59,-8.41]],
    replacesBuildings: [bag,'NL.IMBAG.Pand.0542100000640711','NL.IMBAG.Pand.0542100000642602'],
    description: 'Waterstaatskerk met rondboogvensters, vierkante geveltoren met achtkante lantaarn en koepel, achterzalen en lage zijingang.',
    realWorld: {
      address: 'IJsseldijk 232, Krimpen aan den IJssel', openedYear: 1866, bagRegisteredYear: 1885,
      bagChurchFootprintM2: 628.64, bagTowerFootprintM2: 10.77, bagSideEntranceFootprintM2: 42.10,
      groundNapM: groundNap, ridgeNapM: 11.48, mainTowerCorniceNapM: 15.18,
      measuredUpperTowerAhn5NapM: 22.669, measuredUpperTowerAhn4NapM: 23.509, cupolaFinialNapM: 22.04,
    },
    sources: ['https://kennis.cultureelerfgoed.nl/index.php/Monumenten/23818',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/23819',
      'https://www.ijsseldijkkerk.nl/gebouw_1',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Krimpen_aan_den_IJssel',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0542100000640694',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
