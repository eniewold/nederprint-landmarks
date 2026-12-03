// H.H. Simon en Judaskerk in Ootmarsum. De kerk bestaat uit een schip
// met lessenaarsdaken, een dubbel transept, een driezijdig koor met
// sacristie en het negentiende-eeuwse westelijke daktorentje.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='heilig-hart-simon-en-judaskerk-ootmarsum';
const origin=[257754,492142];
const angle=-12.8*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=39.56;
const base=-.66;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const d=Math.hypot(a,b,1);
    return solid.trimByPlane([a/d,b/d,-1/d],-z(c)/d);
  },prism(outline,base,40));
}
const naveRoof=[[.004,.969,56.38],[.019,-.966,58.86]];
const nave=roofed(rect(-18.67,-4.04,20.05,6.42),naveRoof);
const northAisle=roofed([
  [-18.69,5.81],[-18.69,11.57],[-1.78,11.85],[-1.72,5.81],
],[[.009,-.409,54.09]]);
const southAisle=roofed([
  [-18.59,-8.84],[-18.13,-9.36],[-1.65,-9.40],[-1.62,-3.69],[-18.48,-3.67],
],[[.002,.488,53.35]]);
const westTransept=roofed([
  [-1.76,-9.70],[-1.36,-10.65],[9.15,-10.79],[9.24,-10.31],
  [9.13,13.43],[-1.31,13.41],[-1.76,11.39],
],[[.925,-.012,54.40],[-.929,-.007,61.20]]);
const eastTransept=roofed([
  [9.12,-10.79],[15.10,-10.76],[15.57,-10.20],[15.53,13.29],
  [15.40,13.39],[9.05,13.42],
],[[1.565,.004,38.48],[-1.54,.009,76.16]]);
const choirOutline=[
  [14.55,-4.00],[20.53,-3.97],[23.58,-1.06],[23.78,-.31],
  [23.68,3.54],[23.34,4.35],[20.76,6.63],[14.60,6.34],
];
const choir=roofed(choirOutline,[
  ...naveRoof,[-1.34,.020,85.10],[-.950,.718,76.11],[-.919,-.689,77.32],
]);
const northSacristy=roofed([
  [15.28,7.36],[20.86,7.36],[20.86,12.91],[20.42,13.36],[15.48,13.38],
],[[.012,-.938,59.79]]);
const sacristyJoin=roofed(rect(15.43,6.01,20.87,8.35),[[.012,-.938,59.79]]);
const southAnnex=roofed([
  [15.43,-8.67],[16.00,-9.27],[19.71,-9.25],[19.59,-4.37],[15.35,-4.34],
],[[.049,-.033,41.60]]);

// Het hoge westfront draagt het houten torentje. Het eerste dakdeel
// loopt van de gevel omhoog naar de vierkante onderbouw.
const westFront=roofed([
  [-19.05,-2.62],[-19.17,4.24],[-14.99,4.35],[-14.91,-2.58],
],[[.20,.95,62.01],[.12,-1.02,62.25],[0,0,58.94]]);
const towerCentre=[-15.49,1.08];
const sq=w=>rect(towerCentre[0]-w/2,towerCentre[1]-w/2,towerCentre[0]+w/2,towerCentre[1]+w/2);
const oct=w=>Array.from({length:8},(_,i)=>{
  const a=(i+.5)*Math.PI/4;
  const r=w/(2*Math.cos(Math.PI/8));
  return [towerCentre[0]+r*Math.cos(a),towerCentre[1]+r*Math.sin(a)];
});
function transition(lower,w0,upper,w1,profile=sq) {
  return hull([...ring3(profile(w0),z(lower)),...ring3(profile(w1),z(upper))]);
}
const towerLower=[
  transition(51.80,4.90,59.18,6.16),
  transition(59.18,6.16,60.18,5.36),
  transition(60.18,5.36,63.02,4.87),
  transition(63.02,4.87,63.34,5.25),
  transition(63.34,5.25,63.58,4.53),
  transition(63.58,4.53,66.36,4.30),
  transition(66.36,4.30,66.78,4.81),
  transition(66.78,4.81,67.14,4.19),
];
const lantern=[
  transition(66.99,3.96,67.58,3.55,oct),
  transition(67.58,3.55,70.26,3.55,oct),
  transition(70.26,3.55,70.73,4.24,oct),
  transition(70.73,4.24,71.68,3.31,oct),
  transition(71.68,3.31,72.34,1.94,oct),
  hull([...ring3(oct(1.94),z(72.34)),[-15.33,.88,z(76.12)]]),
];

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
const shift=(at,offset)=>(u,d)=>at(u+offset,d);
function edgeAt(p,q,t=.5) {
  const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);
  return face(p[0]+t*dx,p[1]+t*dy,dy/l,-dx/l);
}
function pier(at,width,reach,top) {
  const row=(d,h,w)=>ring3([at(-w/2,-.28),at(w/2,-.28),at(w/2,d),at(-w/2,d)],z(h));
  return hull([...row(reach,groundNap+base,width),...row(reach,top-1.42,width),
    ...row(reach*.73,top-.69,width*.92),...row(.08,top,width*.85)]);
}
function band(at,width,height,projection) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.18,height-.49),...row(projection,height),...row(projection,height+.09),...row(-.18,height+.24)]);
}

const piers=[
  // Schuine hoekberen en rechte tussensteunberen volgen de BAG-contour.
  [-18.70,-8.77,-.71,-.71,1.08,1.02,48.32],[-18.73,11.09,-.71,.71,1.08,1.10,48.69],
  [-19.04,-3.02,-1,0,1.12,.47,53.65],[-18.87,4.89,-1,0,1.34,.66,53.74],
  [-1.48,-10.36,-.71,-.71,1.00,1.52,50.57],[-1.78,13.04,-.71,.71,1.00,1.24,50.64],
  [8.88,-10.73,0,-1,.91,1.56,50.71],[8.71,13.40,0,1,.92,1.61,52.89],
  [15.41,-10.48,.71,-.71,1.04,1.38,51.57],[15.03,13.39,0,1,.91,1.48,52.99],
  [20.76,12.92,.71,.71,.92,1.07,46.94],
  [20.32,-3.79,.45,-.89,.94,1.55,51.88],[23.40,-1.08,.91,-.41,.94,1.65,51.88],
  [23.55,3.84,.94,.33,.94,1.56,51.86],[20.69,6.45,.31,.95,.94,1.35,52.11],
].map(([x,y,nx,ny,w,d,h])=>pier(face(x,y,nx,ny),w,d,h));
const bands=[
  band(face(-10.23,-9.39,0,-1),16.11,48.50,.24),
  band(face(-10.31,11.70,0,1),16.32,48.89,.25),
  band(face(-19.10,.85,-1,0),6.29,56.90,.26),
];
const dormers=[
  roofed(rect(-6.46,3.21,-4.57,5.50),[[1.05,0,61.83],[-1.05,0,50.25],[0,-1.05,58.77]]),
  roofed(rect(-7.12,-3.27,-5.51,-1.62),[[1.16,0,63.95],[-1.16,0,49.29],[0,1.13,60.05]]),
];

function arch(at,width,sill,shoulder,crown,depth,type='pointed') {
  const cap=type==='rounded'?Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [width/2*Math.cos(a),shoulder+(crown-shoulder)*Math.sin(a)];
  }):[[width/2,shoulder],[.34*width,shoulder+.44*(crown-shoulder)],
    [.15*width,shoulder+.76*(crown-shoulder)],[0,crown],
    [-.15*width,shoulder+.76*(crown-shoulder)],[-.34*width,shoulder+.44*(crown-shoulder)],[-width/2,shoulder]];
  const outline=[[-width/2,sill],[width/2,sill],...cap];
  const ramp=(depth+.36)*.58;
  const row=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...row(-depth,-ramp),...row(.36,ramp)]);
}
const west=face(-19.10,.78,-1,0);
const southPortal=face(-9.78,-9.38,0,-1);
const northPortal=face(-10.49,11.72,0,1);
const holes=[
  arch(west,2.52,39.82,43.35,45.55,.67),
  arch(west,3.38,40.31,43.37,46.35,.27),
  arch(shift(west,-1.23),1.01,49.97,51.65,52.49,.33),
  arch(shift(west,1.23),1.01,49.97,51.65,52.49,.33),
  arch(southPortal,2.25,39.77,42.57,44.10,.62,'rounded'),
  arch(southPortal,3.64,40.22,43.12,45.21,.31,'rounded'),
  arch(northPortal,2.32,40.13,42.64,44.23,.55,'rounded'),
  arch(northPortal,3.32,40.43,43.0,45.06,.28,'rounded'),
  arch(face(18.74,-9.27,0,-1),1.18,40.20,41.39,41.79,.29),
  arch(face(20.86,10.86,1,0),1.23,41.75,44.31,45.22,.39),
  arch(face(17.80,13.39,0,1),1.25,41.55,44.21,45.01,.38),
];
for(const [x,w] of [[-15.79,1.55],[-5.25,1.72]]) {
  holes.push(arch(face(x,-9.38,0,-1),w,42.88,46.00,47.55,.55));
}
for(const [x,w] of [[-15.97,1.53],[-5.67,1.84]]) {
  const y=11.57+(x+18.69)*.0165;
  holes.push(arch(face(x,y,0,1),w,42.87,46.04,47.66,.53));
}
for(const [x,y,side,w,sill,shoulder,head] of [
  [3.27,-10.72,-1,2.78,42.28,47.55,49.82],[12.15,-10.75,-1,2.15,42.49,48.47,50.49],
  [3.48,13.41,1,2.75,42.54,47.5,49.70],[12.35,13.39,1,2.26,42.90,48.49,50.36],
]) {
  const at=face(x,y,0,side);
  holes.push(arch(at,w,sill,shoulder,head,.66),arch(at,.90,53.66,54.64,55.55,.28,'rounded'));
}
for(const [x,y,nx,ny] of [[21.96,-2.6,.69,-.72],[23.74,1.57,1,0],[22.38,5.23,.67,.74]]) {
  holes.push(arch(face(x,y,nx,ny),2.24,42.53,49.38,51.57,.62));
}
const towerFace=towerCentre;
for(const [nx,ny] of [[0,1],[1,0],[0,-1],[-1,0]]) {
  const at=face(towerFace[0]+2.20*nx,towerFace[1]+2.20*ny,nx,ny);
  for(const s of [-.97,.97]) holes.push(arch(shift(at,s),.93,63.87,64.72,65.52,.40,'rounded'));
}
const lanternOct=oct(3.55);
for(let i=0;i<lanternOct.length;i++) {
  holes.push(arch(edgeAt(lanternOct[i],lanternOct[(i+1)%lanternOct.length]),.93,67.75,68.89,69.66,.58,'rounded'));
}
const church=union([
  nave,northAisle,southAisle,westTransept,eastTransept,choir,northSacristy,sacristyJoin,southAnnex,westFront,
  ...towerLower,...lantern,...dormers,...piers,...bands,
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
    name:'Heilig Hart Simon en Judaskerk (Ootmarsum)',origin,xAxis,groundOffsetMetres:-.05,groundHeight:82.65,
    groundSamplePoints:[[-21.51,1.79],[-21.83,6.53],[-21.89,10.33],[-20.6,14.18],[-16.75,13.99],
      [-11.76,14.08],[-6.76,14.17],[-3.57,16.51],[-.08,15.94],[4.85,15.79],[8.22,17.41],[11.63,15.81],
      [15.18,17.24],[18.72,15.76],[22.48,15.91],[23.82,12.33],[23.31,7.59],[26.82,6.2],
      [27.12,2.13],[24.06,-6.58],[22.17,-10.27],[18.9,-12.44],
      [15.53,-14.19],[11.64,-13.94],[7.41,-14.71],[3.93,-13.15],[-.54,-14.14],[-4.25,-13.33],
      [-8.27,-11.79],[-13.26,-11.78],[-17.96,-12.53],[-21.46,-10.81],[-20.96,-7.09],[-21.78,-2.88]],
    replacesBuildings:['NL.IMBAG.Pand.1774100000241474'],
  },
  title:'H.H. Simon en Judaskerk in Ootmarsum',
});
