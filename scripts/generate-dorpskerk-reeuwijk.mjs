import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='dorpskerk-reeuwijk';
const origin=[107626,452056];
const angle=.95*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-1.61;
const base=Math.fround(-.78);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(24)));
}

const naveProfile=[[.004,.612,10.661],[.005,-.628,11.023]];
const nave=roofed([[-9.52,-5.48],[6.23,-5.48],[6.21,6.08],[-9.48,6.08]],naveProfile);
const gables=[
  roofed(rect(-9.65,-5.37,-9.41,5.97),naveProfile.map(([a,b,c])=>[a,b,c+.22])),
  roofed(rect(6.10,-5.37,6.36,5.97),naveProfile.map(([a,b,c])=>[a,b,c+.25])),
];
const vestry=roofed([[6.10,-5.12],[7.26,-5.15],[7.24,-4.04],[10.45,-4.02],
  [10.45,4.68],[6.13,4.65]],[[ -.516,-.001,9.031]]);

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

function chamfered([x,y],halfWidth,chamfer) {
  const corner=halfWidth-chamfer;
  return [[-corner,-halfWidth],[corner,-halfWidth],[halfWidth,-corner],[halfWidth,corner],
    [corner,halfWidth],[-corner,halfWidth],[-halfWidth,corner],[-halfWidth,-corner]]
    .map(([dx,dy])=>[x+dx,y+dy]);
}
const risalit=rect(-9.71,-1.59,-6.69,2.19);
const shaft=rect(-9.57,-1.14,-7.07,1.73);
const cornice=rect(-9.70,-1.30,-6.91,1.90);
const tc=[-8.30,.31];
const tower=[
  prism(risalit,base,relative(10.98)),
  taper(rect(-9.68,-1.56,-6.72,2.16),10.95,shaft,11.59),
  prism(shaft,relative(11.45),relative(14.86)),
  taper(rect(-9.54,-1.10,-7.10,1.69),14.63,cornice,15.00),
  taper(rect(-9.68,-1.28,-6.93,1.88),14.97,chamfered(tc,1.10,.25),15.42),
  taper(chamfered(tc,1.09,.25),15.40,chamfered(tc,.74,.19),17.12),
  hull([...ring(chamfered(tc,.73,.19),17.10),[-8.37,.39,relative(20.07)]]),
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

function band(point,normal,width,bottom,top,depth) {
  const w=width/2;
  return hull([
    ...facePoints(point,normal,rect(-w,bottom,w,top),-.14),
    ...facePoints(point,normal,rect(-w,bottom+1.54*(depth+.14),w,top),depth),
  ]);
}
const cuts=[
  arch([-9.70,.30],[-1,0],1.96,-1.21,3.37,.97,.60),
  cut([-9.70,.30],[-1,0],circle([0,5.58],1.02,22),.51,h=>h>=5.58),
  cut([6.36,-.66],[1,0],circle([0,8.48],.36,18),.27,h=>h>=8.48),
  cut([6.36,1.18],[1,0],circle([0,8.48],.36,18),.27,h=>h>=8.48),
];
for(const y of [-.40,1.00]) {
  cuts.push(arch([-9.69,y],[-1,0],.99,7.53,9.73,.46,.43));
}
for(const [x,y,nx,ny] of [
  [-9.57,.30,-1,0],[-7.07,.30,1,0],[-8.31,-1.14,0,-1],[-8.31,1.73,0,1],
]) {
  cuts.push(cut([x,y],[nx,ny],circle([0,13.43],.46,18),.32,h=>h>=13.43));
}
for(const y of [-3.45,4.22]) {
  cuts.push(arch([-9.64,y],[-1,0],.79,.65,2.35,.43,.37),
    arch([-9.64,y],[-1,0],.79,4.53,6.06,.40,.37));
}
for(const x of [-7.34,-3.78,-.19,3.34]) {
  cuts.push(arch([x,-5.48],[0,-1],1.63,1.58,5.92,.88,.53),
    arch([x,6.08],[0,1],1.63,1.58,5.92,.88,.53));
}
const projections=[
  band([-9.69,.30],[-1,0],3.80,3.82,4.38,.22),
  band([-9.69,.30],[-1,0],3.80,7.34,7.88,.18),
  pier([-9.48,-5.10],[-1,0],.59,7.62,.24),
  pier([-9.46,5.73],[-1,0],.59,7.62,.24),
  pier([6.30,.32],[1,0],.55,11.02,.21),
];
for(const x of [-9.00,-5.64,-2.01,1.58,5.24]) {
  projections.push(pier([x,-5.48],[0,-1],.54,6.91,.37),
    pier([x,6.08],[0,1],.54,6.91,.37));
}
for(const y of [-1.77,.34,2.46]) {
  cuts.push(lintel([10.45,y],[1,0],.88,-.11,2.42,.37));
}
cuts.push(lintel([8.75,-4.03],[0,-1],.90,-.23,2.60,.40));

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








const solid=union([nave,...gables,vestry,...tower,...projections]).subtract(union(cuts));
const church=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Dorpskerk (Reeuwijk)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-11.34,-5.11],[-11.51,-1.91],[-11.59,1.68],[-11.27,5.20],[-8.52,7.52],
    [-4.81,7.56],[-.65,7.58],[3.52,7.52],[7.55,6.76],[10.43,6.17],[11.80,4.46],[11.75,.57],
    [11.77,-3.52],[9.83,-5.47],[6.11,-7.00],[2.32,-7.04],[-1.95,-7.01],[-6.06,-6.99],[-9.43,-6.99]],
  replacesBuildings:['NL.IMBAG.Pand.0595100000007750'],
  description:'Neoclassicistische hervormde zaalkerk in Reeuwijk-Dorp met gemetselde fronttoren, oculus, rondboogvensters en lagere consistorie.',
  realWorld:{address:'Kerkweg 2–4, Reeuwijk-Dorp',construction:1871,architect:'A. Koorevaar',
    monument:'gemeentelijk monument',groundNapM:groundNap,naveRidgeNapM:10.87,
    highestAHNNapM:19.818,spireRoofTopNapM:20.07},
  sources:['https://www.hervormdreeuwijk.nl/onze-gemeente/',
    'https://archimon.nl/zuidholland/bodegraven.html',
    'https://ftp.bodegraven-reeuwijk.nl/NL.IMRO.1901.ReeuwijkDorp-BP80/t_NL.IMRO.1901.ReeuwijkDorp-BP80.pdf#page=11',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Reeuwijk',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0595100000007750',
    'https://www.ahn.nl/ahn-viewer'],
}});
