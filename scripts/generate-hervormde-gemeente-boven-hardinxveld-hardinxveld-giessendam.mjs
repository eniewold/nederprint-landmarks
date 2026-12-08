import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-gemeente-boven-hardinxveld-hardinxveld-giessendam';
const origin = [120375,426050];
const angle = -8.57 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.03;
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




const spireNap=25.65;
// De hoofdzaal langs de Y-as en de westelijke arm vormen samen de T-plattegrond.
const main = fromPlanes([[-4.73,-11.505],[8.111,-11.478],[8.127,9.811],[-4.73,9.836]],[
  [1.001,.008,13.19],[-1.005,-.016,17.433],[-.005,.946,20.178],[-.003,-.999,18.549],
]);
const westernArm = fromPlanes([[-15.665,-7.337],[-3.72,-7.32],[-3.69,5.559],[-15.657,5.561]],[
  [-.027,.969,16.14],[-.014,-1.021,14.421],[.990,-.018,24.377],
]);

// Twee oudere zijportalen staan onder een tegen de hoofdzaal oplopende kap.
const southPorch = fromPlanes([[-8.248,-13.878],[-4.177,-13.927],[-4.175,-11.58],[-3.345,-11.58],
  [-3.38,-7.18],[-8.254,-7.18]],[[.883,-.008,12.479],[.014,.983,20.744],[-1.190,.026,4.627]]);
const northPorch = fromPlanes([[-8.808,5.23],[-4.73,5.25],[-3.62,9.81],[-3.618,11.776],
  [-8.811,11.74]],[[.857,-.019,12.284],[-.869,-.030,3.674],[.033,-.655,16.060]]);
const northLowLink=fromPlanes([[-8.79,5.42],[-6.04,5.47],[-6.05,7.44],[-8.79,7.77]],[[.009,-.011,4.133]]);

// De lage uitbreiding en verbindingsruimte aan de oostzijde horen bij hetzelfde BAG-pand.
const annexNorth = fromPlanes([[4.755,9.55],[4.882,15.901],[11.101,15.829],[11.073,11.81],
  [10.86,8.52],[7.82,8.49]],[[0,.002,4.156]]);
const annexMiddle = fromPlanes([[7.88,-6.727],[11.1,-6.364],[11.15,10.48],[7.88,10.48]],[[0,.002,4.156]]);
const annexEast = fromPlanes([[10.848,-6.148],[11.043,-7.169],[16.111,-7.179],[16.087,12.108],[10.911,12.182]],
  [[-.001,0,4.797]]);

// Verticaal gemetselde lisenen met een schuin afgedekte verdikking bij de daklijst.
function pilaster(point,normal,width,top,depth) {
  const shape=(w,head)=>[[-w/2,base+groundNap],[w/2,base+groundNap],[w/2,head],[-w/2,head]];
  return hull([...reliefProfile(point,normal,shape(width,top),-.22),
    ...reliefProfile(point,normal,shape(width,top-depth*1.35),depth)]);
}
function plinth() {
  const lower=[[-15.727,-7.345],[-13.84,-7.345],[-13.84,5.599],[-15.718,5.596]];
  const upper=[[-15.615,-7.305],[-13.85,-7.31],[-13.85,5.535],[-15.618,5.532]];
  return loft([[base+groundNap,lower],[3.17,lower],[3.33,upper]]);
}
const pillars=[
  ...[-6.78,-3.68,-.88,2.14,5.05].map(y=>pilaster([-15.66,y],[-1,0],.92,8.72,.17)),
  ...[-14.28,-10.03,-5.51].map(x=>pilaster([x,-7.33],[0,-1],.92,9.02,.315)),
  ...[-14.50,-9.6,-4.23].map(x=>pilaster([x,5.56],[0,1],.92,8.73,.19)),
  ...[-3.82,-.005,3.826,7.69].map(x=>pilaster([x,-11.49],[0,-1],.92,9.21,.346)),
  ...[-4.28,-.48,3.83,7.47].map(x=>pilaster([x,9.822],[0,1],.91,8.66,.19)),
  ...[-6.34,-1.16,3.55,7.98].map(y=>pilaster([8.118,y],[1,0],.93,9.12,.19)),
  pilaster([8.117,-10.98],[1,0],.94,9.15,.317),
  pilaster([-8.238,-11.00],[-1,0],.94,4.87,.06),
];

// Vierkante houten dakruiter met donkere voet, nissen voor de klokvelden en een lichte daklijst.
const towerX=1.98;
const towerY=-.90;
const square=(radius,dx=0,dy=0)=>rect(towerX-radius+dx,towerY-radius+dy,towerX+radius+dx,towerY+radius+dy);
const towerFoot = loft([[12.07,square(1.45)],[14.03,square(1.59)],[16.26,square(1.56)],
  [16.68,square(1.67)],[16.88,square(1.62)]]);
const lantern = loft([[16.72,square(1.22)],[19.63,square(1.20)]]);
const cap = loft([[19.46,square(1.17)],[19.88,square(1.49)],[20.03,square(1.48)]]);
const spire = loft([[19.95,square(1.45,.013,-.009)],[20.66,square(.98,.02,-.018)],
  [22.17,square(.51,.029,-.021)],[24.78,square(.165,.033,-.023)],
  [spireNap,[[2.04,-.916]]]]);

function roundWindow(point,normal,diameter,level,depth) {
  const shape=Array.from({length:20},(_,i)=>{
    const a=2*Math.PI*i/20;
    return [.5*diameter*Math.cos(a),level+.5*diameter*Math.sin(a)];
  });
  const shifted=shape.map(([w,h])=>[w,h+.90]);
  return hull([...reliefProfile(point,normal,shape,-depth),...reliefProfile(point,normal,shifted,.46)]);
}
const cuts = [
  roman([-15.664,-.92],[-1,0],1.61,.44,2.41,.63,.37),
  roundWindow([-15.661,-.92],[-1,0],1.40,6.53,.39),
  roman([-12.0,-7.333],[0,-1],1.72,3.50,6.63,.90,.41),
  roman([-7.26,-7.329],[0,-1],1.74,3.51,6.63,.90,.36),
  roman([-12.02,5.56],[0,1],1.69,3.45,6.43,.93,.35),
  roman([-7.19,5.556],[0,1],1.67,3.43,6.45,.91,.35),
  roman([-6.17,-13.906],[0,-1],1.60,.91,2.94,.72,.44),
  roundWindow([-6.19,-13.906],[0,-1],.94,4.55,.27),
  roman([-6.30,11.759],[0,1],1.58,.88,2.79,.74,.38),
  roman([16.11,-4.52],[1,0],1.62,1.18,3.13,.14,.21),
  roman([16.089,7.36],[1,0],2.20,1.15,3.07,.15,.23),
];
for (const x of [-1.912,1.912,5.728]) {
  cuts.push(roman([x,-11.493],[0,-1],1.76,3.45,6.34,.88,.40));
  cuts.push(roman([x,9.824],[0,1],1.72,3.48,6.40,.91,.39));
}
for (const y of [-3.61,1.21,5.63]) {
  cuts.push(roman([8.118,y],[1,0],1.70,4.27,6.43,.88,.36));
}
for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  const p=[towerX+1.204*nx,towerY+1.204*ny];
  cuts.push(roundWindow(p,[nx,ny],1.27,18.76,.24));
}
const church = union([westernArm,main,southPorch,northPorch,northLowLink,annexNorth,annexMiddle,annexEast,
  plinth(),...pillars,towerFoot,lantern,cap,spire]).subtract(union(cuts)).simplify(.00012);
const unsupported=downFaces(church,base);
if (church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Hervormde gemeente Boven-Hardinxveld (Hardinxveld-Giessendam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17,-6],[-17,-3],[-17,0],[-17,3],[-16,7],[-13,8],[-11,11],[-8,14],
    [-4,14],[-1,12],[2,12],[3,15],[7,17.5],[10,17.5],[13,15],[17,14],[18,10],[18,7],[18,3],
    [18,-1],[18,-5],[17,-9],[13,-9],[10,-12],[6,-13.5],[2,-13.5],[-2,-14],[-6,-15.5],
    [-9,-15.5],[-10,-12],[-12,-9],[-15,-9]],
  replacesBuildings:['NL.IMBAG.Pand.0523100000007557'],
  description:'Neoclassicistische T-vormige kerk uit 1861 met afgeschilde kappen, lage oostelijke uitbouw en een vierkante dakruiter met slanke spits.',
  realWorld:{address:'Kerkplein 1, Hardinxveld-Giessendam',builtYearBAG:1861,municipalMonument:199717,
    bagFootprintM2:652.4,groundNapM:groundNap,naveRidgeNapM:15.54,highestAHN5NapM:26.011,spireApexNapM:spireNap},
  sources:['https://www.hervormdegemeentebovenhardinxveld.nl/onze-gemeente/gebouwen/',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01.pdf#page=159',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Boven-Hardinxveld)',
    'https://beeldbank.regionaalarchiefdordrecht.nl/search/detail/id/05BB81C8CD8553B526FBCBCA425F474A/showbrowse',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0523100000007557',
    'https://www.ahn.nl/ahn-viewer'],
}});
