import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'theater-de-maagd';
const origin = [78518,390034];
const angle = 36.68 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 10.45;
const base = Math.fround(-.90);
const rel = nap => nap-groundNap;
const ring = (outline,nap) => ring3(outline,rel(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,base,rel(49)));
}

function alongWall([x,y],[nx,ny],shape,offset) {
  return shape.map(([w,z]) => [x-w*ny+offset*nx,y+w*nx+offset*ny,rel(z)]);
}

function recess(point,n,shape,depth) {
  const sill = Math.min(...shape.map(([,z])=>z));
  const inner = shape.map(([w,z]) => [w*.96,z>sill+.06 ? z-1.75*depth:z]);
  const outer = shape.map(([w,z]) => [w*1.04,z>sill+.06 ? z+1.12:z]);
  return hull([...alongWall(point,n,inner,-depth),...alongWall(point,n,shape,0),
    ...alongWall(point,n,outer,.70)]);
}
function arch(point,n,width,sill,head,rise,depth) {
  const w = width/2;
  return recess(point,n,[[-w,sill],[w,sill],[w,head-rise],[.74*w,head-.38*rise],
    [.42*w,head-.12*rise],[0,head],[-.42*w,head-.12*rise],[-.74*w,head-.38*rise],[-w,head-rise]],depth);
}
function window(point,n,width,sill,head,depth) {
  return recess(point,n,rect(-width/2,sill,width/2,head),depth);
}
function loft(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

const wallLeft = -13.73;
const wallRight = 12.65;
const roof = [[0,.804,34.045],[0,-.806,33.302]];
const frontHip = [-.902,.001,51.210];
const nave = roofed(rect(-17.70,wallLeft,25.98,wallRight),[...roof,frontHip]);
const rearOutline = [
  [-29.99,-.48],[-29.86,-1.95],[-29.29,-3.55],[-29.60,-3.74],[-29.02,-4.72],[-28.68,-4.54],
  [-27.23,-5.95],[-25.69,-6.76],[-16.91,-7.27],[-16.94,5.94],[-25.74,5.85],
  [-27.30,4.91],[-28.71,3.38],[-29.04,3.57],[-29.62,2.59],[-29.31,2.41],[-29.88,.75],
];
const apse = roofed(rearOutline,[...roof,[.613,.345,47.504],[.590,-.433,46.751]]);
const loadingOutline = [
  [-27.62,-6.98],[-25.64,-6.70],[-17.85,-7.22],[-17.57,-12.51],[-27.60,-12.29],
];
const loading = roofed(loadingOutline,[[.009,.768,25.311],[.009,-.784,10.184]]);
const sacristyOutline = [[-29.72,5.89],[-17.30,5.82],[-17.48,11.44],[-29.57,11.62]];
const sacristy = roofed(sacristyOutline,[[.002,.811,10.563],[.001,-.819,24.987]]);
const northRearRoof = roofed([
  [-29.62,10.76],[-17.34,10.70],[-17.38,12.93],[-16.22,12.93],[-16.22,12.63],
  [-19.94,11.43],[-29.57,11.62],
],[[.029,-.067,22.55]]);
const sideBands = [];
for (const x of [-16.82,-10.77,-4.74,1.28,7.30,13.33,19.35,25.37]) {
  const plinth = rect(x-.59,wallRight-.28,x+.59,12.93);
  sideBands.push(roofed(plinth,[...roof,frontHip]));
}
for (const x of [-10.76,-4.74,1.28,7.30,13.33,19.35,25.37]) {
  const plinth = rect(x-.59,-14.005,x+.59,wallLeft+.23);
  sideBands.push(roofed(plinth,[...roof,frontHip]));
}

const entry = [
  roofed([[25.59,-12.38],[26.22,-12.44],[30.13,-12.47],[30.21,-7.32],[25.49,-7.30]],
    [[-1.144,-.009,52.043],[.040,0,17.74]]),
  roofed([[25.59,6.12],[30.16,6.14],[30.01,11.55],[26.20,11.34],[25.61,11.23]],
    [[-1.143,.017,51.826],[.045,0,17.70]]),
  prism(rect(24.90,-7.36,30.42,6.36),base,rel(27.84)),
  roofed(rect(24.95,-7.47,30.67,6.39),[[.027,.004,27.68]]),
  loft(rect(29.76,-7.46,30.40,6.38),24.12,rect(29.72,-7.57,30.94,6.49),24.71),
  prism(rect(29.73,-7.54,30.91,6.46),rel(24.69),rel(25.02)),
  loft(rect(29.70,-7.39,30.40,6.31),27.60,rect(29.56,-7.62,30.91,6.52),28.18),
  prism(rect(29.60,-7.57,30.86,6.46),rel(28.14),rel(28.47)),
];
for (const y of [-6.59,-2.62,1.34,5.36]) {
  entry.push(prism(rect(30.35,y-.56,30.84,y+.56),base,rel(24.69)));
  entry.push(loft(rect(30.20,y-.53,30.82,y+.53),21.25,
    rect(30.18,y-.70,30.98,y+.70),21.66));
}
// Shallow terraced steps on the historic recessed entrance approach.
for (const [front,top] of [[32.81,10.82],[32.01,11.04],[31.25,11.28]]) {
  entry.push(prism(rect(30.30,-6.15,front,5.04),base,rel(top)));
}

const towerCenter = [27.95,-.55];
function square(radius) {
  const [x,y] = towerCenter;
  return rect(x-radius,y-radius,x+radius,y+radius);
}
function octagon(radius) {
  const [x,y] = towerCenter;
  return Array.from({length:8},(_,i) => {
    const a = i*Math.PI/4+Math.PI/8;
    return [x+radius*Math.cos(a),y+radius*Math.sin(a)];
  });
}
const spire = [
  prism(square(2.42),rel(27.77),rel(34.85)),
  loft(square(2.37),34.70,square(2.69),35.34),
  prism(square(2.66),rel(35.30),rel(35.72)),
  loft(square(2.65),35.69,octagon(2.24),37.04),
  loft(octagon(2.24),36.98,octagon(1.46),39.65),
  loft(octagon(1.46),39.59,octagon(1.83),40.17),
  prism(octagon(1.79),rel(40.13),rel(41.45)),
  loft(octagon(1.76),41.38,octagon(1.93),41.79),
  loft(octagon(1.90),41.77,octagon(1.53),42.24),
  loft(octagon(1.54),42.12,octagon(.46),45.95),
  loft(octagon(.46),45.85,octagon(.62),46.17),
  loft(octagon(.59),46.15,octagon(.35),46.63),
  loft(octagon(.34),46.58,[[27.95,-.55]],46.92),
];

const patronage = [
  [-12.57,19.54],[-27.68,22.45],[-29.56,11.58],[-17.63,11.37],[-17.37,12.91],[-13.73,12.60],
  [-13.78,14.43],[-12.22,14.47],[-13.75,14.73],[-13.81,15.77],[-13.36,15.77],
];
const sideOffice = [
  [-27.70,22.35],[-12.62,19.51],[-11.23,25.93],[-18.81,27.21],[-19.10,27.44],
  [-18.20,31.83],[-25.18,32.98],[-25.52,32.80],
];
const patronageMass = prism(patronage,base,rel(16.55));
const patronageUpper = roofed([
  [-20.25,12.31],[-29.56,11.58],[-27.68,22.45],[-19.55,20.90],[-20.67,15.38],
],[[.019,.001,21.42]]);
const officeMass = prism(sideOffice,base,rel(16.55));
const officeUpper = roofed([
  [-27.70,22.35],[-21.45,21.18],[-18.92,27.25],[-18.20,31.83],[-25.18,32.98],[-25.52,32.80],
],[[.013,.002,20.46]]);

const relief = [];
for (const y of [-4.56,-.63,3.36]) {
  relief.push(arch([30.41,y],[1,0],2.65,11.52,17.58,1.22,.72));
  relief.push(window([30.41,y],[1,0],2.10,19.05,22.11,.44));
}
for (const [x,side] of [[30.36,[1,0]],[25.54,[-1,0]]]) {
  relief.push(arch([x,-.55],side,1.72,31.11,34.15,.42,.45));
}
for (const y of [-2.97,1.87]) {
  relief.push(arch([27.95,y],[0,y<0?-1:1],1.66,31.09,34.13,.42,.42));
}
for (const x of [-13.79,-7.75,-1.72,4.30,10.32,16.33,22.36]) {
  for (const [y,n] of [[wallLeft,[0,-1]],[wallRight,[0,1]]]) {
    const depth = x< -5 ? .32 : .65;
    relief.push(arch([x,y],n,3.04,14.24,21.30,1.25,depth));
  }
}
relief.push(arch([-27.61,-9.62],[-1,0],3.16,10.50,14.64,.77,.64));
relief.push(arch([-29.63,7.47],[-1,0],1.48,12.84,14.81,.46,.39));
relief.push(arch([-29.61,9.79],[-1,0],1.48,12.84,14.81,.46,.39));
relief.push(window([-29.93,-.62],[-1,0],1.12,11.90,13.39,.38));
for (const y of [24.32,27.50,30.60]) {
  relief.push(window([-27.66+(y-22.40)*.205,y],[-1,.205],1.28,17.29,19.36,.40));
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

const assembled = union([nave,apse,loading,sacristy,northRearRoof,...sideBands,...entry,...spire,
  patronageMass,patronageUpper,officeMass,officeUpper,
  prism(rect(-17.56,12.57,-14.12,12.88),base,rel(16.79)),
  roofed(rect(-18.43,-10.12,-17.61,-7.12),[[.009,-.784,10.184]])]);
const theater = weldExportSolid(assembled.subtract(union(relief)).simplify(.0015));
const unsupported = downFaces(theater,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (theater.status() !== 'NoError' || theater.decompose().length !== 1 || theater.genus() !== 0) {
  throw new Error(JSON.stringify(theater.decompose().map(part=>[part.volume(),part.boundingBox(),part.genus()])));
}

await writeLandmark({slug,base,nodes:[['building:theater',theater]],catalog:{
  name:'Theater De Maagd (Bergen op Zoom)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-31.32,4.48],[-31.91,.73],[-32.06,-3.08],[-30.77,-6.22],[-29.68,-8.84],
    [-17.15,-15.60],[-12.06,-15.72],[-6.74,-15.68],[-.35,-15.62],[6.06,-15.69],[12.35,-15.68],
    [18.09,-15.57],[24.31,-15.55],[31.93,-5.97],[33.00,-3.96],[33.24,-.67],[33.21,3.02],
    [32.89,6.76],[24.10,14.52],[18.19,14.70],[10.49,14.73],[4.32,14.77],[-2.15,14.72],[-8.26,14.86],
    [-10.47,17.19],[-9.65,23.88],[-19.81,34.11],[-25.86,34.22],[-27.71,29.24],[-29.20,24.51],[-31.00,18.45]],
  replacesBuildings:['NL.IMBAG.Pand.0748100000005870','NL.IMBAG.Pand.0748100000000785','NL.IMBAG.Pand.0748100000004930'],
  description:'Waterstaatskerk uit 1829, sinds 1990 Theater De Maagd, met de gepleisterde voorgevel, markante historische toren, ronde absis en dienstvleugel aan de Potterstraat.',
  realWorld:{address:'Grote Markt 32, Bergen op Zoom',serviceAddress:'Potterstraat 25, Bergen op Zoom',
    nationalMonument:'9127',construction:1829,tower:1846,theaterOpening:1990,entranceRestoration:2026,
    groundNapM:groundNap,naveRidgeNapM:33.68,spireNapM:46.92},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/9127',
    'https://www.ggharchitecten.nl/portfolio/theater-heilige-maagd-kerk-bergen-op-zoom/',
    'https://www.demaagd.nl/theatertechniek-t7gc',
    'https://www.cauwenborgh.nl/restauratie-en-renovatiewerkzaamheden-gevel-en-entree-theater-de-maagd/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0748100000005870'],
}});
