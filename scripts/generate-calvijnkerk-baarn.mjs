// Calvijnkerk in Baarn. De kruisende kappen en de achterbouw zijn
// afzonderlijke volumes. Onder het maaiveld zijn de gevelpijlers verbonden.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='calvijnkerk-baarn';
const origin=[149046,469403];
const angle=19.7*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=2.60;
const base=-.96;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const d=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/d,b/d,-1/d],-z(c)/d);
  },prism(outline,base,z(20)));
}
const hall=roofed([
  [-14.91,-6.94],[-3.77,-6.96],[3.58,-7.0],[9.24,-7.0],[9.52,-5.83],[9.46,-3.36],
  [7.93,-.92],[7.28,1.93],[6.84,2.88],[1.13,5.34],[-14.91,5.30],
],[[.005,-1.329,13.413],[-.006,1.329,15.681],[-2.196,-.055,26.911]]);
const cross=roofed([
  [-3.83,-10.98],[3.77,-10.98],[3.66,-7.02],[3.05,-4.95],[2.93,5.51],
  [2.83,9.34],[-4.47,9.34],[-4.47,5.58],[-3.84,3.8],[-3.83,-6.89],
],[[2.16,.063,15.60],[-2.139,-.062,13.609]]);
const rear=roofed([
  [1.50,2.53],[6.79,2.44],[7.63,-.88],[9.42,-3.41],[10.63,-3.41],
  [10.63,-3.15],[16.13,-3.15],[16.13,8.95],[3.48,8.95],[3.48,9.34],[2.65,9.34],
],[[.001,.003,9.665],[-.001,-1.337,18.567],[-.007,1.306,10.882],[-2.304,-.009,45.193]]);
const annex=roofed([
  [3.56,-10.98],[5.18,-10.98],[5.18,-10.68],[10.64,-10.49],[10.63,-3.40],[9.30,-3.39],
  [9.17,-6.91],[3.43,-6.97],
],[[-.006,.005,6.399]]);

function frontPier(y) {
  const centreX=-14.84;
  const shaft=rect(centreX-.50,y-.49,centreX+.50,y+.49);
  const top=rect(centreX-.46,y-.46,centreX+.46,y+.46);
  return hull([...ring3(shaft,base),...ring3(shaft,z(9.02)),...ring3(top,z(9.28))]);
}
const pierTies=[
  prism(rect(-15.27,5.02,-14.34,5.98),base,z(2.57)),
  prism(rect(-15.27,-7.66,-14.34,-6.70),base,z(2.57)),
];
const portico=prism(rect(-15.27,-3.02,-14.61,1.36),base,z(7.10));
const threshold=prism(rect(-15.61,-2.49,-14.68,.67),base,z(3.08));

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
function recess(at,u,width,sill,head,depth) {
  const edges=[[-width/2,sill],[width/2,sill],[width/2,head],[-width/2,head]];
  const rise=(depth+.36)*.63;
  const row=(d,h)=>edges.map(([x,nap],i)=>[...at(x+u,d),z(nap+(i>=2?h:0))]);
  return hull([...row(-depth,-rise),...row(.36,rise)]);
}
function band(at,width,height,projection) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.19,height-.60),...row(projection,height),
    ...row(projection,height+.09),...row(-.19,height+.25)]);
}
const west=face(-14.91,-.83,-1,0);
const entrance=face(-15.27,-.83,-1,0);
const portalSurround=band(entrance,4.35,7.17,.23);
const openings=[
  recess(entrance,0,2.55,3.07,5.35,.67),
  recess(west,0,2.03,7.19,11.50,.59),
  ...[-3.93,3.93].map(u=>recess(west,u,1.81,4.76,5.63,.40)),
  ...[-11.50,-8.40,-5.34].flatMap(x=>[
    recess(face(x,5.30,0,1),0,1.37,3.54,5.64,.52),
    recess(face(x,-6.94,0,-1),0,1.39,3.57,5.72,.50),
  ]),
  ...[-.56,.72,2].map(x=>recess(face(x,9.34,0,1),0,.95,4.24,8.48-Math.abs(x)*.25,.39)),
  ...[-.96,.29,1.53].map(x=>recess(face(x,-10.98,0,-1),0,.95,4.40,8.10-Math.abs(x)*.24,.39)),
  ...[5.42,8.05,10.70,13.33].map(x=>recess(face(x,8.95,0,1),0,1.15,3.50,5.85,.38)),
  ...[-1.40,1.76,4.92,7.62].map(y=>recess(face(16.13,y,1,0),0,1.25,3.51,5.95,.36)),
  ...[6.28,8.81].map(x=>recess(face(x,-10.57,0,-1),0,1.30,3.56,5.21,.38)),
];
const building=union([
  hall,cross,rear,annex,frontPier(5.89),frontPier(-7.52),...pierTies,
  portico,threshold,portalSurround,
]);
const church=openings.reduce((mesh,cut)=>mesh.subtract(cut),building);
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Calvijnkerk (Baarn)',origin,xAxis,groundOffsetMetres:-.05,
    groundSamplePoints:[[5.72,11.14],[8.45,11.14],[11.18,11.14],[13.91,11.14],[16.64,11.14],
      [18.33,10.1],[18.33,7.37],[18.33,4.64],[18.33,1.91],[18.33,-.82],[18.33,-3.55],
      [14.68,-5.36],[12.84,-6.24],[12.84,-8.98],[12.84,-11.71],[11.03,-12.69],[8.3,-12.78],
      [5.94,-13.18],[3.21,-13.18],[.48,-13.19],[-6.04,-11.52],[-6.4,-9.15],[-9.13,-9.15],
      [-11.86,-9.15],[-14.59,-9.15],[-17.1,-8.93],[-17.1,-6.2],[-17.1,-3.47],[-17.11,-.74],
      [-17.11,1.99],[-17.11,4.72],[-17.11,7.45],[-14.42,7.49],[-11.68,7.49],[-8.95,7.49],
      [-6.67,7.94],[-6.67,10.67]],
    replacesBuildings:['NL.IMBAG.Pand.0308100000013892'],
  },
  title:'Calvijnkerk in Baarn',
});
