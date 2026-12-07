import { Manifold, downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'barbesteinkerk-heinkenszand';
const origin = [45639,388472];
const angle = -31.44 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.48;
const base = -0.75;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(20)));
}

const naveRoof = [[-.007,.821,13.466],[.004,-.826,11.497]];
const nave = roofed([[-16.76,-7.12],[-11.50,-7.13],[-10.86,-6.98],
  [4.52,-6.98],[4.51,4.62],[-16.76,4.68]],naveRoof);
const front = roofed(rect(-16.94,-7.10,-16.10,4.68),[[0,.864,13.68],[0,-.864,11.54]]);
const centralFinial = roofed(rect(-17.09,-1.69,-16.17,-.76),
  [[0,1.0,14.48],[0,-1.0,12.00]]);
const flankFinial = y => roofed(rect(-16.91,y-.41,-15.90,y+.43),
  [[1.14,0,30.23],[-.65,0,.87]]);
const porch = roofed(rect(-21.50,-4.99,-16.39,2.43),[[.462,.008,14.209]]);
const connector = roofed([[3.91,-7.04],[9.22,-7.03],[9.20,2.81],
  [7.17,2.81],[7.17,4.18],[4.21,4.18],[3.91,4.42]],[[0,-.006,4.398]]);
const rearWing = roofed(rect(8.765,-7.02,17.254,11.66),
  [[.793,.007,-2.259],[-.810,-.004,18.468]]);
function facePoints([x,y],[nx,ny],profile,d) {
  return profile.map(([w,nap]) => [x - w*ny + d*nx,y + w*nx + d*ny,relative(nap)]);
}

function cut(point,normal,profile,depth,topIndices) {
  const inner = profile.map(([w,h],i) => [w,topIndices(i) ? h-depth*1.52 : h]);
  const outer = profile.map(([w,h],i) => [w,topIndices(i) ? h+0.46 : h]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,profile,0),
    ...facePoints(point,normal,outer,0.34)]);
}

function niche(point,normal,width,sill,head,rise,depth=0.36,power=1) {
  const r = width/2;
  const profile = [[-r,sill],[r,sill]];
  for (let i=0;i<=8;i++) {
    const angle=Math.PI*i/8;
    profile.push([r*Math.cos(angle),head-rise+rise*Math.sin(angle)**power]);
  }
  return cut(point,normal,profile,depth,i => i>=2);
}

function pier(point,normal,width,head,reach) {
  const r=width/2;
  const foot=base+groundNap;
  const face=[[-r,foot],[r,foot],[r,head],[-r,head]];
  const front=[[-r,foot],[r,foot],[r,head-1.42*reach],[-r,head-1.42*reach]];
  return hull([...facePoints(point,normal,face,-0.22),...facePoints(point,normal,front,reach)]);
}


const piers = [];
// De traveeën van het schip worden begrensd door gemetselde lisenen.
for (const [x,width] of [[-16.24,.68],[-11.16,.63],[-6.04,.55],[-1.02,.57],[4.22,.64]]) {
  piers.push(pier([x,-7.03],[0,-1],width,7.15,.60));
}
for (const [x,width] of [[-16.24,.69],[-11.07,.56],[-6.05,.56],[-1.05,.63],[4.14,.59]]) {
  piers.push(pier([x,4.65],[0,1],width,7.06,.52));
}

const openings = [
  niche([-21.50,-1.31],[-1,0],1.87,1.30,3.98,.14,.37),
  niche([-21.50,-3.37],[-1,0],.84,1.50,3.96,.14,.26),
  niche([-21.50,.77],[-1,0],.84,1.50,3.96,.14,.26),
  niche([-16.94,-1.24],[-1,0],.65,10.06,11.20,.15,.25),
];
for (const [y,head] of [[-4.02,8.54],[-2.90,9.43],[-1.80,9.73],
  [-.68,9.73],[.45,9.43],[1.57,8.54]]) {
  openings.push(niche([-16.94,y],[-1,0],.78,6.99,head,.23,.38));
}
for (const x of [-13.66,-8.62,-3.55,1.57]) {
  openings.push(niche([x,-7.04],[0,-1],1.84,3.82,6.91,.54,.35),
    niche([x,4.65],[0,1],1.84,3.82,6.91,.54,.34));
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

const solid = union([nave,front,centralFinial,flankFinial(-4.84),flankFinial(2.36),
  porch,connector,rearWing,...piers]).subtract(union(openings));
const church = weldExportSolid(solid.simplify(.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported.slice(0,30)));
const sections = church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(section => section.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Barbesteinkerk (Heinkenszand)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-22.95,-5.70],[-23.23,-3.39],[-23.09,-.89],[-22.78,1.34],
    [-22.38,3.80],[-19.07,3.58],[-17.77,4.02],[-16.42,6.32],[-13.86,6.18],
    [-11.01,6.38],[-8.31,5.97],[-6.11,6.38],[-3.70,6.13],[-.90,6.36],[1.77,6.11],
    [4.10,6.44],[6.40,5.46],[7.43,7.78],[7.48,10.24],[7.70,12.54],[10.27,12.93],
    [12.87,13.04],[15.42,12.89],[18.39,12.80],[18.57,10.53],[18.57,8.13],
    [18.61,5.61],[18.59,3.09],[18.67,.75],[18.80,-1.93],[18.77,-4.58],
    [18.69,-7.61],[16.65,-8.48],[13.17,-8.53],[10.28,-8.66],[7.25,-8.53],
    [4.20,-8.82],[1.68,-8.39],[-1.00,-8.92],[-3.66,-8.43],[-6.01,-8.89],
    [-8.59,-8.45],[-11.11,-8.85],[-13.83,-8.58],[-16.22,-8.85],[-18.26,-6.39],[-20.66,-6.30]],
  replacesBuildings:['NL.IMBAG.Pand.0654100000031274'],
  description:'Rationalistische zaalkerk met gemetselde frontbekroningen, een later voorportaal en een lage aansluitende achterbouw.',
  realWorld:{address:'Clara’s pad 6, Heinkenszand',construction:'1906, voorportaal 1979–1980',
    bagRecordedYear:1920,bagFootprintM2:490.34,groundNapM:groundNap,naveRidgeNapM:12.48,
    highestAHNNapM:12.927,frontFinialNapM:13.24},
  sources:['https://www.borsele.nl/sites/borsele/files/2023-11/Kerkenvisie%20Borsele.pdf#page=77',
    'https://commons.wikimedia.org/wiki/File:Barbesteinkerk_-_Heinkenszand.jpg',
    'https://www.legerdesheils.nl/locatie/heinkenszand',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0654100000031274',
    'https://www.ahn.nl/ahn-viewer'],
}});
