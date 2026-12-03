// Witte Kerk in Sint Pancras, kruiskerk met vieringtoren uit 1605.
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='witte-kerk-sint-pancras';
const origin=[114373,519970];
const angle=-13.25*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.138;
const base=-.54;
const z=nap=>nap-groundNap;
const outline=[
  [-5.88,7.24],[-5.90,2.38],[-9.89,2.36],[-9.86,-5.99],[-5.99,-5.97],
  [-6.04,-11.08],[2.50,-11.08],[2.54,-8.56],[3.96,-8.23],[5.11,-7.07],
  [5.08,-6.07],[9.36,-6.03],[11.74,-3.79],[11.88,-3.26],[12.25,.25],
  [11.69,.06],[9.27,2.39],[5.14,2.47],[5.14,3.30],[4.00,4.45],
  [2.52,4.78],[2.54,7.22],
];
const footprint=prism(outline,base,z(25));
function roof([x0,y0,x1,y1],planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-z(c)/len);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,z(25))));
}
const westNave=roof([-9.96,-6.01,-1.69,2.39],[
  [-.004,-1.416,10.22],[-.003,1.447,15.602],
]);
const choir=roof([-2.03,-6.07,12.36,2.52],[
  [-.001,-1.383,10.209],[-.008,1.392,15.561],
  [-1.345,.026,22.71],[-.667,1.12,19.595],[-.944,-.943,17.969],
]);
const arms=roof([-6.08,-11.15,2.61,7.35],[
  [-1.408,-.019,10.209],[1.401,-.048,15.106],
]);
const porches=[
  roof([2.35,-8.65,5.25,-5.06],[[-.06,.782,11.38],[.67,.019,3.71],[-.68,-.021,9.37]]),
  roof([2.35,1.66,5.25,4.88],[[-.04,-.833,8.94],[.633,.04,4.61],[-.68,-.012,9.35]]),
];
function pier(x,y,nx,ny,w,d,top) {
  const edge=(u,r)=>[x-ny*u+nx*r,y+nx*u+ny*r];
  const section=(b,h)=>[
    [...edge(-w/2,-.33),z(h)],[...edge(w/2,-.33),z(h)],
    [...edge(-w/2,b),z(h)],[...edge(w/2,b),z(h)],
  ];
  return hull([...section(d,groundNap+base),...section(d,4.62),...section(.15,top)]);
}
const piers=[
  pier(-9.45,-6.02,0,-1,.69,.63,6.20),pier(-9.45,2.34,0,1,.71,.64,6.13),
  pier(-5.96,-10.78,-1,0,.68,.57,6.60),pier(2.44,-10.70,1,0,.70,.65,6.60),
  pier(-5.88,6.91,-1,0,.70,.62,6.28),pier(2.50,6.94,1,0,.72,.68,6.36),
  pier(6.32,-6.04,0,-1,.69,.65,5.97),pier(6.19,2.45,0,1,.68,.65,5.92),
  pier(9.49,-5.92,.52,-.85,.70,.59,6.14),pier(11.82,-3.32,.93,-.33,.68,.61,6.08),
  pier(11.84,.17,.89,.45,.69,.58,6.07),pier(9.42,2.32,.46,.88,.68,.56,6.05),
];
const tx=-1.87,ty=-1.94;
function ring(radius,h,segments,phase=0) {
  return ring3(Array.from({length:segments},(_,i)=>{
    const a=phase+i*2*Math.PI/segments;
    return [tx+radius*Math.cos(a),ty+radius*Math.sin(a)];
  }),z(h));
}
const r=(radius,h)=>ring(radius,h,8,Math.PI/8);
const baseLantern=hull([...r(.96,11.79),...r(1.02,13.16),...r(1.36,13.85)]);
const baseCornice=hull([...r(1.26,13.58),...r(1.47,13.90),...r(1.45,14.07)]);
const lantern=hull([...r(1.25,13.88),...r(1.09,15.62)]);
const openworkCrown=union([
  hull([...r(1.07,15.40),...r(1.20,15.72),...r(1.10,16.01)]),
  hull([...r(1.09,15.93),...r(.81,16.53),...r(.51,16.91)]),
]);
const spire=hull([...r(.56,16.66),...r(.40,17.88),[tx+.08,ty-.28,z(20.13)]]);
function fromFace(x,y,nx,ny) {return (u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];}
function recess(at,w,sill,shoulder,head,depth) {
  const x=w/2;
  const outline=[[-x,sill],[x,sill],[x,shoulder],[.73*x,head-.35*(head-shoulder)],
    [0,head],[-.73*x,head-.35*(head-shoulder)],[-x,shoulder]];
  const section=(d,drop)=>outline.map(([u,h],i)=>[...at(u,d),z(h-(i>=2?drop:0))]);
  return hull([...section(.57,-.62),...section(-depth,depth+.13)]);
}
const dials=[[1,0],[0,1],[-1,0],[0,-1]].map(([nx,ny])=>{
  const face=fromFace(tx+.91*nx,ty+.91*ny,nx,ny);
  const profile=(distance,radius,height)=>Array.from({length:12},(_,i)=>{
    const a=i*Math.PI/6;
    return [...face(radius*Math.cos(a),distance),z(height+radius*Math.sin(a))];
  });
  return hull([...profile(-.22,.58,16.05),...profile(.17,.55,16.52)]);
});
const details=[
  recess(fromFace(-9.88,-1.90,-1,0),2.35,4.01,8.60,11.22,.42),
  recess(fromFace(-1.85,-11.08,0,-1),3.32,3.44,8.44,11.39,.45),
  recess(fromFace(-1.82,7.23,0,1),3.02,3.37,8.27,11.12,.44),
  recess(fromFace(-4.42,-11.07,0,-1),.93,1.18,2.31,2.81,.28),
  recess(fromFace(.60,-11.07,0,-1),.91,1.17,2.31,2.79,.28),
  recess(fromFace(3.83,-8.24,.42,-.91),.98,1.09,3.11,3.49,.34),
  recess(fromFace(3.79,4.48,.46,.89),.96,1.08,2.96,3.45,.35),
];
for(const [x,y,nx,ny,w] of [
  [-7.63,-6.0,0,-1,1.32],[-7.60,2.37,0,1,1.28],[7.85,-6.03,0,-1,1.52],
  [7.84,2.44,0,1,1.59],[10.61,-4.88,.62,-.79,1.44],[12.03,-1.48,1,0,1.34],[10.62,1.13,.64,.77,1.44],
]) {
  details.push(recess(fromFace(x,y,nx,ny),w,2.55,5.23,6.38,.36));
}
for(let i=0;i<8;i++){
  const a=i*Math.PI/4,nx=Math.cos(a),ny=Math.sin(a);
  const aFace=fromFace(tx+1.10*nx,ty+1.10*ny,nx,ny);
  details.push(recess(aFace,.66,14.28,14.66,15.02,.29));
}
const church=union([westNave,choir,arms,...porches,...piers,baseLantern,baseCornice,lantern,openworkCrown,spire,...dials])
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
    name:'Witte Kerk (Sint Pancras)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-10.87,-5.75],[-10.91,-2],[-10.8,1.41],[-7.54,3.5],[-6.72,6.81],[-5.33,8.87],
      [1.73,8.83],[3.53,7.03],[6.05,3.56],[9.31,3.56],[12.82,1.11],[13.17,-2.87],[11.84,-5.14],
      [8.52,-7.10],[5.58,-8.42],[3.16,-11.7],[-2.2,-12.1],[-6.52,-12.0],[-7.05,-8.64],[-8.37,-6.71]],
    replacesBuildings:['NL.IMBAG.Pand.0416100000212961'],
    description:'Gotische kruiskerk rond 1500 met veelhoekig koor, twee kleine portalen en een getrapte vieringruiter met achtkantige galmverdieping.',
    realWorld:{construction:'rond 1500, vieringtoren 1605, spits vernieuwd in 1907',nationalMonument:33664,
      groundNapM:groundNap,naveRidgeNapM:12.96,spireTopNapM:20.13,bagFootprintM2:278.39},
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/33664',
      'https://www.pgsp.nl/kerkgebouwen.html',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Sint_Pancras)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0416100000212961',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
