// Protestantse Kerk in Willemsoord. De zaalkerk, houten dakruiter en
// twee lage kappen van de verbonden aanbouw delen één BAG-pand.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='protestantse-kerk-willemsoord';
const origin=[200563,537711];
const angle=31.25*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=8.36;
const base=-.65;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const d=Math.hypot(a,b,1);
    return solid.trimByPlane([a/d,b/d,-1/d],-z(c)/d);
  },prism(outline,base,27));
}
const nave=roofed([
  [-15.52,-6.31],[1.98,-6.31],[4.60,-3.65],[4.60,.05],[2.00,2.72],[-15.52,2.72],
],[
  [-.003,1.018,19.881],[-.004,-1.027,16.965],[-.869,-.977,18.243],
  [-.881,.905,20.912],[-1.533,.047,20.843],
]);
const link=roofed([
  [4.45,-3.72],[5.60,-4.67],[7.12,-4.52],[7.28,1.10],[5.65,1.08],[4.43,-.02],
],[[1.052,.006,6.219],[0,0,13.50]]);
const annexSouth=roofed([
  [5.53,-4.60],[5.64,-4.68],[16.75,-4.68],[16.75,1.12],[5.64,1.17],
],[[0,.624,14.478],[.003,-.641,12.617],[-.485,-.032,19.772]]);
const annexNorth=roofed([
  [5.62,1.03],[16.40,1.04],[16.40,6.94],[5.64,6.95],[5.64,4.53],
  [5.05,3.92],[5.62,3.25],
],[[0,-.576,15.981],[-.001,.582,11.164],[-.485,-.032,19.772]]);

// Vierkante houten schacht met terugliggende spitsvoet. De hoogte van de
// onderste rand en de spits zijn uit de puntwolk en foto's afgeleid.
const towerFoot=rect(-15.53,-2.53,-13.41,-.43);
const towerTop=rect(-15.51,-2.51,-13.44,-.45);
const towerEave=rect(-15.66,-2.68,-13.28,-.29);
const spireFoot=rect(-15.41,-2.43,-13.55,-.58);
const tower=[
  roofed(rect(-15.63,-2.83,-14.72,-.16),[[0,0,18.59]]),
  prism(towerFoot,z(17.03),z(21.18)),
  hull([...ring3(towerTop,z(20.96)),...ring3(towerEave,z(21.26))]),
  hull([...ring3(towerEave,z(21.26)),...ring3(spireFoot,z(21.43))]),
  hull([...ring3(spireFoot,z(21.43)),[-14.58,-1.39,z(24.68)]]),
];

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
const shift=(at,offset)=>(u,d)=>at(u+offset,d);
const front=face(-15.52,-1.49,-1,0);
const north=x=>face(x,2.715,0,1);
const south=x=>face(x,-6.31,0,-1);
const annexSide=x=>face(x,-4.68,0,-1);

function band(at,width,height,projection) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.19,height-.45),...row(projection,height),
    ...row(projection,height+.09),...row(-.19,height+.23)]);
}
function pilaster(at,width,top,projection=.19) {
  const ring=(d,h)=>ring3([
    at(-width/2,-.26),at(width/2,-.26),at(width/2,d),at(-width/2,d),
  ],z(h));
  return hull([...ring(projection,groundNap+base),...ring(projection,top-.24),...ring(.01,top)]);
}
const mouldings=[
  band(front,3.31,12.98,.25),band(front,2.66,18.48,.23),
  band(north(-6.60),17.39,14.03,.22),band(south(-6.75),17.43,13.31,.23),
  band(north(-6.71),16.89,9.66,.14),band(south(-6.70),16.95,9.62,.14),
  band(annexSide(11.04),10.99,11.47,.16),
  band(face(11.08,6.94,0,1),10.67,11.90,.17),
];
const pilasters=[
  ...[-15.05,-10.65,-6.56,-2.31,1.78].map(x=>pilaster(north(x),.90,14.06,.14)),
  ...[-15.05,-10.64,-6.51,-2.28,1.78].map(x=>pilaster(south(x),.90,13.45,.14)),
  pilaster(shift(front,-4.17),.90,13.73,.19),pilaster(shift(front,4.10),.90,13.40,.19),
  pilaster(shift(front,-1.45),.91,12.89,.23),pilaster(shift(front,1.45),.91,12.89,.22),
];
const doorstep=prism(rect(-16.12,-2.64,-15.39,-.29),base,z(8.53));

function opening(at,width,sill,shoulder,crown,depth,type='rounded') {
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
  opening(front,1.79,8.52,10.48,11.14,.63),
  opening(front,2.31,10.26,10.68,11.66,.35),
  opening(face(5.64,4.76,-1,0),1.31,9.12,12.25,12.73,.46,'pointed'),
];
for(const x of [-12.88,-8.60,-4.46,-.20]) {
  holes.push(opening(north(x),1.45,10.09,12.51,13.49,.54));
  holes.push(opening(south(x),1.40,10.05,12.27,13.09,.53));
}
for(const x of [7.71,10.60,13.50]) {
  holes.push(opening(annexSide(x),1.14,9.21,10.62,10.68,.34));
}
for(const at of [
  face(-15.52,-1.48,-1,0),face(-13.44,-1.48,1,0),
  face(-14.46,-2.52,0,-1),face(-14.46,-.44,0,1),
]) holes.push(opening(at,1.22,19.30,20.42,20.91,.37));
const church=union([nave,link,annexSouth,annexNorth,...tower,...mouldings,...pilasters,doorstep])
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
    name:'Protestantse Kerk Willemsoord (Willemsoord)',origin,xAxis,groundOffsetMetres:-.05,groundHeight:50.44,
    groundSamplePoints:[[2.87,5.12],[3.24,8],[4.92,9.35],[7.95,9.34],[10.98,9.34],[14.01,9.34],
      [17.05,9.33],[18.80,8.06],[18.80,5.03],[19.15,2.35],[19.15,-.68],[19.15,-3.71],[19.14,-6.74],
      [16.46,-7.08],[13.43,-7.08],[10.40,-7.08],[7.36,-7.08],[4.43,-7.24],[2.02,-8.71],
      [-1.02,-8.71],[-4.05,-8.71],[-7.08,-8.71],[-10.11,-8.71],[-13.14,-8.71],[-16.17,-8.71],
      [-17.92,-7.43],[-17.92,-4.40],[-17.92,-1.37],[-17.92,1.66],[-17.92,4.69],[-15.32,5.12],
      [-12.29,5.12],[-9.26,5.12],[-6.23,5.12],[-3.19,5.12],[-.16,5.12]],
    replacesBuildings:['NL.IMBAG.Pand.1708100000002145'],
  },
  title:'Protestantse Kerk in Willemsoord',
});
