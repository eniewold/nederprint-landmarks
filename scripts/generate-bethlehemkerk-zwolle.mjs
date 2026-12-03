// Bethlehemkerk in Zwolle. De twee evenwijdige kappen, het driezijdige
// noordkoor en de rechte zuidbeuk met trapkoker volgen BAG en AHN.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='bethlehemkerk-zwolle';
const origin=[203018,502840];
const angle=-24.25*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=3.23;
const base=-.66;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const d=Math.hypot(a,b,1);
    return solid.trimByPlane([a/d,b/d,-1/d],-z(c)/d);
  },prism(outline,base,40));
}
const northRoof=[[-.009,1.597,19.061],[.009,-1.506,30.971]];
const northNave=roofed([
  [-22.09,1.54],[-21.74,1.86],[-21.70,2.38],[-21.38,2.63],[-21.57,4.16],
  [-21.98,4.40],[-22.03,4.92],[-22.42,5.15],[-22.70,8.26],[-15,8.30],
  [-10.98,8.37],[-2.00,8.32],[17.78,8.25],[18.22,8.24],[18.67,-.62],
  [13.95,-.62],[13.88,-1.11],[-21.98,-1.11],
],northRoof);
const choirOutline=[
  [17.12,-.60],[18.68,-.62],[19.52,-.26],[21.38,1.72],[21.71,2.69],
  [21.67,5.12],[21.18,6.09],[19.35,7.81],[18.25,8.24],[17.09,8.24],
];
const choir=roofed(choirOutline,[
  ...northRoof,[-1.112,-1.482,51.201],[-1.044,1.331,38.331],[-1.752,-.261,57.263],
]);
const southNave=roofed([
  [-21.18,-10.51],[-20.99,-9.66],[-15.64,-9.37],[-10.38,-9.35],
  [-4.34,-9.41],[6.02,-9.44],[10.99,-9.57],[12.10,-9.72],[13.46,-10.12],
  [13.45,-1.08],[-21.92,-1.11],
],[[-.016,1.512,31.498],[.012,-1.620,15.819],[-1.529,-.014,38.315]]);
const valleyRoof=roofed([
  [-21.89,-1.77],[13.86,-1.77],[13.85,-.35],[-21.95,-.35],
],[[.003,-.05,18.43]]);
const valleyCrossing=roofed([
  [-11.64,-1.07],[-8.37,-3.04],[-8.40,-.44],[-10.71,-.49],
],[[1.027,.043,29.399],[0,0,20.69]]);
const stairOutline=rect(11.98,-10.75,13.46,-8.92);
const stairTower=roofed(stairOutline,[[0,1.58,32.10],[-.40,0,22.17],[0,0,17.64]]);

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
const shift=(at,offset)=>(u,d)=>at(u+offset,d);
function edgeAt(p,q,t=.5) {
  const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);
  return face(p[0]+t*dx,p[1]+t*dy,dy/l,-dx/l);
}
const south=x=>face(x,x<-15.64?-9.37+(.05*(x+15.64)):-9.40-.0028*(x+4.3),-.0028,-1);
const north=x=>face(x,8.27,0,1);
const frontNorth=face(-21.61,3.35,-.992,-.126);
const frontSouth=face(-21.54,-5.30,-.996,-.085);

function pier(at,width,reach,top) {
  const row=(d,h,w)=>ring3([at(-w/2,-.25),at(w/2,-.25),at(w/2,d),at(-w/2,d)],z(h));
  return hull([...row(reach,groundNap+base,width),...row(reach,top-1.22,width),
    ...row(reach*.74,top-.69,width*.92),...row(.04,top,width*.85)]);
}
function band(at,width,height,projection) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.19,height-.45),...row(projection,height),
    ...row(projection,height+.09),...row(-.19,height+.23)]);
}
const piers=[
  ...[-15.11,-9.90,-4.81,1.01,6.51,11.51].map(x=>pier(south(x),.96,1.36,17.17)),
  ...[.52,7.03,13.38].map(x=>pier(north(x),.95,1.40,18.32)),
  pier(face(-20.79,-9.60,0,-1),.94,1.21,17.23),
  pier(face(19.15,-.72,.60,-.80),.93,1.12,16.58),
  pier(face(21.54,2.24,.91,-.41),1.08,1.46,17.30),
  pier(face(21.61,5.58,.98,.20),1.07,1.29,17.39),
  pier(face(19.34,7.82,.70,.72),1.05,1.20,17.10),
];
const plinths=[
  band(south(-4.38),31.88,6.83,.21),band(north(8.38),19.15,6.88,.18),
];
for(const i of [3,4,5,6]) {
  const a=choirOutline[i],b=choirOutline[i+1];
  plinths.push(band(edgeAt(a,b),Math.hypot(b[0]-a[0],b[1]-a[1])+.11,6.86,.19));
}
const gableShoulders=[
  prism(rect(-21.48,-9.66,-20.71,-8.72),base,z(17.25)),
  prism(rect(-22.51,6.95,-21.96,7.85),base,z(19.11)),
  hull([...ring3(rect(-21.42,3.28,-21.02,4.28),z(22.84)),[-21.45,3.80,z(25.40)],[-21.09,3.82,z(25.36)]]),
];
const dormer=roofed(rect(3.28,-8.47,4.61,-6.84),[
  [1.32,0,15.53],[-1.32,0,25.89],[0,.91,27.75],
]);

function opening(at,width,sill,shoulder,crown,depth,type='pointed') {
  const rise=crown-shoulder;
  const cap=type==='rounded'?Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [width/2*Math.cos(a),shoulder+rise*Math.sin(a)];
  }):[[width/2,shoulder],[.34*width,shoulder+.44*rise],[.15*width,shoulder+.76*rise],
    [0,crown],[-.15*width,shoulder+.76*rise],[-.34*width,shoulder+.44*rise],[-width/2,shoulder]];
  const outline=[[-width/2,sill],[width/2,sill],...cap];
  const ramp=(depth+.36)*.63;
  const row=(d,drop)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?drop:0))]);
  return hull([...row(-depth,-ramp),...row(.36,ramp)]);
}
const holes=[
  opening(frontNorth,4.81,4.13,15.51,20.29,.34),
  opening(frontNorth,3.73,8.61,15.02,19.54,.80),
  opening(frontNorth,2.38,3.38,6.31,7.66,.85),
  opening(frontNorth,.73,21.10,22.17,22.35,.38,'rounded'),
  opening(frontSouth,3.21,7.51,14.18,17.52,.68),
  opening(frontSouth,.74,19.88,20.69,20.89,.36,'rounded'),
  opening(south(-17.88),2.18,3.35,5.25,6.74,.81),
  opening(south(8.71),1.58,3.37,5.07,6.04,.59),
  opening(north(3.64),2.57,10.06,15.34,17.13,.37),
  opening(north(9.92),2.29,10.15,15.12,16.89,.40),
  opening(north(15.83),2.34,10.25,15.12,16.90,.41),
  opening(face(13.45,-9.82,1,0),.74,11.26,12.76,12.93,.36,'rounded'),
];
for(const [x,w,sill] of [
  [-17.89,2.65,7.25],[-12.56,2.56,7.57],[-7.32,2.53,7.53],
  [-1.97,2.72,7.55],[3.82,2.70,7.52],[8.93,2.54,7.51],
]) holes.push(opening(south(x),w,sill,13.69,16.58,.68));
for(const [i,t,w] of [[2,.52,1.70],[4,.49,2.01],[6,.49,1.85]]) {
  const at=edgeAt(choirOutline[i],choirOutline[i+1],t);
  holes.push(opening(at,w,7.18,14.98,17.43,.34));
}
holes.push(opening(edgeAt(choirOutline[6],choirOutline[7],.52),1.52,3.42,5.13,5.94,.76,'rounded'));
const church=union([
  northNave,southNave,choir,valleyRoof,valleyCrossing,stairTower,dormer,
  ...piers,...gableShoulders,...plinths,
]).subtract(union(holes));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Bethlehemkerk (Zwolle)',origin,xAxis,groundOffsetMetres:-.05,groundHeight:45.90,
    groundSamplePoints:[[-24.32,3.48],[-25.08,7.80],[-2.21,12.18],[2.35,12.18],[4.14,11.92],
      [8.48,12.13],[10.52,11.66],[14.70,12.02],[17.59,11.18],[21.48,10.68],[24.37,8.57],
      [25.81,4.25],[25.23,1.26],[22.82,-1.68],[19.65,-4.67],[16.40,-3.02],[15.86,-7.01],
      [15.86,-11.57],[13.05,-13.31],[8.58,-13.22],[4.03,-13.23],[-.46,-13.17],[-2.33,-13.17],
      [-6.88,-13.17],[-11.39,-13.13],[-15.94,-13.32],[-17.91,-12.99],[-22.40,-13.29],
      [-23.63,-9.93],[-23.99,-5.39],[-24.34,-.85]],
    replacesBuildings:['NL.IMBAG.Pand.0193100000005312'],
  },
  title:'Bethlehemkerk in Zwolle',
});
