import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-philippine';
const origin = [41302,366994];
const angle = -8.80 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.179;
const base = -0.75;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(30)));
}

const roof = [[.009,.917,12.548],[-.007,-.903,11.699]];
const nave = roofed([[-.58,-4.93],[12.68,-4.93],[12.62,3.96],[-.55,3.98]],roof);
const front = roofed([[12.07,-4.97],[12.73,-4.97],[12.67,4.00],[12.05,4.00]],[
  [.009,.924,12.738],[-.007,-.915,11.889],
]);
const rearGable = roofed([[-.62,-4.92],[-.17,-4.92],[-.16,4.00],[-.59,4.00]],[
  [.009,.926,12.65],[-.007,-.912,11.85],
]);
const flatAnnex = roofed([[-10.34,-4.93],[-.34,-4.94],[-.31,3.98],[-4.67,3.98],
  [-4.59,9.02],[-10.13,9.10]],[[.006,-.002,5.304]]);
const entranceLintel = hull([
  ...ring3(rect(12.50,-1.89,12.65,.89),relative(4.22)),
  ...ring3(rect(12.51,-1.89,12.88,.89),relative(4.51)),
  ...ring3(rect(12.52,-1.88,12.88,.88),relative(4.61)),
]);

// De klokkenstoel op de voorgevel heeft een steunvrij dak en verdiepte openingen.
const bellBase = hull([
  ...ring3(rect(11.51,-1.00,12.67,.04),relative(11.42)),
  ...ring3(rect(11.43,-1.12,12.68,.17),relative(12.45)),
]);
const bellBody = prism(rect(11.46,-1.07,12.64,.12),relative(12.36),relative(13.78));
const canopy = hull([
  ...ring3(rect(11.46,-1.07,12.63,.11),relative(13.51)),
  ...ring3(rect(11.22,-1.31,12.88,.36),relative(13.88)),
  ...ring3(rect(11.26,-1.29,12.86,.34),relative(14.116)),
]);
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

const openings = [
  niche([12.72,-.50],[1,0],2.08,2.19,4.32,.19,.64),
  niche([12.72,-.50],[1,0],1.79,4.65,5.68,.54,.31),
  niche([12.70,-.47],[1,0],1.88,6.20,10.57,.84,.27),
  niche([12.45,-.47],[1,0],.78,6.37,9.07,.39,.57),
  niche([12.72,-3.04],[1,0],1.62,5.69,9.32,.69,.27),
  niche([12.68,2.06],[1,0],1.63,5.70,9.33,.68,.27),
  niche([12.47,-3.04],[1,0],.59,5.94,7.99,.29,.45),
  niche([12.43,2.06],[1,0],.60,5.94,7.98,.29,.45),
  niche([-.62,-.52],[-1,0],1.88,6.56,10.68,.69,.41),
];
for (const y of [-3.45,-2.62,1.63,2.46]) {
  openings.push(niche([12.70,y],[1,0],.61,2.93,4.73,.30,.46));
}
for (const x of [3.83,8.52]) {
  openings.push(niche([x,3.98],[0,1],1.66,3.62,7.42,.78,.45),
    niche([x,-4.93],[0,-1],1.68,3.62,7.43,.78,.45));
}
for (const [point,normal] of [[[12.64,-.47],[1,0]],[[11.46,-.47],[-1,0]],
  [[12.05,-1.07],[0,-1]],[[12.05,.12],[0,1]]]) {
  openings.push(niche(point,normal,.61,12.51,13.69,.13,.20));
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

const solid = union([nave,front,rearGable,flatAnnex,entranceLintel,bellBase,bellBody,canopy])
  .subtract(union(openings));
const church = weldExportSolid(solid.simplify(.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported.slice(0,30)));
const sections = church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(section => section.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Hervormde Kerk (Philippine)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-11.87,-6.15],[-11.87,-3.66],[-11.85,-.83],[-11.77,1.92],
    [-11.69,4.73],[-11.62,7.21],[-11.52,10.36],[-8.75,10.51],[-6.58,10.47],
    [-3.13,10.35],[-3.14,7.89],[-3.15,5.71],[-.04,5.30],[2.40,5.31],
    [5.08,5.35],[7.71,5.34],[10.23,5.32],[13.93,5.20],[14.09,2.74],
    [14.10,.06],[14.12,-2.64],[14.04,-6.19],[11.27,-6.31],[8.46,-6.32],
    [5.69,-6.35],[2.98,-6.33],[.22,-6.35],[-2.63,-6.37],[-5.15,-6.32],
    [-8.08,-6.30]],
  replacesBuildings:['NL.IMBAG.Pand.0715100000032522'],
  description:'Neoromaanse zaalkerk uit 1900 met symmetrische rondboogvensters, kleine houten klokkenstoel en lage platte achterbouw.',
  realWorld:{address:'Koningin Emmastraat 7, Philippine',construction:'1900',
    monumentStatus:'gemeentelijk monument',bagFootprintM2:232.50,groundNapM:groundNap,
    naveRidgeNapM:12.13,highestBellAHNNapM:14.116,bellCanopyNapM:14.116},
  sources:['https://www.terneuzen.nl/app/uploads/2026/02/2024-10-30-Kerkenvisie-Terneuzen.pdf#page=95',
    'https://encyclopedievanzeeland.nl/Philippine',
    'https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk,_Philippine',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0715100000032522',
    'https://www.ahn.nl/ahn-viewer'],
}});
