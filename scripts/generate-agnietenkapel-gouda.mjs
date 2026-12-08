import { Manifold, downFaces, hull, prism, rect, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='agnietenkapel-gouda';
const origin=[108585,447403];
const angle=34.20*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.12;
const base=Math.fround(-.67);
const relative=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(20)));
}

// De langskap wordt uit het dwarsprofiel opgebouwd en aan beide uiteinden afgesnoten.
const profile=[[-.004,1.447,17.089],[-.005,-1.552,16.975]];
const navePlan=[[-8.51,-5.40],[4.70,-5.45],[5.34,-5.27],[5.26,4.57],[4.59,4.66],[-8.91,4.52]];
const outerHips=[[1.537,.053,23.566],[-.642,-1.536,19.53],[-.760,1.267,20.29],
  [-1.578,-.045,24.14]];
const nave=roofed(navePlan,[...profile,...outerHips]);
const apsePlan=[[4.40,-5.45],[5.34,-5.27],[8.97,-3.04],[9.20,-2.48],[9.19,1.75],
  [8.94,2.38],[5.26,4.57],[4.59,4.66],[4.40,4.66]];
const apse=roofed(apsePlan,[...profile,...outerHips]);

function facePoints([x,y],[nx,ny],shape,d) {
  return shape.map(([w,nap])=>[x-w*ny+d*nx,y+w*nx+d*ny,relative(nap)]);
}

function cut(point,normal,shape,depth,top) {
  const inner=shape.map(([w,h])=>[w,top(h)?h-depth*2.00:h]);
  const outer=shape.map(([w,h])=>[w,top(h)?h+.62:h]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,shape,0),
    ...facePoints(point,normal,outer,.49)]);
}

function lintel(point,normal,width,sill,head,depth) {
  return cut(point,normal,rect(-width/2,sill,width/2,head),depth,h=>h>sill+.02);
}

function lancet(point,normal,width,sill,head,rise,depth) {
  const r=width/2,spring=head-rise;
  const shape=[[-r,sill],[r,sill],[r,spring],[.70*r,spring+.60*rise],
    [.33*r,head-.17*rise],[0,head],[-.33*r,head-.17*rise],[-.70*r,spring+.60*rise],[-r,spring]];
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
    ...facePoints(point,normal,rect(-w,bottom+1.55*(depth+.14),w,top),depth)]);
}

const front=[-8.71,-.44], west=[-.9992,-.0403];
const shift=([x,y],[nx,ny],w)=>[x-w*ny,y+w*nx];
const portal=shift(front,west,-.21);
const cuts=[lintel(portal,west,1.20,.12,2.80,.48)];
const projections=[
  band(front,west,9.96,9.32,10.05,.26),
  band(front,west,9.85,9.75,10.35,.20),
  band(front,west,9.55,6.45,6.84,.093),
  band(portal,west,2.05,2.96,3.64,.26),
  band(portal,west,.72,3.52,4.19,.13),
];

for(const w of [-2.64,0,2.55]) {
  const point=shift(front,west,w);
  cuts.push(lintel(point,west,.68,6.72,9.12,.34));
  projections.push(band(shift(point,west,.61),west,.54,6.82,7.77,.12));
}
for(const w of [-.78,.78]) projections.push(pier(shift(portal,west,w),west,.31,3.38,.14));

for(const [y,n,positions] of [
  [-5.43,-1,[.65,5.02]],
  [4.57,1,[.52,4.92]],
]) {
  for(const x of positions) projections.push(pier([x,y],[0,n],.70,9.42,.84));
}
for(const [point,normal] of [
  [[8.97,-3.04],[.982,-.189]],[[8.94,2.38],[.983,.184]],
]) projections.push(pier(point,normal,.69,9.63,1.10));

for(const [point,normal,w] of [
  [[9.195,-.36],[1,0],2.42],
  [[7.09,-4.21],[.523,-.852],2.38],
  [[7.04,3.51],[.512,.859],2.37],
  [[2.74,-5.44],[0,-1],2.30],
  [[2.72,4.62],[0,1],2.28],
]) cuts.push(lancet(point,normal,w,4.52,9.13,1.29,.53));

for(const x of [-6.65,-4.63,-2.72]) cuts.push(lancet([x,-5.42],[0,-1],.80,1.88,4.38,.67,.36));
for(const x of [-6.44,-3.20]) cuts.push(lancet([x,4.54],[0,1],.97,4.48,7.27,.68,.36));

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





const solid=union([nave,apse,...projections]).subtract(union(cuts));
const chapel=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(chapel,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,40)));
if(chapel.status() !== 'NoError' || chapel.decompose().length !== 1 || chapel.genus() !== 0) {
  throw new Error(JSON.stringify({status:chapel.status(),genus:chapel.genus(),
    sections:chapel.decompose().map(part=>part.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kapel',chapel]],catalog:{
  name:'Agnietenkapel (Gouda)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-10.50,-6.12],[-10.67,-3.20],[-10.75,.41],[-10.77,3.95],
    [-8.98,6.18],[-5.58,6.22],[-2.35,6.22],[.56,6.94],[4.26,7.01],
    [7.03,5.59],[9.53,4.71],[11.17,2.61],[10.98,-.38],[11.22,-3.54],
    [8.82,-5.47],[5.53,-7.72],[2.67,-7.09],[-.77,-7.16],[-4.23,-7.07],[-7.24,-7.01]],
  replacesBuildings:['NL.IMBAG.Pand.0513100011124276'],
  description:'Gotische kloosterkapel met hoge schildkap, driezijdige koorsluiting, steunberen en lijstgevel aan de Nieuwe Markt.',
  realWorld:{address:'Nieuwe Markt 100, Gouda',construction:'midden vijftiende eeuw',
    bagRecordedYear:1480,restoration:'1972–1975',monument:'rijksmonument 16879',
    groundNapM:groundNap,naveRidgeNapM:17.05,highestAHNNapM:17.038},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/16879',
    'https://www.dbnl.org/tekst/dens002goud01_01/dens002goud01_01_0014.php',
    'https://www.diegoude.nl/publicaties/oud-gouda/de-agnietenkapel/',
    'https://commons.wikimedia.org/wiki/Category:Agnietenkapel_(Gouda)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0513100011124276',
    'https://www.ahn.nl/ahn-viewer'],
}});
