// Dorpskerk Bathmen, Kerkplein. De 19e-eeuwse hallenkap, de westelijke
// aanbouwen, het middeleeuwse koor en de zadeldaktoren zijn aparte bouwdelen.
// De dakvlakken en torenmaten volgen BAG, 3DBAG en AHN.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='dorpskerk-bathmen';
const origin=[216356,473985];
const angle=17.88*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=10.48;
const base=-.66;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,40));
}
const hallOutline=[[-10.62,-10.36],[6.19,-10.37],[6.31,12.38],[-10.37,12.26]];
const hall=roofed(hallOutline,[
  [.935,-.003,29.919],[-.953,.009,26.268],[-.018,1.110,31.863],[.023,-1.101,34.075],
]);
const towerAnnex=roofed([
  [-16.75,-8.49],[-10.26,-8.49],[-10.17,11.39],[-16.75,11.40],
],[[.935,-.003,29.919]]);
const northPlinth=roofed(rect(-10.37,12.04,6.32,13.01),[[.031,-.757,22.623]]);
const linkRoof=roofed([
  [-11.89,-1.61],[-10.59,-1.56],[-9.50,-1.31],[-8.65,1.80],
  [-8.71,2.06],[-11.74,2.88],
],[[-.079,.272,20.627]]);
const choirOutline=[
  [-2.64,-2.90],[15.94,-2.98],[17.21,-2.57],[19.14,-.92],[19.72,-.08],
  [19.73,3.60],[19.37,4.40],[17.30,5.71],[16.39,5.78],[6.67,5.89],[-2.64,5.89],
];
const choir=roofed(choirOutline,[
  [-.044,1.647,26.561],[.030,-1.686,29.938],[-.985,1.567,42.025],
  [-.970,-1.452,45.727],[-2.124,0,63.091],[1.23,0,29.0],
]);

const towerBase=[[-16.75,-2.27],[-11.61,-2.26],[-11.69,3.84],[-16.75,4.28]];
const towerCenter=[-14.2,.91];
const inset=(outline,f)=>outline.map(([x,y])=>[
  towerCenter[0]+(x-towerCenter[0])*f,towerCenter[1]+(y-towerCenter[1])*f,
]);
const towerMiddle=inset(towerBase,.986);
const towerTop=inset(towerBase,.974);
const shaft=prism(towerBase,base,z(17.42));
const mid=prism(towerMiddle,z(17.34),z(22.28));
const upper=prism(towerTop,z(22.15),z(25.78));
const towerRoof=roofed(inset(towerBase,.986),[
  [-.039,-1.869,32.663],[.080,1.800,31.278],
]);
function towerBand(outline,h,projection) {
  return hull([
    ...ring3(inset(outline,.988),z(h-projection*5.0)),
    ...ring3(inset(outline,1+projection),z(h)),
    ...ring3(inset(outline,1+projection),z(h+.08)),
  ]);
}
const towerBands=[
  towerBand(towerBase,17.13,.027),towerBand(towerMiddle,22.04,.034),
];

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
const shift=(at,offset)=>(u,d)=>at(u+offset,d);
function edgeAt(p,q,t) {
  const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);
  return face(p[0]+t*dx,p[1]+t*dy,dy/l,-dx/l);
}
const hallNorth=x=>face(x,12.26+(x+10.37)*.00719,-.00719,1);
const hallSouth=x=>face(x,-10.365,0,-1);
const choirNorth=x=>face(x,5.89-(x-6.67)*.0113,.0113,1);
const choirSouth=x=>face(x,-2.96,0,-1);

function pier(at,width,reach,top,plinth,outerTop=reach) {
  const ring=(d,h)=>{
    const points=[at(-width/2,-.20),at(width/2,-.20),at(width/2,d),at(-width/2,d)];
    return ring3(points,z(h));
  };
  return hull([...ring(reach,groundNap+base),...ring(reach,plinth),...ring(outerTop,plinth+.32)])
    .add(hull([...ring(outerTop,plinth+.20),...ring(outerTop,top-.58),...ring(.01,top)]));
}
function band(at,width,height,projection) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.20,height-.54),...row(projection,height),
    ...row(projection,height+.11),...row(-.20,height+.21)]);
}
const hallPilasters=[];
for(const x of [-10.06,-4.73,.42,5.85]) {
  hallPilasters.push(pier(hallSouth(x),.89,.36,20.02,12.88,.27));
}
for(const x of [-9.96,-4.66,.47,5.91]) {
  hallPilasters.push(pier(hallNorth(x),.90,.32,20.17,12.91,.24));
}
const hallCornices=[
  band(hallNorth(-2.01),16.33,20.12,.16),
  band(hallSouth(-2.10),16.20,20.18,.15),
  band(hallSouth(-2.10),16.27,12.83,.24),
];

const supports=[
  ...[[6.56,.91,18.42],[9.72,1.18,19.15],[13.31,1.14,19.47]].map(([x,d,h])=>pier(choirSouth(x),1.04,d,h,13.40,d-.13)),
  ...[[6.65,1.08,18.43],[9.70,1.11,18.92],[13.29,1.21,19.23]].map(([x,d,h])=>pier(choirNorth(x),1.05,d,h,13.40,d-.14)),
  pier(face(16.80,-2.79,.27,-.96),.96,1.10,19.55,13.43,.95),
  pier(face(19.50,-.54,.87,-.49),1.04,1.22,19.74,13.47,1.03),
  pier(face(19.51,4.02,.87,.49),1.04,1.18,19.56,13.48,1.02),
  pier(face(16.99,5.70,.29,.957),.95,1.07,19.20,13.40,.91),
];

function arch(at,width,sill,shoulder,crown,depth,type='pointed') {
  const ridge=type==='pointed'?[
    [width/2,shoulder],[.36*width,shoulder+.42*(crown-shoulder)],
    [.19*width,shoulder+.76*(crown-shoulder)],[0,crown],
    [-.19*width,shoulder+.76*(crown-shoulder)],[-.36*width,shoulder+.42*(crown-shoulder)],
    [-width/2,shoulder],
  ]:Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [width/2*Math.cos(a),shoulder+(crown-shoulder)*Math.sin(a)];
  });
  const outline=[[-width/2,sill],[width/2,sill],...ridge];
  const row=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...row(-depth,-.59),...row(.40,.58)]);
}
function pane(at,width,sill,head,depth) {
  const outline=[[-width/2,sill],[width/2,sill],[width/2,head],[-width/2,head]];
  const row=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...row(-depth,-.51),...row(.37,.54)]);
}
function dial(at,width,height) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.37,height-.39-width/2),...row(.14,height-width/2+.24),
    ...row(-.36,height+width/2),...row(.14,height+width/2)]);
}

const cutouts=[];
for(const [x,width] of [[-7.40,2.14],[-2.16,1.93],[3.17,2.13]]) {
  cutouts.push(arch(hallSouth(x),width,x===-2.16?13.39:12.98,18.12,19.22,.55));
  cutouts.push(arch(hallNorth(x),width,x===-2.16?13.42:13.12,18.26,19.48,.55));
}
cutouts.push(
  arch(hallSouth(-2.16),1.55,10.48,12.19,12.53,.39,'rounded'),
  arch(face(-2.16,13.01,0,1),1.56,10.53,12.04,12.41,.41,'rounded'),
  pane(face(-12.0,-8.49,0,-1),2.72,12.09,12.86,.34),
  pane(face(-12.11,11.39,0,1),2.72,12.10,12.86,.34),
);

for(const [x,w,depth] of [[7.99,1.57,.28],[11.52,1.60,.53],[15.04,1.59,.55]]) {
  cutouts.push(arch(choirSouth(x),w,13.60,17.88,19.33,depth));
}
for(const [x,w,depth] of [[7.99,1.58,.33],[11.59,1.58,.52],[15.11,1.57,.52]]) {
  cutouts.push(arch(choirNorth(x),w,13.58,17.82,19.17,depth));
}
for(const [i,t] of [[2,.57],[4,.48],[6,.55]]) {
  cutouts.push(arch(edgeAt(choirOutline[i],choirOutline[i+1],t),
    i===4?1.54:1.32,13.56,17.90,19.38,.54));
}

const west=edgeAt(towerBase[3],towerBase[0],.52);
cutouts.push(
  arch(west,1.61,10.48,16.20,17.34,.27),
  arch(west,1.10,10.47,12.60,12.83,.58,'rounded'),
  pane(west,.58,13.83,15.28,.53),
  pane(edgeAt(towerMiddle[3],towerMiddle[0],.52),.51,18.08,19.10,.36),
  pane(edgeAt(towerTop[3],towerTop[0],.52),.64,22.43,23.60,.41),
);
const dials=[
  dial(shift(edgeAt(towerTop[3],towerTop[0],.52),.04),1.91,27.23),
  dial(shift(edgeAt(towerTop[0],towerTop[1],.53),-1.51),1.55,24.38),
  dial(shift(edgeAt(towerTop[2],towerTop[3],.53),1.48),1.54,24.40),
];
for(const i of [0,1,2,3]) {
  const at=edgeAt(towerTop[i],towerTop[(i+1)%towerTop.length],.51);
  const u=i===0?.34:i===2?-.28:0;
  for(const s of [-.42,.42]) cutouts.push(arch(shift(at,u+s),.65,23.95,24.78,25.17,.54,'rounded'));
  if(i===0||i===2) cutouts.push(pane(shift(at,.30),.56,22.69,23.69,.39));
}
const kerk=union([hall,towerAnnex,northPlinth,linkRoof,choir,shaft,mid,upper,towerRoof,
  ...towerBands,...hallPilasters,...hallCornices,...supports,...dials,
]).subtract(union(cutouts));
if(kerk.status()!=='NoError'||kerk.decompose().length!==1||kerk.genus()!==0) {
  throw new Error(JSON.stringify({status:kerk.status(),genus:kerk.genus(),
    parts:kerk.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported=downFaces(kerk,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',kerk]],
  catalog:{
    name:'Dorpskerk (Bathmen)',origin,xAxis,groundOffsetMetres:-.05,
    groundHeight:groundNap,
    groundSamplePoints:[[-18,9],[-18,5],[-18,1],[-18,-3],[-18,-7],[-13,-9.6],
      [-9,-11.4],[-6,-11.5],[-2,-11.4],[2,-11.5],[5,-11.4],[8,-6.0],[11,-5.7],
      [14,-5.6],[17.5,-5.2],[21.4,-2.4],[21.2,.4],[21.2,3.7],[20.7,6.2],
      [17.5,8],[14,8.4],[11,8.5],[8,8.1],[5,14.4],[2,14.4],[-2,14.5],[-6,14.5],
      [-10,14.5],[-13,12.6],[-16,12.7]],
    replacesBuildings:['NL.IMBAG.Pand.0150100000012492'],
  },
  title:'Dorpskerk in Bathmen',
});
