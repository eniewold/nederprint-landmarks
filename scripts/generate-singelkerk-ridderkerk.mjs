import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'singelkerk-ridderkerk';
const origin = [100943,431641];
const angle = -1.00 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .31;
const base = -.61;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0597100000202875';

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

const navePlanes = [[.018,1.478,20.697],[.005,-1.503,19.636]];
const nave = roofed([[-15.17,-7.42],[8.93,-7.58],[8.97,5.83],[-15.19,5.81]],navePlanes);
const endGable = roofed(rectangle(8.76,9.21,-7.52,5.81),[
  [.016,1.478,20.972],[.005,-1.503,19.93],[-3.55,0,52.95],
]);
const choir = roofed([[8.76,-6.76],[18.34,-5.25],[21.11,-2.81],[21.51,-2.10],
  [21.47,1.52],[20.88,2.14],[18.19,4.75],[8.79,4.63]],[
  [-.029,1.512,18.754],[-.007,-1.463,17.129],[-1.42,-.058,40.772],
  [-.989,1.057,34.234],[-.961,-1.099,32.967],
]);
const westNorth = roofed([[-19.71,2.82],[-14.99,2.80],[-14.99,5.81],[-16.28,5.8],
  [-16.27,5.13],[-19.71,5.12]],[[1.023,.148,24.033]]);
const westSouth = roofed([[-20.01,-5.47],[-19.25,-5.44],[-19.25,-7.05],
  [-14.45,-7.44],[-14.45,-2.95],[-19.99,-2.95]],[[.752,-.085,19.11]]);
const northAisle = roofed([[-9.02,5.61],[3.93,5.63],[3.79,12.16],
  [-8.67,11.95],[-8.60,7.23],[-9.02,7.25]],[[.009,-.636,14.609]]);
const northEntry = roofed([[3.59,6.03],[8.65,5.97],[8.36,6.38],[8.33,8.52],[3.83,8.46]],[
  [.003,-.973,11.436],[-.049,.76,-1.152],
]);
const southAisle = roofed([[-8.63,-14.07],[4.25,-14.04],[4.20,-8.25],[-8.57,-8.25]],[
  [-.003,1.013,18.622],[.005,-.964,-3.232],
]);
const southLink = roofed([[-12.52,-10.04],[-8.65,-9.99],[-8.53,-10.75],[4.18,-10.86],
  [4.23,-9.91],[13.95,-9.47],[13.96,-5.72],[8.59,-5.32],[8.59,-6.33],
  [-12.53,-7.27]],[[.017,.896,12.226],[-.064,.927,12.718]]);
const linkEntry = roofed([[-13.11,-10.04],[-10.96,-9.97],[-11.01,-7.31],[-13.12,-7.44]],
  [[.78,.116,13.865],[-.727,.171,-2.30]]);
const choirEntry = roofed([[13.56,-8.35],[17.88,-8.08],[17.86,-6.72],[18.36,-6.72],
  [18.34,-5.20],[13.56,-5.21]],[[1.322,-.042,-15.13],[-1.296,-.100,25.646]]);

const shaft = hull([
  ...ring3(rectangle(-20.62,-13.75,-4.21,3.83),base),
  ...ring3(rectangle(-20.61,-13.77,-4.19,3.80),height(15.85)),
  ...ring3(rectangle(-20.66,-13.78,-4.16,3.77),height(25.57)),
]);
function towerBelt(nap,amount) {
  return hull([
    ...ring3(rectangle(-20.56,-13.83,-4.10,3.73),height(nap-1.85*amount-.13)),
    ...ring3(rectangle(-20.65-amount,-13.78+amount,-4.18-amount,3.78+amount),height(nap)),
    ...ring3(rectangle(-20.61-amount,-13.83+amount,-4.14-amount,3.74+amount),height(nap+.17)),
  ]);
}
const towerBelts = [towerBelt(4.44,.115),towerBelt(17.91,.132),towerBelt(25.39,.31)];
function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const cap = hull([
  ...ring3(octagon(-17.23,-.27,2.76),height(25.37)),
  ...ring3(octagon(-17.23,-.27,2.67),height(27.27)),
  ...ring3(octagon(-17.26,-.29,1.76),height(33.64)),
  ...ring3(octagon(-17.26,-.30,1.06),height(39.40)),
  ...ring3(octagon(-17.25,-.31,.46),height(44.06)),
  [-17.24,-.34,height(47.20)],
]);
const dormers=[];
for(const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]]) {
  const pos=(r,t,z)=>[-17.25+r*dx-t*dy,-.30+r*dy+t*dx,height(z)];
  dormers.push(hull([
    pos(1.02,-.44,36.03),pos(1.02,.44,36.03),
    pos(.85,-.44,36.04),pos(.85,.44,36.04),
    pos(1.56,-.44,38.69),pos(1.56,.44,38.69),pos(1.41,0,41.05),pos(.58,0,40.79),
  ]));
  dormers.push(hull([
    pos(2.31,-.48,25.94),pos(2.31,.49,25.94),
    pos(2.79,-.49,26.80),pos(2.79,.50,26.80),pos(2.40,0,28.98),pos(1.89,0,28.99),
  ]));
}
const towerPiers = [];
for (const [x0,x1,y0,y1,tx,ty] of [
  [-22.06,-20.47,1.18,2.47,-20.77,2.07],
  [-21.96,-20.41,-4.21,-2.97,-20.78,-3.52],
  [-20.72,-19.35,3.61,4.22,-20.03,3.96],
  [-20.75,-19.22,-5.51,-4.02,-19.83,-4.21],
]) {
  const rect=rectangle(x0,x1,y0,y1);
  towerPiers.push(hull([
    ...ring3(rect,base),...ring3(rect,height(6.39)),
    ...ring3(rectangle(tx-.31,tx+.35,ty-.39,ty+.38),height(12.58)),
    ...ring3(rectangle(tx-.22,tx+.27,ty-.21,ty+.20),height(16.46)),
  ]));
}
const portal = hull([
  ...ring3(rectangle(-20.92,-20.40,-1.76,.36),base),
  ...ring3(rectangle(-20.91,-20.39,-1.78,.37),height(2.32)),
  [-20.90,-.68,height(4.47)],[-20.38,-.69,height(4.44)],
]);
function pier(outline, top) {
  const x = outline.reduce((sum,p)=>sum+p[0],0)/outline.length;
  const y = outline.reduce((sum,p)=>sum+p[1],0)/outline.length;
  return hull([
    ...ring3(outline,base),
    ...ring3(outline.map(([x0,y0])=>[.97*x0+.03*x,.96*y0+.04*y]),height(top-1.26)),
    ...ring3(rectangle(x-.28,x+.28,y-.20,y+.21),height(top)),
  ]);
}
const wallPiers = [];
for (const [x0,x1,y0,y1,z] of [
  [-13.57,-12.57,5.62,7.18,8.4],[-9.04,-8.43,5.68,6.81,8.51],
  [-4.78,-4.13,5.69,6.79,8.37],[-.61,.12,5.70,6.79,8.42],[3.41,4.14,5.68,6.76,8.44],
  [8.44,8.98,4.56,5.77,8.3],[12.69,13.48,4.53,5.91,8.30],[17.35,18.17,4.55,6.12,8.28],
  [-13.12,-12.52,-8.77,-7.25,8.55],[-9.15,-8.43,-8.59,-7.22,8.42],
  [-4.94,-4.22,-8.58,-7.30,8.46],[-.72,.05,-8.57,-7.36,8.47],
  [3.48,4.24,-8.57,-7.40,8.45],[7.64,8.43,-8.58,-7.35,8.47],
  [13.35,14.04,-7.14,-5.96,8.40],[17.66,18.36,-6.73,-5.16,8.41],
]) wallPiers.push(pier(rectangle(x0,x1,y0,y1),z));
wallPiers.push(
  pier([[20.93,1.81],[21.35,1.38],[22.53,2.46],[21.92,3.05]],8.44),
  pier([[20.94,-2.50],[22.22,-3.44],[22.62,-2.73],[21.34,-1.97]],8.48),
  pier([[-9.61,12.37],[-8.75,11.52],[-8.21,11.91],[-9.12,12.79]],5.96),
  pier([[-2.83,13.19],[-2.04,13.19],[-2.03,11.88],[-2.83,11.89]],6.03),
  pier([[4.11,12.84],[4.58,12.39],[3.69,11.60],[3.26,12.04]],5.92),
);

const hollows = [];
const west=facade([-20.66,3.75],[-20.66,-4.15]);
const east=facade([-13.79,-4.15],[-13.79,3.76]);
const northTower=facade([-13.79,3.76],[-20.62,3.76]);
const southTower=facade([-20.62,-4.18],[-13.78,-4.18]);
hollows.push(pointed(facade([-20.91,.36],[-20.91,-1.77]),1.06,1.52,.55,1.93,3.13,.53),
  pointed(west,4.43,1.60,4.93,9.30,10.94,.45),
  pointed(west,4.34,.83,12.72,14.24,15.10,.36));
for (const [face,mid] of [[west,4.02],[east,3.93],[northTower,3.42],[southTower,3.44]]) {
  for (const d of [-.50,.49]) {
    hollows.push(roundArch(face,mid+d,.81,19.07,22.26,.59,.63));
  }
  for (const d of [-2.46,-1.48,1.52,2.48]) {
    hollows.push(pointed(face,mid+d,.78,18.64,22.34,23.01,.36));
  }
  hollows.push(oculus(face,mid,24.04,.84,.42));
}
const north=facade([8.91,5.83],[-15.18,5.81]);
const south=facade([-14.97,-7.42],[8.95,-7.58]);
for (const [face,positions] of [[north,[2.16,18.65,22.42]],
  [south,[4.49,8.44,12.63,16.79,20.81]]]) {
  for (const m of positions) hollows.push(pointed(face,m,2.03,3.51,6.69,8.14,.55));
}
const choirNorth=facade([18.18,4.75],[8.92,4.64]);
const choirSouth=facade([8.97,-6.69],[18.34,-5.25]);
for (const [face,positions] of [[choirNorth,[2.32,6.85]],[choirSouth,[2.81,7.31]]]) {
  for (const m of positions) hollows.push(pointed(face,m,2.00,3.11,6.08,7.74,.51));
}
for (const [a,b] of [[[18.34,-5.25],[21.11,-2.81]],[[21.51,-2.10],[21.47,1.52]],
  [[20.88,2.14],[18.19,4.75]]]) {
  const m=Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  hollows.push(pointed(facade(a,b),m,1.84,2.83,6.05,7.84,.53));
}
const southRoom=facade([-8.63,-14.07],[4.22,-14.04]);
for (const m of [1.73,4.42,8.45,11.09]) hollows.push(pointed(southRoom,m,1.40,1.14,3.05,4.15,.42));
const northRoom=facade([3.79,12.16],[-8.67,11.95]);
for (const m of [1.48,3.75,8.43,10.91]) hollows.push(pointed(northRoom,m,1.41,1.31,4.18,5.36,.40));
hollows.push(pointed(facade([13.57,-8.35],[17.88,-8.08]),2.35,1.58,.52,2.30,4.38,.49),
  roundArch(facade([-13.10,-10.03],[-10.95,-9.97]),1.00,1.07,.23,1.96,.48,.42),
  roundArch(facade([8.33,8.52],[3.84,8.46]),2.06,1.08,.49,1.83,.56,.45));

const building = union([nave,endGable,choir,westNorth,westSouth,northAisle,northEntry,southAisle,
  southLink,linkEntry,choirEntry,shaft,...towerBelts,cap,...dormers,...towerPiers,portal,
  ...wallPiers]).subtract(union(hollows));
const overhangs=downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length!==1 || building.genus()!==0 || overhangs.length) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Singelkerk (Ridderkerk)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-23.35,-4.90],[-23.46,-.91],[-23.40,2.71],[-21.74,5.75],
      [-18.51,6.75],[-15.12,7.43],[-12.83,8.76],[-10.24,9.95],[-10.39,12.19],
      [-8.57,14.30],[-5.20,13.70],[-1.87,14.39],[1.66,13.76],[4.44,14.18],
      [5.66,10.72],[8.59,9.89],[10.53,7.96],[13.41,7.26],[16.65,7.32],
      [19.42,7.36],[22.08,5.62],[23.78,3.13],[23.06,.08],[23.78,-3.36],
      [21.72,-5.30],[19.71,-7.25],[18.81,-9.09],[15.51,-10.24],[11.68,-10.74],
      [7.77,-11.08],[5.60,-13.74],[4.36,-15.35],[.75,-15.36],[-2.98,-15.38],
      [-6.71,-15.41],[-10.08,-14.76],[-10.25,-11.34],[-13.74,-11.07],[-14.77,-8.81],
      [-18.54,-8.53],[-21.20,-6.55]],
    replacesBuildings: [bag],
    description: 'Laatgotische Singelkerk met een eenbeukig schip, lager driezijdig koor, zijaanbouwen en een hoge westtoren met naaldspits.',
    realWorld: {
      address: 'Kerksingel 1, Ridderkerk', monumentNumber: 32494, bagRegisteredYear: 1550,
      dedicationYear: 1452, fireYear: 1920, restoredYear: 1921, bagFootprintM2: 740.12,
      groundNapM: groundNap, ridgeNapM: 20.27, choirRidgeNapM: 17.78, towerEaveNapM: 25.56,
      topAhn5NapM: 48.558, modelSpireTopNapM: 47.20,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/32494',
      'https://www.openmonumentendag.nl/monument/singelkerk/',
      'https://commons.wikimedia.org/wiki/Category:Singelkerk,_Ridderkerk',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0597100000202875',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
