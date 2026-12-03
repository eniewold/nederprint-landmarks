// Grote Kerk van Schermerhorn, 1634–1636. Pseudobasiliek onder een
// doorlopende kap, vijfzijdig koor, westtoren met naaldspits en koorportaal.
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='grote-kerk-schermerhorn';
const origin=[121277,512736];
const angle=-10.22*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.25;
const base=-.44;
const z=nap=>nap-groundNap;
const outline=[
  [-17.78,2.84],[-18.25,2.85],[-18.47,-2.38],[-17.91,-2.39],[-18.09,-8.78],[-12.95,-8.76],
  [-12.91,-9.73],[-12.16,-9.75],[-12.15,-8.76],[-8.27,-8.75],[-8.26,-9.68],[-7.44,-9.7],
  [-7.4,-8.75],[-3.44,-8.74],[-3.43,-9.7],[-2.64,-9.71],[-2.64,-8.74],[1.38,-8.73],[1.38,-9.77],
  [2.2,-9.75],[2.19,-8.73],[6.2,-8.72],[6.19,-9.82],[6.96,-9.81],[6.93,-8.72],[12.17,-8.71],
  [12.24,-5.35],[14.74,-5.27],[14.92,-6.18],[15.7,-6.04],[15.47,-5.14],[17.99,-4.5],[18.4,-5.21],
  [19.1,-4.79],[18.61,-4.03],[20.38,-1.85],[21.09,-2.27],[21.45,-1.48],[20.59,-1.06],[20.62,1.42],
  [21.48,1.77],[21.12,2.58],[20.33,2.21],[18.8,4.49],[19.31,5.18],[18.64,5.61],[18.17,4.98],
  [15.86,5.73],[16.04,6.52],[15.3,6.71],[15.11,5.86],[12.67,5.85],[12.64,9.21],[7.75,9.22],
  [7.81,10.02],[7.03,10.03],[6.96,9.22],[3.01,9.23],[3.0,10.08],[2.24,10.07],[2.21,9.23],
  [-1.7,9.24],[-1.74,10.17],[-2.52,10.16],[-2.56,9.24],[-6.74,9.25],[-6.81,10.12],
  [-7.52,10.07],[-7.54,9.25],[-11.58,9.26],[-11.63,10.04],[-12.38,10.01],[-12.37,9.26],[-17.56,9.27],
];
const footprint=prism(outline,base,z(25));

function solidRoof(solid,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },solid);
}

function roof(bounds,planes) {
  const [x0,y0,x1,y1]=bounds;
  return solidRoof(footprint.intersect(box(x0,y0,base-.1,x1,y1,z(25))),planes);
}

const longRoof=[[.004,1.421,20.383],[-.002,-1.437,21.423]];
const nave=roof([-18.50,-9.84,12.58,10.2],longRoof);
const choir=roof([12.39,-6.25,21.53,6.73], [
  ...longRoof,[-1.08,-1.027,37.297],[-.689,1.296,30.671],[-1.442,.247,42.37],
]);
const frontRim=roof([-18.50,-8.79,-17.45,9.28],longRoof.map(([a,b,c])=>[a,b,c+.36]));
const porch=solidRoof(box(12.12,-8.1,base,14.67,-5.00,z(8)), [
  [1.50,0,-14.97],[-1.55,0,25.24],[0,1.48,15.88],[0,-1.25,-2.53],
]);
const frontStep=box(-19.13,-1.12,base,-18.31,1.68,z(.86));
const southStep=box(-5.96,-9.55,base,-4.01,-8.64,z(.67));

const tx=-15.55,ty=.20;
const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const lowerPlan=[[-18.47,-2.36],[-12.20,-2.51],[-12.08,2.96],[-18.25,2.84]];
const upperPlan=[[-18.25,-2.29],[-12.35,-2.41],[-12.24,2.86],[-18.11,2.75]];
const cornicePlan=rect(-18.41,-2.63,-12.04,3.13);

function octagon(r) {
  return Array.from({length:8},(_,i)=>{
    const a=(i+.5)*Math.PI/4;
    return [tx+r*Math.cos(a)/Math.cos(Math.PI/8),ty+r*Math.sin(a)/Math.cos(Math.PI/8)];
  });
}
function taper(z0,p0,z1,p1) {
  return hull([...ring3(p0,z(z0)),...ring3(p1,z(z1))]);
}

const tower=union([
  hull([...ring3(lowerPlan,base),...ring3(lowerPlan,z(15.05)),...ring3(upperPlan,z(16.2))]),
  prism(upperPlan,z(15.88),z(29.79)),
  taper(29.47,upperPlan,30.49,cornicePlan),
  prism(cornicePlan,z(30.49),z(30.91)),
]);
const steeple=union([
  taper(30.49,octagon(2.07),36.30,octagon(1.33)),
  taper(36.30,octagon(1.33),42.80,octagon(.46)),
  taper(42.80,octagon(.46),45.26,[[tx,ty]]),
]);

// Een klein houten dakvenster staat op het oostelijke dakschild.
const choirDormer=hull([
  ...ring3(rect(16.49,-.46,17.55,.62),z(16.25)),
  [17.58,-.46,z(18.77)],[17.58,.62,z(18.77)],[17.57,.08,z(19.15)],[16.52,.08,z(19.15)],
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
  return hull([...pts(-.22,groundNap+base),...pts(depth,groundNap+base),...pts(depth,2.86),
    ...pts(depth-.11,3.48),...pts(depth-.20,top-.94),...pts(-.18,top)]);
}

const supports=[];
for(const [y,side,positions] of [
  [-8.75,-1,[-12.55,-7.85,-3.04,1.78,6.58]],[9.24,1,[-11.98,-7.16,-2.12,2.59,7.36]],
]) {
  for(const x of positions) supports.push(support(x,y,0,side,.94,.94,7.61));
}
for(const [x,y,nx,ny] of [
  [15.33,-5.28,.25,-.967],[18.43,-4.34,.66,-.75],
  [20.48,-1.61,.90,-.43],[20.51,1.85,.94,.34],[18.58,4.82,.64,.77],[15.55,5.73,.27,.963],
]) {
  supports.push(support(x,y,nx,ny,.94,.94,13.68));
}

function rectangular(at,width,sill,head,depth) {
  const point=(u,d,h)=>[...at(u,d),z(h)];
  const corners=(d,h)=>[point(-width/2,d,sill),point(width/2,d,sill),
    point(width/2,d,h),point(-width/2,d,h)];
  return hull([...corners(.47,head+.48),...corners(-depth,head-depth-.08)]);
}

const recesses=[
  arch(face(-18.45,.22,-1,0),2.02,.92,3.13,4.31,.45,true),
  arch(face(-18.41,.2,-1,0),1.74,6.01,11.38,12.80,.43,true),
  arch(face(-18.25,-5.97,-1,0),2.95,2.98,7.81,9.6,.38),
  arch(face(-17.72,6.11,-1,0),2.89,3.01,7.93,9.64,.38),
  arch(face(-4.96,-8.73,0,-1),1.01,.70,2.46,2.96,.29,true),
  arch(face(-4.96,9.24,0,1),1.01,.85,2.46,2.96,.29,true),
  arch(face(13.45,-8.1,0,-1),1.21,.67,2.13,2.77,.36,true),
];
for(const x of [-15.33,-10.25,-5.44,-.64,4.15,9.19]) {
  recesses.push(arch(face(x,-8.74,0,-1),1.87,3.23,6.53,8.12,.42));
}
for(const x of [-14.77,-9.51,-4.66,.25,5.01,9.99]) {
  recesses.push(arch(face(x,9.24,0,1),1.88,x<-12?6.48:3.26,6.56,8.11,.42));
}
for(const [x,y,nx,ny,w] of [
  [13.92,-5.31,0,-1,1.79],[16.75,-4.82,.24,-.971,1.88],[19.52,-2.98,.73,-.686,2.04],
  [20.62,.31,1,0,1.82],[19.55,3.55,.815,.58,2.02],[16.92,5.40,.33,.943,1.88],[13.93,5.85,0,1,1.81],
]) {
  recesses.push(arch(face(x,y,nx,ny),w,4.37,11.49,13.25,.49));
}

// Boven de velden in het metselwerk staan op alle vier zijden twee galmgaten en een klok.
for(const [x,y,nx,ny] of [
  [-18.18,.19,-1,0],[-12.31,.20,1,0],[-15.38,-2.36,0,-1],[-15.38,2.80,0,1],
]) {
  const panel=face(x,y,nx,ny);
  for(const u of [-.61,.61]) {
    recesses.push(arch((d,e)=>panel(d+u,e),.94,24.45,26.65,27.28,.41,true));
  }
  recesses.push(rectangular(panel,1.84,27.58,29.03,.30));
  recesses.push(rectangular(panel,1.47,16.82,21.61,.33));
  for(const u of [-1.31,1.31]) {
    recesses.push(rectangular((d,e)=>panel(d+u,e),.86,17.00,21.68,.29));
    if(nx<0) recesses.push(rectangular((d,e)=>panel(d+u,e),.77,9.89,12.65,.25));
  }
}
recesses.push(rectangular(face(17.58,.08,1,0),.64,17.65,18.55,.22));

const body=union([
  nave,choir,frontRim,porch,frontStep,southStep,tower,steeple,choirDormer,...supports,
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
    name:'Grote Kerk (Schermerhorn)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-20.07,-6.69],[-20.25,-4.28],[-20.52,-1.52],[-20.24,1.3],[-19.77,3.92],[-19.70,7.40],
      [-16.41,-10.16],[-13.06,-10.63],[-9.21,-10.74],[-5.48,-10.71],[-1.90,-10.75],[2.63,-10.79],
      [7.17,-10.73],[11.03,-9.93],[14.3,-9.39],[16.68,-7.10],[19.18,-6.08],[21.05,-4.02],
      [22.57,-1.61],[22.56,1.63],[20.86,4.72],[18.48,6.67],[15.7,7.77],[13.21,7.51]],
    replacesBuildings:['NL.IMBAG.Pand.0458100000001703'],
    description:'Laatgotische pseudobasiliek uit 1634–1636 met leien kap, slanke westtoren en vijfzijdige koorsluiting.',
    realWorld:{
      construction:'1634–1636',nationalMonument:33108,groundNapM:groundNap,naveRidgeNapM:20.91,
      spireTipNapM:45.26,spireAhnMaxNapM:45.04,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/33108',
      'https://www.erfgoedalkmaar.nl/kerkenvisies/grote-kerk-schermerhorn-kerkenpaspoort/',
      'https://stadsherstel.nl/monumenten/kerk-schermerhorn/',
      'https://nl.wikipedia.org/wiki/Hervormde_kerk_(Schermerhorn)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0458100000001703',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
