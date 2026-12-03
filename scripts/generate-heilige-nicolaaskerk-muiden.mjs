// Heilige Nicolaaskerk in Muiden, Waterstaatskerk met twee verschillende torentjes.
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='heilige-nicolaaskerk-muiden';
const origin=[133300,482387];
const angle=-29.6932*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.518;
const base=-.70;
const z=nap=>nap-groundNap;
const outline=[
  [16.77,7.24],[-15.48,7.14],[-15.48,5.03],[-19.14,5.03],[-19.14,-7.26],
  [11.25,-7.28],[11.52,-8.81],[16.88,-8.81],[17.29,-8.39],[17.30,-5.37],
  [18.21,-4.65],[18.22,-4.21],[17.70,-4.21],[17.70,2.33],[18.15,2.33],
  [18.15,2.81],[17.12,3.51],[17.13,6.88],
];
const footprint=prism(outline,base,z(30));

function roof([x0,y0,x1,y1],planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-z(c)/len);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,z(30))));
}
const nave=roof([-19.21,-7.31,7.52,5.14],[
  [.003,-.768,16.715],[-.003,.792,18.689],
]);
const crossing=roof([2.81,-7.33,12.85,5.42],[
  [1.167,.032,9.12],[-1.056,.009,25.30],
]);
const choir=roof([7.98,-6.84,18.26,3.62],[
  [.002,1.261,19.179],[.004,-1.240,16.294],[-1.473,-.004,39.14],
]);
const additions=[
  roof([-15.53,4.96,-9.87,7.21],[[.28,-.01,8.81]]),
  roof([-9.91,4.98,12.18,7.32],[[.003,-.567,8.413]]),
  roof([11.46,3.13,17.74,7.31],[[.036,-.944,11.614],[-.006,1.059,2.715]]),
  roof([11.45,-8.88,17.72,-4.65],[[.008,1.072,14.784]]),
];

const fx=-19.12,fy=-1.24;
function alongFront(depth,profile) {
  return profile.map(([u,h])=>[fx-depth,fy+u,z(h)]);
}
const gableFrame=hull([
  ...alongFront(-.57,[[-6.0,groundNap+base],[6.02,groundNap+base],[-6.0,13.58],[6.02,13.58],[0,18.25]]),
  ...alongFront(.42,[[-6.0,groundNap+base],[6.02,groundNap+base],[-6.0,13.75],[6.02,13.75],[0,19.03]]),
]);
const frontPilasters=[-5.62,5.62].map(u=>box(fx-.40,fy+u-.40,base,fx+.35,fy+u+.40,z(13.71)));
const portalPediment=hull([
  ...alongFront(-.40,[[-2.16,6.50],[2.16,6.50],[0,8.55]]),
  ...alongFront(1.05,[[-2.16,8.04],[2.16,8.04],[0,10.10]]),
]);
const portalPilasters=[-1.54,1.54].map(u=>box(fx-.95,fy+u-.48,base,fx+.21,fy+u+.48,z(8.33)));

const tx=-17.57,ty=-1.25;
function ring(x,y,r,h,segments=8,rotation=Math.PI/8) {
  return ring3(Array.from({length:segments},(_,i)=>{
    const a=rotation+i*2*Math.PI/segments;
    return [x+r*Math.cos(a),y+r*Math.sin(a)];
  }),z(h));
}
const square=(radius,h)=>ring(tx,ty,radius*Math.SQRT2,h,4,Math.PI/4);
const bellLower=hull([...square(1.57,15.9),...square(1.55,19.08),...square(1.39,20.06)]);
const bell=hull([...square(1.43,19.68),...square(1.40,23.08)]);
const cap=hull([...square(1.29,22.83),...square(1.66,23.34),...square(1.60,23.51),...square(.72,24.35)]);
const crown=hull([...square(.70,24.16),...square(.62,25.61),...square(.77,25.93),...square(.39,26.42),
  [tx,ty,z(27.30)]]);
const rx=7.36,ry=-1.28;
const r=(radius,h)=>ring(rx,ry,radius,h);
const rider=hull([...r(.94,15.68),...r(.90,18.24),...r(.89,19.49),...r(1.02,19.71)]);
const riderSpire=hull([...r(.99,19.60),...r(.55,21.04),[rx,ry,z(22.63)]]);
function face(x,y,nx,ny) {return (u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];}
function niche(at,w,sill,shoulder,head,depth) {
  const x=w/2;
  const outline=[[-x,sill],[x,sill],[x,shoulder],[.73*x,head-.35*(head-shoulder)],
    [0,head],[-.73*x,head-.35*(head-shoulder)],[-x,shoulder]];
  const section=(d,drop)=>outline.map(([u,h],i)=>[...at(u,d),z(h-(i>=2?drop:0))]);
  return hull([...section(.57,-.62),...section(-depth,depth+.13)]);
}
function circle(at,h,w,depth) {
  const section=(d,drop)=>Array.from({length:16},(_,i)=>{
    const a=i*Math.PI/8;
    return [...at(w*Math.cos(a),d),z(h+w*Math.sin(a)-drop*Math.max(0,Math.sin(a)))];
  });
  return hull([...section(.59,-.60),...section(-depth,depth+.12)]);
}
const details=[
  niche(face(fx-.42,fy,-1,0),1.80,1.85,5.77,6.55,.47),
  circle(face(fx-.42,fy,-1,0),11.10,.65,.31),
  niche(face(17.70,-1.07,1,0),2.86,5.1,10.65,13.11,.40),
  ...[-13.20,-8.63,-3.84,.93].flatMap(x=>[
    niche(face(x,-7.26,0,-1),1.43,5.55,10.47,11.55,.38),
    niche(face(x,5.04,0,1),1.43,5.59,10.52,11.57,.38),
  ]),
  ...[-4.7,2.55].map(y=>circle(face(17.10,y,1,0),9.19,.67,.29)),
  niche(face(7.43,-7.28,0,-1),2.20,7.56,12.59,14.34,.40),
  niche(face(7.35,5.14,0,1),2.18,7.57,12.60,14.38,.40),
];
for(const [nx,ny] of [[1,0],[0,1],[-1,0],[0,-1]]) {
  details.push(niche(face(rx+.82*nx,ry+.82*ny,nx,ny),.90,18.23,18.80,19.42,.25));
}

const dormers=[];
for(const [x,y,a,b,c] of [[-5.43,-4.72,-.003,.792,18.689],[12.33,-4.32,.002,1.261,19.179],
    [15.01,1.69,.004,-1.240,16.294]]) {
  const h=a*x+b*y+c, side=y>0?1:-1;
  const section=(v,w)=>[[x-.55,v,z(h-.65+w)],[x+.55,v,z(h-.65+w)],
    [x+.55,v,z(h+.29+w)],[x,v,z(h+1.22+w)],[x-.55,v,z(h+.29+w)]];
  dormers.push(hull([...section(y,0),...section(y-1.22*side,.23)]));
}
const bellPassages=['x','y'].map(axis=>{
  const section=d=>[[-.47,20.18],[.47,20.18],[.47,21.56],[0,22.42],[-.47,21.56]]
    .map(([u,h])=>axis==='x'?[tx+d,ty+u,z(h)]:[tx+u,ty+d,z(h)]);
  return hull([...section(-1.73),...section(1.73)]);
});
const church=union([
  prism(outline,base,z(3.42)),nave,crossing,choir,...additions,gableFrame,...frontPilasters,
  portalPediment,...portalPilasters,bellLower,bell,cap,crown,rider,riderSpire,...dormers,
]).subtract(union([...details,...bellPassages]));
const parts=church.decompose();
if(church.status()!=='NoError'||parts.length!==1||church.genus()!==3) {
  throw new Error(JSON.stringify({g:church.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(church,base);
if(steep.length) throw new Error(JSON.stringify(steep));
await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Heilige Nicolaaskerk (Muiden)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-20.5,-5],[-20.5,-1],[-20.5,2],[-16,6],[-14,8],[-9,8],[-5,8],[0,8],[5,8],[9,8],
      [13,8.1],[17.8,7.5],[19.1,4],[19.5,0],[19,-5],[17.3,-9.8],[13,-9.8],[9,-8.5],[4,-8.4],[-3,-8.5],[-10,-8.4],[-17,-8.2]],
    replacesBuildings:['NL.IMBAG.Pand.0424100000004413'],
    description:'Waterstaatskerk aan de Herengracht met Dorisch portaal, houten kloktoren, latere dwarskap en een ranke dakruiter boven de viering.',
    realWorld:{construction:'1822–1825; dwarsschip en koor 1894',nationalMonument:30120,groundNapM:groundNap,naveRidgeNapM:17.69,
      belfryTopNapM:27.30,ridgeTurretNapM:22.63,bagFootprintM2:523.61},
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/30120',
      'https://www.parochievanlevendwater.nl/geschiedenis-muiden-2/',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0115.php',
      'https://www.drieklomp.nl/woningen/herengracht-83-muiden/',
      'https://www.tgooi.info/muiden/nicolaaskerk.php',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0424100000004413',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
