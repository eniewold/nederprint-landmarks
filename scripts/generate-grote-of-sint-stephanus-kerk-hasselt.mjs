// Grote of Sint-Stephanuskerk in Hasselt. Drie evenwijdige hallenkappen
// eindigen in afzonderlijke koorsluitingen. De ingebouwde toren is een eigen BAG-pand.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='grote-of-sint-stephanus-kerk-hasselt';
const origin=[202593,511668.7];
const angle=-3.03*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=2.58;
const base=-.78;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const normal=Math.hypot(a,b,1);
    return solid.trimByPlane([a/normal,b/normal,-1/normal],-z(c)/normal);
  },prism(outline,base,40));
}

const northAisle=roofed([
  [-20.388,4.59],[15.67,4.48],[17.36,6.45],[17.36,8.89],[15.32,12.145],[-19.192,12.145],
],[[.013,1.837,8.806],[-.021,-1.795,39.061],[1.798,-.307,55.159],
  [-2.322,.151,56.197],[-1.766,-1.475,61.765],[-1.43,1.417,32.946]]);
const nave=roofed([
  [-12.024,-5.46],[16.27,-5.46],[19.344,-2.62],[19.345,1.33],[16.45,4.82],[-12.02,4.83],
],[[.003,1.300,24.460],[-.011,-1.270,23.531],[-1.052,-.973,39.493],
  [-1.579,.185,47.927],[-.886,1.075,37.631]]);
const southAisle=roofed([
  [-20.058,-7.045],[-11.91,-7.11],[-11.90,-5.39],[16.22,-5.35],[17.22,-4.67],
  [19.60,-7.59],[19.60,-10.78],[17.76,-13.277],[17.73,-14.141],[-18.972,-14.141],
],[[.002,1.544,38.901],[-.005,-1.513,9.401],[1.465,.205,48.282],
  [-1.112,-.922,31.970],[-1.189,.925,50.897],[-1.505,-.026,46.483]]);

const valleyDormers=[
  roofed([[-3.72,3.55],[-2.09,3.56],[-1.72,4.76],[-2.13,5.32],[-3.54,5.47]],
    [[1.433,-.034,25.093],[-2.286,.086,13.256]]),
  roofed([[-4.87,-7.26],[-1.27,-7.26],[-.99,-5.34],[-1.33,-4.55],[-4.07,-3.97],[-5.37,-5.34]],
    [[1.35,.008,24.80],[-1.308,-.031,16.016]]),
];

const chapels=[
  roofed([[.64,-17.79],[6.38,-17.79],[6.95,-16.16],[6.95,-13.96],[.64,-13.99]],
    [[-.824,.040,12.674]]),
  roofed([[3.62,-17.79],[6.44,-17.79],[7.09,-16.31],[7.19,-13.96],[3.62,-13.93]],
    [[.834,.028,6.278]]),
  roofed([[6.27,-17.57],[7.18,-18.54],[11.68,-19.05],[11.67,-13.89],[6.25,-13.88]],
    [[.008,.647,18.971],[-.025,-.007,9.575]]),
  roofed([[11.57,-13.85],[17.53,-13.85],[17.78,-14.66],[19.158,-14.93],
    [19.158,-18.52],[18.73,-19.166],[12.38,-19.365],[11.65,-19.15]],
    [[1.597,-.011,-8.797],[-1.736,-.008,36.237]]),
  roofed([[15.18,-13.87],[17.77,-13.87],[17.76,-14.66],[19.157,-14.94],
    [19.157,-18.53],[18.73,-19.16],[15.15,-19.27]],
    [[1.688,.025,-15.533],[-1.627,-.024,40.304]]),
];
const northTurret=roofed([
  [-13.12,11.50],[-10.35,11.50],[-10.35,12.61],[-11.17,13.43],[-12.30,13.43],[-13.12,12.61],
],[[1.117,-1.271,48.578],[-1.609,-.411,6.323],[0,0,20.47]]);
const vestibuleOutline=[[-18.55,-14.05],[-18.34,-15.35],[-18.205,-17.968],
  [-.01,-17.968],[.70,-17.57],[.71,-13.97]];
const vestibule=roofed(vestibuleOutline,[[.004,.042,6.35]]);
const vestibuleCentred=[-11.49,-17.99];
const archCanopy=[];
for(const y of [-17.96,-13.92]) {
  const x=vestibuleCentred[0];
  archCanopy.push([x-2.03,y,z(5.35)],[x+2.03,y,z(5.35)]);
  for(const [dx,top] of [[-1.83,6.00],[-1.34,6.67],[-.78,7.02],[0,7.16],
    [.78,7.02],[1.34,6.67],[1.83,6.00]]) archCanopy.push([x+dx,y,z(top)]);
}

const towerOutline=[
  [-21.984,-5.45],[-20.74,-5.48],[-11.875,-5.56],[-11.873,4.67],[-21.990,4.66],
];
const tower=prism(towerOutline,base,z(39.89));
const lowerStair=roofed([
  [-21.982,-6.216],[-21.21,-7.034],[-18.49,-7.04],[-18.51,-5.42],[-21.984,-5.18],
],[[.555,.822,30.283]]);
const southTowerWall=roofed([
  [-20.13,-5.42],[-18.61,-7.06],[-11.884,-7.145],[-11.87,-5.31],[-20.13,-5.26],
],[[.009,-1.482,9.803]]);

const spireCentre=[-16.55,-.89];
const octagon=(x,y,radiusX,radiusY)=>Array.from({length:8},(_,i)=>{
  const azimuth=(i+.5)*Math.PI/4;
  return [x+radiusX*Math.cos(azimuth),y+radiusY*Math.sin(azimuth)];
});
const roofFoot=rect(-20.62,-4.45,-12.56,3.54);
const bellRing=(width,nap,dx=0,dy=0)=>ring3(octagon(spireCentre[0]+dx,spireCentre[1]+dy,width,width),z(nap));
const bellStages=[
  // Uitlopende voet en ingesnoerde leien kap.
  hull([...ring3(roofFoot,z(39.73)),...bellRing(3.43,41.30),...bellRing(2.84,42.68)]),
  hull([...bellRing(2.81,42.52),...bellRing(2.06,45.55)]),
  hull([...bellRing(2.04,45.46),...bellRing(1.47,50.14,0,.03)]),
  // Achtkante lantaarn met blinde openingen en bolvormige bekroning.
  hull([...bellRing(1.46,50.05,0,.03),...bellRing(1.58,50.27,0,.06),...bellRing(1.58,50.56,0,.07)]),
  hull([...bellRing(1.44,50.36,0,.07),...bellRing(1.39,53.01,-.02,.08)]),
  hull([...bellRing(1.37,52.92,-.02,.08),...bellRing(1.68,53.35,-.02,.09),
    ...bellRing(1.66,54.29,-.03,.12),...bellRing(1.29,55.59,-.04,.16),
    ...bellRing(.59,57.11,-.085,.25)]),
  hull([...bellRing(.61,56.98,-.085,.25),...bellRing(.32,58.56,-.11,.32),
    [-16.70,-.34,z(62.26)]]),
];

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
const shift=(at,offset)=>(u,d)=>at(u+offset,d);
const north=x=>face(x,12.145,0,1);
const south=x=>face(x,-14.142,0,-1);
const towerWest=face(-21.987,-.35,-1,0);
const towerNorth=face(-16.94,4.666,0,1);
const towerSouth=face(-16.94,-5.526,0,-1);
const towerEast=face(-11.877,-.35,1,0);
const towerSides=[towerWest,towerNorth,towerSouth,towerEast];

function buttress(at,width,reach,top,upperReach=.19) {
  const row=(d,h,w)=>ring3([at(-w/2,-.25),at(w/2,-.25),at(w/2,d),at(-w/2,d)],z(h));
  return hull([...row(reach,groundNap+base,width),...row(reach,top-4.1,width),
    ...row(reach*.74,top-3.58,width*.94),...row(reach*.74,top-1.03,width*.90),
    ...row(upperReach,top,width*.83)]);
}
const buttresses=[
  ...[[-18.57,.93,1.19,17.1],[-5.51,1.02,1.30,16.9],[1.07,1.02,1.21,16.8],
    [7.56,1.03,1.45,16.7],[12.64,1.03,1.22,16.62]].map(([x,w,r,h])=>buttress(north(x),w,r,h)),
  ...[[-18.32,.93,1.20,16.92],[-11.76,1.0,1.20,16.86],[-5.36,1.03,1.20,16.81],
    [.84,.96,1.22,16.56],[6.83,.96,1.44,15.95]].map(([x,w,r,h])=>buttress(south(x),w,r,h)),
];
const apsePiers=[
  [17.36,6.73,.925,-.38,1.11,15.64],[17.20,9.33,.891,.455,1.14,15.35],
  [15.65,11.9,.707,.707,.91,15.80],[19.34,-2.81,.928,-.37,.96,16.04],
  [19.34,1.51,.97,.244,.82,16.30],[19.53,-10.80,.933,-.359,1.15,15.90],
  [19.45,-7.58,.900,.435,1.21,15.77],
];
for(const [x,y,nx,ny,reach,top] of apsePiers) {
  buttresses.push(buttress(face(x,y,nx,ny),.96,reach,top));
}
for(const [x,y,nx,ny] of [[.64,-17.70,-.707,-.707],[11.82,-19.26,-.64,-.77],
  [19.01,-18.85,.707,-.707]]) buttresses.push(buttress(face(x,y,nx,ny),.81,.80,9.74));

function arch(at,width,sill,shoulder,crown,depth) {
  const profile=[
    [-width/2,sill],[width/2,sill],[width/2,shoulder],
    [.34*width,shoulder+.44*(crown-shoulder)],[.15*width,shoulder+.76*(crown-shoulder)],
    [0,crown],[-.15*width,shoulder+.76*(crown-shoulder)],
    [-.34*width,shoulder+.44*(crown-shoulder)],[-width/2,shoulder],
  ];
  const row=(d,rise)=>profile.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...row(-depth,-.79),...row(.46,.51)]);
}
function band(at,width,height,projection) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.19,height-.45),...row(projection,height),
    ...row(projection,height+.09),...row(-.18,height+.23)]);
}
function clock(at) {
  const row=(d,rad,rise)=>Array.from({length:24},(_,i)=>{
    const a=2*Math.PI*i/24;
    return [...at(rad*Math.cos(a),d),z(38.15+rad*Math.sin(a)+rise)];
  });
  return hull([...row(-.31,1.18,-.73),...row(.16,1.09,0)]);
}

const ornament=[
  band(north(-1.97),34.2,5.25,.13),
  band(south(-3.2),30.9,5.18,.15),
];
for(const [i,at] of towerSides.entries()) {
  const width=i===0||i===3?10.19:10.12;
  ornament.push(band(at,width,39.66,.25),band(at,width,25.24,.15),band(at,width,15.52,.15));
  ornament.push(clock(at));
}

const holes=[];
for(const x of [-15.68,-7.82,-2.31,4.30,10.05,14.31]) holes.push(arch(north(x),2.52,5.55,13.08,15.68,.64));
for(const [x,sill] of [[-15.31,6.34],[-8.59,6.28],[-2.15,5.80],[3.17,6.44],[8.49,10.23],[14.57,12.65]]) {
  holes.push(arch(south(x),2.48,sill,13.02,15.47,.60));
}
holes.push(arch(face(-19.89,8.32,-.987,-.16),2.83,5.54,12.66,15.74,.54),
  arch(face(-19.66,-10.69,-.986,.156),2.87,5.58,12.83,15.71,.54));
for(const [x,y,nx,ny,width,sill] of [
  [16.68,10.37,.849,.529,1.92,5.54],[17.36,7.99,1,0,1.42,5.59],
  [16.71,5.86,.771,-.636,1.62,5.60],[17.89,3.40,.769,.639,2.51,5.53],
  [19.344,-.62,1,0,2.47,5.48],[18.11,-3.88,.716,-.698,2.45,5.56],
  [18.36,-6.15,.774,.633,2.18,6.14],[19.600,-9.27,1,0,2.04,6.46],
  [18.67,-12.30,.797,-.604,2.15,12.77],
]) holes.push(arch(face(x,y,nx,ny),width,sill,13.24,15.74,.60));
holes.push(arch(face(6.96,-16.44,1,0),1.25,4.56,7.07,8.26,.36),
  arch(face(3.69,-17.792,0,-1),1.66,4.26,6.93,8.41,.51),
  arch(face(13.45,-19.32,0,-1),1.55,4.54,7.25,9.19,.47),
  arch(face(17.16,-19.21,0,-1),1.59,4.48,7.17,9.18,.47),
  arch(face(...vestibuleCentred,0,-1),2.00,2.72,4.57,5.38,.67));
for(const [i,at] of towerSides.entries()) {
  for(const offset of [-2.79,2.79]) {
    holes.push(arch(shift(at,offset),1.80,25.96,36.32,37.86,.41));
  }
  holes.push(arch(at,1.55,27.56,30.79,31.85,.83));
  if(i<3) for(const offset of [-2.72,0,2.72]) {
    holes.push(arch(shift(at,offset),1.60,16.24,22.94,24.49,.42));
  }
}
holes.push(arch(towerWest,2.43,3.23,6.74,8.10,.81));
for(let i=0;i<8;i++) {
  const a=i*Math.PI/4;
  const nx=Math.cos(a),ny=Math.sin(a);
  const x=spireCentre[0]+1.30*nx;
  const y=spireCentre[1]+.07+1.30*ny;
  holes.push(arch(face(x,y,nx,ny),.63,50.62,51.58,52.30,.22));
}

const church=union([
  northAisle,nave,southAisle,...valleyDormers,...chapels,northTurret,vestibule,hull(archCanopy),
  tower,lowerStair,southTowerWall,...bellStages,...buttresses,...ornament,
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
    name:'Grote- of Sint Stephanus kerk (Hasselt)',origin,xAxis,groundOffsetMetres:-.05,
    groundHeight:44.89,
    groundSamplePoints:[[-23.1,-7.7],[-23.5,-4.2],[-23.7,-1.0],[-23.4,2.8],[-22.3,6.65],
      [-20.9,11.5],[-18.9,14.2],[-15.1,14.2],[-10.8,14.35],[-7.5,14.21],[-3.4,14.26],
      [3.7,14.25],[9.1,14.25],[14.45,13.75],[17.8,12.34],[19.25,9.35],[19.1,5.94],[21.0,2.76],
      [21.2,-1.65],[21.3,-4.1],[21.69,-8.85],[21.27,-13.67],[21.1,-16.54],
      [18.94,-21.15],[15.1,-21.1],[9.82,-20.4],[5.3,-19.6],[-.2,-19.45],[-5.6,-19.56],
      [-10.3,-19.56],[-15.1,-19.52],[-19.5,-18.9],[-20.0,-15.7],[-21.9,-11.27]],
    replacesBuildings:['NL.IMBAG.Pand.1896100000001276','NL.IMBAG.Pand.1896100000014507'],
  },
  title:'Grote of Sint-Stephanuskerk in Hasselt',
});
