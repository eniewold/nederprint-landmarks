// Dorpskerk in Holten. De geknikte langskap, drie oostelijke dakschilden,
// twee zuidelijke aanbouwen en de witte, gelede toren zijn aparte bouwdelen.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='dorpskerk-holten';
const origin=[225633,477530];
const angle=-7.20*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=18.45;
const base=-.81;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const normal=Math.hypot(a,b,1);
    return solid.trimByPlane([a/normal,b/normal,-1/normal],-z(c)/normal);
  },prism(outline,base,40));
}
const naveOutline=[
  [-9.767,-6.018],[11.115,-5.875],[15.856,-1.207],[15.866,5.305],
  [10.953,10.213],[-9.709,10.218],
];
const nave=roofed(naveOutline,[
  [-.002,1.527,36.913],[-.005,.540,33.411],[-.005,-.525,35.911],[0,-1.372,42.720],
  [-1.041,1.003,45.633],[-.977,-1.017,49.525],[-1.337,-.041,49.481],
  [-.489,.138,37.896],[-.357,-.368,38.156],
]);

const westWing=roofed([
  [-14.905,-10.065],[-7.155,-10.073],[-6.392,-7.305],[-6.385,-5.93],[-9.544,-5.88],
  [-9.563,-.330],[-14.905,-.324],
],[[1.208,.044,41.011],[-.049,1.169,33.884],[-1.214,-.040,14.368],[.018,.012,25.081]]);
const southWing=roofed([
  [-7.159,-10.615],[5.131,-10.616],[5.131,-7.302],[-6.044,-7.302],[-6.373,-7.23],[-7.16,-9.61],
],[[-.003,.885,31.076],[-.001,-.915,15.306],[-.95,.013,27.110]]);
const linkWing=roofed([
  [-6.396,-7.445],[5.131,-7.451],[5.13,-5.807],[-6.396,-5.855],
],[[-.001,-.222,20.367]]);
const eastPortal=roofed([
  [15.67,.82],[16.866,.824],[16.791,3.713],[15.67,3.684],
],[[-.001,1.030,22.047],[-.001,-1.030,26.674]]);
const eastSteps=[
  prism(rect(16.74,.94,17.35,3.57),base,z(18.87)),
  prism(rect(16.74,1.01,17.15,3.50),base,z(19.05)),
];
const westSteps=[
  prism(rect(-11.43,7.23,-9.675,9.17),base,z(18.76)),
  prism(rect(-11.13,7.28,-9.675,9.12),base,z(18.92)),
  prism(rect(-10.84,7.33,-9.675,9.06),base,z(19.09)),
  prism(rect(-10.54,7.39,-9.675,9.00),base,z(19.28)),
  prism(rect(-10.25,7.45,-9.675,8.94),base,z(19.47)),
];

const towerFoot=[
  [-14.914,-.474],[-9.576,-.433],[-9.582,5.247],[-14.914,5.229],
];
const towerCentre=[-12.18,2.38];
const inset=(outline,f)=>outline.map(([x,y])=>[
  towerCentre[0]+(x-towerCentre[0])*f,towerCentre[1]+(y-towerCentre[1])*f,
]);
const towerMiddle=inset(towerFoot,.98);
const towerTop=inset(towerFoot,.967);
const towerStages=[
  prism(towerFoot,base,z(25.70)),
  prism(towerMiddle,z(25.55),z(31.73)),
  prism(towerTop,z(31.55),z(36.44)),
];
const octagon=(x,y,radiusX,radiusY)=>Array.from({length:8},(_,i)=>{
  const theta=(i+.5)*Math.PI/4;
  return [x+radiusX*Math.cos(theta),y+radiusY*Math.sin(theta)];
});
const roofOutline=inset(towerFoot,1.073);
const neck=octagon(-12.15,2.48,2.08,2.03);
const spirePoint=[-12.15,2.55,z(51.24)];
const roofSkirt=hull([...ring3(inset(towerTop,.989),z(35.91)),...ring3(roofOutline,z(36.48)),
  ...ring3(neck,z(38.14))]);
const spire=hull([...ring3(neck,z(38.06)),spirePoint]);
function towerBand(outline,h,projection) {
  return hull([...ring3(inset(outline,.983),z(h-.49)),...ring3(inset(outline,1+projection),z(h)),
    ...ring3(inset(outline,1+projection),z(h+.10)),...ring3(inset(outline,.99),z(h+.21))]);
}
const towerBands=[towerBand(towerFoot,25.63,.036),towerBand(towerMiddle,31.70,.037),
  towerBand(towerTop,36.21,.038)];

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
const shift=(at,offset)=>(u,d)=>at(u+offset,d);
function edgeAt(p,q,t=.5) {
  const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);
  return face(p[0]+t*dx,p[1]+t*dy,dy/l,-dx/l);
}
const north=x=>face(x,10.216,0,1);
const south=x=>face(x,-5.965,0,-1);
const annexWest=y=>face(-14.905,y,-1,0);
const annexSouth=x=>face(x,-10.61,0,-1);
const sides=outline=>outline.map((p,i)=>edgeAt(p,outline[(i+1)%outline.length]));
const bottomFaces=sides(towerFoot);
const midFaces=sides(towerMiddle);
const topFaces=sides(towerTop);

function band(at,width,height,projection) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.19,height-.39),...row(projection,height),
    ...row(projection,height+.09),...row(-.18,height+.23)]);
}
function pilaster(at,width,h) {
  const profile=[at(-width/2,-.25),at(width/2,-.25),at(width/2,.12),at(-width/2,.12)];
  return prism(profile,base,z(h));
}

const details=[
  band(north(.58),20.03,19.40,.11),band(south(.52),19.91,19.52,.11),
  band(annexWest(-5.3),9.38,19.37,.13),
  band(face(-9.718,7.78,-1,0),4.85,19.24,.13),
  ...[-8.83,-4.04,.91,5.69,10.28].map(x=>pilaster(north(x),.89,27.89)),
];
for(const [i,at] of topFaces.entries()) {
  if(i===1) continue;
  const outline=[at(-.83,-.17),at(.83,-.17),at(.83,.065),at(-.83,.065)];
  details.push(hull([...ring3(outline,z(34.85)),...ring3(outline,z(36.24)),
    ...ring3([at(-.83,-.21),at(.83,-.21)],z(34.25))]));
}

function niche(at,width,sill,shoulder,crown,depth,type='pointed') {
  const ridge=type==='rounded'?Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [width/2*Math.cos(a),shoulder+(crown-shoulder)*Math.sin(a)];
  }):[
    [width/2,shoulder],[.34*width,shoulder+.44*(crown-shoulder)],
    [.15*width,shoulder+.76*(crown-shoulder)],[0,crown],
    [-.15*width,shoulder+.76*(crown-shoulder)],[-.34*width,shoulder+.44*(crown-shoulder)],
    [-width/2,shoulder],
  ];
  const profile=[[-width/2,sill],[width/2,sill],...ridge];
  const row=(d,rise)=>profile.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...row(-depth,-.58),...row(.40,.58)]);
}
function pane(at,width,sill,head,depth) {
  const outline=[[-width/2,sill],[width/2,sill],[width/2,head],[-width/2,head]];
  const row=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...row(-depth,-.49),...row(.31,.43)]);
}
function circular(at,r,height,depth) {
  const row=(d,dz)=>Array.from({length:14},(_,i)=>{
    const theta=i*Math.PI/7;
    return [...at(r*Math.cos(theta),d),z(height+r*Math.sin(theta)+dz)];
  });
  return hull([...row(-depth,-.38),...row(.38,.47)]);
}
const holes=[];
for(const [x,w] of [[-6.44,2.06],[-1.56,2.15],[3.32,2.14],[8.00,2.08]]) {
  holes.push(niche(north(x),w,20.93,25.31,26.76,.48));
}
for(const [x,sill] of [[-6.84,24.46],[-.81,23.28],[6.79,20.88]]) {
  holes.push(niche(south(x),2.02,sill,25.51,26.67,.48));
}
const eastSouth=edgeAt(naveOutline[1],naveOutline[2],.54);
const eastNorth=edgeAt(naveOutline[3],naveOutline[4],.54);
for(const at of [eastSouth,eastNorth]) {
  holes.push(niche(at,2.61,22.82,25.35,26.80,.55),
    pane(shift(at,-.69),.71,21.32,21.97,.28),pane(shift(at,.68),.71,21.32,21.97,.28));
}
holes.push(pane(face(16.82,2.26,1,0),1.73,18.86,22.0,.55),
  circular(face(16.83,2.26,1,0),.32,22.88,.21),
  pane(face(-9.72,8.19,-1,0),1.23,19.42,22.26,.53),
  circular(face(-9.72,6.42,-1,0),.36,26.05,.26));
for(const [y,h] of [[-2.42,22.14],[-4.82,22.17],[-7.26,21.93]]) {
  holes.push(pane(annexWest(y),1.04,19.92,h,.41));
}
for(const x of [-4.02,-.16,3.29]) holes.push(pane(annexSouth(x),1.12,19.43,20.88,.34));
holes.push(pane(face(5.132,-9.06,1,0),1.03,19.42,20.96,.29));

holes.push(niche(bottomFaces[3],1.46,18.57,22.29,23.54,.56));
for(const [i,at] of midFaces.entries()) {
  if(i===1) continue;
  holes.push(niche(at,1.95,26.38,29.52,31.11,.22));
  for(const s of [-.40,.40]) holes.push(pane(shift(at,s),.37,26.71,28.30,.42));
}
for(const [i,at] of topFaces.entries()) {
  const offsets=i===1?[-1.52,1.52]:[-.43,.43];
  for(const s of offsets) holes.push(niche(shift(at,s),.68,32.10,33.38,33.96,.64));
  if(i!==1) {
    for(const s of [-1.79,-.90,0,.90,1.79]) {
      holes.push(niche(shift(at,s),.67,35.64,35.81,36.09,.15,'rounded'));
    }
  }
}

const westernDormer=roofed([
  [-14.044,-8.93],[-11.43,-8.93],[-11.43,-7.82],[-14.044,-7.82],
],[[0,.80,31.84],[0,-.8,18.43],[.37,0,29.36]]);
const church=union([
  nave,westWing,southWing,linkWing,eastPortal,...eastSteps,...westSteps,westernDormer,
  ...towerStages,...towerBands,roofSkirt,spire,...details,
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
    name:'Dorpskerk (Holten)',origin,xAxis,groundOffsetMetres:-.05,groundHeight:61.09,
    groundSamplePoints:[[-16.3,-9.2],[-16.8,-6.2],[-16.8,-2.2],[-16.7,1.27],[-16.0,4.8],
      [-13.48,6.3],[-13.43,9.42],[-12.02,11.38],[-8.20,11.88],[-4.77,11.74],[-1.16,11.74],
      [2.22,11.77],[5.71,11.72],[9.0,11.6],[12.35,11.23],[14.93,8.74],[17.31,6.55],
      [18.02,4.7],[18.80,2.12],[18.00,-.5],[16.61,-3.74],[13.74,-6.72],[9.66,-7.51],
      [6.94,-8.49],[3.56,-11.88],[.46,-11.87],[-3.4,-11.83],[-6.79,-11.83],[-10.7,-11.41],[-13.92,-11.53]],
    replacesBuildings:['NL.IMBAG.Pand.1742100000007771'],
  },
  title:'Dorpskerk in Holten',
});
