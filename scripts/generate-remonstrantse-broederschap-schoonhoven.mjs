import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'remonstrantse-broederschap-schoonhoven';
const origin = [118117,440173];
const angle = 139.48*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .90;
const base = -.72;
const z = nap => nap-groundNap;
const rectangle = (x0,x1,y0,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];

function roof(outline,planes) {
  return planes.reduce((mesh,[a,b,h])=>{
    const d=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/d,b/d,-1/d],-z(h)/d);
  },prism(outline,base,z(20)));
}

function loft(stations) {
  return union(stations.slice(1).map(([top,upper],i)=>{
    const [below,lower]=stations[i];
    return hull([...ring3(lower,z(below)),...ring3(upper,z(top))]);
  }));
}

// De schuurkerk en de kosterswoning liggen onder evenwijdige zadeldaken.
const nave=roof([[-11.66,-6.56],[5.01,-6.56],[4.96,2.77],[-8.23,2.72],
  [-8.27,2.19],[-11.56,2.27],[-11.68,-1.29]],[[.004,.952,12.572],[.004,-1.017,8.722]]);
const caretaker=roof([[-8.16,7.07],[-8.25,2.55],[.787,2.60],[.828,7.128]],
  [[.002,-1.094,13.193],[-.003,.983,3.261]]);
const link=roof([[.725,2.56],[4.96,2.17],[5.013,4.686],[.778,4.71]],
  [[-.010,-.031,3.815]]);
const rear=roof([[4.88,-6.555],[9.055,-6.554],[8.93,2.37],[6.291,2.66],
  [6.293,2.147],[4.913,2.224]],[[ -.006,-.007,4.892]]);
const rearWing=roof([[6.289,2.267],[8.939,2.265],[8.87,7.32],[6.386,7.16]],
  [[.172,-.01,2.559]]);

// De gemetselde fronttuit en het portaal steken vóór de kap uit.
const facade=roof([[-11.695,-6.422],[-10.96,-6.427],[-10.98,2.147],[-11.624,2.158]],
  [[.004,1.10,13.21],[.004,-1.126,8.92]]);
const tipNap=11.86;
const tuit=loft([
  [6.20,rectangle(-11.576,-11.10,-2.82,-1.17)],
  [10.33,rectangle(-11.733,-11.11,-2.807,-1.194)],
  [11.37,rectangle(-11.70,-11.133,-2.74,-1.229)],
  [11.43,rectangle(-11.727,-11.106,-2.78,-1.205)],
  [11.51,rectangle(-11.716,-11.115,-2.75,-1.232)],
  [tipNap,rectangle(-11.675,-11.158,-2.43,-1.63)],
]);
const portal=roof([[-12.38,-1.38],[-12.432,-2.89],[-12.408,-3.50],[-11.43,-3.51],
  [-11.42,-1.109],[-12.353,-1.181]],[[.05,.951,7.92],[.01,-1.084,3.19]]);
const facadePiers=[-6.143,1.815].map(y=>loft([
  [base+groundNap,rectangle(-11.782,-11.10,y-.45,y+.42)],
  [5.64,rectangle(-11.730,-11.09,y-.44,y+.41)],
  [6.08,rectangle(-11.657,-11.06,y-.40,y+.38)],
]));
const sidePiers=[-8.08,-4.76,-1.40,1.91].map(x=>loft([
  [base+groundNap,rectangle(x-.455,x+.46,-6.73,-6.175)],
  [5.10,rectangle(x-.45,x+.455,-6.72,-6.174)],
  [5.48,rectangle(x-.421,x+.43,-6.638,-6.184)],
]));

function niche([x,y],[nx,ny],profile,depth) {
  const high=Math.max(...profile.map(point=>point[1]));
  const surface=(off,raise)=>profile.map(([along,h])=>
    [x+off*nx-along*ny,y+off*ny+along*nx,z(h+(h>high-.68?raise:0))]);
  return hull([...surface(-depth,0),...surface(.27,depth+.59)]);
}
function arch(point,normal,width,sill,shoulder,rise,depth) {
  const w=width/2;
  const round=Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [w*Math.cos(a),shoulder+rise*Math.sin(a)];
  });
  return niche(point,normal,[[-w,sill],[w,sill],...round],depth);
}
function rondel(point,normal,rise,mid,depth) {
  const round=Array.from({length:18},(_,i)=>{
    const a=2*Math.PI*i/18;
    return [rise*Math.cos(a),mid+rise*Math.sin(a)];
  });
  return niche(point,normal,round,depth);
}

// De deuren en vensters zijn gesloten, ondiepe nissen met een stijgende kap.
const cuts=[
  arch([-12.424,-2.35],[-1,0],1.53,.73,3.39,.33,.41),
  arch([-11.644,-4.58],[-1,0],1.24,2.00,4.61,.26,.38),
  arch([-11.626,.31],[-1,0],1.24,2.00,4.61,.26,.38),
  rondel([-11.640,-1.98],[-1,0],.64,6.52,.40),
  rondel([-11.719,-2.03],[-1,0],.25,10.48,.20),
  arch([-8.21,5.45],[-1,0],1.02,1.62,3.59,.18,.36),
  ...[-9.79,-6.38,-3.05,.23,3.46].map(x=>
    arch([x,-6.552],[0,-1],1.36,2.00,5.02,.36,.38)),
  ...[[-5.64,5.78],[-4.73,6.65],[-3.83,7.53],[-.18,7.63],[.72,6.67],[1.60,5.75]].map(([y,h])=>
    arch([-11.644,y],[-1,0],.91,h-.60,h,.31,.16)),
  ...[-5.65,-2.87,-.08].map(x=>
    arch([x,7.10],[0,1],1.16,2.01,4.01,.26,.33)),
];

const building=union([nave,caretaker,link,rear,rearWing,facade,tuit,portal,...facadePiers,...sidePiers])
  .subtract(union(cuts)).simplify(.00021);
const unsupported=downFaces(building,base);
if(building.status()!=='NoError'||building.genus()!==0||building.decompose().length!==1||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',building]],catalog:{
  name:'Remonstrantse Broederschap (Schoonhoven)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-14.28,-4.38],[-14.38,-2.28],[-14.23,.25],[-13.49,2.45],[-12.78,4.63],
    [-10.91,5.71],[-9.23,7.91],[-6.49,8.13],[-4.0,8.16],[-1.42,8.14],[1.68,7.91],
    [2.28,5.55],[4.78,5.38],[5.14,7.80],[7.34,8.13],[9.75,7.75],[10.23,5.19],[10.34,2.55],
    [10.42,-.19],[10.49,-2.87],[10.58,-5.24],[9.88,-7.77],[7.28,-8.13],[4.45,-8.17],
    [1.32,-8.20],[-1.82,-8.13],[-5.01,-8.15],[-7.88,-8.21],[-10.39,-8.14],[-12.74,-7.86]],
  replacesBuildings:['NL.IMBAG.Pand.0608100001224390'],
  description:'Remonstrantse schuurkerk uit 1881 met gemetselde tuitgevel, rondvenster, portaal en aangebouwde kosterswoning.',
  realWorld:{address:'Kruispoortstraat 6 en 8, Schoonhoven',builtYearBAG:1881,architect:'L.F. Redeker',
    municipalMonument:'05-005',groundNapM:groundNap,bagFootprintM2:249.9,naveRidgeNapM:10.73,
    highestAHN5NapM:11.857,highestAHN4NapM:10.659,frontGableApexNapM:tipNap},
  sources:['https://schoonhoven.remonstranten.nl/wiki/gebouw-en-verhuur/',
    'https://utrecht.remonstranten.nl/wiki/regio-schoonhoven/',
    'https://www.dbnl.org/tekst/gron052krim02_01/gron052krim02_01_0007.php',
    'https://commons.wikimedia.org/wiki/File:Schoonhoven_-_Kruispoortstraat_6_(Remonstrantse_Kerk).jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0608100001224390',
    'https://www.ahn.nl/ahn-viewer'],
}});
