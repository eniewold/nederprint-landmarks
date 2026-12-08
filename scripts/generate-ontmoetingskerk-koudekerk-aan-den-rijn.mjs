import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='ontmoetingskerk-koudekerk-aan-den-rijn';
const origin=[100249,460618];
const angle=117.86*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.06;
const base=Math.fround(-.78);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(27)));
}

const outline=[
  [-19.95,-4.74],[-6.79,-4.64],[-6.49,-6.66],[1.23,-6.66],[1.22,-13.42],
  [10.73,-13.42],[10.73,-12.34],[17.57,-12.34],[17.57,-4.16],[19.03,-4.16],
  [19.03,4.67],[9.90,4.67],[9.90,3.78],[6.47,3.78],[6.47,5.44],[8.22,5.44],
  [8.22,8.70],[6.47,8.70],[6.47,11.45],[5.14,11.45],[5.14,12.64],[1.91,12.63],
  [1.93,11.45],[.47,11.45],[.47,9.24],[-.19,8.98],[-2.93,8.96],[-2.93,11.15],
  [-6.61,11.15],[-6.86,8.96],[-19.99,8.91],[-19.99,6.09],[-22.06,6.09],
  [-22.05,3.68],[-22.97,3.67],[-22.90,.50],[-22.02,.50],[-22.00,-1.92],
  [-19.96,-1.92],
];
const footprint=prism(outline,base,relative(27));
const clipped=(bounds,planes)=>roofed(rect(...bounds),planes).intersect(footprint);
const navePlanes=[[-.011,.917,11.502],[.012,-.916,15.769]];
const nave=clipped([-20.28,-4.74,-.21,9.08],navePlanes);
const gable=roofed(rect(-20.12,-4.48,-19.74,8.69),navePlanes.map(([a,b,c])=>[a,b,c+.25]));
const volumes=[
  nave,gable,
  clipped([-.67,-7.10,6.72,11.55],[[-.357,-.001,9.155],[-.005,-.456,12.112],[-.048,.426,9.827]]),
  clipped([.90,-13.51,19.12,4.81],[[0,0,3.42]]),
  clipped([.38,8.92,5.31,12.72],[[0,0,3.13]]),
  clipped([6.12,5.21,8.31,8.89],[[0,0,2.77]]),
  clipped([-6.99,8.69,-2.82,11.25],[[0,-.69,11.67]]),
  clipped([-6.76,-6.75,.23,-4.51],[[0,.76,9.09]]),
  clipped([-22.19,-2.13,-19.27,.68],[[.92,0,27.23],[.081,1.131,9.345],[.03,-1.22,7.03]]),
  clipped([-22.18,3.53,-19.27,6.21],[[.91,-.123,26.036],[.02,.92,3.72],[0,-.87,11.84]]),
];

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

const shaft=rect(-22.96,.49,-19.51,3.69);
const shaftRim=rect(-23.06,.39,-19.41,3.79);
const lantern=rect(-22.71,.69,-19.88,3.49);
const spireFoot=rect(-22.98,.42,-19.61,3.76);
const spike=rect(-21.39,1.87,-21.19,2.07);
const tower=[
  clipped([-23.1,.37,-19.28,3.79],[[0,0,16.18]]),
  taper(rect(-22.85,.57,-19.58,3.61),5.87,shaft,16.34),
  taper(rect(-22.91,.54,-19.56,3.64),16.10,shaftRim,16.43),
  taper(rect(-23.04,.41,-19.43,3.77),16.41,lantern,16.90),
  prism(lantern,relative(16.66),relative(20.20)),
  taper(lantern,20.06,spireFoot,20.60),
  taper(rect(-22.97,.43,-19.62,3.75),20.58,spike,24.05),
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

function pediment(point,normal,width,sill,head,depth) {
  const w=width/2;
  return hull([...facePoints(point,normal,[[-w,sill],[w,sill],[0,head]],-.20),
    ...facePoints(point,normal,[[-w,sill+depth*2.14],[w,sill+depth*2.14],[0,head]],depth)]);
}

const cuts=[], projections=[];
for(const [y,n] of [[-4.64,-1],[8.94,1]]) {
  for(const x of [-17.2,-13.55,-9.90,-6.25,-2.61]) {
    for(const delta of [-.53,.53]) cuts.push(arch([x+delta,y],[0,n],.92,2.53,6.57,.55,.42));
  }
  for(const x of [-15.35,-11.72,-8.05]) {
    if(x===-4.42) continue;
    projections.push(pier([x,y],[0,n],.56,6.92,.34));
  }
}
for(const y of [-3.34,7.46]) {
  cuts.push(arch([-20.11,y],[-1,0],.87,1.13,4.57,.50,.34),
    arch([-20.11,y],[-1,0],.60,5.06,7.81,.46,.32));
}
for(const y of [-.72,4.85]) {
  cuts.push(arch([-22.04,y],[-1,0],.86,1.68,4.55,.47,.35));
}
cuts.push(arch([-22.94,2.10],[-1,0],1.39,.19,4.30,.72,.44),
  arch([-22.96,1.45],[-1,0],.75,7.11,11.51,.50,.36),
  arch([-22.96,2.69],[-1,0],.75,7.11,11.51,.50,.36),
  cut([-22.96,2.08],[-1,0],circle([0,13.43],.64,20),.29,h=>h>=13.43));
for (const [x,y,nx,ny] of [
  [-22.71,2.09,-1,0],[-19.88,2.09,1,0],[-21.295,.69,0,-1],[-21.295,3.49,0,1],
]) {
  for (const w of [-.563,.563]) {
    cuts.push(arch([x-w*ny,y+w*nx],[nx,ny],.86,17.13,19.70,.54,.42));
  }
}
for(const [x,y,normal] of [[2.10,11.45,[0,1]],[4.12,11.45,[0,1]],
  [19.03,-2.23,[1,0]],[19.03,2.41,[1,0]],[4.68,-13.42,[0,-1]],[9.16,-13.42,[0,-1]]]) {
  cuts.push(lintel([x,y],normal,1.05,.79,2.51,.35));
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








const solid=union([...volumes,...tower,...projections]).subtract(union(cuts));
const church=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Ontmoetingskerk (Koudekerk aan den Rijn)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-24.32,2.1],[-23.8,-1.96],[-21.67,-4.28],[-18.59,-5.80],
    [-14.14,-5.80],[-9.65,-5.85],[-6.28,-7.91],[-2.77,-7.92],[.01,-8.81],
    [-.06,-12.71],[2.28,-14.76],[6.24,-14.80],[10.17,-14.82],[14.08,-13.60],
    [18.75,-13.01],[19.10,-8.48],[20.33,-3.39],[20.44,.85],[20.38,4.92],
    [16.19,5.96],[12.25,5.95],[9.49,7.80],[7.74,11.51],[5.37,13.95],
    [1.42,14.01],[-2.54,12.44],[-6.08,12.44],[-9.93,10.36],[-14.05,10.24],
    [-18.16,10.21],[-21.31,7.23],[-23.42,6.10]],
  replacesBuildings:['NL.IMBAG.Pand.1672100000000262'],
  description:'Neorenaissancistische zaalkerk met een steile langskap, een centrale geveltoren met opengewerkte lantaarn en twee beschutte zijvolumes, met gekoppelde aanbouwen achter het schip.',
  realWorld:{address:'Dorpsstraat 15, Koudekerk aan den Rijn',construction:'1911–1912',
    architect:'Jan Hengeveld',monument:'rijksmonument 526844',groundNapM:groundNap,
    naveRidgeNapM:13.64,highestAHNNapM:23.443,spireRoofTopNapM:24.05},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/526844',
    'https://www.openmonumentendag.nl/monument/ontmoetingskerk-voormalige-gereformeerde-kerk/',
    'https://www.verbij.nl/projecten/kerken/gereformeerde-kerk-koudekerk-aan-den-rijn',
    'https://gereformeerdekerken.info/2024/06/03/samen-zijn-wij-het-huis/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1672100000000262',
    'https://www.ahn.nl/ahn-viewer'],
}});
