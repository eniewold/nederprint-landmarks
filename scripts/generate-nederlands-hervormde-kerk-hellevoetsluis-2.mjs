import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='nederlands-hervormde-kerk-hellevoetsluis-2';
const origin=[69258,430268];
const xAxis=[1,0];
const groundNap=.61;
const base=Math.fround(-.78);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(29)));
}

const navePlanes=[[.009,1.339,16.314],[.013,-1.319,16.702]];
const nave=roofed([[-14.14,-2.61],[-13.29,-6.15],[12.69,-6.15],[12.72,5.99],[-14.13,6.53]],
  navePlanes);
const gable=roofed([[12.31,-6.19],[12.82,-6.16],[12.85,6.03],[12.32,6.11]],
  [[.009,1.339,16.63],[.013,-1.319,17.02]]);
const consistory=roofed([[12.51,-6.15],[18.86,-6.14],[18.98,5.86],[12.65,5.98]],
  [[.008,.766,10.910],[-.005,-.753,10.831]]);
const eastGable=roofed([[18.56,-6.14],[19.04,-6.14],[19.08,5.85],[18.65,5.87]],
  [[.008,.766,11.115],[-.005,-.753,11.036]]);

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

const foot=rect(-18.62,-2.54,-13.29,2.44);
const square=rect(-18.58,-2.53,-13.32,2.43);
const upper=rect(-18.46,-2.40,-13.46,2.34);
const rim=rect(-18.65,-2.59,-13.29,2.52);
const towerTop=[-16.16,-.44];
const tower=[
  taper(foot,groundNap+base,square,10.48),
  taper(square,10.43,upper,15.46),
  prism(upper,relative(15.43),relative(20.64)),
  taper(upper,20.44,rim,20.92),
  taper(rect(-18.63,-2.57,-13.31,2.50),20.89,
    rect(towerTop[0]-.055,towerTop[1]-.055,towerTop[0]+.055,towerTop[1]+.055),25.70),
];
const northProjection=[[-16.16,2.30],[-13.16,2.31],[-13.16,4.27],[-16.16,4.26]];
const stair=roofed(northProjection,[[.018,-1.644,16.48]]);
const northBay=roofed([[-14.13,4.19],[-13.09,4.20],[-13.09,6.52],[-14.12,6.53]],
  navePlanes);

function facePoints([x,y],[nx,ny],shape,d) {
  return shape.map(([w,nap])=>[x-w*ny+d*nx,y+w*nx+d*ny,relative(nap)]);
}

function cut(point,normal,shape,depth,top) {
  const inner=shape.map(([w,h])=>[w,top(h)?h-depth*2.00:h]);
  const outer=shape.map(([w,h])=>[w,top(h)?h+.67:h]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,shape,0),
    ...facePoints(point,normal,outer,.49)]);
}

function arch(point,normal,width,sill,head,rise,depth,pointed=false) {
  const r=width/2,spring=head-rise;
  const shape=[[-r,sill],[r,sill]];
  if(pointed) {
    shape.push([r,spring],[.70*r,spring+.60*rise],[.33*r,head-.17*rise],
      [0,head],[-.33*r,head-.17*rise],[-.70*r,spring+.60*rise],[-r,spring]);
  } else {
    for(let i=0;i<=10;i++) {
      const a=Math.PI*i/10;
      shape.push([r*Math.cos(a),spring+rise*Math.sin(a)]);
    }
  }
  return cut(point,normal,shape,depth,h=>h>sill+.02);
}

function pier(point,normal,width,head,depth) {
  const floor=groundNap+base, half=width/2;
  return hull([...facePoints(point,normal,rect(-half,floor,half,head),-.20),
    ...facePoints(point,normal,rect(-half,floor,half,head-depth*1.52),depth)]);
}

function band(point,normal,width,bottom,top,depth) {
  const w=width/2;
  return hull([...facePoints(point,normal,rect(-w,bottom,w,top),-.14),
    ...facePoints(point,normal,rect(-w,bottom+1.54*(depth+.14),w,top),depth)]);
}

const cuts=[], projections=[];
for(const [x,w] of [[-10.12,1.46],[-4.85,1.43],[-.25,1.05],[3.57,1.06],[8.07,1.00],[11.58,1.33]]) {
  projections.push(pier([x,-6.15],[0,-1],w,8.05,1.05));
}
for(const [x,y,w] of [[-9.46,6.44,1.31],[-4.21,6.33,1.24],[.53,6.23,1.25],
  [4.42,6.16,1.13],[8.95,6.06,1.65],[13.24,5.98,1.40]]) {
  projections.push(pier([x,y],[0,1],w,8.30,1.14));
}

for(const [x,y,n] of [[-7.43,-6.15,-1],[-2.39,-6.15,-1],[1.68,-6.15,-1],
  [5.82,-6.15,-1],[9.74,-6.15,-1],[-6.85,6.40,1],[-1.85,6.29,1],[2.46,6.19,1],[6.68,6.11,1],[10.78,6.05,1]]) {
  cuts.push(arch([x,y],[0,n],1.61,2.89,7.53,1.07,.47,true));
}
cuts.push(arch([-11.85,-6.15],[0,-1],1.18,.78,3.54,.56,.45));
cuts.push(arch([12.83,-.22],[1,0],.85,13.07,14.48,.28,.30));

for(const [point,normal] of [
  [[-18.52,-2.33],[-.707,-.707]],[[-18.52,2.24],[-.707,.707]],
  [[-13.42,-2.31],[.707,-.707]],[[-13.46,2.25],[.707,.707]],
]) projections.push(pier(point,normal,.77,15.00,.60));

for(const [p,n] of [[[-18.46,-.03],[-1,0]],[[-13.46,-.03],[1,0]],
  [[-15.98,-2.40],[0,-1]],[[-15.98,2.34],[0,1]]]) {
  const [x,y]=p,[nx,ny]=n;
  for(const w of [-.60,.60]) {
    const point=[x-w*ny,y+w*nx];
    cuts.push(arch(point,n,.91,17.03,19.92,.51,.51));
  }
  for(const w of [-1.25,0,1.25]) {
    const point=[x-w*ny,y+w*nx];
    if(n[0]!==1) cuts.push(arch(point,n,.79,13.21,15.90,.43,.25));
  }
  projections.push(band(p,n,4.67,15.92,16.31,.10));
}
cuts.push(arch([-18.62,-.06],[-1,0],1.66,.73,4.80,.97,.52,true),
  arch([-18.58,-.06],[-1,0],.56,6.03,7.49,.28,.27));

const east=[19.08,-.14];
for(const y of [-3.65,-.13,3.43]) {
  cuts.push(arch([19.06,y],[1,0],1.49,1.59,5.40,.73,.45));
}
cuts.push(arch(east,[1,0],2.65,7.55,9.20,1.27,.35));
for(const y of [-5.47,-1.90,1.63,5.17]) projections.push(pier([19.01,y],[1,0],.40,7.15,.22));
projections.push(band(east,[1,0],12.10,6.15,6.91,.28));
cuts.push(arch([15.76,-6.15],[0,-1],1.37,.67,3.72,.75,.41),
  arch([16.42,5.91],[0,1],1.35,1.70,5.45,.71,.40));

// Maak bij de overgang naar float32 alleen bruikbare driehoeken aan.
function weldExportSolid(solid) {
  const mesh = solid.getMesh();
  const vertices = [];
  const vertexIndices = new Map();
  const remap = [];
  for (let i=0;i<mesh.vertProperties.length;i+=mesh.numProp) {
    const point = [0,1,2].map(axis => Math.round(mesh.vertProperties[i+axis]*1e5)/1e5);
    const key = point.join(',');
    if (!vertexIndices.has(key)) {
      vertexIndices.set(key,vertices.length/3);
      vertices.push(...point);
    }
    remap.push(vertexIndices.get(key));
  }
  const triangles = [];
  for (let i=0;i<mesh.triVerts.length;i+=3) {
    const ids = Array.from(mesh.triVerts.subarray(i,i+3),index => remap[index]);
    if (new Set(ids).size === 3) triangles.push(...ids);
  }
  return new Manifold(new mesh.constructor({
    numProp:3,vertProperties:Float32Array.from(vertices),triVerts:Uint32Array.from(triangles),
  }));
}







const solid=union([nave,gable,consistory,eastGable,stair,northBay,...tower,...projections]).subtract(union(cuts));
const church=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,40)));
if(church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:church.decompose().map(part=>part.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Nederlands Hervormde kerk (Hellevoetsluis)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-20.18,-3.22],[-20.29,.18],[-20.16,3.36],[-17.77,5.30],
    [-15.66,6.15],[-13.47,8.22],[-9.87,9.11],[-5.79,8.77],[-1.80,8.62],[2.25,8.61],
    [6.19,8.43],[10.26,8.41],[14.29,8.38],[17.71,7.43],[20.80,5.19],[20.76,1.34],
    [20.80,-2.78],[20.43,-6.98],[16.62,-7.70],[12.63,-8.49],[8.58,-8.71],
    [4.54,-8.54],[.49,-8.65],[-3.63,-8.59],[-7.68,-8.50],[-11.75,-8.41],[-15.09,-7.51],
    [-17.15,-4.13]],
  replacesBuildings:['NL.IMBAG.Pand.0530100002234568'],
  description:'Dorpskerk van Nieuwenhoorn met gotisch schip, vierkante westtoren met tentdak en classicistische consistorie.',
  realWorld:{address:'Dorpsstraat 14, Nieuwenhoorn (Hellevoetsluis)',historicDatestone:1512,
    consistory:1856,bagRecordedYear:1870,monument:'rijksmonument 21437',
    groundNapM:groundNap,naveRidgeNapM:16.84,highestAHNNapM:25.459,towerRoofTopNapM:25.70},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/21437',
    'https://www.openmonumentendag.nl/monument/dorpskerk-nieuwenhoorn-cultureel-trefpunt/',
    'https://www.opvoorneputten.nl/locaties/766302424/dorpskerk-nieuwenhoorn',
    'https://www.dbnl.org/tekst/_voo016voor12_01/_voo016voor12_01_0093.php',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0530100002234568',
    'https://www.ahn.nl/ahn-viewer'],
}});
