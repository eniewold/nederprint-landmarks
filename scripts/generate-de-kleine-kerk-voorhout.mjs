import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='de-kleine-kerk-voorhout';
const origin=[93233,470760];
const angle=8.57*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=2.61;
const base=-.72;
const z=nap=>nap-groundNap;
const box=(x0,x1,y0,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];

function roof(outline,planes) {
  return planes.reduce((mesh,[a,b,h])=>{
    const d=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/d,b/d,-1/d],-z(h)/d);
  },prism(outline,base,z(25)));
}

function loft(stations) {
  return union(stations.slice(1).map(([top,upper],i)=>{
    const [below,lower]=stations[i];
    return hull([...ring3(lower,z(below)),...ring3(upper,z(top))]);
  }));
}

// Het bewaard gebleven oude koor heeft een steil leien dak en een hoger gemetseld oostfront.
const nave=roof([[-7.101,-4.389],[-6.848,-4.639],[-6.848,-5.255],[-2.054,-4.702],
  [3.067,-4.704],[3.097,4.340],[-2.055,4.339],[-2.058,6.595],[-6.643,6.597],
  [-6.643,6.882],[-7.099,6.882]],[[.025,1.328,14.85],[-.019,-1.308,14.401]]);
const eastGable=roof(box(2.715,3.287,-4.398,4.321),
  [[.003,1.346,15.08],[-.004,-1.342,14.97]]);
const westGable=roof(box(-7.108,-6.658,-4.381,4.52),
  [[.006,1.333,15.10],[-.003,-1.328,14.70]]);
const newerChoir=roof([[3.005,-3.583],[7.925,-3.586],[9.949,-1.543],[9.949,1.309],
  [8.013,3.229],[3.007,3.230]],[
  [-.017,-1.367,13.08],[-.009,1.355,13.564],[-1.207,.65,21.078],[-.922,-.913,18.789],
]);

// De twee lagere armen hebben een eigen kap en een venster in hun eindgevel.
const northArm=roof([[-6.642,6.467],[-.590,6.590],[-.595,11.301],[-6.643,11.303]],
  [[.027,1.122,-1.268],[-.03,-1.142,18.892]]);
const southArm=roof([[-6.848,-8.217],[-2.055,-8.216],[-2.058,-4.705],[-6.848,-4.698]],[
  [1.01,-.013,13.024],[-1.163,-.009,3.797],
]);
const southAisle=roof([[-6.846,-7.70],[-4.71,-5.21],[-3.65,-5.10],[-2.056,-7.45],
  [-2.055,-4.698],[-6.845,-4.698]],[
  [-.005,.741,12.00],[0,0,9.12],
]);
const chimney=loft([
  [13.13,box(-6.977,-6.147,-.252,.599)],
  [15.39,box(-6.962,-6.159,-.24,.586)],
  [15.53,box(-6.990,-6.131,-.273,.609)],
  [15.63,box(-6.972,-6.151,-.253,.591)],
]);

// De achtzijdige dakruiter heeft een open ogende lantaarn en een uivormige bekroning.
const rx=.831,ry=-.182;
const oct=r=>Array.from({length:8},(_,i)=>{
  const a=Math.PI/8+i*Math.PI/4;
  return [rx+r*Math.cos(a),ry+r*Math.sin(a)];
});
const tipNap=21.46;
const roofRider=loft([
  [13.32,oct(1.05)],[15.27,oct(1.02)],[16.19,oct(.98)],
  [16.57,oct(1.18)],[16.71,oct(1.15)],[16.93,oct(.84)], [18.40,oct(.82)],
  [18.68,oct(.90)],[18.79,oct(.75)],[19.17,oct(.95)],[19.56,oct(.78)],
  [19.97,oct(.54)],[20.26,oct(.24)],[20.52,oct(.21)],[20.65,oct(.29)],
  [20.79,oct(.217)],[tipNap,[[.732,-.252]]],
]);

function arch([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const w=width/2;
  const profile=[[-w,sill],[w,sill],[w,spring],[.72*w,spring+.58*rise],[.36*w,spring+.89*rise],
    [0,spring+rise],[-.36*w,spring+.89*rise],[-.72*w,spring+.58*rise],[-w,spring]];
  const surface=(off,raise)=>profile.map(([along,h])=>
    [x+off*nx-along*ny,y+off*ny+along*nx,z(h+(h>=spring?raise:0))]);
  return hull([...surface(-depth,0),...surface(.37,depth+.57)]);
}
const cuts=[
  arch([-4.40,-8.215],[0,-1],2.08,3.71,6.90,1.02,.52),
  arch([-3.65,11.30],[0,1],2.57,3.58,6.70,1.08,.46),
  arch([.74,-4.70],[0,-1],1.29,4.40,6.97,.78,.39),
  arch([.62,4.337],[0,1],1.32,4.42,6.96,.79,.38),
  arch([5.44,-3.583],[0,-1],1.02,4.39,6.56,.60,.44),
  arch([5.41,3.228],[0,1],1.04,4.39,6.55,.59,.44),
  arch([8.87,-2.62],[.710,-.704],1.04,4.38,6.60,.56,.42),
  arch([9.07,2.18],[.710,.704],1.03,4.38,6.62,.56,.41),
  arch([9.948,-.065],[1,0],.99,2.68,4.03,.47,.42),
  arch([9.948,-.065],[1,0],.99,5.28,7.30,.51,.42),
  arch([-7.101,1.73],[-1,0],1.05,2.70,4.35,.49,.39),
];
for(let i=0;i<8;i++) {
  const a=i*Math.PI/4;
  const nx=Math.cos(a),ny=Math.sin(a);
  cuts.push(arch([rx+.766*nx,ry+.766*ny],[nx,ny],.46,17.15,17.83,.24,.135));
  cuts.push(arch([rx+.871*nx,ry+.871*ny],[nx,ny],.43,19.02,19.37,.07,.10));
}

const building=union([nave,eastGable,westGable,newerChoir,northArm,southArm,southAisle,chimney,roofRider])
  .subtract(union(cuts)).simplify(.00023);
const unsupported=downFaces(building,base);
if(building.status()!=='NoError'||building.genus()!==0||building.decompose().length!==1||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',building]],catalog:{
  name:'De Kleine Kerk (Voorhout)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-8.37,-7.09],[-7.71,-9.43],[-5.37,-9.70],[-3.16,-9.75],
    [-1.04,-9.22],[-.47,-7.34],[-.42,-6.05],[1.82,-6.08],[4.24,-5.31],[6.56,-4.92],
    [8.54,-4.88],[10.49,-3.13],[11.27,-1.06],[11.24,1.13],[10.62,3.40],[8.65,4.58],
    [6.30,4.56],[4.14,4.98],[2.43,5.82],[.68,5.98],[.91,8.34],[.51,10.81],
    [-1.45,12.51],[-3.64,12.65],[-5.82,12.67],[-7.72,12.18],[-7.98,9.52]],
  replacesBuildings:['NL.IMBAG.Pand.1525100000000950'],
  description:'Restant van de middeleeuwse parochiekerk met twee lage dwarsarmen, een driezijdige koorsluiting en een achtzijdige dakruiter.',
  realWorld:{address:'Dr. Aletta Jacobslaan 9, Voorhout',builtYearBAG:1350,rijksmonument:37977,
    groundNapM:groundNap,bagFootprintM2:191.7,highestAHN5NapM:21.464,highestAHN4NapM:19.834,
    roofRiderApexNapM:tipNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/37977',
    'https://www.hkv-voorhout.nl/q/kk.htm','https://protestantsekerk.nl/kerkzoeker/protestantse-gemeente-voorhout/',
    'https://commons.wikimedia.org/wiki/Category:Kleine_Kerk_(Voorhout)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1525100000000950',
    'https://www.ahn.nl/ahn-viewer'],
}});
