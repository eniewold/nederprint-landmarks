// Kerk van Oosterleek: rechthoekige zaalkerk met zijvensters en houten
// dakruiter boven de westelijke gevel. Maten in meters.
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='voormalig-hervormde-kerk-oosterleek';
const origin=[142187,516789];
const angle=-2.72*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.02;
const base=-.48;
const z=nap=>nap-groundNap;

function solidRoof(solid,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },solid);
}

const navePlanes=[[0,-1.123,12.65],[.006,1.106,11.664]];
const nave=solidRoof(box(-8.39,-4.95,base,9.42,5.83,z(14)),navePlanes);
const gableRims=[[-8.45,-8.01],[9.03,9.46]].map(([x0,x1])=>
  solidRoof(box(x0,-4.56,base,x1,5.42,z(14)),navePlanes.map(([a,b,c])=>[a,b,c+.22])));
const eastCoping=box(8.53,-.01,z(11.25),9.44,.90,z(12.54));

const tx=-6.90,ty=.45;
function square(r) {
  return [[tx-r,ty-r],[tx+r,ty-r],[tx+r,ty+r],[tx-r,ty+r]];
}
function octagon(r) {
  return Array.from({length:8},(_,i)=>{
    const a=(i+.5)*Math.PI/4;
    return [tx+r*Math.cos(a)/Math.cos(Math.PI/8),ty+r*Math.sin(a)/Math.cos(Math.PI/8)];
  });
}
function taper(z0,p0,z1,p1) {
  return hull([...ring3(p0,z(z0)),...ring3(p1,z(z1))]);
}

const turret=union([
  prism(square(1.34),z(10.21),z(15.91)),
  taper(15.68,square(1.33),15.99,square(1.52)),
]);
const steeple=union([
  taper(15.97,square(1.49),16.48,octagon(.87)),
  taper(16.46,octagon(.87),20.03,[[tx,ty]]),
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
  const centre=face(x,y,nx,ny);
  const pts=(d,nap)=>[-w/2,w/2].map(u=>[...centre(u,d),z(nap)]);
  return hull([...pts(-.42,groundNap+base),...pts(depth,groundNap+base),
    ...pts(depth,1.35),...pts(depth-.14,2.52),...pts(depth-.15,top-.62),...pts(-.29,top)]);
}

const supports=[];
for(const [y,side,positions] of [
  [-4.95,-1,[-3.33,.92,5.14]],
  [5.83,1,[-3.45,.81,5.09]],
]) {
  for(const x of positions) supports.push(support(x,y,0,side,.91,.75,6.45));
}
for(const [x,y,nx,ny] of [
  [-8.26,-4.56,-.707,-.707],[-8.38,5.46,-.707,.707],
  [9.47,-4.55,.707,-.707],[9.37,5.38,.707,.707],
]) {
  supports.push(support(x,y,nx,ny,.91,.86,6.61));
}

const recesses=[
  arch(face(-8.45,.44,-1,0),.81,6.60,6.91,7.36,.25,true),
  arch(face(-8.45,.44,-1,0),1.26,.19,2.17,2.28,.30),
  arch(face(9.46,.43,1,0),.89,7.65,9.02,9.65,.35,true),
];
for(const [y,side] of [[-4.95,-1],[5.83,1]]) {
  for(const x of [-5.64,-1.25,2.96,7.31]) {
    recesses.push(arch(face(x,y,0,side),1.52,2.22,4.76,5.83,.41));
  }
}

for(const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  const panel=face(tx+1.34*nx,ty+1.34*ny,nx,ny);
  for(const u of [-.57,.57]) {
    recesses.push(arch((d,e)=>panel(d+u,e),.88,14.01,15.10,15.56,.29,true));
  }
}
// De wijzerplaat ligt aan de noordelijke straatzijde.
const clock=face(tx,ty+1.34,0,1);
const clockCorners=(d,sill,head)=>[[-.54,sill],[.54,sill],[.54,head],[-.54,head]]
  .map(([u,h])=>[...clock(u,d),z(h)]);
recesses.push(hull([...clockCorners(.35,12.41,13.58),...clockCorners(-.31,12.41,12.88)]));

const body=union([nave,...gableRims,eastCoping,...supports,turret,steeple]).subtract(union(recesses));
const parts=body.decompose();
if(body.status()!=='NoError'||parts.length!==1||body.genus()!==0) throw new Error(JSON.stringify({
  genus:body.genus(),parts:parts.map(p=>[p.volume(),p.boundingBox()]),
}));
const steep=downFaces(body,base);
if(steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',body]],
  catalog:{
    name:'Voormalig hervormde kerk (Oosterleek)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-10.15,-3.9],[-10.01,-1.25],[-10.00,1.40],[-10.06,4.31],[-9.61,6.38],
      [-7.4,6.96],[-4.08,7.15],[-1.32,7.19],[2.30,7.18],[6.02,7.18],[8.95,7.13],
      [10.77,5.6],[10.78,2.4],[10.74,-.45],[10.79,-3.51],[10.50,-5.95],[7.42,-6.47],
      [3.69,-6.43],[.37,-6.49],[-3.84,-6.40],[-7.03,-6.35],[-9.25,-5.81]],
    replacesBuildings:['NL.IMBAG.Pand.0498100000000562'],
    description:'Zaalkerk met rechte eindgevels, gemetselde steunberen, spitsboogvensters en een houten dakruiter met uurwerk.',
    realWorld:{
      construction:'omstreeks 1690; ingrijpend vernieuwd in 1875',nationalMonument:37136,
      groundNapM:groundNap,naveRidgeNapM:12.18,spireTipNapM:20.03,spireAhnMaxNapM:19.84,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/37136',
      'https://www.oosterlekerkerk.eu/',
      'https://oosterleek.biz/Kerk/KerkMain.php',
      'https://commons.wikimedia.org/wiki/Category:Kerk_van_Oosterleek',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0498100000000562',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
