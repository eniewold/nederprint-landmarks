// Sint-Nicolaaskerk in Schalkhaar. Dakvlakken en bouwdelen volgen BAG,
// AHN en buitenfoto's. De kerk en de verbonden zuidelijke bouwdelen
// gebruiken in de BAG één pandnummer.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='sint-nicolaas-schalkhaar';
const origin=[210124,475867];
const angle=188.2*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=6.65;
const base=-.64;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const d=Math.hypot(a,b,1);
    return solid.trimByPlane([a/d,b/d,-1/d],-z(c)/d);
  },prism(outline,base,46));
}
const nave=roofed(rect(-14.76,-2.62,6.80,5.21),[
  [-.012,1.509,23.34],[.008,-1.502,27.38],
]);
const northAisle=roofed([
  [-14.45,-6.40],[6.06,-6.39],[6.18,-2.40],[-14.39,-2.30],[-14.53,-5.58],
],[[-.007,.85,20.93]]);
const southAisle=roofed([
  [-14.13,4.90],[6.22,4.84],[6.01,9.17],[-14.12,9.16],
],[[.005,-.853,23.26]]);
const crossing=roofed([
  [5.51,-2.50],[19.85,-2.34],[20.47,-1.96],[20.47,5.16],[5.75,5.14],
],[[.001,1.611,27.08],[.002,-1.588,31.57]]);
const transeptRise=[[.788,0,9.31],[-.788,0,30.69]];
const northernArm=roofed([
  [6.01,-9.61],[6.98,-9.61],[6.98,-13.68],[20.47,-13.68],[20.47,-6.18],
  [20.45,-2.08],[5.95,-2.12],
],transeptRise);
const southernArm=roofed([
  [5.83,5.03],[7.04,5.02],[19.81,5.02],[20.53,5.06],[20.39,12.17],
  [20.20,16.63],[17.31,16.62],[17.31,17.35],[6.94,17.36],
  [6.74,12.89],[5.82,12.82],
],transeptRise);

const choirOutline=[
  [19.42,-1.99],[23.25,-1.93],[25.30,.14],[25.30,3.04],[23.23,5.11],[19.84,5.12],
];
const choir=roofed(choirOutline,[
  [-.23,1.497,26.35],[-.27,-1.501,31.57],[-1.297,-.801,53.01],[-1.399,.548,53.11],
]);
const chapelNorth=roofed([
  [19.94,-6.18],[22.55,-6.18],[23.87,-4.86],[23.87,-3.28],[22.75,-2.17],[20.15,-2.17],
],[[-.313,-1.431,15.15],[.06,1.18,18.05],[-1.35,.04,44.88]]);
const chapelSouth=roofed([
  [20.14,4.95],[22.74,5.13],[23.86,6.46],[23.86,8.04],[22.74,9.16],[19.94,9.16],
],[[-.281,1.903,7.305],[-1.896,-.238,57.852],[-.192,-1.548,29.629]]);
const baptisterySouth=roofed([
  [-14.14,8.41],[-9.65,8.44],[-9.74,9.44],[-10.92,10.55],[-12.80,10.59],[-14.05,9.53],
],[[.406,-.516,20.962],[-.55,-.700,12.12],[0,.84,3.66]]);
const baptisteryNorth=roofed([
  [-14.52,-6.16],[-8.73,-6.16],[-8.73,-7.26],[-9.29,-7.49],[-10.62,-8.82],
  [-12.54,-8.82],[-13.87,-7.49],[-14.52,-7.27],
],[[.083,.680,17.111],[-1.089,.78,4.75],[.79,0,21.52]]);

// Lage verbinding aan de kerk, kapel en de volumes richting pastorie.
const courtyardLink=roofed([
  [-4.50,9.08],[5.86,9.08],[5.86,12.82],[6.77,12.88],[6.96,17.38],
  [5.21,17.36],[5.21,18.01],[3.23,18.02],[3.20,14.55],[-4.50,15.25],
],[[0,0,9.89]]);
const peaceChapel=roofed([
  [-5.51,15.23],[-4.20,14.24],[3.24,14.24],[3.24,23.66],[-5.52,23.68],
],[[.590,.012,13.33],[-.606,-.002,12.416],[.015,.590,1.42],[.007,-.619,25.029]]);
const sacristy=roofed([
  [20.10,8.97],[22.04,8.97],[22.04,9.89],[27.44,9.89],[27.43,17.39],
  [22.25,17.39],[22.20,17.68],[21.49,17.47],[20.19,16.62],
],[[.017,1.159,-.842],[.014,-1.071,29.103],[-1.122,.003,41.478],[1.134,.002,-13.975]]);
const passage=roofed([
  [17.05,16.43],[22.27,16.62],[22.25,29.57],[23.72,29.58],[23.40,30.55],
  [18.09,32.01],[18.11,30.51],[19.92,30.51],[19.91,19.75],[17.06,19.75],
],[[0,0,9.87]]);
const outbuildingsLink=roofed([
  [.04,38.33],[8.25,38.41],[8.25,37.35],[10.91,37.38],[10.95,33.08],[18.08,33.15],
  [18.09,30.50],[23.09,30.49],[23.10,41.06],[11.20,41.06],[11.16,42.48],[.94,42.38],
  [.05,40.31],
],[[0,0,9.83]]);
const outbuilding=roofed([
  [-17.15,39.40],[2.09,39.59],[2.00,48.38],[-17.15,48.18],
],[[1.244,.04,29.705],[-1.226,.002,12.851],[-.014,.961,-27.417],[.008,-.969,56.883]]);
const parsonage=roofed([
  [23.86,29.54],[28.04,30.50],[27.91,43.52],[23.39,43.48],
  [21.96,41.91],[21.96,30.58],[23.87,30.44],
],[[1.386,0,-16.509],[-1.375,-.001,52.598]]);
const parsonageWing=roofed([
  [10.95,33.08],[18.08,33.15],[18.13,32.01],[22.75,31.61],[24.84,36.64],
  [25.03,39.46],[23.39,43.48],[22.68,44.25],[17.10,44.19],
  [17.12,42.54],[11.16,42.48],[11.19,39.63],[10.91,37.38],
],[[.003,-1.071,58.432],[-.004,1.073,-22.199]]);
const parsonageProjection=roofed([
  [27.65,34.45],[31.25,34.49],[31.20,39.61],[27.60,39.57],
],[[0,0,10.23]]);
const parsonageFront=roofed([
  [19.07,32.04],[20.10,30.75],[21.44,30.31],[21.98,30.80],[21.96,31.85],
  [23.64,32.29],[23.64,35.91],[19.04,35.12],
],[[.002,.001,16.14]]);

// Drie torengeledingen met een vierkante voet en een ingesnoerde spits.
const towerFoot=[[-19.47,-1.43],[-13.86,-1.42],[-14.13,4.03],[-19.41,4.02]];
const towerCentre=[-16.58,1.26];
function taper(poly,f) {
  return poly.map(([x,y])=>[towerCentre[0]+(x-towerCentre[0])*f,towerCentre[1]+(y-towerCentre[1])*f]);
}
const towerMiddle=taper(towerFoot,.984);
const towerTop=taper(towerFoot,.965);
const towerStages=[
  prism(towerFoot,base,z(15.21)),prism(towerMiddle,z(15.17),z(23.95)),
  prism(towerTop,z(23.92),z(30.70)),
];
const squareSpire=taper(towerFoot,1.030);
const octSpire=Array.from({length:8},(_,i)=>{
  const a=(i+.5)*Math.PI/4;
  return [-16.59+1.86*Math.cos(a),1.24+1.88*Math.sin(a)];
});
const spire=[
  hull([...ring3(taper(towerTop,.995),z(30.46)),...ring3(squareSpire,z(30.82))]),
  hull([...ring3(squareSpire,z(30.82)),...ring3(octSpire,z(34.15))]),
  hull([...ring3(octSpire,z(34.15)),[-16.76,1.15,z(47.65)]]),
];
const stairOutline=[
  [-16.66,-1.44],[-16.67,-2.79],[-16.14,-3.22],[-14.55,-3.21],[-14.56,-1.26],
];
const stair=roofed(stairOutline,[[0,0,20.67],[0,1.11,24.07]]);
const riderOutline=Array.from({length:8},(_,i)=>{
  const a=(i+.5)*Math.PI/4;
  return [13.58+.94*Math.cos(a),1.33+.94*Math.sin(a)];
});
const rider=hull([
  ...ring3(riderOutline,z(27.7)),...ring3(riderOutline,z(31.07)),[13.58,1.33,z(36.53)],
]);
const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
const shift=(at,offset)=>(u,d)=>at(u+offset,d);
function edgeAt(p,q,t=.5) {
  const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);
  return face(p[0]+t*dx,p[1]+t*dy,dy/l,-dx/l);
}
function pier(at,width,reach,top) {
  const row=(d,h,w)=>ring3([at(-w/2,-.27),at(w/2,-.27),at(w/2,d),at(-w/2,d)],z(h));
  return hull([...row(reach,groundNap+base,width),...row(reach,top-1.10,width),
    ...row(reach*.64,top-.54,width*.93),...row(.04,top,width*.85)]);
}
function band(at,width,height,projection) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.19,height-.49),...row(projection,height),...row(projection,height+.09),...row(-.18,height+.24)]);
}
const piers=[
  [-19.45,-1.08,-1,0,1.08,.97,19.75],[-19.44,3.40,-1,0,1.08,.95,20.85],
  [-18.54,-1.40,0,-1,.91,.89,19.75],[-18.64,4.02,0,1,.91,.88,19.97],
  [-4.05,-6.41,0,-1,.92,.89,14.72],[1.14,-6.39,0,-1,.92,.89,14.73],
  [-8.67,9.16,0,1,.93,.87,14.83],[-3.53,9.16,0,1,.93,.87,14.84],
  [1.50,9.16,0,1,.93,.88,14.87],[-14.15,8.74,-1,0,.92,.86,13.63],
  [6.98,-13.72,-1,0,1.05,1.27,14.52],[20.47,-13.73,1,0,1.03,1.30,14.51],
  [20.45,-9.79,1,0,1.00,1.29,14.56],[6.98,-9.81,-1,0,1.05,1.31,14.59],
].map(([x,y,nx,ny,w,d,h])=>pier(face(x,y,nx,ny),w,d,h));
const towerRim=towerTop.map((p,i)=>edgeAt(p,towerTop[(i+1)%towerTop.length]));
const bands=towerRim.flatMap(at=>[band(at,4.88,23.15,.22),band(at,5.00,29.80,.24)]);
const dormers=[
  [-6.33,3.91,1],[-1.05,3.94,1],[-7.30,-1.60,-1],[-1.80,-1.60,-1],
].map(([x,y,side])=>roofed(rect(x-.65,Math.min(y,y-side*1.52),x+.65,Math.max(y,y-side*1.52)),[
  [1.21,0,23.02-1.21*x],[-1.21,0,23.02+1.21*x],
]));
function arch(at,width,sill,shoulder,crown,depth) {
  const high=crown-shoulder;
  const outline=[[-width/2,sill],[width/2,sill],[width/2,shoulder],
    [.34*width,shoulder+.44*high],[.15*width,shoulder+.76*high],[0,crown],
    [-.15*width,shoulder+.76*high],[-.34*width,shoulder+.44*high],[-width/2,shoulder]];
  const ramp=(depth+.36)*.63;
  const row=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...row(-depth,-ramp),...row(.36,ramp)]);
}
const front=face(-19.46,1.26,-1,0);
const holes=[
  arch(front,2.0,6.84,9.54,10.82,.74),
  arch(front,2.64,7.10,9.64,11.38,.29),
  arch(front,2.04,12.15,18.38,20.32,.62),
  arch(face(-14.47,-6.68,-1,0),1.03,7.60,9.21,10.01,.36),
  arch(face(-14.06,6.85,-1,0),1.66,9.87,13.11,14.31,.45),
  arch(face(13.71,-13.68,0,-1),2.63,9.07,13.55,16.73,.63),
  arch(face(10.21,-13.68,0,-1),1.46,9.19,12.37,14.45,.49),
  arch(face(17.16,-13.68,0,-1),1.46,9.19,12.37,14.45,.49),
  arch(face(13.67,-13.68,0,-1),1.20,17.41,18.05,18.84,.32),
  arch(face(12.88,17.34,0,1),2.88,10.34,13.92,16.53,.61),
  arch(face(-1.22,23.66,0,1),2.50,7.21,8.13,9.01,.32),
];
for(const x of [-11.31,-6.56,-1.51,3.61]) {
  holes.push(arch(face(x,-6.39,0,-1),1.72,9.33,12.99,14.51,.56));
  holes.push(arch(face(x,9.16,0,1),1.70,9.38,12.96,14.51,.53));
}
for(const [x,y,nx,ny] of [[24.21,-.85,.74,-.68],[25.30,1.58,1,0],[24.25,4.10,.74,.68]]) {
  holes.push(arch(face(x,y,nx,ny),1.72,10.17,15.99,17.24,.58));
}
for(const [i,at] of towerRim.entries()) {
  for(const s of [-1.12,1.12]) holes.push(arch(shift(at,s),1.25,24.01,27.67,28.96,.79));
  if(i===0||i===2) for(const s of [-1.18,0,1.18]) holes.push(arch(shift(at,s),.76,16.55,20.20,21.16,.41));
}
const church=union([
  nave,northAisle,southAisle,crossing,northernArm,southernArm,choir,chapelNorth,chapelSouth,
  baptisteryNorth,baptisterySouth,courtyardLink,peaceChapel,sacristy,passage,outbuildingsLink,
  outbuilding,parsonage,parsonageWing,parsonageProjection,parsonageFront,...towerStages,...spire,stair,rider,
  ...piers,...bands,...dormers,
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
    name:'Sint Nicolaas (Schalkhaar)',origin,xAxis,groundOffsetMetres:-.05,groundHeight:49.75,
    groundSamplePoints:[[-22.72,1.68],[-18.43,7.29],[-13.27,13.00],[-7.91,14.79],[-7.92,24.69],
      [.58,26.06],[5.65,21.21],[14.11,19.76],[17.52,26.25],[12.08,30.69],[6.43,34.94],[-2.32,36.00],
      [-11.08,37.06],[-19.46,38.52],[-19.56,48.41],[-11.82,50.64],[-1.93,50.74],[4.42,47.21],
      [8.76,43.12],[15.23,46.57],[25.07,46.61],[30.35,42.00],[33.64,35.35],[30.46,28.68],
      [24.65,24.54],[29.81,19.79],[29.84,9.91],[27.59,4.15],[26.27,-5.11],[24.22,-14.16],
      [16.81,-16.66],[6.91,-16.67],[3.21,-10.47],[-5.86,-9.66],[-14.66,-10.10],[-19.40,-4.69]],
    replacesBuildings:['NL.IMBAG.Pand.0150100000026401'],
  },
  title:'Sint-Nicolaaskerk in Schalkhaar',
});
