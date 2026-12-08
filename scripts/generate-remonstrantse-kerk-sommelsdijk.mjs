import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='remonstrantse-kerk-sommelsdijk';
const origin=[69671,419763];
const angle=-3.25*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.98;
const base=-.72;
const z=nap=>nap-groundNap;
const rect=(x0,x1,y0,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];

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

// Het oude herenhuis heeft twee langshellingen en een dakschild aan ieder uiteinde.
const house=roof([[-4.53,-.01],[-.83,-.424],[2.265,-.376],[10.891,-.233],
  [10.641,7.212],[-4.888,7.234]],[
  [.039,-.926,16.555],[-.003,.903,9.993],[.967,.037,14.253],[-.897,-.041,20.080],
]);
const dormer=roof([[-.856,-.406],[.115,-.518],[2.218,-.380],[3.451,-.356],
  [3.568,1.947],[-.485,1.953]],[[-.003,-.022,11.799],[0,2.1,13.16]]);
const wing=roof([[-3.179,-.882],[-2.425,-.921],[-2.35,-4.40],[-2.895,-4.408],
  [-2.934,-6.067],[2.337,-6.119],[2.212,-.391],[2.218,-.087],[-3.184,-.146]],[
  [.005,-1.056,6.621],[-.011,1.104,14.820],
]);

// De uitbreiding uit 1965–1966 sluit aan de achterkant op het herenhuis aan.
const rearHall=roof([[-10.975,7.104],[-10.891,-.527],[-2.397,-.928],
  [-2.417,-.355],[-4.438,-.032],[-4.693,7.123]],
  [[.005,.004,6.424]]);
const raisedHall=roof([[-10.580,3.519],[-10.515,1.462],[-9.930,.646],[-8.406,.463],
  [-5.846,7.104],[-8.528,7.106]],[[-.001,.011,8.697]]);
const transition=roof([[-4.873,-.027],[-3.10,-.273],[-3.28,7.194],[-4.90,7.099]],
  [[.966,.037,14.253]]);
const chimney=loft([
  [10.05,rect(9.897,10.564,3.079,4.146)],[11.717,rect(9.909,10.55,3.088,4.135)],
  [11.796,rect(9.877,10.578,3.055,4.166)],[11.858,rect(9.888,10.57,3.072,4.154)],
]);

// De lijstgevel staat op de schuine rooilijn; de kroonlijst groeit met afgeschuinde onderkanten.
const streetX=y=>10.884-.0334*(y+.22);
const streetRing=(behind,ahead,y0,y1)=>
  [[streetX(y0)-behind,y0],[streetX(y0)+ahead,y0],
    [streetX(y1)+ahead,y1],[streetX(y1)-behind,y1]];
const facade=loft([
  [base+groundNap,streetRing(.51,.008,-.215,7.188)],
  [8.98,streetRing(.51,.010,-.214,7.185)],
  [9.56,streetRing(.55,.012,-.219,7.189)],
  [9.67,streetRing(.56,.094,-.243,7.216)],
  [9.93,streetRing(.58,.127,-.252,7.225)],
  [10.15,streetRing(.60,.245,-.270,7.246)],
  [10.26,streetRing(.60,.240,-.267,7.243)],
  [10.45,streetRing(.59,.336,-.297,7.273)],
  [10.51,streetRing(.57,.306,-.283,7.259)],
]);
const foundation=loft([
  [base+groundNap,streetRing(.44,.082,-.208,7.17)],
  [2.41,streetRing(.42,.081,-.207,7.17)],
  [2.47,streetRing(.41,.026,-.197,7.16)],
]);

function cutOpening([x,y],[nx,ny],width,sill,shoulder,rise,depth) {
  const w=width/2;
  const opening=[[-w,sill],[w,sill],[w,shoulder],
    [.76*w,shoulder+.70*rise],[.45*w,shoulder+rise],[0,shoulder+rise*1.08],
    [-.45*w,shoulder+rise],[-.76*w,shoulder+.70*rise],[-w,shoulder]];
  const surface=(off,raise)=>opening.map(([along,h])=>
    [x+off*nx-along*ny,y+off*ny+along*nx,z(h+(h>=shoulder?raise:0))]);
  return hull([...surface(-depth,0),...surface(.40,depth+.53)]);
}
const n=[Math.cos(.0334),Math.sin(.0334)];
const windows=[.76,2.56,4.41,6.26];
const cuts=[
  cutOpening([streetX(.76),.76],n,1.04,1.94,4.87,.23,.49),
  ...windows.slice(1).map(y=>cutOpening([streetX(y),y],n,1.16,2.77,4.815,.26,.45)),
  ...windows.map(y=>cutOpening([streetX(y),y],n,1.18,6.33,8.557,.28,.46)),
  ...[-9.15,-7.61,-6.07].map(x=>
    cutOpening([x,-.60-.046*(x+9.1)],[0,-1],1.22,2.50,4.96,.14,.40)),
];
const building=union([house,dormer,wing,rearHall,raisedHall,transition,chimney,facade,foundation])
  .subtract(union(cuts)).simplify(.00023);
const unsupported=downFaces(building,base);
if(building.status()!=='NoError'||building.genus()!==0||building.decompose().length!==1||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',building]],catalog:{
  name:'Remonstrantse Kerk (Sommelsdijk)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[12.15,-.82],[12.32,.42],[12.41,1.62],[12.41,2.88],[12.37,4.11],
    [12.32,5.39],[12.20,6.59],[12.16,7.57],[13.46,7.27],[13.53,5.55],[13.64,3.70],
    [-12.18,7.23],[-12.21,6.03],[-12.35,4.61],[-12.39,3.01],[-12.41,1.53],
    [-12.39,-.06],[-11.91,-1.30],[-10.68,-1.90],[-9.39,-2.14],[-7.88,-2.06],[-7.07,-2.11]],
  replacesBuildings:['NL.IMBAG.Pand.0559100000002766'],
  description:'Remonstrantse kerk in een voormalig herenhuis met gepleisterde lijstgevel, schilddak en een uitbreiding aan de tuinzijde uit de jaren zestig.',
  realWorld:{address:'Voorstraat 35, Sommelsdijk',builtYearBAG:1860,churchUseSince:1948,extensionYears:'1965–1966',
    extensionArchitect:'H.B. Koldewijn',rijksmonument:29860,groundNapM:groundNap,bagFootprintM2:194.2,
    highestAHN5NapM:13.364,highestAHN4NapM:13.353},
  sources:['https://www.monumenten.nl/monument/29860','https://sommelsdijk.remonstranten.nl/monument-en-kunst/',
    'https://sommelsdijk.remonstranten.nl/over-ons/',
    'https://www.openmonumentendag.nl/monument/remonstrantse-kerk-sommelsdijk/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0559100000002766',
    'https://www.ahn.nl/ahn-viewer'],
}});
