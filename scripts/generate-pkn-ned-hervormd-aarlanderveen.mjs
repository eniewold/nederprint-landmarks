import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'pkn-ned-hervormd-aarlanderveen';
const origin = [109915,461581];
const angle = 18.20 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.38;
const base = -.56;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0484100000020508';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(39)));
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


const naveRoof = [[.025,1.291,14.279],[.026,-1.246,12.723]];
const nave = roofed(rectangle(-7.74,9.01,-5.27,4.42),
  [...naveRoof,[1.212,-.006,16.969]]);
const transept = roofed(rectangle(-4.86,4.78,-7.82,6.94), [
  [-1.272,.007,13.586],[1.261,-.004,13.564],
  [.008,-1.190,15.644],[-.007,1.216,17.160],
]);
const consistory = roofed(rectangle(-12.11,-7.30,-4.12,3.16),[
  [1.211,-.005,19.856],[.039,-1.204,9.285],[.018,1.271,10.741],
]);
const connection = roofed(rectangle(-8.27,-7.38,-4.38,3.44), [
  [1.214,-.006,16.975],[.018,1.271,10.733],[.039,-1.204,9.285],
]);
const frontGable = roofed(rectangle(8.67,11.43,-2.62,2.52),naveRoof);
const frontAnnexes = [
  roofed(rectangle(8.63,11.42,-5.27,-2.48),[[-.794,.091,14.357],[-.04,1.44,12.20]]),
  roofed(rectangle(8.58,11.42,2.41,4.42),[[-.008,-1.267,10.329],[-1.135,-.235,18.551]]),
];

function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}

const towerX = 9.77;
const towerY = -.62;
const shaft = hull([
  ...ring3(octagon(towerX,towerY,1.36),height(10.47)),
  ...ring3(octagon(towerX,towerY,1.27),height(15.06)),
  ...ring3(octagon(towerX+.008,towerY-.009,1.25),height(15.36)),
]);
const gallery = hull([
  ...ring3(octagon(towerX+.005,towerY,1.193),height(14.98)),
  ...ring3(octagon(towerX,towerY,1.46),height(15.45)),
  ...ring3(octagon(towerX,towerY,1.445),height(16.02)),
]);
const dome = hull([
  ...ring3(octagon(towerX+.008,towerY-.011,1.225),height(15.81)),
  ...ring3(octagon(towerX,towerY,1.44),height(19.05)),
  ...ring3(octagon(towerX+.010,towerY-.007,1.37),height(19.58)),
  ...ring3(octagon(towerX+.008,towerY+.009,1.20),height(20.00)),
  ...ring3(octagon(towerX+.005,towerY-.008,.91),height(20.37)),
  ...ring3(octagon(towerX-.006,towerY+.004,.52),height(20.63)),
  ...ring3(octagon(towerX,towerY,.38),height(20.80)),
]);
const finial = hull([
  ...ring3(octagon(towerX,towerY,.44),height(20.39)),
  ...ring3(octagon(towerX-.017,towerY,.43),height(22.28)),
  [9.754,-.618,height(23.86)],
]);

function pier(x,y,xRadius,yRadius,high) {
  return roofed(rectangle(x-xRadius,x+xRadius,y-yRadius,y+yRadius),[[0,0,high]]);
}
function dormer(y,slope) {
  const x = .02;
  const inner = y-1.10*slope;
  const outer = y+.18*slope;
  return hull([
    ...ring3(rectangle(x-.87,x+.87,Math.min(inner,outer),Math.max(inner,outer)),height(8.55)),
    [x-.86,outer,height(9.63)], [x+.84,outer,height(9.63)],
    [x-.015,outer,height(10.92)], [x+.008,inner,height(11.42)],
  ]);
}

const bastions = [];
for (const x of [-3.45,3.37]) {
  bastions.push(pier(x,6.98,.46,.32,5.75),pier(x,-7.85,.46,.31,5.68));
}
const cheeks = [
  roofed(rectangle(8.49,9.47,2.61,4.43),[[-1.06,-.97,21.05]]),
  roofed(rectangle(8.48,9.44,-5.27,-2.63),[[-.97,1.07,21.78]]),
];

const front = facade([11.43,-2.62],[11.43,2.52]);
const windows = [
  roundArch(front,2.19,1.88,.18,2.25,.78,.49),
  roundArch(front,2.19,1.09,4.30,11.26,.52,.45),
  roundArch(front,.72,.90,4.29,8.85,.45,.43),
  roundArch(front,3.70,.90,4.31,8.85,.45,.43),
  lintel(facade([11.42,-5.27],[11.42,-2.48]),1.32,.82,.39,2.19,.40),
  lintel(facade([11.42,2.41],[11.42,4.42]),.95,.80,.41,2.20,.40),
  roundArch(facade([4.99,-5.27],[8.46,-5.27]),1.68,1.42,5.50,.83,.397),
  roundArch(facade([8.46,4.42],[4.99,4.42]),1.72,1.46,5.47,.84,.403),
];
for (const face of [facade([4.78,6.94],[-4.86,6.94]),facade([-4.86,-7.82],[4.78,-7.82])]) {
  for (const [index,pos] of [2.67,4.81,6.95].entries()) {
    windows.push(roundArch(face,pos,1.61,1.81+.014*index,5.62+.016*index,.76,.44+.012*index));
  }
}
const rear = facade([-12.11,3.16],[-12.11,-4.12]);
for (const pos of [2.22,3.62,5.02]) windows.push(lintel(rear,pos,1.03,1.34,3.81,.38));
const lanternEdges = octagon(towerX,towerY,1.225);
for (const [i,start] of lanternEdges.entries()) {
  const end=lanternEdges[(i+1)%lanternEdges.length];
  const length=Math.hypot(end[0]-start[0],end[1]-start[1]);
  if (i%2===1) windows.push(roundArch(facade(start,end),length/2,.83,16.14,17.88,.38,.31));
}
const clockFaces = [
  [towerX+1.14,towerY], [towerX,towerY+1.14],
  [towerX-1.14,towerY], [towerX,towerY-1.14],
];
const clocks = clockFaces.map(([x,y]) => {
  const d = Math.hypot(x-towerX,y-towerY);
  const a = (x-towerX)/d;
  const b = (y-towerY)/d;
  return hull(Array.from({length: 10},(_,i) => {
    const t=2*Math.PI*i/10;
    const u=.49*Math.cos(t);
    const z=height(18.69+.49*Math.sin(t));
    const spread=z+groundNap <18.69 ? .95 + (z+groundNap-18.2)*.86 : 1.37;
    return [[x-.23*a-b*u,y-.23*b+a*u,z],
      [towerX+spread*a-b*u,towerY+spread*b+a*u,z]];
  }).flat());
});

const building = union([nave,transept,consistory,connection,frontGable,...frontAnnexes,
  ...cheeks,...bastions,dormer(5.02,1),dormer(-5.96,-1),
  shaft,gallery,dome,finial,...clocks]).subtract(union(windows));
const overhangs = downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'PKN Ned Hervormd (Aarlanderveen)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-14.2,-4.4],[-14.28,.13],[-12.98,4.25],[-7.93,6.00],
      [-4.07,8.65],[.01,8.74],[4.03,8.73],[8.21,6.11],[12.68,5.87],
      [13.58,.17],[13.31,-4.72],[9.63,-6.80],[4.0,-9.16],[.09,-9.42],
      [-4.05,-9.31],[-7.90,-6.70]],
    replacesBuildings: [bag],
    description: 'Hervormde kerk aan de Dorpsstraat met kruisende schild- en zadeldaken, consistorie en een koepellantaarn.',
    realWorld: {
      address: 'Dorpsstraat 38, Aarlanderveen', firstUseYear: 1905,
      bagRegisteredYear: 1905, bagFootprintM2: 266.87, groundNapM: groundNap,
      ridgeNapM: 13.78, nearFinialPeakAhn5NapM: 23.529, finialPeakNapM: 23.86,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/7515',
      'https://www.openmonumentendag.nl/monument/hervormde-kerk-6/',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Aarlanderveen',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0484100000020508',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
