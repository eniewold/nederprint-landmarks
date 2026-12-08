import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='ontmoetingskerk-bodegraven';
const origin=[111196,455195];
const angle=-26.66*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.25;
const base=Math.fround(-.85);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

const outline=[[-20.330,-16.540],[-10.463,-14.987],[-10.460,-13.498],[-1.720,-13.515],
  [-1.713,-10.728],[.295,-10.733],[.294,-11.485],[13.384,-11.512],[13.500,-10.313],
  [15.899,-10.317],[16.133,-7.902],[27.772,-7.926],[27.798,5.838],[13.938,5.865],
  [13.945,9.606],[.326,9.632],[.329,10.444],[2.124,10.440],[2.138,17.543],[-10.861,17.569],
  [-23.206,15.625],[-22.359,10.233],[-15.162,11.366],[-13.581,8.379],[-11.121,8.376],
  [-11.125,6.204],[-12.125,6.208],[-14.165,.289],[-21.901,-.930],[-21.915,-7.212],
  [-21.319,-9.103],[-22.607,-9.305]];
const footprint=prism(outline,base,relative(29));

function roofed(zone, planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(zone,base,relative(29))).intersect(footprint);
}

const navePlanes=[[.003,1.012,15.45],[.003,-1.013,13.43]];
const transeptPlanes=[[1.011,.003,7.36],[-1.008,.003,21.56]];
const nave=roofed(rect(6.75,-7.95,28,5.88),navePlanes);
const transept=roofed(rect(.28,-11.53,13.96,9.65),transeptPlanes);

const annexes=[
  roofed(rect(-24,-17,.51,18),[[.004,0,3.43]]),
  roofed(rect(-24,10.12,-17.05,16.40),[[.007,-.016,2.38]]),
  roofed(rect(-11.34,6.06,2.20,17.63),[[.002,-.004,7.84]]),
  roofed(rect(-10.58,-6.41,.60,6.13),[[0,0,5.49]]),
  roofed([[-22.80,-16.65],[-10.43,-16.65],[-10.43,-6.34],[-11.48,-3.85],
    [-13.84,.85],[-22.80,.85]],[[-.073,.456,10.19],[.051,-.331,7.10]]),
  roofed([[-18.45,-16.34],[-12.62,-15.40],[-12.62,-11.05],[-17.18,-11.10]],
    [[-.004,.036,6.59]]),
  roofed(rect(13.13,-10.40,16.43,-7.67),[[.023,.033,2.99]]),
  roofed(rect(-1.72,-10.75,.65,-6.25),[[0,.20,6.66]]),
];
const gables=[
  roofed(rect(27.29,-7.94,28.01,5.87),[[.004,1.013,15.69],[.004,-1.015,13.62]]),
  roofed(rect(.28,-11.54,13.37,-11.13),[[1.011,.003,7.60],[-1.008,.003,21.76]]),
  roofed(rect(.33,9.20,13.96,9.66),[[1.011,.003,7.60],[-1.008,.003,21.76]]),
];

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

const tower=[
  prism(rect(25.28,-2.36,27.77,.37),relative(11.90),relative(17.74)),
  taper(rect(25.29,-2.36,27.77,.37),17.55,rect(25.06,-2.57,28.10,.58),18.06),

  taper(rect(25.19,-2.43,27.96,.44),18.02,rect(26.55,-1.10,26.66,-.99),23.48),
];

function facePoints([x,y],[nx,ny],profile,d) {
  return profile.map(([w,nap])=>[x-w*ny+d*nx,y+w*nx+d*ny,relative(nap)]);
}

function cut(point,normal,profile,depth,top) {
  const inner=profile.map(([w,h])=>[w,top(h)?h-depth*2.03:h]);
  const outer=profile.map(([w,h])=>[w,top(h)?h+.67:h]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,profile,0),
    ...facePoints(point,normal,outer,.49)]);
}

function arch(point,normal,width,sill,head,rise,depth) {
  const r=width/2;
  const outline=[[-r,sill],[r,sill]];
  for(let i=0;i<=10;i++) {
    const a=Math.PI*i/10;
    outline.push([r*Math.cos(a),head-rise+rise*Math.sin(a)]);
  }
  return cut(point,normal,outline,depth,h=>h>sill+.02);
}

function pier(point,normal,width,head,depth) {
  const floor=groundNap+base, half=width/2;
  return hull([...facePoints(point,normal,rect(-half,floor,half,head),-.17),
    ...facePoints(point,normal,rect(-half,floor,half,head-1.6*depth),depth)]);
}

function hood(point,normal,width,sill,head,depth) {
  const w=width/2;
  return hull([...facePoints(point,normal,[[-w,sill],[w,sill],[0,head]],-.20),
    ...facePoints(point,normal,[[-w,sill+depth*2.15],[w,sill+depth*2.15],[0,head]],depth)]);
}

const yFront=-1.05, xFront=27.79, frontNormal=[1,0];
const cuts=[
  arch([xFront,yFront],frontNormal,2.24,.23,3.71,.56,.58),
  arch([xFront,yFront],frontNormal,2.57,7.30,11.81,.68,.48),
];
for(const offset of [-4.18,4.18]) {
  const y=yFront+offset;
  cuts.push(arch([xFront,y],frontNormal,2.22,3.36,7.39,.94,.52),
    arch([xFront,y],frontNormal,1.61,.80,2.46,.40,.34));
}
for(const offset of [-4.62,-3.23,3.23,4.62]) {
  const y=yFront+offset;
  const head=13.27-Math.abs(offset)*.98;
  cuts.push(arch([xFront,y],frontNormal,.92,8.39,head,.46,.32));
}
const raised=[hood([xFront,yFront],frontNormal,3.30,3.80,5.07,.42)];
for(const y of [yFront-1.48,yFront+1.48]) raised.push(pier([xFront,y],frontNormal,.46,4.16,.27));

for(const [y,n] of [[-7.91,-1],[5.85,1]]) {
  for(const x of [17.90,21.54,25.17]) cuts.push(arch([x,y],[0,n],1.61,3.00,7.20,.76,.44));
  for(const x of [16.35,19.65,23.36,27.12]) raised.push(pier([x,y],[0,n],.49,7.33,.18));
}
for(const [y,n] of [[-11.50,-1],[9.61,1]]) {
  for(const [x,w,sill,head] of [[7.0,3.18,3.70,10.62],[3.14,1.37,3.05,7.58],[11.03,1.37,3.05,7.58]]) {
    cuts.push(arch([x,y],[0,n],w,sill,head,w*.43,.48));
  }
  cuts.push(arch([7.0,y],[0,n],1.61,.19,2.69,.49,.40),
    arch([7.0,y],[0,n],1.10,11.47,12.97,.41,.26));
}

for(const [p,n] of [[[27.77,-1.00],[1,0]],[[25.28,-1.00],[-1,0]],
  [[26.58,-2.36],[0,-1]],[[26.58,.37],[0,1]]]) {
  cuts.push(arch(p,n,1.72,15.29,17.50,.76,.36));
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

const solid=union([nave,transept,...annexes,...gables,...tower,...raised]).subtract(union(cuts));
const church=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,40)));
if(church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:church.decompose().map(part=>part.boundingBox())}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Ontmoetingskerk (Bodegraven)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-20.77,-18.05],[-13.68,-17.13],[-9.14,-15.95],[-4.31,-14.99],
    [1.01,-13.10],[7.54,-13.11],[13.00,-13.03],[16.69,-11.73],[19.63,-9.56],
    [25.22,-9.58],[29.21,-6.72],[29.32,-1.32],[29.28,4.85],[25.61,7.44],[20.26,7.57],
    [15.53,9.39],[11.31,11.12],[5.03,11.15],[3.84,16.45],[-3.40,19.06],
    [-9.40,19.05],[-15.84,18.19],[-21.08,17.71],[-24.82,15.07],[-23.98,10.35],
    [-19.49,8.45],[-16.43,7.42],[-14.83,2.18],[-18.09,1.22],[-22.74,.61],[-23.51,-4.43]],
  replacesBuildings:['NL.IMBAG.Pand.0497100000001804'],
  description:'Neorenaissancistische kruiskerk met houten geveltorentje, rondboogvensters en het lagere zalencomplex achter de kerk.',
  realWorld:{address:'Spoorstraat 11, Bodegraven',architect:'Cornelis Zaal',construction:'1898–1899',
    currentTower:1958,extension:1984,bagRecordedYear:1908,monument:'gemeentelijk monument',
    groundNapM:groundNap,naveRidgeNapM:14.51,highestAHNNapM:22.995,spireRoofTopNapM:23.48},
  sources:['https://www.pge.nu/index.php/gebouwen/ontmoetingskerk',
    'https://gereformeerdekerken.info/2020/07/09/de-gereformeerde-kerk-te-bodegraven-2/',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0023.php',
    'https://bodegraven.jouwweb.nl/kerken-en-pastorieen',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0497100000001804',
    'https://www.ahn.nl/ahn-viewer'],
}});
