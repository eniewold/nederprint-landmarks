// Willibrordkerk op de heuvel in Nederhorst den Berg. Maten in meters.
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='willibrordkerk-nederhorst-den-berg';
const origin=[131532,475109];
const angle=5.69*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=5.48;
const base=-1.24;
const z=nap=>nap-groundNap;
const outline=[
  [7.03,.62],[7.12,4.47],[-14.30,4.34],[-14.55,-5.87],
  [-10.36,-5.95],[-10.39,-7.84],[-5.38,-7.93],[-5.44,-11.59],
  [-1.50,-11.67],[-1.43,-7.82],[3.77,-7.91],[3.77,-7.27],
  [9.78,-7.14],[11.52,-6.42],[13.10,-4.59],[13.32,-4.06],
  [13.12,-2.22],[11.74,-.35],[9.58,.57],
];
const envelope=prism(outline,base,z(25));
function roof([x0,y0,x1,y1],planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-z(c)/len);
  },envelope.intersect(box(x0,y0,base-.12,x1,y1,z(25))));
}
const mainRoof=[
  [.024,-1.382,14.538],[-.043,1.437,24.023],
  [-1.450,-.121,32.316],[-.961,-1.040,24.812],[-.97,1.04,31.60],
];
const naveAndChoir=roof([-14.7,-8.07,13.50,1.85],mainRoof);
const northAisle=roof([-14.51,-1.53,7.17,4.55],[[.005,-.038,12.236]]);
const porch=roof([-5.49,-11.76,-1.34,-7.76],[
  [-1.424,-.056,6.749],[1.457,-.005,17.326],
]);
const tx=-12.12,ty=-3.22;
const towerCorners=[
  [-14.55,-5.91],[-9.65,-5.96],[-9.64,-.60],[-14.39,-.61],
];
const tower=prism(towerCorners,base,z(22.40));
function ring(radius,h,segments,phase=0) {
  return ring3(Array.from({length:segments},(_,i)=>{
    const a=phase+i*2*Math.PI/segments;
    return [tx+radius*Math.cos(a),ty+radius*Math.sin(a)];
  }),z(h));
}
const spireSkirt=hull([
  ...ring(3.13,22.26,4,Math.PI/4),...ring(1.47,24.64,8,Math.PI/8),
]);
const spire=hull([
  ...ring(1.48,24.53,8,Math.PI/8),...ring(.86,29.03,8,Math.PI/8),
  [tx+.37,ty+.08,z(36.15)],
]);
function normalFace(x,y,nx,ny) {return (u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];}
function recess(at,w,sill,shoulder,head,depth) {
  const x=w/2;
  const profile=[[-x,sill],[x,sill],[x,shoulder],[.73*x,head-.35*(head-shoulder)],
    [0,head],[-.73*x,head-.35*(head-shoulder)],[-x,shoulder]];
  const section=(d,drop)=>profile.map(([u,h],i)=>[...at(u,d),z(h-(i>=2?drop:0))]);
  return hull([...section(.72,-.76),...section(-depth,depth+.13)]);
}
const churchDetails=[
  ...[-12,-8.10,-4.43,-.35,3.54].map(x=>recess(normalFace(x,4.41,0,1),1.69,7.8,10.43,11.86,.42)),
  recess(normalFace(-7.23,-7.90,0,-1),1.30,8.35,11.35,12.32,.37),
  recess(normalFace(.62,-7.86,0,-1),1.68,8.13,11.67,12.56,.40),
  recess(normalFace(4.79,-7.29,0,-1),1.70,8.04,11.37,12.20,.41),
  recess(normalFace(7.85,-7.24,0,-1),1.62,8.07,11.42,12.28,.42),
  recess(normalFace(-3.46,-11.62,0,-1),1.49,5.48,8.52,9.33,.55),
  recess(normalFace(-4.42,4.39,0,1),1.32,5.62,7.72,8.23,.54),
];
const choirCorners=[
  [9.50,-7.23,0,-1],[11.55,-6.40,.49,-.87],[13.22,-4.36,.91,-.41],
  [13.18,-2.05,.95,.31],[11.78,-.34,.51,.86],[9.53,.61,0,1],
];
const buttresses=choirCorners.map(([x,y,nx,ny],i)=>{
  const at=normalFace(x,y,nx,ny);
  return hull([[-.31,-.27,groundNap+base],[.31,-.27,groundNap+base],[-.31,.68,groundNap+base],
    [.31,.68,groundNap+base],[-.28,-.20,13.55-i*.06],[.28,-.20,13.55-i*.06],
    [-.28,.20,11.79],[.28,.20,11.79]].map(([u,d,h])=>[...at(u,d),z(h)]));
});
for(const [x,y,nx,ny] of [
  [10.51,-6.84,.39,-.92],[12.33,-5.53,.79,-.61],[13.20,-3.18,1,0],
  [12.41,-1.24,.80,.60],[10.61,.12,.42,.91],
]) {
  churchDetails.push(recess(normalFace(x,y,nx,ny),1.19,7.96,11.62,12.86,.33));
}
for(const [x,y,nx,ny] of [
  [-9.64,ty,1,0],[tx,-.60,0,1],[-14.47,ty,-1,0],[tx,-5.94,0,-1],
]) {
  const at=normalFace(x,y,nx,ny);
  for(const u of [-.61,.61]) {
    const [ux,uy]=at(u,0);
    churchDetails.push(recess(normalFace(ux,uy,nx,ny),.93,19.65,20.80,21.32,.58));
  }
}
churchDetails.push(recess(normalFace(-14.51,ty,-1,0),1.12,7.37,8.77,9.65,.43));
const church=union([naveAndChoir,northAisle,porch,tower,spireSkirt,spire,...buttresses])
  .subtract(union(churchDetails));
const parts=church.decompose();
if(church.status()!=='NoError'||parts.length!==1) {
  throw new Error(JSON.stringify({g:church.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(church,base);
if(steep.length) throw new Error(JSON.stringify(steep));
await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Willibrordkerk (Nederhorst den Berg)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-15.3,-4.5],[-15.5,.4],[-14.2,5.3],[-10,5.4],[-6,5.5],[1,5.6],
      [6,5.4],[8.6,2.4],[12,1.2],[14.5,-2.2],[14.6,-4.7],[12.7,-7.1],[9.6,-8.3],[6,-8.5],
      [1,-8.4],[-.8,-11.7],[-4,-12.5],[-6.3,-11.2],[-8,-8.7],[-12,-6.9]],
    replacesBuildings:['NL.IMBAG.Pand.1696100000016309'],
    description:'Tufstenen romaanse westtoren met leien spits, schip met brede noordbeuk, portaal en gotisch veelhoekig koor op de natuurlijke kerkheuvel.',
    realWorld:{construction:'12de, 14de en 16de eeuw',nationalMonument:30298,groundNapM:groundNap,naveRidgeNapM:19.27,
      spireTopNapM:36.15,bagFootprintM2:311.93},
    sources:[
      'https://kennis.cultureelerfgoed.nl/index.php/Monumenten/30298',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Nederhorst_den_Berg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1696100000016309',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
