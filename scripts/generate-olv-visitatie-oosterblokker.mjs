// O.L.V. Visitatiekerk in Oosterblokker. Alle maten zijn meters.
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='olv-visitatie-oosterblokker';
const origin=[136647,520138];
const angle=-53.6*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.411;
const base=-.33;
const z=nap=>nap-groundNap;
const outline=[
  [-9.89,-7.13],[1.8,-7.6],[1.83,-6.94],[4.81,-7.06],[4.94,-3.95],
  [14.60,-4.36],[14.73,-1.19],[15.50,-1.22],[15.68,3.01],[14.96,3.04],
  [15.08,5.94],[-12.67,7.07],[-12.76,4.89],[-14.63,3.25],[-14.74,.65],
  [-12.99,-1.02],[-13.20,-6.24],[-9.86,-6.38],
];
const envelope=prism(outline,base,z(25));
function roof([x0,y0,x1,y1],planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-z(c)/len);
  },envelope.intersect(box(x0,y0,base-.12,x1,y1,z(25))));
}
const nave=roof([-15,-4.48,15.77,7.12],[
  [.029,.817,10.552],[-.029,-.836,13.037],[1.241,.191,27.365],
]);
const additions=[
  roof([-9.91,-7.71,4.98,-3.20],[[.011,.024,2.558]]),
  roof([-13.25,-7.18,-9.12,-1.05],[[.016,.355,5.317]]),
  roof([-12.83,4.58,-9.80,7.1],[[-.026,-.901,8.705]]),
];
const tx=13.94,ty=.90;
function ring(radius,h,segments,phase=0) {
  return ring3(Array.from({length:segments},(_,i)=>{
    const a=phase+i*2*Math.PI/segments;
    return [tx+radius*Math.cos(a),ty+radius*Math.sin(a)];
  }),z(h));
}
const square=(radius,h)=>ring(radius*Math.SQRT2,h,4,Math.PI/4);
const tower=prism([[11.89,-1.21],[15.52,-1.24],[15.69,3.03],[11.89,3.14]],base,z(12.49));
const towerCap=hull([...square(1.58,12.15),...square(2.07,12.71),...square(1.75,12.92)]);
const lantern=hull([...square(1.47,12.78),...square(1.43,15.71)]);
const lanternCap=hull([...square(1.38,15.46),...square(1.63,15.81),...square(1.52,15.99)]);
const spire=hull([
  ...ring(.86,15.89,8,Math.PI/8),...ring(.53,17.92,8,Math.PI/8),
  [tx-.095,ty-.19,z(21.29)],
]);
function normalFace(x,y,nx,ny) {return (u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];}
function recess(at,w,sill,shoulder,head,depth) {
  const x=w/2;
  const profile=[[-x,sill],[x,sill],[x,shoulder],[.73*x,head-.35*(head-shoulder)],
    [0,head],[-.73*x,head-.35*(head-shoulder)],[-x,shoulder]];
  const section=(d,drop)=>profile.map(([u,h],i)=>[...at(u,d),z(h-(i>=2?drop:0))]);
  return hull([...section(.72,-.76),...section(-depth,depth+.13)]);
}
function oval(at,w,h,depth) {
  const section=(d,topSlope)=>Array.from({length:16},(_,i)=>{
    const a=i*Math.PI/8;
    return [...at(w*Math.cos(a),d),z(h+w*Math.sin(a)-topSlope*Math.max(0,Math.sin(a)))];
  });
  return hull([...section(.75,-.71),...section(-depth,depth+.13)]);
}
const details=[
  recess(normalFace(15.60,.91,1,0),1.85,-.33,2.31,2.68,.37),
  oval(normalFace(15.60,.90,1,0),.67,10.28,.32),
  ...[-.31,.91,2.13].map(y=>recess(normalFace(15.61,y,1,0),.74,7.28,7.94,8.47,.35)),
  recess(normalFace(14.98,4.69,1,0),1.37,4.04,6.45,7.13,.37),
  recess(normalFace(14.71,-2.62,1,0),1.37,4.04,6.39,7.07,.42),
];
for(const x of [-10.40,-6.48,-2.50,1.52,5.48,9.50,13.13]) {
  const y=6.56-.039*x;
  details.push(recess(normalFace(x,y,.035,1),1.39,3.42,6.08,6.91,.40));
  const ys=-3.90-.032*x;
  details.push(recess(normalFace(x,ys,-.035,-1),1.38,3.46,5.97,6.73,.43));
}
const choirWindows=[[-13.77,4.15,-.69,.72],[-14.67,1.88,-1,0],[-13.83,-.17,-.66,-.75]];
for(const [x,y,nx,ny] of choirWindows)
  details.push(recess(normalFace(x,y,nx,ny),1.24,3.56,6.56,7.53,.39));

const gallery=['x','y'].map(axis=>{
  const section=d=>[[-.67,13.29],[.67,13.29],[.67,14.55],[0,15.45],[-.67,14.55]]
    .map(([u,h])=>axis==='x'?[tx+d,ty+u,z(h)]:[tx+u,ty+d,z(h)]);
  return hull([...section(-1.68),...section(1.68)]);
});
const portalHood=hull([
  [15.34,-.24,z(2.52)],[15.34,2.08,z(2.52)],[15.34,.92,z(4.01)],
  [16.05,-.24,z(3.43)],[16.05,2.08,z(3.43)],[16.05,.92,z(4.26)],
]);
const church=union([nave,...additions,tower,towerCap,lantern,lanternCap,spire,portalHood])
  .subtract(union([...details,...gallery]));
const parts=church.decompose();
if(church.status()!=='NoError'||parts.length!==1||church.genus()!==3) {
  throw new Error(JSON.stringify({g:church.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(church,base);
if(steep.length) throw new Error(JSON.stringify(steep));
await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'O.L.V. Visitatiekerk (Oosterblokker)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-15.1,-.8],[-15.7,1.9],[-14.3,4.8],[-12,8.3],[-8,7.9],[-4,7.7],[0,7.5],
      [4,7.4],[8,7.2],[12,7],[15.9,5.6],[16.8,2.8],[16.8,-.4],[16,-3.9],[-2,-8.6],[-8,-8.2],[-12,-7.6]],
    replacesBuildings:['NL.IMBAG.Pand.0498100000011375'],
    description:'Neoclassicistische zaalkerk van Theo Molkenboer met driezijdig koor, houten open lantaarn boven de straatgevel en ranke leien spits.',
    realWorld:{construction:'1845–1846',groundNapM:groundNap,naveRidgeNapM:11.78,
      spireTopNapM:21.29,bagFootprintM2:358.92},
    sources:[
      'https://www.rkmatteus.nl/oosterblokker/',
      'https://commons.wikimedia.org/wiki/Category:Maria_Visitatie_(Oosterblokker)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0498100000011375',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
