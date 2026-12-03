// Molkenboers pseudobasiliek in Overveen, 1855–1856. Pseudotransept,
// vijfhoekige absis, westkapellen, bijbouwen, westtoren en dakruiter.
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='ol-vrouw-onbevlekt-ontvangen-overveen';
const origin=[101934,489095];
const angle=-16.94*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.14;
const base=-.35;
const z=nap=>nap-groundNap;
const outline=[
  [19.29,-10.73],[19.34,-3.54],[26.13,-3.54],[26.18,4.13],[19.49,4.13],[19.52,8.68],
  [18.70,8.68],[18.71,10.75],[15.49,10.75],[15.48,9.05],[7.8,9.05],[7.81,10.8],
  [4.16,10.8],[4.15,9.05],[-13.88,9.06],[-13.87,10.47],[-16.21,10.47],[-16.22,9.11],
  [-22.22,9.11],[-23.45,8.16],[-23.47,5.91],[-22.57,4.75],[-22.58,3.56],[-24.48,3.56],
  [-25.1,4.08],[-25.69,3.5],[-24.92,2.86],[-24.95,-1.75],[-25.70,-2.51],[-25.04,-3.06],
  [-24.38,-2.41],[-22.61,-2.41],[-22.61,-3.69],[-23.62,-4.47],[-23.64,-6.92],
  [-22.12,-8.2],[1.94,-8.2],[1.92,-11.18],
];
const footprint=prism(outline,base,z(30));

function solidRoof(solid,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },solid);
}

function roof([x0,y0,x1,y1],planes) {
  return solidRoof(footprint.intersect(box(x0,y0,base-.1,x1,y1,z(30))),planes);
}

const nave=roof([-20.98,-8.21,5.88,9.13], [[-.010,-.984,20.54],[.004,.987,19.97]]);
const cross=roof([1.13,-8.82,10.65,9.08], [[.997,-.011,14.31],[-1.026,.007,26.24]]);
const choirPlanes=[[-.001,.990,19.944],[-.005,-.999,20.488]];
const choir=roof([5.75,-4.89,17.26,4.89],choirPlanes);
const apsePlan=[[16.36,-4.87],[18.55,-4.87],[20.96,-2.67],[21.43,-1.41],[21.43,1.87],
  [20.96,2.92],[18.63,4.89],[16.36,4.89]];
const apse=solidRoof(prism(apsePlan,base,z(30)),[
  ...choirPlanes,[-.809,-.627,33.695],[-.854,.636,34.322],[-1.16,0,40.44],
]);

const northChapel=roof([10.08,4.26,15.77,9.07], [
  [-.552,-.038,20.417],[-.066,-.598,17.958],
]);
const southChapel=roof([10.13,-8.62,15.66,-4.27], [
  [-.536,.022,19.998],[-.086,.532,17.449],
]);
const southLink=roof([1.89,-11.2,15.86,-8.08], [[.028,.043,5.42]]);
const southAnnex=roof([14.64,-11.22,19.36,-3.53], [
  [.002,-.009,6.748],[-1.747,.025,39.085],[.033,1.541,21.216],
]);
const eastAnnex=roof([15.20,-4.60,26.20,10.77], [[.006,-.010,5.332]]);
const northEntry=roof([4.13,8.62,7.83,10.82], [[-.009,-.051,5.275]]);
const sideEntry=roof([-16.25,8.88,-13.85,10.50], [[-.019,-.156,5.958]]);
const northWestChapel=roof([-23.64,3.44,-20.3,9.14], [
  [1.291,.067,36.985],[.491,-1.451,30.608],[.38,1.38,8.45],
]);
const southWestChapel=roof([-23.68,-8.22,-20.30,-2.20], [
  [1.463,.075,41.766],[.278,1.447,24.785],[.22,-1.61,6.02],
]);

function square(x,y,r) {
  return [[x-r,y-r],[x+r,y-r],[x+r,y+r],[x-r,y+r]];
}

function octagon(x,y,r) {
  return Array.from({length:8},(_,i)=>{
    const a=(i+.5)*Math.PI/4;
    return [x+r*Math.cos(a)/Math.cos(Math.PI/8),y+r*Math.sin(a)/Math.cos(Math.PI/8)];
  });
}

function taper(z0,p0,z1,p1) {
  return hull([...ring3(p0,z(z0)),...ring3(p1,z(z1))]);
}

const tx=-22.25,ty=.45;
const sq=r=>square(tx,ty,r);
const oct=r=>octagon(tx,ty,r);

const tower=union([
  box(-24.95,-2.45,base,-19.61,3.59,z(21.54)),
  taper(20.76,sq(2.62),21.30,sq(2.86)),
  prism(sq(2.85),z(21.28),z(22.00)),
  taper(21.15,sq(2.12),26.92,sq(1.99)),
  taper(26.77,sq(1.97),27.20,sq(2.19)),
  taper(27.15,sq(2.16),29.37,oct(1.39)),
]);
const steeple=union([
  taper(29.10,oct(1.45),31.66,oct(.98)),
  taper(31.60,oct(.99),35.98,oct(.57)),
  taper(35.98,oct(.57),37.42,oct(.45)),
  taper(37.42,oct(.45),39.16,[[tx,ty]]),
]);

const diagonals=[];
for (const [x,y] of [[-24.87,-2.45],[-24.94,3.47],[-20.18,-2.01],[-20.03,3.02]]) {
  const xCentre=(h)=>tx+(x-tx)*h;
  const yCentre=(h)=>ty+(y-ty)*h;
  const plan=(r,h)=>square(xCentre(h),yCentre(h),r);
  diagonals.push(union([
    taper(groundNap+base,plan(.68,1),8.43,plan(.68,1)),
    taper(8.41,plan(.68,1),9.35,plan(.53,.98)),
    taper(9.30,plan(.53,.98),20.01,plan(.46,.93)),
    taper(20.01,plan(.46,.93),22.07,plan(.46,.79)),
    taper(21.89,plan(.46,.79),25.05,plan(.45,.55)),
    taper(25.05,plan(.45,.55),26.77,plan(.45,.43)),
  ]));
}

const rx=5.94,ry=.23;
const ruiterOct=r=>octagon(rx,ry,r);
const crossing=union([
  prism(ruiterOct(1.02),z(19.20),z(23.95)),
  taper(23.89,ruiterOct(1.01),24.27,ruiterOct(.72)),
  taper(24.23,ruiterOct(.74),25.80,ruiterOct(.45)),
  taper(25.80,ruiterOct(.45),26.86,[[rx,ry]]),
]);

function face(x, y, nx, ny) {
  return (u,d) => [x + nx*d - ny*u, y + ny*d + nx*u];
}
function arch(at, width, sill, shoulder, head, depth, round = false) {
  const w = width/2;
  const cap=round ? Array.from({length:7},(_,i) => {
    const a=(i+1)*Math.PI/8;
    return [w*Math.cos(a),shoulder+(head-shoulder)*Math.sin(a)];
  }) : [[.56*w, head-.34*(head-shoulder)], [0,head], [-.56*w,head-.34*(head-shoulder)]];
  const profile = [[-w,sill],[w,sill],[w,shoulder], ...cap,[-w,shoulder]];
  const section = (d, drop) => profile.map(([u,h],i) => [...at(u,d),z(h-(i>=2?drop:0))]);
  return hull([...section(.51,-.57), ...section(-depth,depth+.12)]);
}

function support(x,y,nx,ny,w,depth,top) {
  const at=face(x,y,nx,ny);
  const pts=(d,nap)=>[-w/2,w/2].map(u=>[...at(u,d),z(nap)]);
  return hull([...pts(-.22,groundNap+base),...pts(depth,groundNap+base),...pts(depth,4.80),
    ...pts(depth-.17,8.76),...pts(-.23,top)]);
}

const supports=[];
for(const [y,side,positions] of [
  [-8.20,-1,[-18.43,-13.12,-7.80,-2.44]], [9.07,1,[-18.43,-13.12,-7.80,-2.44]],
]) {
  for(const x of positions) supports.push(support(x,y,0,side,.94,.59,11.67));
}
for(const [x,y,nx,ny,top] of [
  [1.44,-8.19,0,-1,15.34],[10.23,-8.66,0,-1,15.34],
  [1.37,9.01,0,1,15.37],[10.34,8.99,0,1,15.38],
  [18.58,-4.76,.38,-.925,15.12],[20.88,-2.60,.77,-.64,15.14],
  [21.37,-.76,1,0,15.1],[21.37,1.46,1,0,15.12],
  [20.88,2.91,.73,.68,15.12],[18.58,4.76,.36,.932,15.1],
]) {
  supports.push(support(x,y,nx,ny,.94,.57,top));
}

function dormer(x,y,dir,foot,top) {
  return hull([
    ...ring3(square(x,y,.51),z(foot)),
    [x-.51,y+dir*.52,z(top-.46)],[x+.51,y+dir*.52,z(top-.46)],
    [x,y+dir*.52,z(top)],[x,y-dir*.64,z(top-.14)],
  ]);
}
const dormers=[dormer(-10.93,-2.31,-1,16.56,18.55),dormer(-10.94,2.77,1,16.76,18.72)];

const recesses=[
  arch(face(-24.95,.49,-1,0),2.18,1.43,3.80,5.21,.56),
  arch(face(-24.95,.48,-1,0),2.90,7.13,13.43,16.91,.58),
  arch(face(-24.94,.48,-1,0),3.51,13.39,15.40,19.62,.24),
  arch(face(5.88,-8.76,0,-1),3.60,5.35,13.04,15.91,.52),
  arch(face(5.96,9.05,0,1),3.57,5.43,13.12,15.91,.53),
  arch(face(-23.58,-5.62,-1,0),1.31,2.48,5.29,6.38,.33),
  arch(face(-23.43,7.00,-1,0),1.30,2.48,5.29,6.36,.32),
];

for (const [y,side] of [[-8.20,-1],[9.06,1]]) {
  for(const x of [-20.3,-15.78,-10.45,-5.15,.22]) {
    recesses.push(arch(face(x,y,0,side),1.57,3.96,9.44,11.06,.40));
  }
}
for(const [x,y,nx,ny] of [
  [17.36,-4.86,0,-1],[19.68,-3.83,.675,-.738],[21.43,.30,1,0],[19.66,3.94,.68,.733],[17.31,4.88,0,1],
]) {
  recesses.push(arch(face(x,y,nx,ny),1.56,6.10,12.85,14.74,.44));
}
for(const [y,side,x] of [[-8.59,-1,12.70],[9.05,1,12.75]]) {
  recesses.push(arch(face(x,y,0,side),1.56,4.36,9.09,10.41,.4));
}
for(const [nx,ny] of [[-1,0],[0,1],[0,-1],[1,0]]) {
  const upper=face(tx+2.01*nx,ty+2.01*ny,nx,ny);
  const point=(u,d,h)=>[...upper(u,d),z(h)];
  // De galmnissen liggen in een ondiepe puntgevel op elke zijde.
  diagonals.push(hull([
    point(-1.48,-.44,26.14),point(1.48,-.44,26.14),point(-1.41,.05,27.04),point(1.41,.05,27.04),
    point(0,-.22,29.88),point(0,-1.19,29.56),
  ]));
  recesses.push(arch(upper,1.70,23.21,25.96,27.56,.51));
  const dial=(d,r,drop)=>Array.from({length:12},(_,i)=>{
    const a=2*Math.PI*i/12;
    return point(r*Math.cos(a),d,28.32+r*Math.sin(a)-drop);
  });
  recesses.push(hull([...dial(.24,.50,0),...dial(-.43,.44,.72)]));
}
for(const [y,side] of [[-2.45,-1],[3.59,1]]) {
  recesses.push(arch(face(-22.07,y,0,side),1.58,8.29,11.93,13.34,.35));
  recesses.push(arch(face(-22.12,y,0,side),1.72,14.35,17.75,19.79,.45));
}
for(const [nx,ny] of [[-1,0],[0,1],[0,-1],[1,0]]) {
  recesses.push(arch(face(rx+1.02*nx,ry+1.02*ny,nx,ny),.79,22.07,22.96,23.62,.38));
}

const body=union([
  nave,cross,choir,apse,northChapel,southChapel,southLink,southAnnex,eastAnnex,northEntry,sideEntry,
  northWestChapel,southWestChapel,tower,steeple,crossing,...supports,...diagonals,...dormers,
]).subtract(union(recesses));
const parts=body.decompose();
if(body.status()!=='NoError'||parts.length!==1||body.genus()!==0) throw new Error(JSON.stringify({
  genus:body.genus(),parts:parts.map(p=>[p.volume(),p.boundingBox()]),
}));
const steep=downFaces(body,base);
if(steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',body]],
  catalog:{
    name:'O.L. Vrouw Onbevlekt Ontvangen (Overveen)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-27.0,3.99],[-27.12,1.6],[-27.07,-1.05],[-26.90,-3.62],
      [-24.94,-6.22],[-23.54,-8.96],[-21.45,-9.41],[-18.31,-9.68],[-14.14,-9.45],
      [-10.15,-9.53],[-5.66,-9.64],[-1.65,-9.52],[-.15,-10.30],
      [-24.57,7.71],[-21.66,10.32],[-18.5,10.58],[-15.46,11.72],[-12.3,10.44],[-8.26,10.43],
      [-4.26,10.42],[-.11,10.4],[2.67,10.49],[5.28,12.03],[8.93,10.46],[13.17,10.43],
      [16.3,11.89],[19.56,10.0],[23.15,5.27],[27.3,3.22],[27.27,-1.82]],
    replacesBuildings:['NL.IMBAG.Pand.0377100000010391'],
    description:'Neogotische pseudobasiliek van Theo Molkenboer met vijfhoekige absis, twee westkapellen, massieve westtoren en achtkante dakruiter.',
    realWorld:{
      construction:'1855–1856; westkapellen 1887',nationalMonument:9745,groundNapM:groundNap,
      naveRidgeNapM:20.31,spireTipNapM:39.16,spireAhnMaxNapM:38.28,crossingTipNapM:26.86,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/9745',
      'https://kennis.cultureelerfgoed.nl/index.php/Complexen/405053',
      'https://rkhaarlem.nl/kerken/overveen/',
      'https://cdn1.site-media.eu/images/document/6913870/TUSSENLATWERK.pdf#page=18',
      'https://commons.wikimedia.org/wiki/Category:O.L.Vrouw_Onbevlekt_Ontvangenkerk_(Overveen)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0377100000010391',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
