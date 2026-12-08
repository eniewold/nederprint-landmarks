import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'willibrordus-bodegraven';
const origin = [110901,455305];
const angle = -36.11 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.31;
const base = -.65;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0497100000002658';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(48)));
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


const naveRoof = [[1.432,-.001,14.505],[-1.441,.007,19.988]];
const nave = roofed(rectangle(-2.44,5.94,-13.02,19.22),naveRoof);
const choir = roofed([[-2.63,-10.54],[5.91,-10.49],[5.98,-13.21],[3.42,-15.29],
  [.09,-15.31],[-2.47,-13.80]],[
  ...naveRoof,[1.477,1.477,33.861],[-1.387,1.69,41.783],[.09,1.45,36.16],
]);
const transept = roofed([[-6.30,-5.98],[10.95,-6.18],[10.94,2.25],[-6.42,2.05]],[
  [-.009,-1.460,14.314],[.006,1.462,20.129],
]);

const aisle = [
  roofed(rectangle(-6.48,-2.16,1.95,18.55),[[.527,.002,10.263]]),
  roofed(rectangle(5.78,10.59,2.13,18.62),[[-.567,0,12.588]]),
  roofed(rectangle(-6.54,-2.39,-10.72,-5.74),[[.544,-.043,10.073]]),
  roofed(rectangle(5.77,10.19,-10.55,-6.02),[[-.541,-.048,12.032]]),
  roofed(rectangle(-6.51,-2.37,-13.72,-10.25),[[-.013,.228,7.646]]),
];

const westHall = roofed(rectangle(-23.69,-14.42,-2.83,6.46),[
  [-.003,-.868,11.779],[.004,.844,9.016],
]);
const westConnection = roofed([[-14.56,-2.83],[-10.42,-2.83],[-10.42,-5.32],[-6.21,-5.32],
  [-6.17,5.91],[-14.51,5.91]],[[-.010,-.006,2.746]]);
const sideBuildings = [
  roofed([[-9.02,-20.15],[-3.25,-20.15],[-3.22,-13.61],[-9.51,-13.79],[-9.50,-17.06]],
    [[-1.256,-.007,-.069],[1.27,.02,16.752]]),
  roofed(rectangle(-9.52,-5.59,-13.79,-9.84),[[-.096,-1.309,-9.197],[-.031,1.233,21.33]]),
  roofed(rectangle(-11.45,-9.31,-17.04,-13.53),[[.103,.131,7.406]]),
  roofed(rectangle(5.80,10.18,-13.41,-10.45),[[-.005,.02,4.06]]),
  roofed([[9.95,-16.20],[14.21,-16.11],[14.32,-9.71],[9.90,-9.50]],
    [[1.419,-.025,-10.716],[-1.405,.017,24.34]]),
  roofed(rectangle(10.24,11.59,1.78,15.58),[[-.071,-.034,3.601]]),
];
for (const [y0,y1,y,z] of [[-5.60,-3.22,-3.96,4.50],[-3.26,-.77,-2.34,4.49],[-.82,1.89,.36,4.17]]) {
  sideBuildings.push(roofed(rectangle(10.18,14.53,y0,y1),[[0,1.04,z-1.04*y],[0,-1.04,z+1.04*y]]));
}
const eastPorch = roofed([[9.44,14.52],[12.33,14.88],[13.63,16.15],[13.63,17.95],
  [11.59,19.41],[8.65,19.40],[8.65,16.43]],[
  [-.463,-1.003,27.427],[-1.143,-.04,19.72],[-.396,1.264,-9.534],[.736,.014,1.10],
]);
const westPorch = roofed([[-7.72,14.29],[-7.44,13.84],[-5.48,13.84],[-4.34,14.98],
  [-4.33,17.57],[-5.49,18.57],[-7.71,18.57]],[
  [1.01,0,13.81],[-.88,0,2.92],[0,1.01,-9.88],[0,-1.00,23.20],
]);

function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const towerX = 2.03;
const towerY = 22.20;
const shaft = hull([
  ...ring3(rectangle(-1.59,5.713,18.485,26.288),base),
  ...ring3(rectangle(-1.47,5.52,18.658,26.113),height(26.36)),
]);
const rim = hull([
  ...ring3(rectangle(-1.438,5.489,18.701,26.083),height(25.834)),
  ...ring3(rectangle(-1.664,5.723,18.477,26.328),height(26.276)),
  ...ring3(rectangle(-1.653,5.703,18.489,26.315),height(26.472)),
]);
const spire = hull([
  ...ring3(octagon(towerX,towerY,2.76,1.15),height(26.158)),
  ...ring3(octagon(towerX-.003,towerY-.008,2.44,1.019),height(27.27)),
  ...ring3(octagon(towerX+.008,towerY-.032,1.55,.615),height(34.84)),
  [2.192,22.058,height(44.93)],
]);

const pinnacles = [];
for (const [x,y] of [[-.405,19.80],[4.48,19.81],[-.40,24.60],[4.46,24.58]]) {
  pinnacles.push(hull([
    ...ring3(octagon(x,y,.72),height(26.13)),
    ...ring3(octagon(x+.008,y-.010,.62),height(27.49)),
    [x+.028,y-.018,height(31.67)],
  ]));
}
const cornerPiers = [];
for (const [x,y] of [[-1.10,18.99],[5.22,19.00],[-1.12,26.00],[5.21,25.98]]) {
  cornerPiers.push(hull([
    ...ring3(rectangle(x-.61,x+.60,y-.57,y+.55),base),
    ...ring3(rectangle(x-.57,x+.54,y-.49,y+.50),height(5.09)),
    ...ring3(rectangle(x-.48,x+.43,y-.37,y+.41),height(13.45)),
    ...ring3(rectangle(x-.42,x+.41,y-.28,y+.36),height(22.46)),
    ...ring3(rectangle(x-.34,x+.32,y-.20,y+.23),height(24.67)),
  ]));
}

function pier(x0,x1,y0,y1,angle,h) {
  const edge = angle > 0 ? x0 : x1;
  return roofed(rectangle(x0,x1,y0,y1),[[angle,0,h-angle*edge]]);
}
const bracing = [];
for (const y of [5.06,9.24,13.34,17.50]) {
  bracing.push(pier(10.29,11.22,y-.49,y+.48,-1.24,6.26),
    pier(-7.07,-6.25,y-.46,y+.49,1.16,6.10));
}
for (const [x,y] of [[-2.37,-13.39],[5.61,-12.97],[.12,-14.92],[3.34,-14.98]]) {
  bracing.push(roofed(rectangle(x-.44,x+.43,y-.47,y+.47),[[0,1.18,10.60-1.18*y]]));
}
const portal = roofed(rectangle(-.39,4.44,25.93,26.56),[
  [2.31,0,6.65],[-2.31,0,16.03],
]);
const upperPediment = roofed(rectangle(-.57,4.67,25.84,26.247),[
  [1.51,0,15.78],[-1.51,0,21.97],
]);

const front = facade([5.58,26.22],[-1.53,26.22]);
const portalFace = facade([4.44,26.56],[-.39,26.56]);
const east = facade([5.60,18.54],[5.60,26.22]);
const west = facade([-1.53,26.22],[-1.53,18.55]);
const back = facade([-1.53,18.58],[5.59,18.58]);
const windows = [
  pointed(portalFace,2.38,2.40,.12,3.98,5.86,.87),
  pointed(portalFace,2.39,.94,6.13,7.37,8.35,.49),
  oculus(front,3.56,12.34,2.10,.66),
  pointed(front,3.56,.75,16.10,17.42,18.20,.34),
];
for (const [face,mid] of [[front,3.56],[east,3.84],[west,3.835],[back,3.56]]) {
  for (const offset of [-.87,.87]) {
    windows.push(pointed(face,mid+offset,1.31,18.35,22.07,23.24,.57));
  }
  windows.push(oculus(face,mid,24.71,.76,.31));
}
for (const [face,middle] of [
  [facade([10.945,-6.18],[10.939,2.25]),4.15],
  [facade([-6.419,2.05],[-6.30,-5.98]),4.06],
]) {
  windows.push(oculus(face,middle,12.36,2.23,.56));
  for (const offset of [-1.77,-.59,.59,1.77]) {
    windows.push(pointed(face,middle+offset,.93,5.43,8.91,10.48,.45));
  }
}
for (const [face,positions] of [
  [facade([10.59,2.15],[10.59,18.61]),[2.26,6.56,10.75,14.45]],
  [facade([-6.48,18.54],[-6.48,2.00]),[2.22,6.43,10.66,14.47]],
]) {
  for (const pos of positions) windows.push(pointed(face,pos,1.64,1.42,4.90,6.45,.42));
}
for (const [face,positions] of [
  [facade([5.94,2.32],[5.94,18.20]),[2.0,6.18,10.35,14.03]],
  [facade([-2.44,18.19],[-2.44,2.34]),[2.01,6.19,10.41,14.07]],
]) {
  for (const pos of positions) for (const offset of [-.94,0,.94]) {
    windows.push(pointed(face,pos+offset,.61,9.49,10.52,10.98,.30));
  }
}
for (const [start,end] of [
  [[-.02,-15.27],[3.42,-15.29]],[[3.42,-15.29],[5.98,-13.21]],
  [[-2.47,-13.80],[.09,-15.31]],[[10.19,-10.51],[10.19,-6.08]],
  [[-6.54,-6.08],[-6.54,-10.52]],[[13.63,16.15],[13.63,17.95]],
]) {
  const centre = Math.hypot(end[0]-start[0],end[1]-start[1])/2;
  const tall = start[1] < -12;
  windows.push(pointed(facade(start,end),centre,tall?1.39:1.04,
    tall?6.24:1.19,tall?9.27:3.74,tall?10.64:4.63,.40));
}

const building = union([nave,choir,transept,...aisle,westHall,westConnection,...sideBuildings,
  eastPorch,westPorch,shaft,rim,spire,...pinnacles,...cornerPiers,...bracing,portal,upperPediment])
  .subtract(union(windows));
const overhangs = downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Willibrordus (Bodegraven)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-23.9,-4.55],[-20.67,-4.70],[-16.11,-4.53],
      [-12.37,-7.13],[-12.68,-12.56],[-12.79,-16.24],[-10.25,-21.37],
      [-5.91,-21.62],[-1.93,-20.47],[4.19,-17.07],[8.46,-14.72],[15.48,-12.86],
      [15.88,-8.44],[16.22,-3.88],[15.82,-.05],[13.12,4.65],[13.16,9.83],
      [14.93,15.87],[14.93,19.55],[7.54,25.79],[5.39,28.10],[.01,28.11],
      [-3.88,23.89],[-6.13,20.05],[-9.30,17.82],[-8.75,11.44],[-15.46,7.70],[-21.74,7.90]],
    replacesBuildings: [bag],
    description: 'Neogotische kruisbasiliek van Pierre Cuypers met een driezijdig koor, transeptroosvensters en een achtkante spits met hoektorentjes.',
    realWorld: {
      address: 'Overtocht 18, Bodegraven', bagRegisteredYear: 1862, towerCompletionYear: 1867,
      bagFootprintM2: 918.23, groundNapM: groundNap, ridgeNapM: 17.34,
      nearSpirePeakAhn5NapM: 44.524, spirePeakNapM: 44.93,
    },
    sources: ['https://nl.wikipedia.org/wiki/Sint-Willibrorduskerk_(Bodegraven)',
      'https://www.openmonumentendag.nl/monument/sint-willibrorduskerk-11/',
      'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0023.php',
      'https://commons.wikimedia.org/wiki/Category:Sint_Willibrorduskerk_(Bodegraven)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0497100000002658',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
