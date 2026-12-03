// Andreaskerk in Steenwijkerwold. Het eenbeukige schip, het smallere
// koor, de consistorie en het houten westtorentje volgen BAG, AHN en
// het bouwhistorisch onderzoek uit 2013.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='protestantse-kerk-steenwijkerwold';
const origin=[200819,535403];
const angle=14.65*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=13.13;
const base=-.65;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const d=Math.hypot(a,b,1);
    return solid.trimByPlane([a/d,b/d,-1/d],-z(c)/d);
  },prism(outline,base,40));
}
const longRoof=[[.007,-1.170,26.124],[-.004,1.177,28.199]];
const nave=roofed([
  [-14.09,-5.80],[-13.43,-6.18],[3.58,-6.17],[4.63,-6.54],[4.63,3.98],
  [-13.84,3.89],[-14.09,3.41],
],longRoof);
const choirOutline=[
  [4.51,-5.44],[12.15,-5.50],[15.00,-3.23],[15.54,.56],[12.98,3.46],
  [11.66,3.67],[4.50,3.92],
];
const choir=roofed(choirOutline,[
  ...longRoof,[-1.376,.028,42.688],[-.945,.913,38.605],[-.712,-.967,34.183],
]);
const consistory=roofed([
  [4.20,3.81],[9.36,3.65],[9.37,5.00],[8.76,5.00],[8.75,8.45],[4.20,8.45],
],[[-1.092,-.001,26.695],[1.122,.018,12.028]]);

const towerFoot=rect(-14.02,-2.62,-10.65,.72);
const ridgeFoot=rect(-13.94,-2.56,-10.77,.68);
const eave=rect(-14.27,-2.89,-10.43,1.04);
const spireFoot=rect(-14.13,-2.76,-10.55,.91);
const spireNeck=rect(-12.98,-1.62,-11.52,-.30);
const lantern=prism(towerFoot,z(24.67),z(30.42));
const lanternRoof=[
  hull([...ring3(ridgeFoot,z(30.10)),...ring3(eave,z(30.60))]),
  hull([...ring3(eave,z(30.60)),...ring3(spireFoot,z(30.73))]),
  hull([...ring3(spireFoot,z(30.73)),...ring3(spireNeck,z(32.16))]),
  hull([...ring3(spireNeck,z(32.16)),[-12.22,-.92,z(36.76)]]),
];

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
const shift=(at,offset)=>(u,d)=>at(u+offset,d);
const north=x=>face(x,3.91+.0025*(x+10),-.0025,1);
const south=x=>face(x,x<4.2?-6.18:-5.47,0,-1);
const west=face(-14.09,-1.06,-1,0);
function edgeAt(p,q,t=.5) {
  const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);
  return face(p[0]+t*dx,p[1]+t*dy,dy/l,-dx/l);
}
function pier(at,width,reach,top) {
  const row=(d,h,w)=>ring3([at(-w/2,-.26),at(w/2,-.26),at(w/2,d),at(-w/2,d)],z(h));
  return hull([...row(reach,groundNap+base,width),...row(reach,top-1.11,width),
    ...row(reach*.70,top-.62,width*.91),...row(.06,top,width*.82)]);
}
const piers=[
  ...[-9.22,-5.06,-.88,3.33].map(x=>pier(north(x),.90,x===3.33?1.27:1.10,20.72)),
  ...[-9.10,-4.90,-.76,3.31].map(x=>pier(south(x),.90,x===3.31?.96:1.00,20.47)),
  pier(south(9.12),.91,1.15,20.49),
  pier(face(-13.97,3.58,-.71,.71),.91,.86,20.91),
  pier(face(-13.92,-5.93,-.71,-.71),.92,1.04,20.55),
  pier(face(12.37,-5.27,.64,-.77),.95,1.30,20.63),
  pier(face(15.10,-2.70,.994,-.109),.95,1.08,20.69),
  pier(face(15.45,.65,.771,.636),.95,.79,20.62),
  pier(face(12.82,3.43,.57,.82),.95,1.19,20.59),
];
function band(at,width,height,projection) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.19,height-.45),...row(projection,height),
    ...row(projection,height+.09),...row(-.19,height+.23)]);
}
const courses=[
  band(west,9.78,15.10,.15),band(north(-4.83),17.55,16.18,.18),
  band(south(-4.68),18.17,16.20,.17),band(south(8.27),7.42,16.22,.16),
];
for(const i of [1,2,3]) {
  const a=choirOutline[i],b=choirOutline[i+1];
  courses.push(band(edgeAt(a,b),Math.hypot(b[0]-a[0],b[1]-a[1])+.18,16.23,.19));
}
const step=prism(rect(-14.79,-2.34,-13.93,-.10),base,z(13.45));

function opening(at,width,sill,shoulder,crown,depth,type='pointed') {
  const rise=crown-shoulder;
  const cap=type==='rounded'?Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [width/2*Math.cos(a),shoulder+rise*Math.sin(a)];
  }):[
    [width/2,shoulder],[.34*width,shoulder+.44*rise],[.15*width,shoulder+.76*rise],
    [0,crown],[-.15*width,shoulder+.76*rise],[-.34*width,shoulder+.44*rise],[-width/2,shoulder],
  ];
  const outline=[[-width/2,sill],[width/2,sill],...cap];
  const ramp=(depth+.36)*.63;
  const row=(d,drop)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?drop:0))]);
  return hull([...row(-depth,-ramp),...row(.36,ramp)]);
}
const holes=[
  opening(shift(west,.13),1.75,13.50,15.14,15.52,.54,'rounded'),
  opening(shift(west,.08),1.46,15.80,18.05,19.36,.63),
  opening(west,.67,22.94,23.77,23.84,.39,'rounded'),
  opening(face(6.43,8.45,0,1),1.12,14.56,16.65,16.82,.38,'rounded'),
  opening(face(4.20,6.23,-1,0),1.13,13.51,15.27,15.65,.54,'rounded'),
  opening(face(8.76,6.32,1,0),1.03,14.48,16.04,16.28,.37,'rounded'),
];
for(const [x,w,sill] of [[-11.60,1.62,16.67],[-7.09,1.72,16.65],[-2.98,1.71,16.66],[1.31,1.65,16.70]]) {
  holes.push(opening(north(x),w,sill,19.25,20.57,.62));
  holes.push(opening(south(x),w,sill,19.22,20.40,.61));
}
holes.push(opening(south(6.61),1.65,16.62,19.13,20.65,.59));
holes.push(opening(south(10.73),1.67,16.91,19.47,20.81,.61));
holes.push(opening(face(10.40,3.74,0,1),1.66,16.95,19.59,20.86,.55));
for(const [i,t,w] of [[1,.49,1.62],[2,.52,1.67],[3,.49,1.59]]) {
  holes.push(opening(edgeAt(choirOutline[i],choirOutline[i+1],t),w,16.98,19.63,20.93,.62));
}
const lanternSides=[
  face(-14.02,-.94,-1,0),face(-10.65,-.94,1,0),
  face(-12.33,-2.62,0,-1),face(-12.33,.72,0,1),
];
for(const at of lanternSides) {
  holes.push(opening(at,1.13,27.23,29.03,29.72,.47,'rounded'));
}
const church=union([nave,choir,consistory,lantern,...lanternRoof,...piers,...courses,step])
  .subtract(union(holes));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Protestantse Kerk (Steenwijkerwold)',origin,xAxis,groundOffsetMetres:-.05,groundHeight:55.26,
    groundSamplePoints:[[-16.49,2.28],[-17.65,4.48],[-15.49,6.76],[-13.26,6.64],[-11.38,7.43],
      [-8.23,7.43],[-5.12,7.47],[-2.02,7.52],[.98,7.66],[1.80,9.99],[4.09,10.85],[7.24,10.85],
      [10.38,10.85],[11.15,8.47],[13.02,7.16],[15.76,5.62],[17.22,3.42],[19.24,1.01],
      [18.79,-1.05],[18.38,-4.17],[16.89,-5.90],[14.83,-7.90],[12.45,-9.61],[9.58,-9.02],
      [6.43,-9.02],[3.89,-9.52],[.78,-9.56],[-2.37,-9.56],[-5.50,-9.55],[-8.62,-9.53],
      [-11.77,-9.53],[-13.47,-9.77],[-15.73,-8.69],[-18.01,-6.53],[-16.49,-4.01],[-16.49,-.87]],
    replacesBuildings:['NL.IMBAG.Pand.1708100000001869'],
  },
  title:'Andreaskerk in Steenwijkerwold',
});
