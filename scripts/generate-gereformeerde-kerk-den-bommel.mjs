import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='gereformeerde-kerk-den-bommel';
const origin=[78292,414805];
const angle=-8.58*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.20;
const base=Math.fround(-.68);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(18)));
}

const southRoof=[.002,.796,9.245];
const main=roofed([[-4.70,-4.84],[11.36,-4.84],[11.36,5.24],[-4.78,5.24]],
  [southRoof,[.005,-.779,9.231]]);
const annex=roofed([[-13.88,-2.94],[-4.56,-2.93],[-4.60,3.57],[-13.88,3.57]],
  [[.011,1.043,7.127],[.002,-.961,7.295]]);

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

const tc=[9.72,.24];
const square=half=>rect(tc[0]-half,tc[1]-half,tc[0]+half,tc[1]+half);
const turret=[
  prism(square(.70),relative(8.42),relative(9.97)),
  taper(square(.70),9.91,square(.68),10.18),
  prism(square(.68),relative(10.13),relative(10.70)),
  taper(square(.68),10.57,square(.96),10.90),
  taper(square(.945),10.885,square(.55),11.04),
  taper(square(.55),11.03,square(.37),11.37),
  taper(square(.37),11.36,square(.055),12.43),
];

function facePoints([x,y],[nx,ny],profile,d) {
  return profile.map(([w,nap])=>[x-w*ny+d*nx,y+w*nx+d*ny,relative(nap)]);
}

function cut(point,normal,profile,depth,top) {
  const inner=profile.map(([w,h])=>[w,top(h)?h-depth*2.00:h]);
  const outer=profile.map(([w,h])=>[w,top(h)?h+.62:h]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,profile,0),
    ...facePoints(point,normal,outer,.49)]);
}

function arch(point,normal,width,sill,head,rise,depth) {
  const r=width/2,spring=head-rise;
  const outline=[[-r,sill],[r,sill]];
  for(let i=0;i<=10;i++) {
    const a=Math.PI*i/10;
    outline.push([r*Math.cos(a),spring+rise*Math.sin(a)]);
  }
  return cut(point,normal,outline,depth,h=>h>sill+.02);
}

function lintel(point,normal,width,sill,head,depth) {
  return cut(point,normal,rect(-width/2,sill,width/2,head),depth,h=>h>sill+.02);
}

function lesene(point,normal,width,sill,head,projection) {
  return hull([...facePoints(point,normal,rect(-width/2,sill,width/2,head),-.15),
    ...facePoints(point,normal,rect(-width/2,sill+projection*4.4,width/2,head),projection)]);
}

const front=[11.36,.19], frontNormal=[1,0];
const canopy=hull([...facePoints(front,frontNormal,[[-1.42,1.97],[1.42,1.97],[0,3.70]],-.23),
  ...facePoints(front,frontNormal,[[-1.33,3.27],[1.33,3.27],[0,4.01]],.94)]);
const cuts=[
  lintel(front,frontNormal,1.29,.21,2.24,.42),
  cut(front,frontNormal,circle([0,5.59],.52,20),.31,h=>h>=5.58),
  lintel(front,frontNormal,.49,7.12,7.58,.22),
];
for(const y of [-2.80,3.19]) cuts.push(arch([11.36,y],frontNormal,.60,1.25,2.61,.32,.30));

const details=[];
for(const [y,n] of [[-4.84,-1],[5.24,1]]) {
  for(const x of [-3.02,-.04,3.00,6.37,9.62]) {
    cuts.push(arch([x,y],[0,n],1.22,2.08,4.81,.67,.42));
  }
  for(const x of [-1.57,1.49,4.69,8.02]) {
    details.push(lesene([x,y],[0,n],.41,.33,5.15,.105));
  }
}
for(const [y,n] of [[-2.94,-1],[3.57,1]]) {
  for(const x of [-12.87,-10.65,-8.43,-6.25]) {
    cuts.push(lintel([x,y],[0,n],.88,1.23,2.64,.27));
  }
}
for(const y of [-1.49,.33,2.15]) cuts.push(lintel([-13.88,y],[-1,0],.74,1.26,2.52,.23));
for(const [point,normal] of [
  [[tc[0]-.68,tc[1]],[-1,0]],[[tc[0]+.68,tc[1]],[1,0]],
  [[tc[0],tc[1]-.68],[0,-1]],[[tc[0],tc[1]+.68],[0,1]],
]) cuts.push(lintel(point,normal,.76,10.17,10.67,.14));

// De panelen liggen vlak op het zuidelijke dakvlak.
function panelField(x0,x1,y0,y1) {
  const nap=([x,y])=>southRoof[0]*x+southRoof[1]*y+southRoof[2];
  const vertices=(points,relief)=>points.map(p=>[...p,relative(nap(p)+relief)]);
  return hull([...vertices(rect(x0,y0,x1,y1),-.045),
    ...vertices(rect(x0+.18,y0+.17,x1-.18,y1-.17),.115)]);
}
const panels=[panelField(-4.05,9.93,-4.24,-3.12),
  panelField(-4.05,9.93,-3.08,-1.96),panelField(-4.05,9.93,-1.92,-.80)];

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



const solid=union([main,annex,canopy,...turret,...details,...panels]).subtract(union(cuts));
const church=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,40)));
if(church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:church.decompose().map(part=>part.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Gereformeerde Kerk (Den Bommel)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-15.46,-3.10],[-15.51,.35],[-15.46,3.72],[-12.56,-4.50],
    [-8.66,-4.40],[-5.34,-5.45],[-2.63,-6.32],[.87,-6.39],[4.29,-6.41],[8.02,-6.40],
    [11.77,-6.06],[13.28,-4.12],[13.53,-1.16],[13.47,2.19],[13.26,4.45],
    [10.33,6.28],[5.25,6.31],[.08,6.30],[-5.04,5.12],[-8.37,4.82],[-12.72,4.79]],
  replacesBuildings:['NL.IMBAG.Pand.0580100000248616'],
  description:'Gereformeerde zaalkerk onder aan de Molendijk met een zadeldak, slanke dakruiter en luifel boven de oostingang.',
  realWorld:{address:'Molendijk 26, Den Bommel',construction:1890,restoration:1955,
    groundNapM:groundNap,naveRidgeNapM:9.27,annexRidgeNapM:7.18,
    highestAHNNapM:11.551,spireRoofTopNapM:12.43},
  sources:['https://kerknl.nl/directory/church/4865/Gereformeerde%2BKerk%2BDen%2BBommel',
    'https://www.digibron.nl/viewer/collectie/Digibron/id/Eilanden-Nieuws_19550709_006_ART_S004_CID001',
    'https://breda-en-omgeving.nl/fotos-den-bommel%20%28automatisch%20hersteld%29.htm',
    'https://bluehome.nl/zonnepanelen-op-de-gereformeerde-kerk-in-den-bommel/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0580100000248616',
    'https://www.ahn.nl/ahn-viewer'],
}});
