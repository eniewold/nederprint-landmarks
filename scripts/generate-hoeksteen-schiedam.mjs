import { Manifold, downFaces, hull, prism, rect, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'hoeksteen-schiedam';
const origin = [86797, 436478];
const angle = 43.75 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .64;
const base = Math.fround(-.90);
const rel = nap => nap - groundNap;

const naveRoof = [[.004, .988, 13.936], [.005, -1.004, 13.386]];
const towerRoof = [[.008, 1.643, 20.066], [.010, -1.640, 19.149]];

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  }, prism(outline,base,rel(24)));
}

function alongWall(point, normal, width, sill, head, offset) {
  const [x,y] = point;
  const [nx,ny] = normal;
  return rect(-width/2,sill,width/2,head).map(([w,z]) =>
    [x-w*ny+offset*nx,y+w*nx+offset*ny,rel(z)]);
}

function recess(point, normal, width, sill, head, depth) {
  return hull([...alongWall(point,normal,width,sill,head-.11,-depth),
    ...alongWall(point,normal,width,sill,head+depth*1.56,0),
    ...alongWall(point,normal,width,sill,head+depth*1.56+.84,.53)]);
}

function pier(point, normal, width, head, depth) {
  const low = groundNap+base;
  return hull([...alongWall(point,normal,width,low,head,-.17),
    ...alongWall(point,normal,width,low,head-depth*1.59,depth)]);
}

function cap(point,normal,width,bottom,top,depth) {
  return hull([...alongWall(point,normal,width,bottom,top,-.14),
    ...alongWall(point,normal,width,bottom+1.65*(depth+.14),top,depth)]);
}

const nave = roofed([[-7.70,-8.72],[6.85,-8.73],[6.88,8.09],[-7.70,8.09]],naveRoof);
const tower = roofed([[4.72,-3.38],[10.14,-3.38],[10.17,2.74],[4.72,2.74]],towerRoof);
const portal = roofed([[9.96,-2.36],[10.15,-2.25],[10.52,-1.91],[10.54,1.28],
  [10.16,1.61],[9.96,1.74]],[[0,0,15.92]]);
const transom = cap([10.53,-.32],[1,0],3.16,15.47,15.94,.17);

const dormerSection = [[-6.57,8.80],[-6.57,9.97],[-4.15,10.37],[-4.15,8.40],[-5.65,7.42]];
const dormer = hull([-6.52,4.27].flatMap(x => dormerSection.map(([y,z]) => [x,y,rel(z)])));

const parts = [nave,tower,portal,transom,dormer];
const cuts = [
  recess([10.54,-.34],[1,0],.70,6.12,10.58,.40),
  recess([10.54,-.34],[1,0],.86,14.05,15.08,.32),
  recess([10.54,-.42],[1,0],1.65,1.58,2.87,.36),
  recess([7.03,-3.38],[0,-1],.71,6.44,11.02,.37),
  recess([7.18,2.74],[0,1],.74,6.47,10.80,.36),
  recess([6.85,-6.10],[1,0],1.36,.74,2.86,.42),
  recess([6.87,5.56],[1,0],1.37,.74,2.86,.42),
  recess([6.85,-4.84],[1,0],.64,4.78,7.47,.31),
  recess([6.87,4.20],[1,0],.64,4.78,7.48,.31),
];

for (const x of [-5.64,-2.07,1.52,5.00]) {
  cuts.push(recess([x,-8.73],[0,-1],2.20,1.78,4.22,.39));
  cuts.push(recess([x,8.09],[0,1],1.83,1.82,4.16,.33));
}
for (const x of [-5.12,-2.48,.16,2.80]) {
  cuts.push(recess([x,-6.57],[0,-1],2.39,8.99,9.54,.21));
}
for (const y of [-4.94,4.60]) {
  parts.push(pier([6.86,y],[1,0],.66,6.44,.38));
}
for (const x of [-7.17,-3.88,-.24,3.35,6.33]) {
  parts.push(pier([x,-8.72],[0,-1],.52,5.27,.20));
}
for (const y of [-4.63,-.31,4.02]) {
  cuts.push(recess([-7.70,y],[-1,0],1.73,2.15,5.66,.35));
}
for (const y of [-2.89,2.26]) {
  parts.push(pier([10.16,y],[1,0],.54,11.80,.29));
}
for (const y of [-6.10,5.55]) {
  parts.push(cap([6.86,y],[1,0],1.79,3.11,3.74,.22));
}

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

const church = weldExportSolid(union(parts).subtract(union(cuts)).simplify(.0015));
const unsupported = downFaces(church,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Hoeksteen (Schiedam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-9.65,-9.64],[-6.74,-10.80],[-3.62,-10.83],[.54,-10.87],
    [4.23,-10.87],[7.35,-10.91],[9.39,-9.45],[9.56,-6.61],[12.15,-4.62],
    [12.69,-1.06],[12.64,1.85],[12.12,4.47],[9.54,7.18],[8.65,9.87],
    [4.37,10.03],[1.33,10.04],[-2.81,10.01],[-6.39,9.78],[-9.68,6.62],
    [-9.74,2.74],[-9.80,-2.35],[-9.75,-6.83]],
  replacesBuildings:['NL.IMBAG.Pand.0606100000015417'],
  description:'Voormalige Hoeksteenkerk met een brede zaal onder een zadeldak, een vierkante zadeldaktoren op de voorgevel en de doorlopende dakkapel van de kantoorverbouwing.',
  realWorld:{address:'Warande 185, Schiedam',bagConstruction:1922,firstService:1923,lastService:2019,
    currentUse:'Kantoor van HR ProjectPartners',groundNapM:groundNap,naveRidgeNapM:13.68,
    towerRidgeNapM:19.70,highestAHNNapM:19.852},
  sources:['https://www.hrprojectpartners.nl/contact/',
    'https://hartvoorschiedam.nl/onewebmedia/GESCHIEDENIS%20HOEKSTEENKERK%20TE%20SCHIEDAM.pdf',
    'https://www.rd.nl/artikel/de-hoeksteenkerk-gaat-dicht-maar-de-hoeksteen-blijft',
    'https://www.archimon.nl/zuidholland/schiedam.html',
    'https://schiedam24.nl/artikel/ereschildje-voor-hoeksteenkerk',
    'https://www.rodi.nl/schiedam/nieuws/67408/oude-hoeksteenkerk-krijgt-monumentenschildje-tijdens-open-monumentendag',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0606100000015417',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
