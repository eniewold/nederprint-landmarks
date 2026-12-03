// Hervormde kerk aan de Duinweg in Schoorl, met houten westelijke dakruiter.
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='hervormde-kerk-schoorl';
const origin=[108176,523877];
const angle=6.47*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=7.083;
const base=-.52;
const z=nap=>nap-groundNap;
const outline=[
  [-12.03,4.65],[-11.73,-3.47],[-10.70,-4.03],[4.12,-4.08],
  [7.03,-1.47],[9.03,-1.31],[8.99,-2.19],[18.42,-2.23],
  [18.45,3.00],[9.14,3.04],[9.13,2.18],[7.62,2.19],[4.28,5.08],
  [-11.02,5.12],
];
const footprint=prism(outline,base,z(36));
function roof([x0,y0,x1,y1],planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-z(c)/len);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,z(36))));
}
const churchRoof=roof([-12.09,-4.18,7.88,5.16],[
  [-.004,1.665,22.07],[-.006,-1.676,23.239],
  [-1.156,-1.129,25.16],[-1.586,.104,25.599],[-1.163,1.125,24.549],
]);
const link=roof([6.17,-2.31,9.40,2.52],[[-.041,-.006,10.113]]);
const vestry=roof([8.89,-2.25,18.48,3.10],[
  [-.005,-1.105,13.464],[-.005,1.104,12.82],
]);
function pier(x,y,nx,ny,w,d,top) {
  const edge=(u,r)=>[x-ny*u+nx*r,y+nx*u+ny*r];
  const section=(b,h)=>[
    [...edge(-w/2,-.25),z(h)],[...edge(w/2,-.25),z(h)],
    [...edge(-w/2,b),z(h)],[...edge(w/2,b),z(h)],
  ];
  return hull([...section(d,groundNap+base),...section(d,12.68),...section(.15,top)]);
}
const piers=[
  ...[-10.99,-8.08,-5.06,-2.08,.94,3.84].map(x=>pier(x,-4.06,0,-1,.71,.64,15.10)),
  ...[-10.99,-8.08,-5.15,-2.31,.84,3.85].map(x=>pier(x,5.10,0,1,.71,.65,15.07)),
  pier(-11.92,-3.40,-1,0,.70,.54,14.55),
  pier(-12.02,4.30,-1,0,.70,.55,14.62),
  pier(5.83,-2.45,.65,-.76,.70,.55,14.89),
  pier(7.10,2.65,.66,.75,.70,.55,14.96),
];
const tx=-10.30,ty=.34;
function ring(radius,h,segments,phase=0) {
  return ring3(Array.from({length:segments},(_,i)=>{
    const a=phase+i*2*Math.PI/segments;
    return [tx+radius*Math.cos(a),ty+radius*Math.sin(a)];
  }),z(h));
}
const square=(radius,h)=>ring(radius*Math.SQRT2,h,4,Math.PI/4);
const towerRoot=hull([
  ...square(.92,20.44),...square(1.43,21.98),...square(1.47,22.55),
]);
const towerBody=hull([
  ...square(1.34,22.26),...square(1.30,26.67),
]);
const bellCap=hull([
  ...square(1.25,26.42),...square(1.45,26.76),...square(1.42,26.94),
]);
const lanternSpire=hull([
  ...ring(1.38,26.77,8,Math.PI/8),...ring(.86,29.24,8,Math.PI/8),
  [tx-.026,ty-.34,z(33.32)],
]);
function fromFace(x,y,nx,ny) {return (u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];}
function recess(at,w,sill,shoulder,head,depth) {
  const x=w/2;
  const outline=[[-x,sill],[x,sill],[x,shoulder],[.73*x,head-.35*(head-shoulder)],
    [0,head],[-.73*x,head-.35*(head-shoulder)],[-x,shoulder]];
  const section=(d,drop)=>outline.map(([u,h],i)=>[...at(u,d),z(h-(i>=2?drop:0))]);
  return hull([...section(.57,-.62),...section(-depth,depth+.13)]);
}
function circle(at,h,w,depth) {
  const section=(d,drop)=>Array.from({length:12},(_,i)=>{
    const a=i*Math.PI/6;
    return [...at(w*Math.cos(a),d),z(h+w*Math.sin(a)-drop*Math.max(0,Math.sin(a)))];
  });
  return hull([...section(.52,-.54),...section(-depth,depth+.12)]);
}
const west=fromFace(-11.96,ty,-1,0);
const details=[
  recess(west,1.73,7.11,9.25,10.01,.44),
  recess(west,1.66,10.78,13.58,15.22,.39),
  circle(west,19.91,.37,.31),
  recess(fromFace(18.44,.38,1,0),1.16,7.32,9.44,10.05,.34),
];
for(const x of [-9.48,-6.56,-3.58,-.59,2.39]) {
  details.push(recess(fromFace(x,-4.06,0,-1),1.31,9.84,12.78,14.37,.37));
  details.push(recess(fromFace(x,5.10,0,1),1.31,9.84,12.78,14.37,.39));
}
for(const [x,y,nx,ny] of [
  [tx-1.30,ty,-1,0],[tx+1.30,ty,1,0],[tx,ty+1.30,0,1],[tx,ty-1.30,0,-1],
]) {
  const at=fromFace(x,y,nx,ny);
  for(const u of [-.49,.49]) {
    const [a,b]=at(u,0);
    details.push(recess(fromFace(a,b,nx,ny),.65,24.87,26.15,26.47,.36));
  }
  if(nx===-1||ny===-1) details.push(circle(at,23.61,.62,.27));
}
const church=union([churchRoof,link,vestry,towerRoot,towerBody,bellCap,lanternSpire,...piers])
  .subtract(union(details));
const parts=church.decompose();
if(church.status()!=='NoError'||parts.length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({g:church.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(church,base);
if(steep.length) throw new Error(JSON.stringify(steep));
await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Hervormde Kerk (Schoorl)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-13.2,-4.0],[-13.1,-.8],[-13.4,2.4],[-12.6,5.7],[-10.5,6.6],[-7.1,6.6],[-4.0,6.6],
      [-.6,6.6],[3.3,6.6],[6.9,4.86],[10,4.0],[15.5,4.12],[19.1,2.77],[19.1,-1.8],[14.5,-3.15],
      [7.4,-3.4],[2.5,-5.2],[-1,-5.23],[-5.0,-5.25],[-8.9,-5.23]],
    replacesBuildings:['NL.IMBAG.Pand.0373100000021586'],
    description:'Eenbeukige kerk met driezijdig koor, houten westelijk klokkenhuis met achtkantige spits, steunberen en een lage aangesloten oostvleugel.',
    realWorld:{construction:'1783, gewijd in 1784',nationalMonuments:[33824,33825],groundNapM:groundNap,
      naveRidgeNapM:22.7,spireTopNapM:33.32,bagFootprintM2:222.45},
    sources:[
      'https://www.monumenten.nl/monument/33824',
      'https://www.monumenten.nl/monument/33825',
      'https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk,_Schoorl',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0373100000021586',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
