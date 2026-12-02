// Sint-Nicolaaskerk: kruiskerk met lage kapellen, twee spitsen en een aangebouwde verbinding.
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='sint-nicolaaskerk-lutjebroek';
const origin=[142661,523406];
const angle=6.3336*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.955;
const base=-.53;
const z=nap=>nap-groundNap;
const outline=[
  [17.56,11.81],[9.66,11.81],[9.66,13.24],[5.43,13.24],[5.43,16.08],[-2.06,16.08],
  [-2.06,14.48],[-6.57,14.48],[-6.58,12.95],[-10.86,12.96],[-10.86,12.10],[-13.91,12.11],
  [-14.98,11.46],[-14.98,10.46],[-16.19,10.46],[-16.19,9.35],[-18.94,9.35],
  [-18.94,7.74],[-20.93,7.74],[-20.93,-5.44],[-18.93,-5.42],[-18.91,-6.77],
  [-14.85,-6.72],[-14.81,-9.70],[-10.40,-9.65],[-9.97,-13.52],[-5.74,-13.47],
  [-5.73,-12.41],[-1.63,-12.41],[-1.63,-14.08],[14.77,-14.08],[14.78,-11.95],
  [18.92,-11.95],[18.92,-.07],[17.56,-.07],
];
const footprint=prism(outline,base,z(30));

function roof([x0,y0,x1,y1],planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-z(c)/len);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,z(30))));
}
const longitudinal=[[0,1.666,14.21],[.011,-1.717,18.305]];
const nave=roof([-19.17,-5.02,13.08,6.28],longitudinal);
const choir=roof([12.83,-3.47,18.99,5.62],[
  ...longitudinal,[-1.23,.99,33.05],[-1.50,-.86,39.86],
]);
const transept=roof([-3.10,-14.15,7.05,16.15],[
  [1.759,0,12.70],[-1.754,0,19.58],[0,2.07,39.46],[0,-2.07,44.47],
]);
const crossingSupports=[
  [[-6.15,2.1,2.04,9.7],[1.243,-1.29,23.76],[1.63,1.55,11.38]],
  [[2.10,2.10,10.06,9.57],[-1.394,-1.372,30.15],[-1.683,1.57,17.64]],
  [[-6.12,-6.87,2.22,.96],[1.385,1.375,21.47],[1.586,-1.512,14.90]],
  [[2.12,-7.20,9.90,1.07],[-1.448,1.379,27.27],[-1.629,-1.576,21.35]],
].map(([bounds,...planes])=>roof(bounds,planes));
const longAisle=roof([-18.98,5.00,-8.13,11.20],[[.034,-1.642,20.886]]);

function sideChapel(x0,x1,north,reach,ridge) {
  const edge = north ? [0,-1.47,9.18+1.47*(reach-1.42)] : [0,1.48,9.18-1.48*(reach+1.42)];
  return roof([x0,north?3.05:reach,x1,north?reach:-2.95],[
    [1.27,0,9.20-1.27*ridge],[-1.27,0,9.20+1.27*ridge],edge,
  ]);
}
const chapels=[
  sideChapel(-19.1,-14.2,false,-6.86,-16.60),
  sideChapel(-14.93,-9.70,false,-9.75,-12.37),
  sideChapel(-10.68,-5.06,false,-13.40,-7.88),
  sideChapel(-5.81,-1.61,false,-12.43,-3.57),
  sideChapel(4.80,10.32,false,-11.80,7.56),
  sideChapel(9.15,15.10,false,-10.51,12.08),
  sideChapel(-11.67,-5.57,true,13.00,-8.13),
  sideChapel(-6.60,-1.21,true,14.56,-3.68),
  sideChapel(4.98,10.13,true,13.30,7.48),
  sideChapel(9.24,15.45,true,11.86,11.96),
];
const porch=roof([-20.98,-.89,-18.80,2.97],[[0,1.70,3.54],[0,-1.71,7.23]]);
const eastAnnex=roof([14.30,5.02,17.60,11.84],[[0,1.038,-1.84],[0,-1.037,13.34]]);
const baseRooms=[
  roof([-20.98,-5.48,-18.80,7.79],[[.019,0,2.749]]),
  roof([7.34,-14.15,14.82,-10.37],[[0,0,2.34]]),
  roof([14.62,-12.03,18.98,-.77],[[0,0,3.39]]),
  roof([14.83,9.44,17.62,11.89],[[0,0,3.48]]),
];

const tx=-13.12,ty=6.88;
const square=(radius,h)=>ring3([[tx-radius,ty-radius],[tx+radius,ty-radius],[tx+radius,ty+radius],[tx-radius,ty+radius]],z(h));
const shaft=hull([...square(3.13,groundNap+base),...square(3.03,12.0),...square(2.98,24.7)]);
const bellTower=hull([...square(2.98,23.3),...square(2.92,35.88)]);
const dressedEdge=hull([...square(2.91,35.34),...square(3.14,35.72),...square(3.12,36.03)]);
const spire=hull([...square(3.09,35.80),...square(1.42,46.6),...square(.52,52.3),[tx,ty-.29,z(54.60)]]);
const rx=1.94,ry=1.27;
function oct(radius,h) {
  return ring3(Array.from({length:8},(_,i)=>{
    const a=(i+.5)*Math.PI/4;
    return [rx+radius*Math.cos(a),ry+radius*Math.sin(a)];
  }),z(h));
}
const ridgeTurret=hull([...oct(1.22,13.85),...oct(1.05,19.55),...oct(1.18,19.83)]);
const ridgeSpire=hull([...oct(1.17,19.77),...oct(.38,24.20),[rx,ry-.08,z(26.29)]]);

function at(x,y,nx,ny) {return (u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];}
function niche(face,width,sill,shoulder,head,depth) {
  const w=width/2;
  const outline=[[-w,sill],[w,sill],[w,shoulder],[.53*w,head-.33*(head-shoulder)],[0,head],
    [-.53*w,head-.33*(head-shoulder)],[-w,shoulder]];
  const section=(d,drop)=>outline.map(([u,h],i)=>[...face(u,d),z(h-(i>=2?drop:0))]);
  return hull([...section(.65,-.70),...section(-depth,depth+.13)]);
}
function roundNiche(face,centre,radius,depth) {
  const ring=(d,drop)=>Array.from({length:16},(_,i)=>{
    const a=i*Math.PI/8;
    return [...face(radius*Math.cos(a),d),z(centre+radius*Math.sin(a)-drop*Math.max(0,Math.sin(a)))];
  });
  return hull([...ring(.55,-.66),...ring(-depth,depth+.13)]);
}
const details=[roundNiche(at(-19.17,1.11,-1,0),10.40,1.65,.45),niche(at(-20.93,1.08,-1,0),1.53,.17,2.64,3.72,.38)];
for(const [nx,ny] of [[1,0],[0,1],[-1,0],[0,-1]]) {
  const face=at(tx+2.9*nx,ty+2.9*ny,nx,ny);
  const pier=at(tx+3.0*nx,ty+3.0*ny,nx,ny);
  for(const u of [-1.34,0,1.34]) {
    details.push(niche((a,b)=>face(a+u,b),.95,25.32,29.88,31.38,.47));
    details.push(niche((a,b)=>pier(a+u,b),.98,10.95,19.44,22.03,.31));
  }
  details.push(roundNiche(face,33.62,1.26,.33));
  details.push(niche(at(rx+.96*nx,ry+.96*ny,nx,ny),.79,17.66,18.67,19.39,.31));
}
for(const [x,y,nx,ny] of [
  [-12.1,-9.68,0,-1],[-7.72,-13.49,0,-1],[-3.72,-12.40,0,-1],
  [2.05,-14.08,0,-1],[1.69,16.08,0,1],[-3.69,14.48,0,1],
  [-8.04,12.95,0,1],[7.54,13.23,0,1],[12.15,11.81,0,1],
]) {
  const face=at(x,y,nx,ny);
  for(const u of [-.70,.70]) details.push(niche((a,b)=>face(a+u,b),1.03,3.88,6.41,7.34,.33));
}
const body=union([
  prism(outline,base,z(2.18)),nave,choir,transept,...crossingSupports,longAisle,...chapels,
  porch,eastAnnex,...baseRooms,shaft,bellTower,dressedEdge,spire,ridgeTurret,ridgeSpire,
]).subtract(union(details));
const parts=body.decompose();
if(body.status()!=='NoError'||parts.length!==1||body.genus()!==0) {
  throw new Error(JSON.stringify({g:body.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(body,base);
if(steep.length) throw new Error(JSON.stringify(steep));
await writeLandmark({
  slug,base,nodes:[['building:kerk',body]],
  catalog:{
    name:'Sint-Nicolaaskerk (Lutjebroek)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-23,-7],[-23,-2],[-23,4],[-22,9],[-19,11],[-16,12],[-12,14],[-8,16],
      [-4,17],[0,18],[4,18],[8,15],[12,14],[18,13],[20,10],[20,5],[21,0],[21,-7],[20,-13],
      [16,-15],[11,-16],[6,-16],[1,-16],[-4,-15],[-8,-15],[-13,-11],[-17,-9],[-20,-8]],
    replacesBuildings:['NL.IMBAG.Pand.0532100000000307'],
    description:'Neogotische kruiskerk van Pierre Cuypers met een vierkante zijtoren, kleine dakruiter en afzonderlijke kapellen rond de viering.',
    realWorld:{construction:'1876–1877; uitbreiding 1925–1926',nationalMonument:18787,groundNapM:groundNap,
      ridgeNapM:16.25,towerTipNapM:54.60,ridgeTurretNapM:26.29,bagFootprintM2:968.55},
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/18787',
      'https://monumentenregister.cultureelerfgoed.nl/complexen/528854',
      'https://archimon.nl/noordholland/lutjebroeknicolaas.html',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0532100000000307',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
