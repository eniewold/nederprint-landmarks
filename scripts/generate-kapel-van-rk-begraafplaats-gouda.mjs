import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'kapel-van-rk-begraafplaats-gouda';
const origin = [109143,447890];
const angle = 98.96 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.78;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a / length,b / length,-1 / length],-z(height) / length);
  },prism(outline,base,z(35)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

function reliefProfile([x,y],[nx,ny],outline,distance) {
  return outline.map(([along,h]) => [x + nx*distance - ny*along,
    y + ny*distance + nx*along,z(h)]);
}

function opening(point,normal,width,sill,shoulder,apex,depth) {
  const half = width / 2;
  const outline = [[-half,sill],[half,sill],[half,shoulder],
    [.75*half,shoulder + .62*(apex-shoulder)],[0,apex],
    [-.75*half,shoulder + .62*(apex-shoulder)],[-half,shoulder]];
  const lifted = outline.map(([w,h]) => [w,h + (h>shoulder-.28?depth+1.04:0)]);
  return hull([...reliefProfile(point,normal,outline,-depth),
    ...reliefProfile(point,normal,lifted,.69)]);
}

function roman(point,normal,width,sill,shoulder,rise,depth) {
  const r=width/2;
  const arc=Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [r*Math.cos(a),shoulder+rise*Math.sin(a)];
  });
  const shape=[[-r,sill],[r,sill],...arc];
  const high=[[-r,sill],[r,sill],...arc.map(([x,h])=>[x,h+depth+.69])];
  return hull([...reliefProfile(point,normal,shape,-depth),
    ...reliefProfile(point,normal,high,.43)]);
}




const spireNap = 20.60;
const navePlanes=[[-.001,-1.187,11.471],[.001,1.204,13.76]];
const nave = fromPlanes([[-6.38,-4.785],[7.665,-4.785],[7.652,2.894],[-6.38,2.884]],navePlanes);
const crossRoof = [[1.342,.001,11.624],[-1.331,-.012,13.65]];
const transept = fromPlanes([[-2.694,-7.448],[4.304,-7.459],[4.316,5.555],[-2.690,5.560]],crossRoof);

// Aan het koor steken een smal, afgeschuind altaarvolume en lage grafkamers uit.
const westCrypt = fromPlanes([[-9.245,.02],[-6.20,.12],[-6.20,2.877],[-9.24,2.88]],
  [[.575,-.132,8.874],[.032,-.877,6.13]]);
const eastCrypt = fromPlanes([[-9.251,-4.784],[-6.17,-4.782],[-6.19,-2.16],[-9.25,-2.02]],
  [[.571,.076,8.885],[.039,.811,7.524]]);
const choir = fromPlanes([[-8.75,-1.74],[-8.15,-2.58],[-6.18,-2.79],[-5.66,-2.78],
  [-5.64,1.24],[-6.16,1.35],[-8.20,.63],[-8.78,.02]],
  [[.29,1.139,13.175],[.182,-1.191,10.23]]);
const sanctuary = fromPlanes([[-9.245,-1.83],[-9.248,-.07],[-8.82,.235],[-7.62,.37],[-7.58,-2.21],[-8.79,-2.15]],
  [[1.269,-.084,19.61],[.04,1.155,10.885],[.025,-1.116,8.78]]);
const hallEnd = fromPlanes([[-6.30,-4.18],[-5.68,-4.19],[-5.70,2.21],[-6.31,2.19]],navePlanes);
const portal = fromPlanes([[7.55,-2.453],[9.682,-2.449],[9.667,.572],[7.55,.568]],
  [[.17,1.256,4.808],[-.211,-1.316,5.797]]);

// Verhoogde tuiten modelleren de topgevels. De stenen kruisbekroningen zijn als korte pinakels gehouden.
function tip([x,y],size,height) {
  function block(width,shift) {
    return rect(x-width/2+shift,y-width/2,x+width/2+shift,y+width/2);
  }
  return loft([[height-2.42,block(size*.90,0)],[height-.85,block(size,0)],
    [height-.43,block(size*.59,.025)],[height,[[x+.018,y]]]]);
}
const pinacledEnds=[
  tip([7.196,-.972],.93,13.68),
  tip([.756,5.072],.92,13.73),
  tip([.767,-6.979],.91,13.74),
  tip([-5.888,-.954],.91,13.68),
  tip([9.227,-.914],.91,6.08),
];

// De achtkante bakstenen westtoren volgt de BAG-contour en de AHN-omhullende van de spits.
const towerX=5.426;
const towerY=3.951;
function octagonal(radius,shift=0) {
  const corner=radius*(Math.sqrt(2)-1);
  return [[-radius,-corner],[-corner,-radius],[corner,-radius],[radius,-corner],
    [radius,corner],[corner,radius],[-corner,radius],[-radius,corner]]
    .map(([x,y])=>[x+towerX+shift,y+towerY]);
}
const tower = loft([
  [base+groundNap,[[4.286,3.52],[4.79,2.82],[5.87,2.82],[6.563,3.365],[6.544,4.404],
    [5.838,5.129],[4.806,5.133],[4.304,4.67]]],
  [5.6,octagonal(1.165)],
  [10.33,octagonal(1.145)],
  [10.59,octagonal(1.183)],
  [13.32,octagonal(1.122)]
]);
const towerJoint = fromPlanes([[4.012,2.638],[4.899,2.626],[4.955,3.575],[4.041,3.591]],[[.26,-.43,11.44]]);
const cornice = loft([[13.05,octagonal(1.116,.01)],[13.46,octagonal(1.372,.01)],
  [13.64,octagonal(1.375,.01)],[13.84,octagonal(1.24,.01)]]);
const spire = loft([[13.61,octagonal(1.323,.006)],[14.68,octagonal(1.00,.004)],
  [16.44,octagonal(.706)],[18.80,octagonal(.333)],[20.15,octagonal(.102)],
  [spireNap,[[towerX,towerY]]]]);

function rose(point,normal,diameter,level,depth) {
  const section=Array.from({length:20},(_,i)=>{
    const a=2*Math.PI*i/20;
    return [.5*diameter*Math.cos(a),level+.5*diameter*Math.sin(a)];
  });
  const upper=section.map(([x,h])=>[x,h+1.00]);
  return hull([...reliefProfile(point,normal,section,-depth),...reliefProfile(point,normal,upper,.55)]);
}
const cuts = [
  roman([9.683,-.937],[1,0],1.90,-.20,2.02,.92,.59),
  rose([7.662,-.949],[1,0],1.86,8.51,.45),
  rose([.779,5.557],[0,1],1.88,8.43,.43),
  rose([.792,-7.456],[0,-1],1.84,8.45,.43),
  roman([7.662,1.37],[1,0],1.02,1.26,6.33,.49,.30),
  roman([7.662,-3.28],[1,0],1.05,1.24,6.36,.52,.33),
  roman([-6.23,-4.78],[0,-1],1.12,1.20,5.81,.61,.27),
  roman([4.305,-5.85],[1,0],1.12,1.09,5.52,.62,.31),
  roman([-2.692,-6.02],[-1,0],1.11,1.12,5.44,.58,.30),
  roman([-2.690,4.12],[-1,0],1.09,1.16,5.49,.62,.29),
  roman([-9.248,-.95],[-1,0],.92,1.04,5.78,.48,.33),
];
for (const [nx,ny] of [[0,1],[1,0],[Math.SQRT1_2,Math.SQRT1_2]]) {
  const p=[towerX+1.15*nx,towerY+1.15*ny];
  cuts.push(roman(p,[nx,ny],.68,10.84,12.31,.29,.29));
}
for (const [nx,ny,bottom] of [[0,1,1.42],[1,0,2.80],[Math.SQRT1_2,Math.SQRT1_2,5.60]]) {
  const p=[towerX+1.165*nx,towerY+1.165*ny];
  cuts.push(roman(p,[nx,ny],.56,bottom,bottom+1.64,.26,.23));
}

const chapel = union([nave,transept,westCrypt,eastCrypt,choir,sanctuary,hallEnd,portal,...pinacledEnds,
  towerJoint,tower,cornice,spire]).subtract(union(cuts)).simplify(.00012);
const unsupported=downFaces(chapel,base);
if (chapel.status()!=='NoError'||chapel.decompose().length!==1||chapel.genus()!==0||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:chapel.genus(),
    parts:chapel.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kapel',chapel]],catalog:{
  name:'Kapel van R.K. Begraafplaats Gouda (Gouda)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-11,-2.3],[-11,1.5],[-10,4.1],[-7.7,4.6],[-4.7,4.1],[-4,6.8],
    [-1,7.1],[2,7.1],[5,7.0],[7,6.35],[9.0,4.4],[9.9,2.6],[11.3,-.48],[9.5,-4.3],
    [7,-6.0],[5.8,-7.9],[2.5,-9.0],[-.3,-9.12],[-3.4,-9.1],[-4.6,-6.8],[-7.7,-6.2],
    [-10.2,-6.0]],
  replacesBuildings:['NL.IMBAG.Pand.0513100011126958'],
  description:'Neoromaanse grafkapel op een Grieks kruisplan met uitgebouwd portaal, roosvensters en achtkante westtoren.',
  realWorld:{address:'Graaf Florisweg 126, Gouda',builtYearBAG:1890,monumentNumber:517619,
    construction:'1890–1891',architect:'C.P.W. Dessing',bagFootprintM2:177.8,
    groundNapM:groundNap,naveRidgeNapM:12.63,highestAHN5NapM:20.801,spireApexNapM:spireNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/517619',
    'https://rkbegraafplaatsgouda.nl/wordpress/?page_id=43',
    'https://www.diegoude.nl/publicaties/oud-gouda/rk-begraafplaats-graaf-florisweg/',
    'https://commons.wikimedia.org/wiki/Category:Grafkapel_RK_Begraafplaats,_Gouda',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0513100011126958',
    'https://www.ahn.nl/ahn-viewer'],
}});
