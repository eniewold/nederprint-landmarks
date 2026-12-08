import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-willibrord-rhoon';
const origin = [88254,430640];
const angle = 12.32 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .06;
const base = -.66;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0613100000137491';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(49)));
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
  const arch = Array.from({length: 7}, (_, i) => {
    const a = i * Math.PI / 6;
    return [r * Math.cos(a), spring + rise * Math.sin(a)];
  });
  return opening(face, centre, [[-r,sill],[r,sill],...arch],depth);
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

const navePlanes = [[.045,1.247,13.109],[.010,-1.293,17.749]];
const nave = roofed([[-16.65,-4.47],[-12.10,-4.53],[6.88,-4.83],
  [6.91,8.018],[-16.62,8.08]],navePlanes);
const choir = roofed([[6.72,-2.86],[16.80,-2.86],[19.67,-.62],[19.90,-.04],
  [19.85,3.21],[19.72,3.60],[17.01,5.36],[16.31,5.51],[6.72,5.42]],[
  [.003,1.283,10.794],[-.024,-1.325,15.392],[-1.576,.043,38.409],
  [-.863,1.296,24.935],[-.878,-1.283,29.223],
]);
const choirGable = roofed(rectangle(6.76,7.11,-4.70,7.90),
  [[.024,1.238,13.44],[.012,-1.294,17.94],[-3.4,0,39.15]]);

const southLink = roofed([[6.69,-5.22],[8.56,-5.25],[8.62,-5.37],[16.07,-5.34],
  [16.08,-2.63],[6.69,-2.65]],[[-.002,-.136,2.574]]);
const southAnnex = roofed([[8.63,-9.95],[16.34,-9.87],[16.24,-3.28],[8.57,-3.40]],
  [[.002,1.17,14.289],[0,-1.156,-2.774]]);
const northAnnex = roofed([[6.47,5.31],[11.81,5.32],[11.76,8.28],[11.04,8.45],
  [7.24,8.40],[6.47,8.73]],[[-.08,-.064,3.738]]);
const southStair = roofed([[-15.49,-4.36],[-15.52,-5.71],[-14.64,-7.15],[-13.29,-7.2],
  [-12.10,-5.39],[-12.10,-4.35]],[
  [.686,0,15.58],[-.758,0,-4.69],[.022,1.247,12.79],
]);

function towerFrame(z, margin=0) {
  // De toren helt vanaf de voet in westnoordwestelijke richting.
  const west=-18.43-.030*z;
  const east=-14.62-.049*z;
  const south=-.39+.015*z;
  const north=3.76+.017*z;
  return rectangle(west-margin,east+margin,south-margin,north+margin);
}
const shaft = hull([
  ...ring3(towerFrame(0),base),
  ...ring3(towerFrame(21.33),height(21.33)),
]);
function towerBelt(nap, expansion) {
  return hull([
    ...ring3(towerFrame(nap-1.6*expansion-.17,-.04),height(nap-1.6*expansion-.17)),
    ...ring3(towerFrame(nap,expansion),height(nap)),
    ...ring3(towerFrame(nap+.125,expansion-.027),height(nap+.125)),
  ]);
}
const towerBelts = [towerBelt(4.50,.105),towerBelt(11.57,.14),towerBelt(16.37,.121),towerBelt(21.18,.185)];
function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const cap = hull([
  ...ring3(towerFrame(21.12,-.035),height(21.12)),
  ...ring3(towerFrame(21.55,.155),height(21.55)),
  ...ring3(octagon(-17.54,2.077,1.61,.71),height(22.28)),
  ...ring3(octagon(-17.64,2.16,1.04,.45),height(25.05)),
  ...ring3(octagon(-17.79,2.28,.53,.23),height(27.29)),
  [-18.02,2.43,height(30.12)],
]);
const towerPiers = [];
for (const [pts,head] of [
  [[[-19.08,-.31],[-18.75,-.85],[-17.77,-.27],[-18.00,.44]],[-18.78,-.13]],
  [[[-19.08,4.13],[-18.58,4.44],[-17.85,3.73],[-18.32,3.12]],[-18.74,3.99]],
]) {
  const [x,y]=head;
  towerPiers.push(hull([
    ...ring3(pts,base),...ring3(pts,height(3.75)),
    ...ring3(rectangle(x-.28,x+.37,y-.25,y+.24),height(7.25)),
    ...ring3(rectangle(x-.27,x+.26,y-.20,y+.21),height(10.80)),
  ]));
}
const portal = hull([
  ...ring3(rectangle(-18.78,-18.26,.24,2.97),base),
  ...ring3(rectangle(-18.79,-18.25,.25,2.96),height(2.42)),
  [-18.72,1.61,height(4.19)],[-18.26,1.60,height(4.12)],
]);
const wallPiers = [];
function pier(outline, top) {
  const x = outline.reduce((sum,p)=>sum+p[0],0)/outline.length;
  const y = outline.reduce((sum,p)=>sum+p[1],0)/outline.length;
  return hull([
    ...ring3(outline,base),
    ...ring3(outline.map(([x0,y0])=>[.94*x0+.06*x,.95*y0+.05*y]),height(top-1.10)),
    ...ring3(rectangle(x-.268,x+.27,y-.18,y+.19),height(top)),
  ]);
}
for (const [x0,x1,y0,y1,z] of [
  [-16.61,-15.96,7.87,8.88,6.41],[-12.70,-12.01,7.85,8.84,6.51],
  [-8.86,-8.21,7.86,8.88,6.52],[-5.01,-4.35,7.86,8.86,6.49],
  [-1.15,-.55,7.84,8.82,6.55],[2.56,3.32,7.84,8.84,6.57],
  [6.54,7.18,7.83,8.79,6.62],[-16.64,-16.05,-5.33,-4.31,6.16],
  [-8.91,-8.40,-5.38,-4.39,6.27],[-5.12,-4.52,-5.45,-4.44,6.35],
  [-1.32,-.72,-5.43,-4.52,6.33],[2.50,3.10,-5.58,-4.50,6.40],
  [6.41,7.02,-5.62,-4.61,6.47],[13.54,14.07,5.25,6.25,6.67],
  [16.29,17.07,5.29,6.26,6.59],[16.22,16.86,-3.28,-2.56,6.58],
]) wallPiers.push(pier(rectangle(x0,x1,y0,y1),z));
wallPiers.push(pier([[19.46,-.45],[20.26,-1.01],[20.57,-.48],[19.74,.01]],6.52),
  pier([[19.58,3.25],[20.20,3.16],[20.49,3.58],[20.28,3.93],[19.55,3.52]],6.54));

const windows = [];
const west = facade([-18.72,3.80],[-18.72,-.34]);
const westTop = facade([-18.99,4.05],[-18.99,-.10]);
const east = facade([-15.57,-.17],[-15.57,4.05]);
const northTower = facade([-15.56,4.04],[-18.99,4.09]);
const southTower = facade([-18.98,-.10],[-15.56,-.11]);
windows.push(pointed(facade([-18.79,2.96],[-18.79,.25]),1.35,1.60,.18,2.02,3.08,.56),
  pointed(west,2.12,1.83,6.05,9.25,10.57,.56),
  pointed(west,2.08,.62,4.72,5.29,5.74,.45));
for (const [face,mid] of [[westTop,2.10],[east,2.18],[northTower,1.72],[southTower,1.69]]) {
  for (const d of [-.40,.41]) {
    windows.push(roundArch(face,mid+d,.68,18.19,19.71,.56,.47),
      pointed(face,mid+d*1.72,1.22,12.06,14.92,16.29,.29));
  }
}
windows.push(oculus(westTop,2.10,17.26,.64,.41),oculus(east,2.14,17.20,.62,.40));

const north = facade([6.83,8.02],[-16.60,8.08]);
const south = facade([-16.58,-4.48],[6.84,-4.82]);
for (const [face,positions] of [[north,[1.78,5.65,9.52,13.31,17.17,20.78]],
  [south,[5.89,9.76,13.54,17.43,21.21]]]) {
  for (const m of positions) windows.push(pointed(face,m,1.62,2.39,5.26,6.94,.52));
}
const choirNorth=facade([16.98,5.37],[6.96,5.42]);
const choirSouth=facade([6.96,-2.85],[16.76,-2.86]);
for (const [face,positions] of [[choirNorth,[1.50,4.52,7.46]],[choirSouth,[1.68,4.66,7.88]]]) {
  for (const m of positions) windows.push(pointed(face,m,1.62,2.78,5.50,6.93,.48));
}
windows.push(lintel(choirNorth,3.83,.90,.63,1.20,.35));
windows.push(pointed(facade([19.90,-.04],[19.85,3.21]),1.63,2.54,5.46,6.91,.24));
for (const [a,b] of [[[16.80,-2.86],[19.67,-.62]],[[19.72,3.60],[17.01,5.36]]]) {
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
  windows.push(pointed(facade(a,b),length/2,1.56,2.54,5.46,6.89,.22));
}
const annex=facade([8.63,-9.95],[16.34,-9.87]);
for(const m of [1.32,3.51,5.90]) windows.push(lintel(annex,m,1.03,.86,1.92,.36));
windows.push(roundArch(facade([-14.62,-7.15],[-13.29,-7.2]),.64,.80,1.79,.38,.32));

const building = union([nave,choir,choirGable,southLink,southAnnex,northAnnex,southStair,
  shaft,...towerBelts,cap,...towerPiers,portal,...wallPiers]).subtract(union(windows));
const overhangs=downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length!==1 || building.genus()!==0 || overhangs.length) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Sint Willibrord (Rhoon)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-20.34,-.88],[-20.42,2.55],[-20.29,4.75],[-18.45,6.09],
      [-18.02,9.42],[-14.61,10.16],[-10.96,10.23],[-7.51,10.25],[-3.85,10.20],
      [-.17,10.18],[3.58,10.22],[7.35,10.25],[10.61,9.86],[13.11,7.71],
      [16.95,7.36],[19.44,5.32],[21.69,3.83],[21.24,1.75],[21.53,-1.38],
      [19.23,-3.12],[17.70,-4.20],[17.62,-7.00],[17.49,-10.65],[13.51,-11.16],
      [8.52,-11.11],[7.34,-7.09],[4.15,-6.69],[.53,-6.67],[-3.04,-6.65],
      [-7.36,-6.59],[-10.50,-6.21],[-12.53,-8.36],[-15.78,-8.34],[-17.76,-6.75],
      [-18.38,-4.27],[-19.68,-2.31]],
    replacesBuildings: [bag],
    description: 'Laatgotische Dorpskerk bij Kasteel Rhoon met een scheve westtoren, eenbeukig schip en een lager, driezijdig gesloten koor.',
    realWorld: {
      address: 'Dorpsdijk 65, Rhoon', monumentNumber: 32451, bagRegisteredYear: 1800,
      towerAndChoirApproximateYear: 1430, naveApproximateYear: 1500, towerFireYear: 1905,
      bagFootprintM2: 494.53, groundNapM: groundNap, ridgeNapM: 15.58, choirRidgeNapM: 13.03,
      topAhn5NapM: 31.758, modelSpireTopNapM: 30.12,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/32451',
      'https://protestantsegemeenterhoon.nl/historie/',
      'https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_Rhoon',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0613100000137491',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
