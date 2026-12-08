import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'augustijnenkerk-dordrecht';
const origin = [105515,425454];
const angle = -45.45 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 3.08;
const base = -.60;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0505100000015281';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(32)));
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
  return opening(face, centre, [[-r, sill], [r, sill], [r, head, true], [-r, head, true]], depth);
}

function roundArch(face, centre, width, sill, spring, rise, depth) {
  const r = width / 2;
  return opening(face,centre,[[-r,sill],[r,sill],[r,spring],
    [r*.71,spring+rise*.70],[0,spring+rise],
    [-r*.71,spring+rise*.70],[-r,spring]],depth);
}



function pointed(face,centre,width,sill,spring,tip,depth) {
  const r = width/2;
  return opening(face,centre,[[-r,sill],[r,sill],[r,spring],
    [.72*r,spring+.55*(tip-spring)],[0,tip],
    [-.72*r,spring+.55*(tip-spring)],[-r,spring]],depth);
}

function oculus(face,centre,nap,r,depth) {
  const profile = Array.from({length: 12},(_,i) => {
    const t = i*Math.PI/6;
    return [r*Math.cos(t),nap+r*Math.sin(t)];
  });
  return opening(face,centre,profile,depth);
}


const highRoof = [[-.012,-1.388,26.028],[.006,1.404,17.990]];
const nave = roofed([[-21.08,-3.61],[22.08,-3.22],[21.74,9.42],[2.82,10.07],
  [2.18,9.07],[-16.65,8.98],[-21.56,8.95]],highRoof);
const choir = roofed([[19.46,-3.19],[22.09,-3.04],[26.73,-.24],[27.03,.42],
  [26.81,6.14],[21.74,8.66],[19.46,8.78]],[
  ...highRoof,[-.812,-1.336,42.697],[-.851,1.409,36.624],[-1.606,.007,56.448],
]);
const aisle = roofed([[-19.18,-10.07],[-17.63,-10.13],[-11.28,-10.15],[22.19,-10.12],
  [22.10,-3.21],[-19.09,-3.26]],[
  [.009,1.493,29.461],[-.017,-1.531,9.075],
]);
const aisleHip = roofed(rectangle(16.74,22.189,-10.119,-3.36),[
  [.017,1.544,23.901],[-.019,-1.606,3.005],[-.91,.013,32.20],
]);

const facadeFootprint = [[-22.43,-10.06],[-18.33,-10.115],[-18.31,9.17],[-23.94,8.79],
  [-22.51,5.59],[-22.77,4.97],[-22.15,-6.89],[-21.63,-7.88],[-21.79,-8.75],
  [-22.49,-9.30]];
const frontMass = roofed(facadeFootprint,[[0,0,20.86],[-1.28,0,-6.55]]);
const crossFront = roofed(facadeFootprint,[
  [1.874,.064,61.101],[-1.851,-.036,-15.58],[0,0,22.65],
]);
const front = facade([-22.77,4.97],[-22.15,-6.89]);
function facadeBand(u0,u1,start,end) {
  return [front(u0,start),front(u1,start),front(u1,end),front(u0,end)];
}
const cornice = hull([
  ...ring3(facadeBand(.062,11.816,-.148,-.018),height(20.20)),
  ...ring3(facadeBand(.064,11.812,-.156,.309),height(20.77)),
  ...ring3(facadeBand(.067,11.809,-.151,.296),height(21.046)),
]);
const pediment = roofed(facadeBand(.083,11.551,-1.76,-.028),[
  [0,.329,22.741],[0,-.331,22.198],
],height(20.143));

const frontEars = [
  roofed([[-23.94,8.79],[-22.51,5.59],[-21.48,5.48],[-21.37,8.91]],
    [[.428,.037,32.79],[0,0,22.72]]),
  roofed([[-22.43,-10.06],[-21.11,-10.095],[-21.14,-7.76],[-21.63,-7.88],
    [-21.79,-8.75],[-22.49,-9.30]],[[.520,-.036,34.06],[0,0,22.66]]),
];
const steps = hull([
  ...ring3(facadeBand(1.71,10.48,-.41,.63),base),
  ...ring3(facadeBand(1.82,10.36,-.40,.53),height(3.43)),
  ...ring3(facadeBand(1.92,10.24,-.39,.38),height(3.60)),
]);

const gabledChapels = [
  roofed(rectangle(-6.69,-2.62,-15.59,-9.85),[[1.324,.02,20.761],[-1.432,.019,9.259]]),
  roofed(rectangle(-3.16,-.71,-16.15,-9.89),[[-1.494,.007,8.922],[1.433,.035,17.787]]),
  roofed(rectangle(-1.22,3.05,-15.585,-9.88),[[1.433,.035,14.799],[-1.347,.002,15.622]]),
  roofed(rectangle(-16.94,-11.27,-12.94,-9.94),[[1.304,.055,32.327],[-1.349,.032,-4.323]]),
  roofed(rectangle(-17.54,-16.11,-12.41,-10.02),[[-1.185,-.095,-10.869]]),
  roofed(rectangle(2.84,4.59,-12.28,-9.98),[[.07,.108,13.66]]),
];
const vestry = roofed([[7.07,-11.93],[7.09,-10.075],[12.35,-10.08],[12.37,-11.91],
  [11.04,-13.81],[10.48,-14.06],[9.02,-13.94],[8.43,-13.82],[7.31,-12.50]],
  [[-.001,.022,9.184]]);

const piers = [];
for (const [x,y] of [[-16.11,9.50],[-11.48,9.54],[-6.82,9.56],[-2.045,9.55],
  [2.54,9.59],[7.19,9.78],[12.18,9.61],[17.06,9.56]]) {
  piers.push(roofed(rectangle(x-.43,x+.45,y-.58,y+.49),[[0,-.74,12.34+.74*y]]));
}
for (const [x,y,z] of [[22.12,8.05,11.63],[26.57,6.08,11.64],[27.06,.105,11.54],
  [22.11,-3.18,11.24],[16.61,-10.23,9.94],[-3.99,-10.36,11.35]]) {
  piers.push(roofed(rectangle(x-.49,x+.47,y-.46,y+.46),[[0,.44,z-.44*y]]));
}

function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const turretX = 9.137;
const turretY = 2.935;
const lanternOutline = octagon(turretX,turretY,1.16);
const lantern = hull([
  ...ring3(octagon(turretX+.011,turretY+.01,1.29),height(19.22)),
  ...ring3(lanternOutline,height(22.40)),
  ...ring3(octagon(turretX+.005,turretY-.01,1.165),height(24.77)),
]);
const lanternCrown = hull([
  ...ring3(octagon(turretX-.018,turretY-.005,1.10),height(24.42)),
  ...ring3(octagon(turretX+.015,turretY+.002,1.35),height(24.94)),
  ...ring3(octagon(turretX,turretY,1.337),height(25.085)),
  ...ring3(octagon(turretX-.006,turretY-.016,.71),height(25.44)),
  ...ring3(octagon(turretX-.012,turretY-.021,.53),height(25.66)),
  [9.018,2.822,height(29.34)],
]);

const windows = [
  roundArch(front,3.10,2.77,3.67,7.23,1.14,.59),
  roundArch(front,8.52,2.78,3.67,7.23,1.14,.59),
  roundArch(front,3.11,3.01,10.05,14.74,1.54,.48),
  roundArch(front,8.51,3.02,10.04,14.75,1.55,.48),
  roundArch(facade(front(0,.045),front(1,.045)),5.79,2.28,21.04,21.18,.88,.34),
];
for (const pos of [2.83,7.44,12.07,16.78,21.47]) {
  const eastWall = facade([2.18,9.061],[-21.41,8.965]);
  windows.push(roundArch(eastWall,pos,3.07,5.97,10.77,1.34,.48));
}
const eastChoirWall = facade([21.74,9.419],[2.82,10.069]);
for (const pos of [2.65,7.07,11.94,16.65]) {
  windows.push(roundArch(eastChoirWall,pos,3.03,5.94,10.77,1.37,.47));
}
for (const [a,b] of [
  [[22.09,-3.04],[26.73,-.24]],[[27.03,.42],[26.81,6.14]],[[26.81,6.14],[21.74,8.66]],
]) {
  const centre = Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  windows.push(pointed(facade(a,b),centre,2.73,5.40,9.07,11.57,.47));
}
for (const [x0,x1,y] of [[-6.69,-2.62,-15.59],[-3.16,-.71,-16.15],[-1.22,3.05,-15.585]]) {
  const span = x1-x0;
  windows.push(pointed(facade([x0,y],[x1,y]),span/2,Math.min(2.46,span*.74),
    5.85,9.86,12.01,.44));
}
const hofWall = facade([-11.25,-10.15],[-6.50,-10.15]);
windows.push(pointed(hofWall,2.43,2.45,5.37,8.63,10.58,.42));
const chapelEnd = facade([-16.94,-12.94],[-11.27,-12.94]);
windows.push(pointed(chapelEnd,3.25,2.21,5.01,8.10,10.65,.43));
const vestryFace = facade([8.43,-13.82],[10.48,-14.06]);
windows.push(roundArch(vestryFace,1.11,1.00,4.29,6.70,.47,.29));
for (const [i,a] of lanternOutline.entries()) {
  const b = lanternOutline[(i+1)%lanternOutline.length];
  const width = Math.hypot(b[0]-a[0],b[1]-a[1]);
  if (i%2===1) windows.push(roundArch(facade(a,b),width/2,width*.78,22.58,23.96,.41,.30));
}

const building = union([nave,choir,aisle,aisleHip,frontMass,crossFront,cornice,pediment,
  ...frontEars,steps,...gabledChapels,vestry,...piers,lantern,lanternCrown]).subtract(union(windows));
const overhangs = downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Augustijnenkerk (Dordrecht)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-25.93,-10.23],[-25.93,-6.27],[-26.04,-2.69],[-26.18,2.07],
      [-26.44,5.16],[-26.67,8.55],[-20.37,11.23],[-15.72,11.35],[-11.32,11.35],
      [-6.43,11.33],[-2.15,11.36],[3.62,11.81],[8.46,11.55],[13.07,11.19],
      [20.11,10.93],[25.71,8.66],[28.73,3.22],[28.20,-2.47],
      [23.49,-8.22],[16.65,-12.2],[11.62,-15.2],[4.83,-16.97],[.3,-17.21],
      [-3.75,-17.12],[-8.23,-14.19],[-13.43,-14.65]],
    replacesBuildings: [bag],
    description: 'Laatgotische tweebeukige kerk met driezijdig koor, een dakruiter en een gebogen achttiende-eeuwse Voorstraatgevel.',
    realWorld: {
      address: 'Voorstraat 216, Dordrecht', bagRegisteredYear: 1518, facadeYear: 1776,
      bagFootprintM2: 1010.42, groundNapM: groundNap, ridgeNapM: 22.44,
      nearLanternPeakAhn5NapM: 29.017, lanternPeakNapM: 29.34,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/13885',
      'https://www.ensie.nl/monumenten-in-zuid-holland/de-herv-augustijnenkerk-in-dordrecht',
      'https://commons.wikimedia.org/wiki/Category:Augustijnenkerk,_Dordrecht',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0505100000015281',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
