// Maria Geboortekerk in Losser. De drie hallenkappen, koorsluiting,
// dwarsschip, octogonale toren, lage tussenbouw en pastorie zijn aparte bouwdelen.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='maria-geboortekerk-losser';
const origin=[265343,476239];
const angle=-59.90*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=36.50;
const base=-.80;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const d=Math.hypot(a,b,1);
    return solid.trimByPlane([a/d,b/d,-1/d],-z(c)/d);
  },prism(outline,base,40));
}
const mainRoof=[[-.004,1.914,64.981],[.002,-1.937,53.699]];
const nave=roofed([
  [-34.70,-7.866],[9.90,-7.48],[9.97,1.78],[-34.752,2.127],
  [-34.745,-1.065],[-34.127,-1.248],[-34.125,-4.43],[-34.717,-4.854],
],mainRoof);
const choirOutline=[
  [9.44,-7.487],[10.23,-7.31],[13.783,-6.10],[13.787,-.117],
  [10.33,1.754],[9.38,1.76],
];
const choir=roofed(choirOutline,[...mainRoof,[-1.133,1.854,75.794],
  [-1.125,-1.855,64.897],[-2.141,.003,80.315]]);
const northAisle=roofed([
  [-33.388,1.56],[9.56,1.56],[12.33,2.91],[13.058,4.84],
  [10.60,7.98],[-33.385,8.018],
],[[.008,-1.777,63.543],[-.008,1.909,47.028],[2.215,-.026,122.606],
  [-1.447,-.839,71.062],[-1.458,.855,63.564]]);
const southAisle=roofed([
  [-33.295,-14.145],[10.18,-14.075],[12.132,-10.559],[12.658,-10.55],
  [9.89,-7.398],[-33.29,-7.59],
],[[-.004,1.775,73.857],[.004,-1.928,35.688],[2.080,.039,118.666],
  [-1.459,.834,76.068],[-1.496,-.849,59.047]]);
const wing=roofed([
  [-10.53,7.53],[3.71,7.55],[3.73,14.184],[-10.34,14.181],
],[[-.009,1.905,35.113],[.006,-1.88,75.792],[1.825,-.032,68.589],[-2.036,.012,56.501]]);
const wingGables=[
  roofed(rect(-8.98,12.11,-4.29,14.187),[[1.812,.077,63.977],[-2.115,.095,38.382]]),
  roofed(rect(-2.39,12.16,2.23,14.188),[[1.992,.028,53.247],[-2.019,.100,51.791]]),
];
const northEntry=roofed([
  [-16.998,7.96],[-12.117,7.95],[-10.33,9.20],[-10.33,11.247],[-16.998,11.247],
],[[.005,-1.846,62.103],[1.572,-.045,68.343]]);
const northReturns=roofed([
  [3.42,8.58],[3.69,8.61],[3.69,13.139],[4.86,13.139],[4.86,13.935],[3.42,13.935],
],[[ -2.036,.012,56.501]]);
const southEntry=roofed([
  [-2.49,-13.93],[-2.494,-17.871],[2.238,-17.849],[2.236,-17.012],
  [3.034,-17.012],[3.044,-13.91],
],[[ -.008,.821,53.681]]);

const sacristy=roofed([
  [10.50,-9.62],[13.69,-6.10],[14.67,-5.56],[14.56,.36],[13.82,.33],
  [13.77,3.10],[11.74,4.18],[10.50,3.32],
],[[.0,.0,43.04]]);
const linkNorth=roofed([
  [3.55,7.88],[10.24,7.63],[14.81,8.48],[18.89,8.41],[20.15,8.15],
  [20.15,10.503],[3.56,10.503],
],[[.001,.006,40.244]]);
const linkSouth=roofed([
  [11.69,-10.43],[12.695,-10.48],[12.695,-13.365],[17.71,-13.365],
  [17.71,-2.36],[15.11,-.11],[14.53,.39],[13.57,-1.0],[12.16,-7.16],
],[[ -.007,.004,39.942]]);
const lowerCourt=roofed([
  [9.56,-8.13],[11.71,-9.68],[12.52,-9.60],[17.71,-2.36],[17.48,8.65],[14.67,8.62],[9.63,8.08],
],[[0,0,39.58]]);
const linkCross=roofed([
  [17.53,-13.36],[18.224,-13.362],[18.223,-10.296],[22.666,-10.291],
  [22.666,-4.281],[23.25,-2.50],[23.24,13.54],[22.36,13.54],[22.36,11.62],
  [20.145,11.62],[20.14,10.37],[18.75,8.48],[14.96,8.63],[14.98,4.95],[17.34,-2.52],
],[[0,0,40.37]]);
const linkTop=roofed([
  [17.60,-13.37],[18.232,-13.37],[18.232,-10.30],[22.677,-10.30],
  [22.677,-4.26],[23.17,-2.50],[19.04,-.11],[17.55,-2.48],
],[[0,0,41.445]]);

const pastorie=roofed([
  [22.35,-2.635],[36.056,-2.651],[36.084,13.567],
  [22.354,13.549],
],[[-.008,1.848,50.519],[.01,-1.847,70.218],[1.819,-.003,4.742],
  [-1.823,.001,111.065],[-.004,-.001,50.552]]);
const pastorProjection=roofed([
  [32.94,2.749],[38.145,2.749],[38.15,8.418],[35.91,8.674],[32.94,8.675],
],[[.014,1.775,40.044],[.006,-1.763,60.009],[-.004,-.001,50.552]]);
const pastorBay=roofed([
  [27.777,12.47],[30.918,12.47],[30.922,14.329],[27.776,14.329],
],[[2.111,.35,-16.842],[-1.695,.005,98.479]]);
const porch=roofed([
  [35.844,8.458],[39.868,8.433],[39.884,14.006],[36.234,14.025],[36.225,13.56],[35.841,13.56],
],[[-.004,.006,40.626]]);
const pastorLinkAnnex=roofed([
  [22.36,-4.261],[30.65,-4.265],[30.66,-2.39],[22.36,-2.41],
],[[.002,.479,41.783]]);
function steppedGable(at,steps,baseNap) {
  return union(steps.map(([half,height])=>{
    const row=(d,h)=>ring3([at(-half,-.52),at(half,-.52),at(half,d),at(-half,d)],z(h));
    return hull([...row(-.11,baseNap),...row(.11,baseNap+.40),...row(.11,height)]);
  }));
}
const pastorieGables=[
  steppedGable((u,d)=>[29.33+u,14.325+d],
    [[1.52,47.10],[1.25,47.82],[.96,48.46],[.68,49.12],[.36,49.78]],45.68),
  steppedGable((u,d)=>[38.14+d,5.58+u],
    [[2.78,46.38],[2.35,47.13],[1.88,47.91],[1.42,48.67],[.96,49.44],[.49,50.2]],44.90),
];
const chimneys=[
  prism(rect(32.84,4.97,33.95,6.03),z(48.72),z(52.62)),
  prism(rect(26.77,9.20,27.68,10.18),z(49.72),z(52.12)),
  prism(rect(36.60,4.99,37.51,6.05),z(48.85),z(52.24)),
];

const towerX=-11.63;
const towerY=9.51;
function towerOct(r,x=towerX,y=towerY) {
  return Array.from({length:8},(_,i)=>{
    const a=(i+.5)*Math.PI/4;
    return [x+r*Math.cos(a),y+r*Math.sin(a)];
  });
}
const octBase=towerOct(2.04);
const octBelfry=towerOct(1.92);
const towerShaft=prism(octBase,base,z(51.56));
const belfry=prism(octBelfry,z(51.29),z(57.65));
const towerCrown=hull([...ring3(towerOct(1.89),z(57.18)),...ring3(towerOct(2.11),z(57.66)),
  ...ring3(towerOct(2.08),z(57.86)),...ring3(towerOct(1.49),z(59.56))]);
const spirePoint=[-11.68,9.52,z(70.48)];
const spire=hull([...ring3(towerOct(1.49),z(59.48)),spirePoint]);
const towerBand=hull([...ring3(towerOct(1.92),z(53.66)),...ring3(towerOct(2.03),z(54.02)),
  ...ring3(towerOct(2.03),z(54.13)),...ring3(towerOct(1.92),z(54.32))]);

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
const shift=(at,offset)=>(u,d)=>at(u+offset,d);
function edgeAt(p,q,t=.5) {
  const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);
  return face(p[0]+t*dx,p[1]+t*dy,dy/l,-dx/l);
}
const north=x=>face(x,8.043,0,1);
const south=x=>face(x,-14.126,0,-1);
const wingEnd=x=>face(x,14.182,0,1);
const entry=face(-34.14,-2.68,-1,0);
function band(at,width,height,projection) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.19,height-.45),...row(projection,height),
    ...row(projection,height+.09),...row(-.18,height+.23)]);
}
function pier(at,width,reach,top) {
  const row=(d,h,w)=>ring3([at(-w/2,-.25),at(w/2,-.25),at(w/2,d),at(-w/2,d)],z(h));
  return hull([...row(reach,groundNap+base,width),...row(reach,top-5.3,width),
    ...row(reach*.78,top-4.9,width*.94),...row(reach*.78,top-.99,width*.88),
    ...row(.03,top,width*.83)]);
}
const churchPiers=[
  ...[-29.70,-23.13,-9.68,-3.15,3.09].map((x,i)=>pier(i<2?north(x):wingEnd(x),.90,1.08,48.79)),
  pier(face(-16.33,11.24,0,1),.90,.64,41.28),
  ...[-29.59,-22.96,-16.44,-9.75,-2.87,3.40,10.61].map(x=>pier(south(x),.95,1.02,48.76)),
];
for(const [x,y,nx,ny] of [[11.22,-7.14,.55,-.835],[13.79,-5.60,.8,-.6],[13.79,-.56,.8,.6],
  [11.32,1.33,.56,.829],[-33.34,-13.45,-1,0],[-33.38,7.45,-1,0]]) {
  churchPiers.push(pier(face(x,y,nx,ny),.93,.74,48.83));
}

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
  return hull([...row(-depth,-.67),...row(.42,.55)]);
}
function clockFace(at) {
  const ring=(depth,radius,drop)=>Array.from({length:16},(_,i)=>{
    const angle=i*Math.PI/8;
    return [...at(radius*Math.cos(angle),depth),z(56.56+radius*Math.sin(angle)+drop)];
  });
  return hull([...ring(-.19,.57,-.42),...ring(.11,.47,0)]);
}
function pane(at,width,sill,head,depth) {
  const outline=[[-width/2,sill],[width/2,sill],[width/2,head],[-width/2,head]];
  const row=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...row(-depth,-.56),...row(.34,.55)]);
}
const mouldings=[
  band(north(-24.68),15.85,39.08,.14),band(wingEnd(-3.31),12.65,39.02,.16),
  band(south(-14.65),34.89,39.06,.15),band(entry,9.00,51.75,.22),
  band(face(29.21,13.57,0,1),13.58,40.00,.15),
  band(face(35.98,.12,1,0),5.46,39.98,.14),
];
const porchSteps=[
  prism(rect(-35.42,-4.22,-34.06,-.94),base,z(36.78)),
  prism(rect(-35.15,-4.14,-34.06,-1.02),base,z(36.97)),
  prism(rect(-34.90,-4.07,-34.06,-1.08),base,z(37.15)),
];

function dormer(x,y,atNap,faceX,faceY,width) {
  const at=face(x,y,faceX,faceY);
  const a=width/2;
  const outline=[at(-a,.50),at(a,.50),at(a,-.88),at(-a,-.88)];
  return prism(outline,z(atNap-1.70),z(atNap+.13)).add(hull([
    ...ring3(outline,z(atNap+.11)),[...at(0,.19),z(atNap+.99)],[...at(0,-.67),z(atNap+1.80)],
  ]));
}
const dormers=[
  dormer(-26.38,5.87,52.92,0,1,.95),dormer(-20.09,5.87,53.02,0,1,.96),
  dormer(-27.38,-12.46,51.70,0,-1,.91),dormer(-21.05,-12.49,51.73,0,-1,.94),
  dormer(-14.75,-12.43,51.81,0,-1,.94),dormer(-8.53,-12.43,51.83,0,-1,.94),
  dormer(5.07,-12.43,51.78,0,-1,.93),
  dormer(25.18,12.16,47.88,0,1,1.11),dormer(33.38,12.21,47.85,0,1,1.10),
  dormer(34.84,-1.24,47.91,0,-1,1.08),
];

const holes=[];
for(const [x,w] of [[-30.7,2.67],[-26.33,2.86],[-19.77,2.85],[-13.27,2.82]]) {
  holes.push(arch(north(x),w,40.12,45.48,48.13,.64));
}
for(const [x,w] of [[-31.49,1.66],[-26.29,2.95],[-19.69,2.95],[-13.07,2.96],
  [-6.32,2.90],[.10,2.92],[6.71,2.94]]) {
  holes.push(arch(south(x),w,40.20,45.76,48.12,.62));
}
for(const x of [-6.52,-.12]) {
  const at=wingEnd(x);
  holes.push(arch(at,3.59,39.37,46.73,50.87,.69),
    arch(at,1.39,51.15,51.96,52.77,.27));
}
holes.push(arch(face(-17,9.50,-1,0),1.25,36.69,39.20,40.09,.48),
  arch(face(-1.51,-17.85,0,-1),1.25,36.64,38.31,38.72,.35),
  arch(face(22.67,-7.45,1,0),1.38,36.69,39.04,39.83,.41));
const northWingWest=face(-10.34,12.72,-1,0);
holes.push(arch(northWingWest,1.72,39.30,45.20,47.64,.52));
const frontAisles=[face(-33.369,5.42,-1,0),face(-33.294,-10.9,-1,0)];
for(const at of frontAisles) holes.push(arch(at,2.34,40.36,45.45,47.92,.52));
holes.push(arch(entry,3.07,37.16,40.64,42.08,.63),
  arch(entry,3.47,42.88,48.41,51.23,.67),
  arch(entry,1.22,52.18,55.09,57.22,.37));
for(const [s,h] of [[-3.24,49.82],[3.19,49.89]]) {
  const at=face(-34.715,-2.68-s,-1,0);
  holes.push(arch(at,.82,40.46,47.93,h,.31),arch(shift(entry,s*.64),.75,52.17,53.69,54.64,.29));
}
for(const [i,t,w] of [[1,.52,1.80],[2,.51,2.42],[3,.56,1.88]]) {
  holes.push(arch(edgeAt(choirOutline[i],choirOutline[i+1],t),w,41.53,47.31,50.02,.61));
}
for(const [at,w] of [[face(12.54,5.26,.79,.61),1.86],[face(11.57,-11.72,.84,-.54),1.92]]) {
  holes.push(arch(at,w,40.23,46.36,48.60,.51));
}
for(const [x,y] of [[4.83,10.51],[7.09,10.51],[11.58,10.51],[17.08,10.51],[20.78,11.61]]) {
  holes.push(arch(face(x,y,0,1),.93,37.56,38.84,39.42,.37,'rounded'));
}

const rectorNorth=x=>face(x,13.57,0,1);
const rectorSouth=x=>face(x,-2.65,0,-1);
for(const [x,w] of [[24.56,1.55],[29.24,1.72],[33.56,1.56]]) {
  for(const [s,h] of [[37.78,39.84],[41.02,44.14]]) {
    if(x!==29.24) holes.push(arch(rectorNorth(x),w,s,h,h+.39,.43,'rounded'));
    holes.push(arch(rectorSouth(x),w,s,h,h+.39,.43,'rounded'));
  }
}
holes.push(arch(face(29.29,14.33,0,1),1.35,36.88,39.78,40.39,.50,'rounded'),
  arch(face(29.29,14.33,0,1),1.36,43.10,45.92,46.62,.49,'rounded'),
  arch(face(29.29,14.33,0,1),1.03,47.33,48.38,48.92,.39),
  arch(face(38.15,5.55,1,0),2.95,37.0,39.45,40.13,.47,'rounded'),
  arch(face(38.15,5.55,1,0),2.62,41.33,43.48,44.35,.53,'rounded'),
  arch(face(38.15,5.55,1,0),1.47,45.84,47.58,48.45,.49),
  arch(face(38.15,3.23,1,0),.96,41.26,43.46,43.90,.43,'rounded'),
  arch(face(38.15,7.94,1,0),.96,41.26,43.46,43.90,.43,'rounded'),
  pane(face(39.87,10.89,1,0),3.29,37.57,39.79,.43),
  pane(face(38.07,14.017,0,1),2.51,37.55,39.49,.41));
for(let i=0;i<8;i++) {
  const at=edgeAt(octBelfry[i],octBelfry[(i+1)%8]);
  if(i%2===0) holes.push(arch(at,1.04,54.44,56.69,57.32,.52));
  else {
    mouldings.push(clockFace(at));
    holes.push(arch(at,.66,54.42,55.25,55.63,.40));
  }
}

const church=union([
  nave,choir,northAisle,southAisle,wing,...wingGables,northEntry,northReturns,southEntry,
  sacristy,linkNorth,linkSouth,lowerCourt,linkCross,linkTop,pastorie,pastorProjection,pastorBay,porch,
  pastorLinkAnnex,...pastorieGables,...chimneys,towerShaft,belfry,towerCrown,spire,towerBand,
  ...churchPiers,...porchSteps,...mouldings,...dormers,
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
    name:'Maria Geboortekerk (Losser)',origin,xAxis,groundOffsetMetres:-.05,groundHeight:79.82,
    groundSamplePoints:[[-36.5,-11.4],[-36.6,-7.15],[-36.9,-2.4],[-36.4,2.52],[-35.2,6.91],
      [-32.2,10.11],[-28.56,10.54],[-24.87,10.54],[-20.1,10.62],[-16.0,12.53],[-12.58,12.82],
      [-10.38,16.75],[-6.85,16.8],[-1.97,16.74],[4.96,16.59],[7.34,12.68],[12.25,12.6],
      [17.70,12.79],[20.04,14.36],[24.99,15.09],[28.51,15.68],[33.73,15.32],[37.99,15.58],
      [41.39,12.92],[41.39,8.41],[40.02,3.50],[38.86,-.89],[36.37,-4.15],[32.06,-5.43],
      [28.19,-5.75],[24.44,-7.19],[23.85,-11.82],[19.4,-14.95],[13.98,-14.88],[9.85,-16.34],
      [5.66,-15.86],[2.57,-19.45],[-2.65,-19.25],[-7.89,-16.59],[-14.64,-16.55],
      [-21.28,-16.58],[-28.51,-16.53],[-32.61,-16.34]],
    replacesBuildings:['NL.IMBAG.Pand.0168100000210264'],
  },
  title:'Maria Geboortekerk in Losser',
});
