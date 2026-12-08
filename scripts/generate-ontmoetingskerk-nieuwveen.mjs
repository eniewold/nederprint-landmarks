import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='ontmoetingskerk-nieuwveen';
const origin=[111943,467734];
const angle=-70.79*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.19;
const base=Math.fround(-.78);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(27)));
}

const navePlanes=[[0,1.28,13.102],[-.010,-1.213,12.841],[-1.291,.017,21.393]];
const nave=roofed([[-9.20,-5.00],[11.32,-5.00],[11.32,5.03],[-9.18,5.03]],navePlanes);
const gable=roofed(rect(-9.33,-4.76,-9.06,4.78),
  [[0,1.28,13.29],[-.010,-1.213,13.05]]);

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

const shaftFoot=rect(-12.31,-1.80,-9.05,1.62);
const shaftTop=rect(-12.24,-1.74,-9.09,1.57);
const cornice=rect(-12.47,-1.98,-8.88,1.81);
function spireRing(x,y,r,chamfer) {
  const corner=r-chamfer;
  return [[-corner,-r],[corner,-r],[r,-corner],[r,corner],[corner,r],[-corner,r],
    [-r,corner],[-r,-corner]].map(([u,v])=>[x+u,y+v]);
}
const tower=[
  taper(shaftFoot,groundNap+base,shaftTop,16.58),
  taper(rect(-12.22,-1.72,-9.12,1.55),16.33,cornice,16.77),
  taper(rect(-12.45,-1.96,-8.90,1.79),16.75,spireRing(-10.68,-.09,1.61,.35),17.02),
  taper(spireRing(-10.68,-.09,1.60,.35),17.00,spireRing(-10.57,-.11,.94,.27),18.62),
  hull([...ring(spireRing(-10.57,-.11,.93,.27),18.60),[-10.39,-.27,relative(23.05)]]),
];

function facePoints([x,y],[nx,ny],shape,d) {
  return shape.map(([w,nap])=>[x-w*ny+d*nx,y+w*nx+d*ny,relative(nap)]);
}

function cut(point,normal,shape,depth,top) {
  const inner=shape.map(([w,h])=>[w,top(h)?h-depth*2.00:h]);
  const outer=shape.map(([w,h])=>[w,top(h)?h+.67:h]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,shape,0),
    ...facePoints(point,normal,outer,.49)]);
}

function lintel(point,normal,width,sill,head,depth) {
  return cut(point,normal,rect(-width/2,sill,width/2,head),depth,h=>h>sill+.02);
}

function arch(point,normal,width,sill,head,rise,depth) {
  const r=width/2,spring=head-rise;
  const shape=[[-r,sill],[r,sill]];
  for(let i=0;i<=10;i++) {
    const a=Math.PI*i/10;
    shape.push([r*Math.cos(a),spring+rise*Math.sin(a)]);
  }
  return cut(point,normal,shape,depth,h=>h>sill+.02);
}

function pier(point,normal,width,head,depth) {
  const floor=groundNap+base, half=width/2;
  return hull([...facePoints(point,normal,rect(-half,floor,half,head),-.20),
    ...facePoints(point,normal,rect(-half,floor,half,head-depth*1.50),depth)]);
}

function lancet(point,normal,width,sill,head,rise,depth) {
  const w=width/2,spring=head-rise;
  const shape=[[-w,sill],[w,sill],[w,spring],[.81*w,spring+.43*rise],[.45*w,spring+.78*rise],
    [0,head],[-.45*w,spring+.78*rise],[-.81*w,spring+.43*rise],[-w,spring]];
  return cut(point,normal,shape,depth,h=>h>sill+.02);
}

const cuts=[
  arch([-12.30,-.10],[-1,0],1.61,.12,2.77,.52,.52),
  lintel([-12.29,-.10],[-1,0],.46,7.06,7.94,.27),
  lintel([-12.28,-.10],[-1,0],.46,11.31,12.20,.27),
  cut([-11.85,-.10],[-1,0],circle([0,18.05],.48,18),.35,h=>h>=18.05),
  lancet([-9.27,-3.20],[-1,0],1.74,2.32,5.98,1.01,.50),
  lancet([-9.27,3.18],[-1,0],1.74,2.32,5.98,1.01,.50),
];
for (const y of [-.78,-.10,.58]) {
  cuts.push(arch([-12.30,y],[-1,0],.46,3.29,4.21,.23,.27));
}
for(const [x,y,nx,ny] of [
  [-12.25,-.08,-1,0],[-9.10,-.08,1,0],[-10.66,-1.75,0,-1],[-10.66,1.58,0,1],
]) {
  for(const w of [-.56,.56]) {
    cuts.push(arch([x-w*ny,y+w*nx],[nx,ny],.91,14.31,16.20,.44,.47));
  }
}

const projections=[
  pier([-9.20,-4.73],[-1,0],.58,6.96,.21),
  pier([-9.18,4.76],[-1,0],.58,6.96,.21),
];
for (const x of [-6.57,-2.16,2.24,6.69]) {
  cuts.push(lancet([x,-5.00],[0,-1],1.77,2.16,5.94,.94,.54),
    lancet([x,5.03],[0,1],1.77,2.16,5.94,.94,.54));
}
for(const x of [-8.85,-4.38,.05,4.43,8.82]) {
  projections.push(pier([x,-5.00],[0,-1],.54,6.42,.24),
    pier([x,5.03],[0,1],.54,6.42,.24));
}
cuts.push(arch([11.32,1.95],[1,0],1.04,.35,2.49,.53,.42));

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








const solid=union([nave,gable,...tower,...projections]).subtract(union(cuts));
const church=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Ontmoetingskerk (Nieuwveen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-13.60,-3.83],[-14.37,-.24],[-13.58,3.49],[-10.55,5.29],[-7.03,6.69],
    [-3.23,6.56],[.83,6.62],[4.74,6.59],[8.65,6.70],[12.68,6.24],[13.07,2.50],[13.13,-1.58],
    [12.87,-5.46],[8.96,-6.98],[5.01,-7.10],[1.11,-6.97],[-2.77,-7.02],[-6.74,-6.99],[-10.49,-6.49]],
  replacesBuildings:['NL.IMBAG.Pand.0569100000004369'],
  description:'Zaalkerk aan de Kerkstraat met afgewolfde langskap, gemetselde fronttoren en smalle met leien bedekte spits.',
  realWorld:{address:'Kerkstraat 45, Nieuwveen',construction:1832,towerAlteration:1929,
    protectedFeature:'Knipscheerorgel uit 1858',groundNapM:groundNap,naveRidgeNapM:13.12,
    highestAHNNapM:21.959,spireRoofTopNapM:23.05},
  sources:['https://www.openmonumentendag.nl/monument/protestantse-ontmoetingskerk/',
    'https://www.nieuwkoop.nl/_flysystem/media/kerkenvisie-gemeente-nieuwkoop-vastgesteld-raad-12-12-2019.pdf#page=25',
    'https://www.nieuwveen.com/en/place/ontmoetingskerk',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Nieuwveen',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0569100000004369',
    'https://www.ahn.nl/ahn-viewer'],
}});
