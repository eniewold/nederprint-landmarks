import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='dorpskerk-ouderkerk-aan-den-ijssel';
const origin=[103255,438845];
const angle=8.62*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.16;
const base=Math.fround(-.78);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(45)));
}

const outline=[
  [-20.66,2.73],[-21.97,2.25],[-21.95,1.40],[-21.42,1.43],[-21.27,-2.73],
  [-21.81,-2.75],[-21.80,-3.51],[-20.52,-3.94],[-20.51,-4.37],[-18.73,-3.92],
  [-18.70,-4.91],[-15.53,-4.77],[-15.95,-6.64],[-15.24,-6.65],[-15.24,-6.09],
  [-10.96,-6.10],[-10.97,-6.76],[-10.16,-6.77],[-10.15,-6.17],[-6.73,-6.21],
  [-6.75,-6.78],[-6.12,-6.81],[-6.10,-6.20],[-3.06,-6.32],[-2.95,-9.98],
  [-3.46,-9.99],[-3.42,-10.91],[-2.93,-10.89],[-2.85,-13.93],[-3.35,-13.96],
  [-3.26,-15.31],[-2.18,-15.30],[-2.20,-14.82],[6.21,-14.53],[6.28,-15.08],
  [7.43,-15.01],[7.40,-13.77],[6.72,-13.76],[6.66,-10.76],[7.34,-10.74],
  [7.32,-9.86],[6.64,-9.87],[6.53,-4.79],[9.78,-4.75],[9.80,-5.35],[10.78,-5.31],
  [10.75,-4.66],[13.68,-4.59],[13.70,-5.46],[14.34,-5.45],[14.35,-4.40],
  [16.13,-3.61],[17.33,-4.30],[17.60,-3.93],[16.87,-3.48],[18.29,-1.45],
  [19.05,-1.76],[19.24,-1.26],[18.35,-.82],[18.26,1.19],[19.20,1.76],[19.02,2.19],
  [17.94,1.66],[16.52,3.69],[17.34,4.22],[17.04,4.71],[15.89,3.98],[14.17,4.32],
  [14.12,5.24],[13.27,5.24],[13.04,4.37],[13.03,9.73],[6.73,9.73],[6.71,10.27],
  [6.07,10.25],[6.02,13.58],[6.62,13.59],[6.60,14.71],[5.39,14.68],[5.40,14.19],
  [-3.13,14.00],[-3.14,14.54],[-4.15,14.50],[-4.14,13.47],[-3.67,13.48],
  [-3.56,10.03],[-4.05,10.01],[-4.01,9.06],[-3.49,9.09],[-3.41,5.69],
  [-6.67,5.50],[-6.67,5.95],[-7.49,5.95],[-7.49,5.47],[-10.22,5.48],
  [-10.22,5.88],[-11.33,5.88],[-11.33,5.48],[-15.18,5.41],[-15.18,5.85],
  [-16.32,5.84],[-15.77,2.79],[-19.82,2.70],[-19.84,3.27],[-20.69,3.24],
];
const footprint=prism(outline,base,relative(45));
const clipped=(bounds,planes)=>roofed(rect(...bounds),planes).intersect(footprint);

const naveProfile=[[.004,1.437,16.04],[.014,-1.378,15.224]];
const choirProfile=[[.004,1.437,16.04],[.012,-1.534,15.421]];
const nave=clipped([-16.83,-7.00,2.37,6.12],naveProfile);
const choir=clipped([.79,-5.56,19.36,5.38],[
  ...choirProfile,[-1.433,-.798,35.359],[-1.388,.818,34.959],[-.544,1.564,23.885],
]);
const transepts=[
  clipped([-3.64,-15.40,7.53,.20],[[1.661,.044,12.888],[-1.725,-.038,18.249]]),
  clipped([-4.29,-.29,6.75,14.83],[[1.665,.037,12.894],[-1.725,-.038,18.248]]),
];
const vestry=clipped([6.07,4.14,13.18,10.15],[
  [.008,1.268,-2.663],[.004,-1.311,17.126],[1.706,.012,-7.974],[-1.724,-.033,27.053],
]);
const link=clipped([5.96,4.03,6.90,9.74],[[0,0,3.58]]);

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

const tc=[-18.10,-.65];
const shaftFoot=rect(-21.34,-3.48,-14.61,2.79);
const lowerShaft=rect(-21.23,-3.38,-14.72,2.71);
const upperShaft=rect(-21.11,-3.25,-14.85,2.57);
const cornice=rect(-21.39,-3.53,-14.56,2.84);
const oct=(r,x=tc[0],y=tc[1])=>circle([x,y],r,8,Math.PI/8);
const tower=[
  clipped([-22.08,-5.02,-14.72,3.53],[[0,0,6.13]]),
  taper(shaftFoot,groundNap+base,lowerShaft,12.94),
  taper(rect(-21.21,-3.36,-14.74,2.69),12.86,rect(-21.32,-3.47,-14.64,2.80),13.11),
  taper(rect(-21.30,-3.45,-14.66,2.78),13.09,upperShaft,13.40),
  prism(upperShaft,relative(13.32),relative(22.28)),
  taper(rect(-21.08,-3.22,-14.88,2.54),21.85,cornice,22.43),
  taper(rect(-21.37,-3.51,-14.58,2.82),22.40,oct(2.40),22.87),
  taper(oct(2.39),22.85,oct(1.65,-18.10,-.71),27.98),
  hull([...ring(oct(1.64,-18.10,-.71),27.96),[-18.16,-1.10,relative(41.86)]]),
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
function band(point,normal,width,bottom,top,depth) {
  const w=width/2;
  return hull([
    ...facePoints(point,normal,rect(-w,bottom,w,top),-.13),
    ...facePoints(point,normal,rect(-w,bottom+1.55*(depth+.13),w,top),depth),
  ]);
}
function pediment(point,normal,width,sill,head,depth) {
  const w=width/2;
  return hull([...facePoints(point,normal,[[-w,sill],[w,sill],[0,head]],-.20),
    ...facePoints(point,normal,[[-w,sill+depth*2.14],[w,sill+depth*2.14],[0,head]],depth)]);
}

const cuts=[], projections=[];
for(const [x,y,n] of [[-13.29,5.46,1],[-8.75,5.48,1],[-4.83,5.53,1],
  [-13.19,-6.14,-1],[-8.39,-6.20,-1],[-4.58,-6.27,-1],
  [8.14,-4.76,-1],[12.25,-4.62,-1]]) {
  cuts.push(lancet([x,y],[0,n],1.94,3.02,7.89,1.12,.52));
}
for(const [x,y,n] of [[-15.67,5.43,1],[-10.75,5.47,1],[-7.11,5.48,1],
  [-15.56,-6.12,-1],[-10.56,-6.15,-1],[-6.42,-6.20,-1],
  [10.34,-4.75,-1],[14.04,-4.59,-1]]) {
  projections.push(pier([x,y],[0,n],.73,6.62,.65));
}
for(const [point,normal,depth] of [
  [[17.68,-2.26],[.821,-.571],.47],[[18.28,.19],[.999,.042],.49],
  [[17.45,2.56],[.826,.563],.39],[[15.35,-4.01],[.388,-.922],.27],
  [[15.13,4.14],[.244,.970],.28],
]) {
  cuts.push(lancet(point,normal,1.43,3.26,8.26,1.05,depth));
}
for(const [p,n] of [[[-.29,-14.73],[.035,-.999]],[[3.90,-14.57],[.035,-.999]],
  [[-1.10,14.03],[-.023,.999]],[[3.80,14.17],[-.023,.999]]]) {
  cuts.push(lancet(p,n,1.82,3.03,7.27,1.02,.52));
}
cuts.push(arch([1.86,-14.66],[.035,-.999],1.43,1.17,3.55,.47,.45),
  arch([-21.39,-.28],[-1,0],1.82,.97,4.35,.61,.54),
  lintel([12.98,7.89],[1,0],1.18,1.50,3.55,.41));
projections.push(band([-21.31,-.27],[-1,0],2.65,4.28,5.05,.31),
  pediment([-21.30,-.27],[-1,0],2.67,4.90,5.84,.27),
  pier([-21.26,-1.69],[-1,0],.45,4.79,.32),
  pier([-21.32,1.19],[-1,0],.45,4.81,.32));

for(const [p,n] of [[[-21.11,-.34],[-1,0]],[[-14.85,-.35],[1,0]],
  [[-18.00,-3.25],[0,-1]],[[-18.02,2.57],[0,1]]]) {
  cuts.push(lancet(p,n,1.92,13.75,20.36,1.14,.60),
    cut(p,n,circle([0,21.03],.57,18),.38,h=>h>=21.03));
}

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








const solid=union([nave,choir,...transepts,vestry,link,...tower,...projections]).subtract(union(cuts));
const church=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Dorpskerk (Ouderkerk aan den IJssel)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-24.16,-3.72],[-24.24,.35],[-23.69,4.20],[-19.74,5.02],[-15.87,7.10],
    [-11.64,7.12],[-7.56,7.07],[-5.66,9.55],[-5.61,13.64],[-3.58,16.14],[.54,16.24],
    [4.67,16.27],[8.01,15.22],[8.30,11.46],[12.42,11.43],[14.48,8.71],
    [14.84,5.98],[18.19,5.48],[20.67,2.51],[20.82,-1.61],[18.31,-5.64],
    [14.52,-7.08],[10.31,-6.85],[8.61,-10.07],[8.73,-14.24],[6.48,-16.73],
    [2.28,-16.66],[-1.99,-17.05],[-4.72,-14.82],[-4.87,-10.83],[-7.49,-8.07],
    [-11.48,-8.02],[-15.64,-8.06],[-19.15,-6.31]],
  replacesBuildings:['NL.IMBAG.Pand.0644100002060634'],
  description:'Laatgotische kruiskerk met vijfzijdig gesloten koor, dwarsschip, consistorie en robuuste westtoren met ingesnoerde achtzijdige naaldspits.',
  realWorld:{address:'Kalverstraat 1, Ouderkerk aan den IJssel',monument:'rijksmonument 31987',
    choirConstruction:'circa 1430',bagRecordedYear:1470,towerAlteration:'1793–1795',
    groundNapM:groundNap,naveRidgeNapM:15.64,highestAHNNapM:42.516,spireRoofTopNapM:41.86},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/31987',
    'https://www.dbnl.org/tekst/gron052krim02_01/gron052krim02_01.pdf#page=308',
    'https://www.openmonumentendag.nl/monument/dorpskerk-ouderkerk-ijssel/',
    'https://www.koninklijkewoudenberg.nl/koninklijke-woudenberg/restauratie-kerktoren-ouderkerk-a-d-ijssel/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0644100002060634',
    'https://www.ahn.nl/ahn-viewer'],
}});
