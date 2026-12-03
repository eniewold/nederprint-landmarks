// Sint Joseph in Nieuw Heeten. De langskap, polygonale koorsluitingen,
// zes dakerkers en ingebouwde westtoren volgen BAG, 3DBAG en AHN.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='sint-joseph-nieuw-heeten';
const origin=[220771,481817];
const angle=49.65*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=11.39;
const base=-.66;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const d=Math.hypot(a,b,1);
    return solid.trimByPlane([a/d,b/d,-1/d],-z(c)/d);
  },prism(outline,base,40));
}
const naveRoof=[[.031,1.259,25.783],[-.029,-1.144,26.356]];
const nave=roofed([
  [-11.75,-4.75],[10.23,-4.72],[12.52,-2.36],[12.52,2.38],[10.45,4.61],[-11.36,4.63],
],naveRoof);
const northernOutline=[
  [-11.356,4.59],[10.83,4.56],[12.0,4.71],[12.0,7.064],[10.75,8.398],
  [10.33,8.72],[-12.326,9.278],[-12.346,8.517],[-11.324,8.508],
];
const southernOutline=[
  [-11.88,-7.833],[-3.96,-8.273],[4.93,-8.261],[11.26,-8.345],
  [12.13,-6.61],[12.19,-4.80],[10.36,-4.34],[-11.86,-4.62],
];
const northAisle=roofed(northernOutline,[[ -.015,-.776,24.061],[.886,-.010,27.453]]);
const southAisle=roofed(southernOutline,[[.016,.834,23.997],[.867,-.013,27.306],[-.945,.270,30.223]]);
const choirOutline=[
  [10.50,-4.84],[13.93,-4.31],[14.20,-3.343],[15.671,-1.286],[15.739,1.883],
  [14.40,3.795],[11.96,4.710],[10.41,4.56],
];
const choir=roofed(choirOutline,[...naveRoof,[-1.265,-.863,41.546],[-1.247,.895,41.302]]);
const southwestPier=roofed([
  [-12.64,-7.115],[-11.78,-7.066],[-11.78,-7.835],[-12.591,-7.894],
],[[.867,-.013,27.306]]);
const northHip=roofed([
  [-11.73,2.50],[-8.26,2.46],[-8.26,5.19],[-9.25,6.78],[-11.39,7.87],[-11.428,5.39],[-11.722,5.39],
],[[.886,-.01,27.453],[-.015,-.776,24.061]]);
const sacristyFlat=roofed([
  [4.934,-10.345],[12.70,-10.346],[12.70,-4.884],[11.71,-4.89],
  [11.55,-7.58],[4.934,-8.188],
],[[ -.001,.012,14.518]]);
const sacristyJoin=roofed(rect(11.51,-5.03,13.97,-4.25),[[0,0,14.43]]);
const sacristyRoof=roofed([
  [12.16,-10.344],[17.601,-10.343],[17.613,-3.348],[14.23,-3.349],
  [13.49,-4.70],[12.11,-4.93],
],[[-1.119,.021,35.866],[.116,-1.582,8.074],[1.110,-.030,1.431],[.021,1.540,31.535]]);

const towerFoot=[
  [-11.867,-2.254],[-6.352,-2.225],[-6.348,3.170],[-11.760,3.235],
];
const towerCentre=[-9.17,.466];
const taper=(poly,f)=>poly.map(([x,y])=>[
  towerCentre[0]+(x-towerCentre[0])*f,towerCentre[1]+(y-towerCentre[1])*f,
]);
const towerMiddle=taper(towerFoot,.983);
const towerTop=taper(towerFoot,.963);
const towerStages=[
  prism(towerFoot,base,z(20.35)),
  prism(towerMiddle,z(20.25),z(26.72)),
  prism(towerTop,z(26.62),z(30.99)),
];
const towerPoint=[-9.53,.59,z(39.62)];
const spire=hull([...ring3(taper(towerTop,.988),z(30.65)),
  ...ring3(taper(towerFoot,1.044),z(31.03)),towerPoint]);
function towerBand(outline,h,projection) {
  return hull([...ring3(taper(outline,.988),z(h-.56)),...ring3(taper(outline,1+projection),z(h)),
    ...ring3(taper(outline,1+projection),z(h+.08)),...ring3(taper(outline,.992),z(h+.22))]);
}
const towerBands=[
  towerBand(towerFoot,15.48,.022),towerBand(towerMiddle,26.38,.021),towerBand(towerTop,30.80,.034),
];
const turretBase=[
  [-11.46,-3.22],[-10.89,-3.77],[-9.95,-3.73],[-9.41,-3.20],[-9.45,-1.83],[-11.50,-1.83],
];
const stairTurret=prism(turretBase,base,z(23.37));
const stairCap=hull([...ring3(turretBase,z(23.25)),[-10.48,-2.75,z(25.46)]]);

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
const shift=(at,offset)=>(u,d)=>at(u+offset,d);
function edgeAt(p,q,t=.5) {
  const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);
  return face(p[0]+t*dx,p[1]+t*dy,dy/l,-dx/l);
}
const towerSides=towerTop.map((p,i)=>edgeAt(p,towerTop[(i+1)%towerTop.length]));
const towerFront=edgeAt(towerFoot[3],towerFoot[0]);
const north=x=>face(x,9.280-(x+12.33)*.0242,.0242,1);
const south=x=>face(x,x<-3.95?-7.837-(x+11.89)*.055:-8.265,x<-3.95?-.055:0,-1);

function pier(at,width,reach,top) {
  const row=(d,h,w)=>ring3([at(-w/2,-.25),at(w/2,-.25),at(w/2,d),at(-w/2,d)],z(h));
  return hull([...row(reach,groundNap+base,width),...row(reach,top-1.08,width),
    ...row(reach*.66,top-.56,width*.90),...row(.04,top,width*.83)]);
}
const piers=[];
for(const [x,w,reach,h] of [[-11.23,.90,.86,16.58],[-6.55,.93,1.02,16.64],
  [-3.23,.90,.74,16.62],[.35,.90,.99,16.62],[3.60,.91,.58,16.72],[7.00,.92,.99,16.52]]) {
  piers.push(pier(north(x),w,reach,h));
}
for(const [x,w,reach] of [[-1.10,.88,.59],[2.30,.90,.61]]) {
  piers.push(pier(south(x),w,reach,16.50));
}
for(const [x,y,nx,ny] of [[10.49,8.58,.53,.85],[11.84,7.25,.78,.62],
  [15.65,-1.25,.84,-.54],[15.69,1.77,.84,.54],[14.32,3.81,.61,.79]]) {
  piers.push(pier(face(x,y,nx,ny),.79,.52,18.48));
}

function band(at,width,height,projection) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.19,height-.45),...row(projection,height),
    ...row(projection,height+.09),...row(-.18,height+.23)]);
}
function wallGable(at) {
  const front=at(0,.15);
  const lower=[at(-1.28,-.48),at(1.28,-.48),at(1.28,-.17),at(-1.28,-.17)];
  const upper=[at(-1.28,-.48),at(1.28,-.48),at(1.28,.13),at(-1.28,.13)];
  return hull([...ring3(lower,z(29.48)),...ring3(upper,z(30.10)),
    [...at(0,-.52),z(32.22)],[...front,z(32.01)]]);
}
const gables=towerSides.map(wallGable);
function dial(at) {
  const ring=(depth,radius,drop)=>Array.from({length:20},(_,i)=>{
    const angle=i*Math.PI/10;
    return [...at(radius*Math.cos(angle),depth),z(31.13+radius*Math.sin(angle)+drop)];
  });
  return hull([...ring(-.19,.67,-.49),...ring(.18,.58,0)]);
}
const dials=towerSides.map(dial);
const mouldings=[
  band(north(-.53),20.50,13.33,.12),band(south(.12),7.91,13.36,.11),
  band(towerFront,5.40,15.40,.13),band(face(15.68,.37,1,0),2.70,13.84,.12),
];
const steps=[
  prism(rect(-12.42,-.95,-11.72,1.93),base,z(11.62)),
  prism(rect(-12.19,-.90,-11.72,1.87),base,z(11.81)),
];

function arch(at,width,sill,shoulder,crown,depth,type='pointed') {
  const cap=type==='rounded'?Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [width/2*Math.cos(a),shoulder+(crown-shoulder)*Math.sin(a)];
  }):[
    [width/2,shoulder],[.34*width,shoulder+.44*(crown-shoulder)],
    [.15*width,shoulder+.76*(crown-shoulder)],[0,crown],
    [-.15*width,shoulder+.76*(crown-shoulder)],[-.34*width,shoulder+.44*(crown-shoulder)],
    [-width/2,shoulder],
  ];
  const outline=[[-width/2,sill],[width/2,sill],...cap];
  const row=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...row(-depth,-.69),...row(.47,.54)]);
}
function pane(at,width,sill,head,depth) {
  const outline=[[-width/2,sill],[width/2,sill],[width/2,head],[-width/2,head]];
  const row=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...row(-depth,-.56),...row(.35,.52)]);
}
const dormerData=[
  [-3.24,5.23,1,[1.002,0,26.573],[-1.004,.011,20.033]],
  [3.72,5.36,1,[1.040,.027,19.377],[-1.038,.029,27.099]],
  [9.47,5.34,1,[1.301,-.007,11.013],[-1.253,.067,34.959]],
  [-3.42,-4.22,-1,[1.034,-.043,26.729],[-.987,.004,19.993]],
  [3.56,-4.63,-1,[1.057,-.024,19.517],[-.99,.004,26.889]],
  [9.37,-4.57,-1,[1.279,-.039,11.215],[-1.234,.002,34.899]],
];
const dormers=dormerData.map(([x,y,side,westRoof,eastRoof])=>{
  const inner=side>0?2.36:-2.20;
  return roofed(rect(x-1.58,Math.min(inner,y),x+1.57,Math.max(inner,y)),[westRoof,eastRoof]);
});

const holes=[
  arch(towerFront,2.24,11.75,14.00,15.61,.62,'rounded'),
  arch(towerFront,2.75,11.75,14.05,15.97,.28,'rounded'),
  arch(towerFront,1.05,16.04,21.88,23.18,.59),
  arch(shift(towerFront,-1.09),.96,16.04,20.98,22.26,.55),
  arch(shift(towerFront,1.09),.96,16.04,20.98,22.26,.55),
  arch(face(-11.49,-2.92,-1,0),.55,20.17,21.31,22.1,.38),
];
for(const [x,w] of [[-9.70,1.24],[-5.52,1.29],[-2.16,1.25],[1.64,1.26],
  [4.99,1.29],[8.74,1.25]]) holes.push(arch(north(x),w,14.01,15.69,16.65,.52));
for(const [x,w] of [[-10.30,1.31],[-7.04,1.68],[-3.74,1.69],[-.32,1.70],[3.17,1.69]]) {
  holes.push(arch(south(x),w,13.55,15.22,16.14,.49));
}
for(const [at,w] of [[face(-12.330,8.89,-1,0),.82],[face(-11.73,5.02,-1,0),1.25],
  [face(-12.08,-7.53,-1,0),1.09],[face(11.44,7.76,.80,.60),1.24]]) {
  holes.push(arch(at,w,13.32,15.67,16.66,.47));
}
for(const [i,t,w] of [[2,.49,1.49],[3,.51,1.76],[4,.54,1.55]]) {
  holes.push(arch(edgeAt(choirOutline[i],choirOutline[i+1],t),w,14.18,18.39,19.83,.56));
}
for(const [y,w] of [[-8.67,1.20],[-5.58,1.16]]) {
  holes.push(pane(face(17.612,y,1,0),w,12.76,15.32,.43));
}
holes.push(arch(face(15.47,-10.345,0,-1),1.13,11.79,13.91,14.42,.36),
  pane(face(9.47,-10.345,0,-1),1.72,12.14,13.32,.35));
for(const [i,at] of towerSides.entries()) {
  holes.push(arch(at,1.10,26.99,29.24,30.38,.70));
  for(const s of [-1.46,1.46]) holes.push(arch(shift(at,s),.77,27.14,29.15,30.06,.38));
  if(i===2) for(const s of [-.50,.50]) holes.push(arch(shift(at,s),.78,19.72,21.39,22.10,.45));
}
for(const [x,y,side] of dormerData) {
  const at=face(x,y,0,side);
  for(const s of (x>8?[0]:[-.51,.51])) {
    holes.push(arch(shift(at,s),x>8?.95:.82,20.46,21.36,22.21,.40));
  }
}

const church=union([
  nave,northAisle,southAisle,choir,northHip,southwestPier,sacristyFlat,sacristyJoin,sacristyRoof,
  ...dormers,...towerStages,...towerBands,...gables,...dials,spire,stairTurret,stairCap,
  ...piers,...mouldings,...steps,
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
    name:'Sint Joseph (Nieuw Heeten)',origin,xAxis,groundOffsetMetres:-.05,groundHeight:54.51,
    groundSamplePoints:[[-14.28,-6.22],[-14.44,-3.81],[-14.59,.18],[-14.48,3.8],[-14.2,7.46],
      [-13.87,10.52],[-10.75,11.44],[-7.22,11.61],[-3.68,11.39],[-.04,11.47],[3.52,11.39],
      [7.28,11.38],[10.56,10.65],[13.33,8.38],[13.82,5.78],[16.16,4.35],[17.59,1.83],
      [17.71,-.84],[18.88,-4.33],[19.25,-7.11],[19.21,-10.49],[16.3,-11.96],[12.69,-11.98],
      [9.23,-11.97],[5.50,-11.56],[2.68,-10.45],[-1.04,-10.19],[-5.38,-9.47],[-9.28,-8.55]],
    replacesBuildings:['NL.IMBAG.Pand.0177100000188255'],
  },
  title:'Sint Joseph in Nieuw Heeten',
});
