import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='dorpskerk-hoogvliet-rotterdam';
const origin=[84155,431162];
const angle=22.70*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.28;
const base=Math.fround(-.78);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(27)));
}

const navePlanes=[[-.047,1.249,5.733],[.004,-1.253,20.348],[-1.236,.016,15.85]];
const nave=roofed([[-12.49,.407],[6.17,.411],[8.16,.400],[8.19,10.85],
  [2.64,11.107],[-12.303,11.113],[-12.69,9.856],[-12.71,7.63],
  [-12.51,4.02],[-12.82,1.69]],navePlanes);
const westGable=roofed([[-12.70,.57],[-12.27,.41],[-12.26,11.08],[-12.47,11.10]],
  [[-.047,1.249,6.03],[.004,-1.253,20.66]]);

// De aanbouw heeft een doorlopend gebogen dakprofiel over de lengte van het volume.
const archProfile=[[-15.72,3.54],[-15.02,4.01],[-14.28,4.48],[-13.50,4.92],
  [-12.68,5.25],[-11.87,5.48],[-11.02,5.64],[-10.19,5.50],[-9.37,5.27],
  [-8.52,4.94],[-7.74,4.48],[-6.99,3.97],[-6.23,3.30]];
const hallPlanes=archProfile.slice(1).map(([y,z],i)=>{
  const [prevY,prevZ]=archProfile[i];
  const slope=(z-prevZ)/(y-prevY);
  return [0,slope,z-slope*y];
});
const hall=roofed([[-7.04,-15.693],[11.03,-15.70],[10.80,-6.27],[-6.97,-6.263]],hallPlanes);
const links=[
  roofed([[6.10,-6.31],[12.52,-6.31],[12.739,10.838],[8.043,10.83],[8.01,.63],[6.14,.65]],
    [[.040,.008,2.722]]),
  roofed([[10.65,-15.70],[12.412,-15.701],[12.59,-5.95],[10.65,-5.96]],
    [[.040,.008,2.722]]),
];
const panels=[
  [-14.94,-13.97],[-13.91,-12.91],[-12.85,-11.80],[-11.74,-11.04],
].map(([y0,y1])=>roofed(rect(-6.48,y0,10.51,y1),hallPlanes.map(([a,b,c])=>[a,b,c+.12])));

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

const tc=[-11.94,5.68];
const lower=rect(-13.67,3.87,-9.54,7.72);
const shaft=rect(-13.62,3.98,-9.56,7.67);
const rim=rect(-13.76,3.84,-9.42,7.81);
const oct=(r,x=tc[0],y=tc[1])=>circle([x,y],r,8,Math.PI/8);
const tower=[
  taper(lower,groundNap+base,shaft,16.10),
  taper(shaft,15.93,rim,16.24),
  taper(rect(-13.74,3.86,-9.44,7.79),16.22,oct(1.45),17.84),
  taper(oct(1.445),17.82,oct(.78,-11.99,5.60),20.50),
  taper(oct(.775,-11.99,5.60),20.48,oct(.12,-12.08,5.51),23.48),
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
for(const [x,y,n] of [[-6.75,.43,-1],[-2.39,.47,-1],[2.00,.47,-1],
  [-6.51,11.05,1],[-2.09,11.07,1],[2.31,11.10,1]]) {
  projections.push(pier([x,y],[0,n],.65,6.54,1.09));
}
for(const [x,y,n] of [[-9.57,.42,-1],[-4.53,.44,-1],[-.18,.48,-1],[4.28,.45,-1],
  [-9.43,11.11,1],[-4.32,11.07,1],[.12,11.10,1],[4.52,11.01,1]]) {
  cuts.push(arch([x,y],[0,n],1.53,1.53,5.85,.88,.47));
}

for(const [p,n] of [[[-13.60,5.82],[-1,0]],[[-9.56,5.82],[1,0]],
  [[-11.59,3.98],[0,-1]],[[-11.59,7.66],[0,1]]]) {
  const [x,y]=p,[nx,ny]=n;
  cuts.push(cut(p,n,circle([0,14.61],.67,22),.27,h=>h>=14.59));
  if(n[0]!==1) cuts.push(arch([x,y],n,.48,10.72,11.71,.23,.18));
}

for(const [x,y,w,head] of [[-13.66,5.78,1.38,2.76],[-12.63,2.85,.80,2.12],[-12.59,8.87,.86,2.37]]) {
  cuts.push(lintel([x,y],[-1,0],w,-.10,head,.35));
  projections.push(pediment([x,y],[-1,0],w+.62,head-.11,head+.87,.28));
}
for(const x of [-4.96,-1.39,2.20,5.78,9.37]) {
  cuts.push(lintel([x,-15.70],[0,-1],.71,.63,2.34,.33));
}
cuts.push(arch([-7.03,-11.00],[-1,0],4.20,.12,4.55,.97,.45),
  lintel([12.53,-6.87],[1,0],1.49,.14,2.33,.36));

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








const solid=union([nave,westGable,hall,...links,...panels,...tower,...projections]).subtract(union(cuts));
const church=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,40)));
if(church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:church.decompose().map(part=>part.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Dorpskerk (Hoogvliet Rotterdam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-15.21,3.61],[-15.44,6.15],[-14.83,8.76],[-13.85,12.41],
    [-10.54,12.72],[-6.60,13.66],[-2.83,13.72],[1.23,13.67],[5.29,12.82],
    [9.47,12.48],[13.62,11.88],[14.23,8.24],[14.24,4.17],[14.22,.13],[14.21,-4.04],
    [14.08,-8.23],[14.01,-12.42],[13.88,-16.71],[9.90,-17.29],[5.74,-17.23],[1.62,-17.29],
    [-2.57,-17.29],[-6.71,-17.26],[-8.75,-14.49],[-8.63,-10.50],[-8.62,-6.75],
    [-4.73,-4.82],[-.78,-4.78],[3.58,-4.66],[4.48,-1.41],[-8.82,-1.09],[-12.57,-1.12]],
  replacesBuildings:['NL.IMBAG.Pand.0599100000602349'],
  description:'Dorpskerk met een eenbeukig schip, gemetselde westtoren met slanke koperen spits en een lage aanbouw onder een gebogen kap.',
  realWorld:{address:'Achterweg 10–12, Hoogvliet Rotterdam',construction:'1658–1660',
    towerConstruction:1806,restoration:'1986–1990',extension:1996,bagRecordedYear:1910,
    monument:'gemeentelijk monument 0599/E-236',groundNapM:groundNap,naveRidgeNapM:13.21,
    extensionRoofTopNapM:5.64,highestAHNNapM:22.985,spireRoofTopNapM:23.48},
  sources:['https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0068.php',
    'https://www.oudheidkamerrhoonpoortugaal.nl/wp-content/uploads/2025/01/nb19web.pdf#page=9',
    'https://commons.wikimedia.org/wiki/Category:Dorpskerk_(Hoogvliet,_Rotterdam)',
    'https://solarmagazine.nl/nieuws-zonne-energie/i34871/mijlpaal-klimaatfonds-en-rotterdam-4-500e-zonnepaneel-geplaatst-bij-kerk-hoogvliet',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000602349',
    'https://www.ahn.nl/ahn-viewer'],
}});
