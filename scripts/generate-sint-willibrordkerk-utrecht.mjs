import { Manifold, downFaces, dome, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='sint-willibrordkerk-utrecht';
const origin=[136795, 456047];
const angle=9.34*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=4.605;
const base=-.72;
const relative=nap=>nap-groundNap;

function withRoof(outline,planes) {
  return planes.reduce((mesh,[a,b,d])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(d)/n);
  },prism(outline,base,relative(40)));
}
function slope(from,to,lower,upper) {
  return hull([...ring3(from,relative(lower)),...ring3(to,relative(upper))]);
}
function arch(x,y,tx,ty,ix,iy,w,lo,hi,depth) {
  const r=w/2;
  const outline=[[-r,lo],[r,lo],[r,hi-1.17*r],[0,hi],[-r,hi-1.17*r]];
  return hull(outline.flatMap(([u,z])=>[-.24,depth].map(d=>
    [x+u*tx+d*ix,y+u*ty+d*iy,relative(z)])));
}

const nave=withRoof([[-22.72,-11.25],[5.50,-11.25],[5.59,-2.46],[-22.71,-2.97]], [
  [-.001,1.698,46.700],[-.003,-1.697,23.300],
]);
const southAisle=withRoof([[-22.26,-16.50],[4.57,-16.25],[4.64,-11.18],[-22.48,-10.93]], [[-.001,.782,28.687]]);
const northAisle=withRoof([[-16.60,-2.63],[3.18,-2.64],[3.62,3.54],[-14.99,2.96]], [[.004,-.682,18.124]]);
const choir=withRoof([[5.20,-11.15],[13.84,-11.30],[16.70,-10.07],[19.23,-7.10],
  [18.96,-4.75],[17.22,-2.57],[5.18,-2.42]], [
  [-.042,1.662,46.708],[-.056,-1.703,24.057],[-1.447,.904,60.807],[-1.474,-.959,48.851],
]);
const southCrossarm=withRoof([[1.16,-16.28],[9.90,-16.26],[10.78,-8.13],[10.71,-6.45],[1.23,-6.32]], [
  [-1.680,-.049,43.543],[1.717,-.018,25.571],
]);
const northCrossarm=withRoof([[.33,-6.88],[9.57,-6.57],[9.34,3.45],[4.75,2.96],[.34,2.40]], [
  [-1.734,.009,44.294],[1.717,.042,26.033],
]);
const southChoirAisle=withRoof([[9.66,-16.15],[20.41,-16.06],[20.12,-10.97],[16.99,-10.60],[16.53,-10.12],
  [9.58,-10.91]], [[-.025,1.995,46.088],[.185,-2.055,-12.399]]);
const northChoirAisle=withRoof([[8.98,-2.80],[14.58,-2.84],[14.97,-1.28],[14.40,3.20],[9.42,2.94],[9.23,3.41]], [
  [-.061,-1.994,22.256],
]);
const eastPorch=prism([[13.67,-3.04],[17.39,-3.25],[19.82,-7.56],[19.43,-1.62],[17.12,-1.08],[14.97,-1.31]],
  base,relative(7.50));
const southWing=withRoof([[15.97,-13.35],[20.18,-13.40],[20.03,-7.57],[17.01,-7.44]], [[1.377,.146,-10.291]]);
const southDormer=withRoof([[10.15,-16.10],[12.10,-16.09],[13.33,-13.31],[9.71,-13.07]], [
  [-.287,1.842,49.231],[-2.158,1.564,68.003],
]);

const northWestWall=prism([[-15.89,2.58],[-14.18,2.53],[-14.17,16.79],[-15.86,16.93]],base,relative(16.95));
const northWestWing=withRoof([[-15.55,2.61],[-10.56,2.68],[-10.52,13.43],[-15.66,13.59]],
  [[-1.627,-.155,-6.448],[1.560,.152,32.138]]);
const northStreetWing=withRoof([[-15.72,12.13],[-2.05,12.39],[-2.02,18.47],[-15.90,16.97]], [
  [.21,-1.994,46.535],[-.207,1.976,-16.656],
]);
const northEastWing=withRoof([[-4.72,5.73],[3.94,5.61],[2.37,18.95],[-4.24,18.29]], [
  [-1.974,-.205,17.736],[1.931,.197,14.880],
]);
const middleWing=withRoof([[-10.81,2.76],[-3.79,2.72],[-3.62,12.42],[-10.72,12.36]], [
  [-.125,1.380,-.858],[.142,-1.370,28.428],
]);
const shortBridge=withRoof([[-10.52,2.63],[-6.78,2.51],[-5.58,4.76],[-4.31,5.28],[-4.42,6.42],[-10.12,6.58]], [
  [1.035,-.843,30.028],[-.139,-1.427,24.343],[0,0,19.74],
]);
const northEntry=withRoof([[-4.01,2.49],[4.62,2.78],[3.91,7.00],[-4.02,6.91]], [
  [-.068,1.818,11.134],[.132,-1.465,25.656],[-1.261,-.293,23.335],
]);

const spireCenter=[5.43,-6.75];
const towerFoot=rect(3.83,-8.72,6.78,-5.37);
const towerTop=rect(4.05,-8.01,6.66,-5.44);
const rider=union([
  slope(rect(4.12,-8.08,6.53,-5.43),towerFoot,31.72,35.87),
  prism(towerTop,relative(35.64),relative(43.06)),
  dome([0,0],[[1.31,relative(42.85)],[1.23,relative(45.44)],[.93,relative(48.35)],
    [.64,relative(51.24)],[.37,relative(54.95)],[0,relative(56.93)]],8)
    .rotate([0,0,22.5]).translate([...spireCenter,0]),
]);
const cuts=[
  arch(-22.70,-6.88,0,1,1,0,2.81,20.72,30.60,.55),
  arch(9.42,3.32,0,1,-1,0,1.17,24.16,28.68,.37),
  arch(2.40,18.72,1,0,0,-1,1.57,5.22,10.06,.40),
];
for (const x of [-18.51,-13.42,-8.24,-3.17]) {
  cuts.push(arch(x,-16.42,1,0,0,1,2.04,7.36,15.08,.46));
  cuts.push(arch(x,-11.24,1,0,0,1,1.97,21.13,27.28,.45));
}
for (const x of [3.58,7.36]) cuts.push(arch(x,-16.24,1,0,0,1,2.69,14.51,29.03,.49));
for (const [x,y,tx,ty,ix,iy] of [[17.33,-9.41,.63,.77,-.77,.63],[18.88,-4.78,0,1,-1,0],[17.55,-2.90,-.55,.83,-.83,-.55]]) {
  cuts.push(arch(x,y,tx,ty,ix,iy,2.01,14.89,24.70,.47));
}
for (const [x,y,tx,ty,ix,iy] of [[4.05,-6.72,0,1,1,0],[6.66,-6.75,0,1,-1,0],
  [5.43,-8.02,1,0,0,1],[5.43,-5.44,1,0,0,-1]]) {
  cuts.push(arch(x,y,tx,ty,ix,iy,.92,38.04,41.72,.35));
}
const buttresses=[];
for (const x of [-21.17,-16.46,-11.18,-6.01,-.72]) {
  buttresses.push(hull([...ring3(rect(x-.47,-16.79,x+.47,-16.03),base),
    ...ring3(rect(x-.37,-16.46,x+.37,-16.05),relative(14.43))]));
}
for (const [x,y] of [[2.28,-16.14],[5.45,-16.22],[8.93,-16.20]]) {
  buttresses.push(hull([...ring3(rect(x-.49,y-.44,x+.49,y+.35),base),
    ...ring3(rect(x-.40,y-.17,x+.40,y+.31),relative(27.30))]));
}

const detailedChurch=union([nave,southAisle,northAisle,choir,southCrossarm,northCrossarm,southChoirAisle,
  northChoirAisle,eastPorch,southWing,southDormer,northWestWall,northWestWing,northStreetWing,
  northEastWing,middleWing,shortBridge,northEntry,rider,...buttresses]).subtract(union(cuts));
const church=new Manifold(detailedChurch.getMesh());
const unsupported=downFaces(church,base);
if (unsupported.length||church.decompose().length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),parts:church.decompose().length}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Sint-Willibrordkerk (Utrecht)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-23.95,-15.86],[-23.95,-10.23],[-24.0,-5.40],[-24.34,-3.36],[-17.18,1.39],
    [-17.79,15.53],[-16.87,18.96],[-12.48,19.67],[-7.38,20.14],[-1.64,20.56],[2.97,20.62],
    [5.07,15.67],[5.19,9.52],[5.96,5.14],[10.07,5.02],[14.90,4.65],[16.76,.66],[21.19,-1.03],
    [21.54,-6.91],[21.85,-12.37],[22.09,-17.29],[17.24,-17.69],[11.52,-17.68],[4.61,-18.04],
    [-1.19,-18.07],[-7.21,-18.15],[-13.16,-18.17],[-18.64,-18.16]],
  replacesBuildings:['NL.IMBAG.Pand.0344100000008973'],
  description:'Neogotische kerk met hoge dwarskap, slanke vieringsspits, veelhoekig koor en de aangesloten bouwdelen aan de Minrebroederstraat.',
  realWorld:{address:'Minrebroederstraat 21, Utrecht',monument:36364,groundNapM:groundNap,highestAhn5NapM:57.611,spireTopNapM:56.93},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/36364',
    'https://commons.wikimedia.org/wiki/Category:Exterior_of_the_Sint-Willibrordkerk,_Utrecht',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000008973','https://www.ahn.nl/ahn-viewer'],
}});
