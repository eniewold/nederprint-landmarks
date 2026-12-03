// Protestantse Kerk in Kuinre, Henric de Cranestraat 41.
// De steile langskap en drie schilden van de westsluiting volgen 3DBAG en AHN.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='protestantse-kerk-kuinre';
const origin=[185540,533581];
const angle=2.45*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.80;
const base=-.66;
const z=nap=>nap-groundNap;

const outline=[
  [-12.256,-2.253],[-8.785,-5.723],[12.147,-5.725],[12.149,5.673],
  [-9.222,5.677],[-12.257,2.638],
];
const roof=[
  [.009,1.410,16.79],[.003,-1.352,16.636],
  [1.517,1.423,30.436],[1.318,-1.292,28.283],[2.398,.027,38.138],
];
function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const normal=Math.hypot(a,b,1);
    return solid.trimByPlane([a/normal,b/normal,-1/normal],-z(c)/normal);
  },prism(outline,base,40));
}
const nave=roofed(outline,roof);
const gableShoulders=[
  prism(rect(11.71,-5.73,12.158,-4.99),base,z(9.58)),
  prism(rect(11.71,4.99,12.158,5.68),base,z(9.64)),
];
const gableCrest=prism(rect(11.71,-.51,12.146,.34),z(15.87),z(17.39));
const ventFoot=rect(8.39,-.11,9.20,.69);
const roofVent=hull([...ring3(ventFoot,z(15.56)),
  ...ring3(rect(8.47,-.035,9.11,.63),z(17.15)),[8.81,.29,z(17.30)]]);

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
const shift=(at,offset)=>(u,d)=>at(u+offset,d);
const east=face(12.149,-.041,1,0);
const south=x=>face(x,-5.724,0,-1);
const north=x=>face(x,5.675,0,1);
const westSouth=face(-10.52,-3.99,-Math.SQRT1_2,-Math.SQRT1_2);
const westNorth=face(-10.74,4.16,-Math.SQRT1_2,Math.SQRT1_2);

function band(at,width,height,projection) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.19,height-.45),...row(projection,height),
    ...row(projection,height+.09),...row(-.19,height+.23)]);
}
const entrySteps=[
  prism(rect(11.94,-1.63,12.95,1.53),base,z(1.95)),
  prism(rect(11.94,-1.58,12.67,1.48),base,z(2.12)),
  prism(rect(11.94,-1.51,12.43,1.42),base,z(2.28)),
];
const entrySurround=[
  prism(rect(12.02,-1.34,12.33,-.91),z(1.94),z(5.41)),
  prism(rect(12.02,.82,12.33,1.25),z(1.94),z(5.41)),
  band(east,2.78,5.32,.20),
  hull([...ring3(rect(12.03,-.57,12.145,.49),z(5.32)),...ring3(rect(12.03,-.57,12.23,.49),z(5.70)),...ring3(rect(12.03,-.57,12.23,.49),z(6.46))]),
  hull([...ring3(rect(12.05,-.42,12.17,.34),z(6.20)),
    ...ring3(rect(12.05,-.37,12.28,.29),z(7.05)),[12.13,-.04,z(7.19)]]),
];
const lowerCourses=[
  band(east,11.38,2.72,.10),
  band(north(1.85),19.71,2.80,.10),band(south(1.89),19.95,2.77,.10),
  band(north(1.38),20.80,9.00,.24),band(south(1.61),20.54,8.90,.24),
];
function pilaster(at,reach) {
  const row=(d,h,w)=>ring3([at(-w/2,-.20),at(w/2,-.20),at(w/2,d),at(-w/2,d)],z(h));
  return hull([...row(reach,groundNap+base,.88),...row(reach,8.36,.88),...row(.04,8.76,.88)]);
}
const pilasters=[];
for(const [n,s] of [[-8.37,-8.22],[-5.58,-5.49],[-2.63,-2.54],[.28,.37],
  [3.18,3.28],[6.02,6.17],[8.95,9.05],[11.74,11.72]]) {
  pilasters.push(pilaster(north(n),.13),pilaster(south(s),.15));
}

function arch(at,width,sill,shoulder,crown,depth) {
  const cap=Array.from({length:11},(_,i)=>{
    const a=i*Math.PI/10;
    return [width/2*Math.cos(a),shoulder+(crown-shoulder)*Math.sin(a)];
  });
  const outline=[[-width/2,sill],[width/2,sill],...cap];
  const row=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...row(-depth,-.64),...row(.38,.51)]);
}
function pane(at,width,sill,head,depth) {
  const outline=[[-width/2,sill],[width/2,sill],[width/2,head],[-width/2,head]];
  const row=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...row(-depth,-.62),...row(.41,.55)]);
}
function circular(at,r,height,depth) {
  const row=(d,dz)=>Array.from({length:20},(_,i)=>{
    const theta=i*Math.PI/10;
    return [...at(r*Math.cos(theta),d),z(height+r*Math.sin(theta)+dz)];
  });
  return hull([...row(-depth,-.49),...row(.36,.43)]);
}

const holes=[
  pane(east,1.74,2.23,5.04,.47),
  circular(east,.58,11.11,.42),circular(east,.285,14.05,.26),
  arch(westSouth,1.64,4.13,7.00,7.88,.51),arch(westNorth,1.64,4.13,7.00,7.88,.51),
];
for(const offset of [-3.34,3.31]) {
  const opening=shift(east,offset);
  holes.push(arch(opening,1.78,4.01,6.91,7.85,.56));
  lowerCourses.push(band(opening,1.94,3.96,.14));
}
for(const [x,i] of [-7.08,-4.10,-1.18,1.76,4.67,7.53,10.43].map((x,i)=>[x,i])) {
  const southWindow=south(x+.05);
  const northWindow=north(x);
  holes.push(arch(northWindow,1.67,i===1?4.63:4.03,7.04,7.93,.55),
    arch(southWindow,1.69,i===2?4.62:4.06,7.06,7.94,.55));
  lowerCourses.push(band(northWindow,1.83,i===1?4.57:3.98,.11),
    band(southWindow,1.85,i===2?4.56:4.01,.12));
}
holes.push(pane(north(-4.10),.96,2.31,4.40,.41),pane(south(-1.13),.96,2.30,4.39,.41));

const church=union([
  nave,...gableShoulders,gableCrest,roofVent,...pilasters,...entrySteps,...entrySurround,...lowerCourses,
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
    name:'Protestantse Kerk Kuinre (Kuinre)',origin,xAxis,groundOffsetMetres:-.05,groundHeight:43.95,
    groundSamplePoints:[[-14.3,-1.8],[-14.3,1.33],[-14.3,3.24],[-11.85,5.17],
      [-9.19,7.46],[-6.57,7.44],[-3.72,7.45],[-.69,7.44],[2.48,7.44],[5.49,7.45],
      [8.44,7.48],[11.46,7.52],[13.93,6.78],[14.79,4.69],[14.93,1.92],[14.93,-1.19],
      [14.86,-4.48],[13.96,-6.9],[10.67,-7.12],[7.63,-7.12],[4.56,-7.12],[1.51,-7.12],
      [-1.56,-7.21],[-4.75,-7.26],[-7.72,-7.23],[-10.56,-5.86],[-13.0,-3.97]],
    replacesBuildings:['NL.IMBAG.Pand.1708100000028215'],
  },
  title:'Protestantse Kerk in Kuinre',
});
