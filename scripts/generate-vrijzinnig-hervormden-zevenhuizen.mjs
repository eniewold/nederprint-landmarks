import { Manifold, box, circle, downFaces, hull, prism, rect, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'vrijzinnig-hervormden-zevenhuizen';
const origin = [99582,447520];
const angle = 25.54 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.59;
const base = Math.fround(-.85);
const rel = nap => nap-groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,base,rel(14)));
}

function alongWall([x,y],[nx,ny],shape,offset) {
  return shape.map(([w,z]) => [x-w*ny+offset*nx,y+w*nx+offset*ny,rel(z)]);
}

function recess(point,n,shape,depth) {
  const bottom = Math.min(...shape.map(([,z])=>z));
  const inner = shape.map(([w,z]) => [w*.91,z>bottom+.10? z-1.10*depth : z]);
  const outer = shape.map(([w,z]) => [w*1.03,z>bottom+.10? z+.55 : z]);
  return hull([...alongWall(point,n,inner,-depth),...alongWall(point,n,shape,0),
    ...alongWall(point,n,outer,.45)]);
}

function arch(width,sill,spring) {
  const r = width/2;
  return [[-r,sill],[r,sill],...Array.from({length:9},(_,i) => [
    r*Math.cos(i*Math.PI/8),spring+r*Math.sin(i*Math.PI/8),
  ])];
}

const hall = roofed(rect(-6.87,-3.59,6.83,3.69),[
  [.004,.762,7.708], [.005,-.757,7.821],
  [.756,.004,9.899], [-.872,-.014,12.721],
]);

// De lijstgevel sluit bovenaan aan op de lage hoekpilasters.
const facadeProfile = [
  [-3.60,groundNap+base],[3.70,groundNap+base],
  [3.70,6.19],[3.14,6.19],[2.65,6.32],[2.32,6.59],[2.02,6.94],
  [1.71,7.16],[1.30,7.27],[-1.20,7.27],[-1.61,7.16],[-1.92,6.94],
  [-2.22,6.59],[-2.55,6.32],[-3.04,6.19],[-3.60,6.19],
];
const facade = prism(facadeProfile.map(([y,z]) => [y,rel(z)]),6.37,6.88)
  .transform([0,1,0, 0,0,1, 1,0,0, 0,0,0]);
const risalit = box(6.52,-1.09,base,6.96,1.19,rel(7.84));
const parts = [hall,facade,risalit];
for (const y of [-3.29,3.39]) {
  parts.push(box(6.38,y-.28,base,6.96,y+.28,rel(6.54)));
  parts.push(hull([
    ...[[6.52,y-.25],[6.91,y-.25],[6.91,y+.25],[6.52,y+.25]]
      .map(([x,y])=>[x,y,rel(6.48)]),
    ...[[6.48,y-.32],[7.00,y-.32],[7.00,y+.32],[6.48,y+.32]]
      .map(([x,y])=>[x,y,rel(6.65)]),
  ]));
}
const cuts = [
  recess([6.96,.05],[1,0],arch(1.63,-.44,2.13),.35),
  recess([6.96,.05],[1,0],circle([0,5.63],.53,12),.31),
  recess([6.88,-2.14],[1,0],arch(1.03,2.00,3.87),.34),
  recess([6.88,2.24],[1,0],arch(1.03,2.00,3.87),.34),
  recess([-6.87,-1.68],[-1,0],circle([0,3.70],.44,12),.29),
  recess([-6.87,1.79],[-1,0],circle([0,3.70],.44,12),.29),
  recess([4.75,-3.59],[0,-1],rect(-.42,.81,.42,1.66),.28),
];
for (const x of [-4.7,-.82,3.07]) {
  cuts.push(recess([x,-3.59],[0,-1],arch(1.18,1.52,3.51),.32));
  cuts.push(recess([x,3.69],[0,1],arch(1.18,1.52,3.51),.32));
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
  name:'Vrijzinnig Hervormden (Zevenhuizen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-7.94,-4.15],[-7.92,-2.08],[-8.23,.27],[-8.17,2.93],
    [-7.87,4.55],[-5.66,4.64],[-3.91,-4.60],[-1.77,-4.55],[.13,-4.52],
    [1.96,-4.55],[8.26,-2.55],[8.40,-1.21],[8.55,.18],[8.32,1.76],[8.28,3.14]],
  replacesBuildings:['NL.IMBAG.Pand.1892100000653839'],
  description:'Het Kleine Kerkje aan de Dorpsstraat, een éénbeukige zaal onder een afgewolfd schilddak met een ingezwenkte lijstgevel, twee hoekpilasters en een centraal roosvenster.',
  realWorld:{address:'Dorpsstraat 139, Zevenhuizen (Zuidplas)',construction:1866,nationalMonument:525075,
    currentUse:'Vereniging van Vrijzinnige Protestanten Zevenhuizen en omstreken, tevens concert- en trouwlocatie',
    groundNapM:groundNap,naveRidgeNapM:7.77,highestAHNNapM:7.775,frontTopNapM:7.84},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/525075',
    'https://zevenhuizen.vrijzinnig.nl/geschiedenis-van-het-kerkgebouw/',
    'https://zevenhuizen.vrijzinnig.nl/jaarverslag-2025/',
    'https://commons.wikimedia.org/wiki/File:Zevenhuizen_Kerk_Vrijzinnig_Hervormden.jpg',
    'https://www.hartvanzuidplas.nl/nieuws/algemeen/26854/feest-in-kerkje-zevenhuizen',
    'https://commons.wikimedia.org/wiki/File:Westgevel_met_ingangspartij_-_Zevenhuizen_-_20390057_-_RCE.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1892100000653839',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
