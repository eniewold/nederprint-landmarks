import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'dorpskerk-sommelsdijk';
const origin = [69686,419659];
const angle = 5.73*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.86;
const base = Math.fround(-.90);
const rel = nap => nap-groundNap;
const ring = (outline,nap) => ring3(outline,rel(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,base,rel(37)));
}

function alongWall([x,y],[nx,ny],shape,offset) {
  return shape.map(([w,z]) => [x-w*ny+offset*nx,y+w*nx+offset*ny,rel(z)]);
}

function recess(point,n,shape,depth,rise) {
  const inner = shape.map(([w,z]) => [w,rise(z)?z-1.60*depth:z]);
  const outer = shape.map(([w,z]) => [w,rise(z)?z+.93:z]);
  return hull([...alongWall(point,n,inner,-depth),...alongWall(point,n,shape,0),
    ...alongWall(point,n,outer,.53)]);
}

function arched(point,n,width,sill,head,rise,depth) {
  const w = width/2;
  const shape = [[-w,sill],[w,sill],[w,head-rise],[.87*w,head-.53*rise],
    [.54*w,head-.18*rise],[0,head],[-.54*w,head-.18*rise],[-.87*w,head-.53*rise],[-w,head-rise]];
  return recess(point,n,shape,depth,z=>z>sill+.02);
}

function buttress(point,n,width,head,depth) {
  const w = width/2, bottom = groundNap+base;
  return hull([...alongWall(point,n,rect(-w,bottom,w,head),-.27),
    ...alongWall(point,n,rect(-w,bottom,w,head-1.59*depth),depth)]);
}

function loft(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

const naveRoof = [[-.004,1.268,20.551],[-.003,-1.285,20.304]];
const nave = roofed([[-17.63,-8.02],[14.07,-8.01],[13.93,7.88],[-17.60,7.85]],naveRoof);
const westGable = roofed(rect(-17.72,-7.98,-17.29,7.86),naveRoof.map(([a,b,c])=>[a,b,c+.16]));
const eastGable = roofed([[13.59,-8.01],[14.12,-8.01],[13.98,7.79],[13.59,7.79]],
  naveRoof.map(([a,b,c])=>[a,b,c+.16]));
const southWing = roofed([[4.62,-12.38],[14.12,-12.34],[14.12,-7.64],[4.62,-7.60]],
  [[.002,.015,10.597]]);
const northWing = roofed([[4.61,7.53],[13.64,7.57],[13.08,12.35],[4.60,12.20]],
  [[.001,-.032,10.786]]);
const southAnnex = roofed([[-18.94,-9.12],[-10.89,-9.11],[-10.93,-6.61],[-12.14,-4.06],
  [-18.90,-4.12]],[[-.007,.816,14.068]]);
const northPortal = roofed([[-5.28,7.67],[-1.20,7.65],[-.89,11.02],[-4.98,11.56]],
  [[-.004,-.004,7.196]]);
const northEntry = roofed([[-.95,7.57],[2.12,7.59],[2.10,8.56],[-.89,8.56]],
  [[.001,-.11,7.41]]);

const towerFoot = [[-20.25,-2.99],[-20.24,-4.16],[-12.50,-4.15],[-12.48,3.10],
  [-20.27,3.04],[-20.28,1.65],[-18.93,1.66],[-18.92,-2.97]];
const lowerShaft = rect(-18.91,-3.93,-12.10,2.95);
const midShaft = rect(-18.61,-3.66,-12.10,2.83);
const belfry = rect(-18.22,-3.34,-12.10,2.67);
const cap = rect(-18.38,-3.51,-11.81,2.85);
const tower = [
  prism(towerFoot,base,rel(8.13)),
  prism(lowerShaft,base,rel(17.16)),
  loft(lowerShaft,16.83,midShaft,17.42),
  prism(midShaft,rel(17.12),rel(25.24)),
  loft(midShaft,24.98,belfry,25.55),
  prism(belfry,rel(25.32),rel(34.34)),
  loft(belfry,34.10,cap,34.49),
];

const parts = [nave,westGable,eastGable,southWing,northWing,southAnnex,northPortal,northEntry,...tower];
const cuts = [
  arched([-18.91,-.62],[-1,0],2.20,1.80,6.52,1.05,.60),
  arched([-18.91,-.66],[-1,0],2.02,8.15,13.50,1.32,.44),
  arched([-18.61,-.65],[-1,0],2.16,18.50,22.94,1.58,.44),
  arched([-18.61,-.65],[-1,0],1.27,21.82,24.38,.67,.40),
  arched([-4.13,11.40],[.13,1],1.64,1.72,4.47,.66,.43),
  arched([14.08,-.13],[1,0],4.22,2.02,8.91,2.04,.36),
  arched([14.03,-.12],[1,0],2.39,10.04,14.46,1.16,.35),
];
for (const x of [-14.45,-8.77,-3.18,2.22]) {
  if (x>-12.10) cuts.push(arched([x,-8.02],[0,-1],2.19,3.94,10.57,1.65,.50));
  if (x< -5) cuts.push(arched([x,7.85],[0,1],2.14,4.10,10.40,1.59,.48));
}
for (const x of [-16.41,-13.40]) {
  cuts.push(arched([x,-9.12],[0,-1],1.21,2.72,5.68,.22,.33));
}
for (const x of [6.82,11.61]) {
  cuts.push(arched([x,-12.36],[0,-1],1.68,2.75,7.72,1.14,.42));
  cuts.push(arched([x,12.25],[0,1],1.62,2.71,7.67,1.10,.42));
}
for (const x of [-17.15,-11.57,-6.02]) {
  parts.push(buttress([x,7.85],[0,1],.86,9.54,.92));
}
for (const x of [-10.49,-5.84,-.36]) {
  parts.push(buttress([x,-8.01],[0,-1],.86,9.87,.95));
}
for (const [x,y,n] of [[5.19,-12.38,[0,-1]],[13.59,-12.34,[0,-1]],
  [5.17,12.21,[0,1]],[12.68,12.28,[0,1]],[14.11,-7.52,[1,0]]]) {
  parts.push(buttress([x,y],n,1.02,9.28,.97));
}
for (const [point,n] of [[[-18.22,-.48],[-1,0]],[[-12.10,-.40],[1,0]],
  [[-15.15,-3.34],[0,-1]],[[-15.17,2.67],[0,1]]]) {
  for (const w of [-.90,.90]) {
    const p = [point[0]-w*n[1],point[1]+w*n[0]];
    cuts.push(arched(p,n,1.26,27.47,30.50,.70,.65));
  }
  cuts.push(recess(point,n,circle([0,32.13],1.02,22),.34,z=>z>=32.13));
}
for (const [p,n] of [[[-15.43,-3.65],[0,-1]],[[-15.47,2.83],[0,1]]]) {
  cuts.push(arched(p,n,1.90,18.03,23.53,1.39,.45));
}
for (const [p,n] of [[[-15.36,-3.93],[0,-1]],[[-15.37,2.95],[0,1]]]) {
  cuts.push(arched(p,n,1.99,10.15,15.85,1.36,.40));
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
  name:'Dorpskerk (Sommelsdijk)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-22.3,-8.5],[-22.7,-4.1],[-22.7,0],[-22.5,4.4],[-20.4,8.1],
    [-16.9,10.7],[-12.9,10.7],[-9.8,11.8],[-6.3,13.2],[-2.8,13.4],
    [.7,11.8],[5.3,15.6],[9.4,15.1],[16.4,1.0],[16.7,-5.1],
    [17.6,-10.4],[14.4,-15.1],[10.5,-15.0],[6.2,-15.0],[2.1,-11.5],
    [-3.1,-11.4],[-8.3,-11.3],[-13.0,-11.4],[-18.6,-11.8]],
  replacesBuildings:['NL.IMBAG.Pand.0559100000011223','NL.IMBAG.Pand.0559100000010213'],
  description:'Dorpskerk met een lang zadeldak, lage zijvleugels, portaal en een vierkante westtoren met een plat torenplatform.',
  realWorld:{address:'Marktveld 13 en 15, Sommelsdijk',bagConstruction:1409,monument:29841,
    churchCompleted:1499,towerRebuildStarted:1632,groundNapM:groundNap,naveRidgeNapM:20.47,
    flatTowerRoofNapM:34.35,highestAHNNapM:35.798},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/29841',
    'https://www.hervormdsommelsdijk.nl/id/82/gemeente/kerkgebouwen/',
    'https://www.openmonumentendag.nl/monument/hervormde-kerk-sommelsdijk/',
    'https://streekmuseum.nl/tag/sommerdiek/',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk%2C_Sommelsdijk',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0559100000011223',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0559100000010213',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
