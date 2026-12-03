// Sint-Willibrorduskerk, Geerdijk. De daken van schip en rechtgesloten koor,
// het tentdak van de westtoren en de aanbouw volgen BAG, 3DBAG en AHN.
// Steunberen, muurdetails en gevelopeningen zijn naar de buitenfoto's gevormd.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='sint-willibrorduskerk-geerdijk';
const origin=[235464,499592.7];
const angle=4.64*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=10.42;
const base=-.78;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,40));
}
const naveOutline=[
  [-13.064,-7.53],[-.72,-7.52],[7.56,-7.58],[7.26,6.00],[-13.12,5.99],
];
const roofPlanes=[[-.020,.820,23.934],[.025,-.829,23.032]];
const nave=roofed(naveOutline,roofPlanes);
const westAisle=roofed([
  [-13.075,-7.52],[-11.47,-7.52],[-11.39,-3.16],[-13.083,-3.16],
],[[1.002,.056,31.575]]);
const northAisle=roofed([
  [-13.127,1.48],[-10.56,1.48],[-10.54,5.99],[-13.125,5.99],
],[[.849,-.010,29.153]]);
const choir=roofed([
  [7.28,-7.51],[8.07,-7.43],[7.49,-6.21],[8.95,-4.43],[8.94,-3.86],
  [11.88,-3.86],[11.93,3.10],[8.79,3.12],[7.2,6.78],[7.20,5.97],
],roofPlanes);

// Het lage achtervolume deelt de kerkfootprint. De parochiezaal ten zuiden
// daarvan heeft een eigen BAG-ID. De schuine lijn volgt hun BAG-scheiding.
const rearAddition=roofed([
  [7.18,-7.527],[14.404,-7.421],[14.35,6.928],[7.20,6.928],
],[[ -.002,-.001,13.820]]);
const chimney=prism(rect(7.54,2.52,8.48,3.45),z(18.47),z(22.73));

const towerOutline=[
  [-14.632,-3.113],[-10.58,-3.078],[-10.57,1.555],[-14.650,1.569],
];
const tower=prism(towerOutline,base,z(27.97));
const crown=rect(-14.76,-3.24,-10.46,1.64);
const towerPoint=[-12.97,-1.03,z(37.78)];
const entranceSteps=[
  prism(rect(-15.65,-2.00,-14.61,.44),base,z(11.04)),
  prism(rect(-15.36,-1.98,-14.61,.42),base,z(11.20)),
  prism(rect(-15.07,-1.96,-14.61,.40),base,z(11.37)),
  prism(rect(-14.79,-1.93,-14.61,.37),base,z(11.53)),
];
const tent=hull([
  ...ring3(rect(-14.58,-3.04,-10.63,1.49),z(27.46)),
  ...ring3(crown,z(27.96)),
  towerPoint,
]);

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
const shift=(at,offset)=>(u,d)=>at(u+offset,d);
const north=x=>face(x,5.995,0,1);
const south=x=>face(x,-7.528,0,-1);
const west=face(-14.643,-.777,-1,0);
const lowerTowerSides=[west,face(-12.61,-3.10,0,-1),face(-12.61,1.56,0,1)];
const upperTowerSides=[...lowerTowerSides,face(-10.57,-.76,1,0)];

function buttress(at,width,reach,top) {
  const ring=(d,h,trim=0)=>{
    const a=width/2-trim;
    return ring3([at(-a,-.25),at(a,-.25),at(a,d),at(-a,d)],z(h));
  };
  return hull([...ring(reach,groundNap+base),...ring(reach,12.58),...ring(reach-.16,12.90)])
    .add(hull([...ring(reach-.17,12.76,.015),...ring(reach-.17,top-.65,.015),...ring(.03,top,.08)]));
}
const buttresses=[];
for(const [x,w,reach,h] of [[-12.91,.92,.39,17.13],[-8.75,.91,.44,16.98],
  [-4.33,.92,.46,16.96],[-.16,.91,.45,17.03],[4.16,.91,.46,17.15],[7.17,.92,.40,17.14]]) {
  buttresses.push(buttress(north(x),w,reach,h));
  if(x<-1) buttresses.push(buttress(south(x),w,reach,h));
}
function band(at,width,height,projection) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.19,height-.45),...row(projection,height),
    ...row(projection,height+.09),...row(-.19,height+.23)]);
}
const mouldings=[
  band(north(-2.87),20.03,17.63,.15),
  band(south(-6.87),12.13,17.40,.15),
  band(west,4.52,14.61,.12),
];
for(const at of lowerTowerSides) mouldings.push(band(at,3.94,24.01,.12));

function arch(at,width,sill,shoulder,crown,depth,pointed=false) {
  const cap=pointed?[
    [width/2,shoulder],[.34*width,shoulder+.43*(crown-shoulder)],
    [.16*width,shoulder+.76*(crown-shoulder)],[0,crown],
    [-.16*width,shoulder+.76*(crown-shoulder)],[-.34*width,shoulder+.43*(crown-shoulder)],
    [-width/2,shoulder],
  ]:Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [width/2*Math.cos(a),shoulder+(crown-shoulder)*Math.sin(a)];
  });
  const outline=[[-width/2,sill],[width/2,sill],...cap];
  const row=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...row(-depth,-.55),...row(.41,.59)]);
}
function pane(at,width,sill,head,depth) {
  const outline=[[-width/2,sill],[width/2,sill],[width/2,head],[-width/2,head]];
  const row=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...row(-depth,-.41),...row(.32,.54)]);
}
function circularRecess(at,r,h,depth) {
  const ring=(d,rise)=>Array.from({length:16},(_,i)=>{
    const a=2*Math.PI*i/16;
    return [...at(r*Math.cos(a),d),z(h+r*Math.sin(a)+rise)];
  });
  return hull([...ring(-depth,-.53),...ring(.34,.38)]);
}

const holes=[];
for(const x of [-10.49,-6.54,-2.33,1.94,5.75]) {
  holes.push(arch(north(x),1.37,13.26,15.86,16.76,.49));
  if(x < -.7) holes.push(arch(south(x),1.36,13.24,15.81,16.70,.47));
  else holes.push(arch(face(x,-7.54,0,-1),1.30,13.72,15.72,16.58,.29));
}
holes.push(
  arch(face(-13.111,3.83,-1,0),1.43,13.36,15.70,16.72,.46),
  arch(face(-13.066,-5.27,-1,0),1.41,13.33,15.65,16.62,.45),
  arch(west,1.71,11.50,13.17,14.02,.52),
  arch(west,1.71,16.48,20.36,21.96,.57),
  arch(west,2.01,11.50,13.17,14.44,.24),
  arch(face(10.08,3.10,0,1),1.43,14.34,17.97,19.12,.52),
);
const choirEast=face(11.925,-.59,1,0);
for(const v of [-1.22,1.23]) {
  holes.push(arch(shift(choirEast,v),1.28,14.20,17.94,19.05,.50),
    pane(shift(choirEast,v*.63),.43,21.01,22.30,.26));
}
holes.push(circularRecess(choirEast,1.01,20.35,.27));
for(const [at,u] of [[face(14.350,1.77,1,0),-2.95],[face(14.350,1.77,1,0),1.78],
  [face(10.47,6.928,0,1),-.26],[face(10.47,6.928,0,1),2.15]]) {
  holes.push(pane(shift(at,u),1.00,11.44,12.85,.30));
}
for(const [i,at] of upperTowerSides.entries()) {
  for(const s of [-.79,.79]) {
    const window=shift(at,s);
    holes.push(arch(window,1.12,25.08,26.80,27.77,.52,true),
      arch(window,.70,25.28,26.61,27.29,.72));
  }
  if(i<3) holes.push(pane(at,1.00,23.53,24.72,.31));
}
const church=union([
  nave,westAisle,northAisle,choir,rearAddition,chimney,tower,tent,...entranceSteps,...buttresses,...mouldings,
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
    name:'Sint-Willibrorduskerk (Geerdijk)',origin,xAxis,groundOffsetMetres:-.05,
    groundHeight:groundNap,
    groundSamplePoints:[[-16.5,-6.2],[-16.4,-3.4],[-16.7,0],[-16.5,3.5],[-14.8,6.8],
      [-12,7.53],[-9,7.7],[-5,7.7],[-1,7.55],[3,7.62],[6.4,8.4],[9.4,8.5],[13.2,8.5],
      [15.9,6.0],[15.9,2.8],[16.0,-1.0],[15.8,-4.7],[-2.2,-9.6],[-5.0,-9.2],
      [-8.2,-9.14],[-11.3,-9.18],[-13.9,-8.7]],
    replacesBuildings:['NL.IMBAG.Pand.1700100000001505'],
  },
  title:'Sint-Willibrorduskerk in Geerdijk',
});
