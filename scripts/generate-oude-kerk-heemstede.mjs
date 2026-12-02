// Oude Kerk, Heemstede. De noordbeuk uit 1652 staat dwars op het schip.
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'oude-kerk-heemstede';
const origin = [103021,484186];
const angle = 2.5 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.25;
const base = -.54;
const z = nap => nap-groundNap;
const outline = [
  [-5.53,-10.54],[3.84,-10.54],[3.84,-5.24],[7.57,-5.24],[7.57,-6.21],[8.58,-6.20],
  [8.59,-7.27],[11.43,-7.27],[11.42,-6.06],[12.25,-6.06],[12.25,-5.18],[15.82,-3.32],
  [16.42,-3.63],[16.42,-2.93],[15.60,-2.51],[15.59,1.48],[16.25,1.83],[16.00,2.30],
  [15.33,1.95],[11.62,3.59],[11.61,4.52],[11.15,4.52],[11.14,3.73],[7.77,3.73],
  [7.77,4.53],[7.09,4.53],[7.09,3.68],[3.64,3.68],[3.63,7.92],[4.48,7.92],
  [4.48,8.60],[3.57,8.60],[1.47,12.62],[2.27,13.51],[1.67,13.81],[.92,12.98],
  [-3.46,12.97],[-4.03,14.07],[-4.67,13.73],[-4.06,12.56],[-6.01,8.74],[-6.73,8.74],
  [-6.73,7.91],[-5.55,7.91],[-5.55,3.70],[-8.53,3.70],[-8.53,4.46],[-9.17,4.46],
  [-9.17,3.74],[-13.53,3.74],[-13.53,4.54],[-14.08,4.54],[-14.08,3.68],[-15.13,3.68],
  [-15.12,-5.50],[-14.71,-5.50],[-14.71,-7.59],[-10.24,-7.58],[-10.24,-5.36],
  [-9.01,-5.36],[-9.01,-6.22],[-8.18,-6.22],[-8.19,-5.30],[-5.54,-5.29],
];
const footprint=prism(outline,base,z(36));
function roof(bounds,planes) {
  const [x0,y0,x1,y1]=bounds;
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-z(c)/len);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,z(36))));
}
const west = roof([-15.23,-6.32,.19,4.61],[
  [-.012,1.526,16.047],[-.017,-1.517,14.021],
]);
const east = roof([-.29,-6.16,12.13,4.62],[
  [-.012,1.526,16.047],[.010,-1.507,13.979],
]);
const choir = roof([10.71,-5.69,16.57,4.62],[
  [-.012,1.526,16.047],[.010,-1.507,13.979],[-.871,1.48,26.02],
  [-.739,-1.562,22.566],[-1.763,.004,35.699],
]);
const north = roof([-6.80,-.07,4.55,14.18],[
  [1.44,-.020,16.259],[-1.52,.006,14.00],
  [1.392,-.674,21.748],[-1.52,-.523,18.232],[.028,-1.508,28.118],
]);
const wings = [
  roof([-5.61,-10.70,3.90,-5.20],[[-.002,-.882,-.687],[-.006,.879,13.714],[-.926,-.026,7.899],[.849,-.011,9.352]]),
  roof([-14.82,-7.70,-10.19,-5.25],[[-.008,1.142,14.379]]),
  roof([7.47,-7.36,12.34,-5.17],[[-.011,-.021,3.961]]),
];

const cx=-1.05, cy=-.69;
function oct(radius) {
  return Array.from({length:8},(_,i)=>{
    const a=Math.PI/8+i*Math.PI/4;
    return [cx+radius*Math.cos(a),cy+radius*Math.sin(a)];
  });
}
const rim=(r,h)=>ring3(oct(r),z(h));
const clockBase=hull([...rim(1.33,13.1),...rim(1.59,17.90),...rim(1.86,18.28),...rim(1.88,19.86)]);
const clockMoulding=hull([...rim(1.60,17.58),...rim(1.96,18.10),...rim(1.90,18.43)]);
const bellDeck=hull([...rim(1.76,19.22),...rim(2.04,19.69),...rim(1.97,20.01)]);
const bellFrame=prism(oct(1.92),z(19.52),z(22.18));
const bellCover=hull([...rim(1.91,21.72),...rim(2.23,22.24),...rim(2.19,22.57),...rim(1.10,23.04)]);
const upperFrame=prism(oct(1.11),z(22.89),z(24.47));
const upperCap=hull([...rim(1.10,24.22),...rim(1.27,24.48),...rim(1.24,24.62),
  ...rim(.61,25.25),[cx,cy,z(25.71)]]);

function niche(width,sill,head,rise,depth,project,distance=.65) {
  const w=width/2;
  const outline=[[-w,sill],[w,sill],[w,head-rise],[.61*w,head-.39*rise],[0,head],
    [-.61*w,head-.39*rise],[-w,head-rise]];
  const ring=(d,drop)=>outline.map(([u,lev],i)=>[...project(u,d),z(lev-(i>=2?drop:0))]);
  return hull([...ring(distance,-distance-.20),...ring(-depth,depth+.23)]);
}
const side=(x,y,nx,ny)=>(u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];
const lancets=[
  ...[-7.05,6.45].map(x=>niche(1.48,3.15,6.93,1.10,.42,side(x,-5.31,0,-1),.25)),
  niche(.94,3.35,6.98,1.08,.40,side(-9.57,-5.36,0,-1),.25),
  ...[-11.30,5.51,9.28].map(x=>niche(1.54,3.04,7.50,1.26,.39,side(x,3.69,0,1))),
  niche(1.56,2.99,7.09,1.37,.37,side(13.51,2.74,.44,.898)),
  niche(1.49,3.01,7.11,1.34,.38,side(13.83,-4.30,.46,-.89)),
  niche(1.55,2.98,7.59,1.34,.40,side(-1.28,12.97,0,1)),
  niche(1.35,3.08,7.51,1.30,.38,side(-4.77,10.66,-.88,.47)),
  niche(1.51,3.03,7.48,1.26,.41,side(2.51,10.65,.88,.47)),
  niche(1.43,1.40,4.64,.77,.41,side(-15.13,-1.60,-1,0)),
];

function passage(axis) {
  const profile=[[-.59,20.13],[.59,20.13],[.59,20.78],[0,21.73],[-.59,20.78]];
  const section=d=>profile.map(([u,h])=>axis==='x'?[cx+d,cy+u,z(h)]:[cx+u,cy+d,z(h)]);
  return hull([...section(-2.20),...section(2.20)]);
}
const clockNiches = [0,Math.PI/2,Math.PI,3*Math.PI/2].map(a=>{
  const nx=Math.cos(a),ny=Math.sin(a);
  const face=side(cx+1.73*nx,cy+1.73*ny,nx,ny);
  const round=(d,drop)=>Array.from({length:16},(_,i)=>{
    const theta=i*Math.PI/8;
    return [...face(.50*Math.cos(theta),d),z(18.89+.52*Math.sin(theta)-drop*Math.max(0,Math.sin(theta)))];
  });
  return hull([...round(.48,-.58),...round(-.18,.28)]);
});
const niches=[
  ...[Math.PI/4,3*Math.PI/4,5*Math.PI/4,7*Math.PI/4].map(a=>{
    const nx=Math.cos(a),ny=Math.sin(a);
    return niche(.82,20.10,21.66,.47,.36,side(cx+1.79*nx,cy+1.79*ny,nx,ny));
  }),
  ...[0,Math.PI/2,Math.PI,3*Math.PI/2].map(a=>{
    const nx=Math.cos(a),ny=Math.sin(a);
    return niche(.65,23.23,24.25,.36,.25,side(cx+1.03*nx,cy+1.03*ny,nx,ny));
  }),
];
const church=union([
  prism(outline,base,z(3.88)),west,east,choir,north,...wings,clockBase,clockMoulding,bellDeck,
  bellFrame,bellCover,upperFrame,upperCap,
]).subtract(union([...lancets,passage('x'),passage('y'),...niches,...clockNiches]));
const parts=church.decompose();
if (church.status()!=='NoError'||parts.length!==1||church.genus()!==3) {
  throw new Error(JSON.stringify({g:church.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(church,base);
if (steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug, base, nodes:[['building:kerk',church]],
  catalog:{
    name:'Oude Kerk (Heemstede)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-17,-3],[-17,2],[-13,5],[-10,5],[-7,6],[-8,10],[-5,15],[-1,15],
      [3,14],[6,9],[5,6],[9,5.4],[13,4.6],[17,1],[17,-3],[13,-7],[6,-8],[4,-12],
      [-3,-12],[-7,-9],[-12,-9]],
    replacesBuildings:['NL.IMBAG.Pand.0397100000006913'],
    description:'Oude Kerk aan het Wilhelminaplein, met een driezijdig gesloten koor, een noordelijke zijbeuk en een open achtkante houten lantaarn.',
    realWorld:{construction:'1623–1625; zijbeuk 1652; toren 1759',groundNapM:groundNap,naveRidgeNapM:15.32,lanternTopNapM:25.71,bagFootprintM2:420.21},
    sources:[
      'https://hvhb.nl/cpt_erfgoed/oude-kerk/',
      'https://www.openmonumentendag.nl/monument/oude-kerk-6/',
      'https://www.kerkpleinheemstede.nl/uitvaarten/trouwdiensten/',
      'https://www.nederland-in-beeld.nl/Zeeland/Heemstede.html',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0397100000006913',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
