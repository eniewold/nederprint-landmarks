import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-barbarakerk-nieuwland';
const origin = [129292,434855];
const angle = 9.15 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.371;
const base = -0.625;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(32)));
}

// De gemeten dakvlakken van het schip en de driezijdige koorsluiting.
const roof = [[0.012,1.394,13.432],[-0.012,-1.285,15.141]];
const nave = roofed([[-12.45,-3.53],[5.29,-3.53],[5.29,4.89],[-8.71,4.89],[-8.71,2.84],[-12.45,2.84]],roof);
const choir = roofed([[4.92,-3.15],[12.90,-3.15],[14.97,-0.48],[14.90,1.89],[12.69,4.54],[4.92,4.52]],
  [...roof,[-1.414,-0.948,32.616],[-1.27,1.221,29.602]]);
const vestry = roofed(rect(-12.45,-8.07,-5.05,-3.40),[[0.02,-0.988,1.494],[-0.001,0.86,12.233]]);

// De westtoren steekt boven het schip uit in drie gemetselde geledingen.
const towerFoot = [[-12.45,-1.39],[-8.02,-1.39],[-8.02,2.84],[-12.45,2.84]];
const towerHead = [[-12.38,-1.22],[-8.06,-1.22],[-8.06,2.78],[-12.38,2.78]];
const tower = hull([...ring3(towerFoot,base),...ring3(towerHead,relative(17.65))]);

const towerCentre = [-10.32,0.77];
const spireFoot = circle(towerCentre,1.80,6,Math.PI/6);
const spireThroat = circle(towerCentre,1.06,6,Math.PI/6);
const neck = hull([
  ...ring3(rect(-12.34,-1.17,-8.11,2.73),relative(17.48)),
  ...ring3(spireFoot,relative(18.47)),...ring3(spireThroat,relative(20.24)),
]);
const steeple = hull([...ring3(spireThroat,relative(20.16)),[...towerCentre,relative(26.52)]]);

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

const piers = [
  pier([5.45,-3.30],[0,-1],0.92,7.77,0.65),
  pier([9.28,-3.15],[0,-1],0.92,8.52,0.77),
  pier([5.23,4.55],[0,1],0.92,7.85,0.73),
  pier([9.04,4.52],[0,1],0.92,8.48,0.77),
  pier([13.12,-2.87],[0.793,-0.61],0.90,8.40,0.66),
  pier([14.92,-0.57],[0.99,-0.15],0.95,8.47,0.67),
  pier([14.87,1.96],[0.98,0.16],0.94,8.54,0.68),
  pier([12.93,4.24],[0.766,0.642],0.92,8.48,0.65),
];

const recesses = [
  niche([-12.44,0.59],[-1,0],1.45,1.56,4.03,0.71,0.50,1.62),
  niche([-12.39,0.59],[-1,0],1.17,6.12,8.10,0.46,0.31,1.55),
  niche([-9.33,-8.07],[0,-1],1.31,2.93,4.81,0.29,0.35),
  niche([-6.72,-8.07],[0,-1],1.36,2.93,4.82,0.29,0.35),
  niche([7.21,-3.15],[0,-1],1.50,4.81,8.54,0.79,0.45,1.49),
  niche([11.10,-3.15],[0,-1],1.61,4.65,8.54,0.87,0.45,1.52),
  niche([7.09,4.52],[0,1],1.51,4.76,8.30,0.87,0.46,1.52),
  niche([10.95,4.53],[0,1],1.56,4.68,8.65,0.86,0.44,1.50),
  niche([13.91,-1.85],[0.793,-0.61],1.27,4.21,8.95,0.79,0.42,1.56),
  niche([14.93,0.71],[0.999,0.027],1.47,4.25,8.68,0.75,0.40,1.58),
  niche([13.80,3.21],[0.766,0.642],1.30,4.18,8.60,0.83,0.41,1.57),
];
for (const x of [-3.35,0.29,3.42]) {
  recesses.push(niche([x,-3.53],[0,-1],1.43,4.24,7.38,0.56,0.43));
}
for (const x of [-5.59,-1.92,2.08]) {
  recesses.push(niche([x,4.89],[0,1],1.36,4.05,7.47,0.62,0.41));
}

const towerSides = [
  [[-12.39,0.76],[-1,0]], [[-8.06,0.76],[1,0]],
  [[-10.22,-1.25],[0,-1]], [[-10.22,2.79],[0,1]],
];
for (const [at,normal] of towerSides) {
  const [nx,ny] = normal;
  for (const w of [-0.71,0.71]) {
    const opening = [at[0]-w*ny,at[1]+w*nx];
    recesses.push(niche(opening,normal,0.96,14.67,16.98,0.52,0.39));
  }
  if (nx === -1) recesses.push(niche(at,normal,1.09,10.03,12.34,0.56,0.30));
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
const church = weldExportSolid(union([nave,choir,vestry,tower,neck,steeple,...piers]).subtract(union(recesses)).simplify(0.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported));
const sections=church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({genus:church.genus(),sections:sections.map(s => s.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Sint Barbarakerk (Nieuwland)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-13.65,-8.46],[-11.47,-9.41],[-6.59,-9.49],[-4.02,-8.46],[-3.76,-4.76],
    [-0.2,-4.70],[3.77,-4.72],[6.58,-4.88],[9.36,-5.14],[13.31,-4.78],[16.77,-1.65],
    [16.82,2.89],[13.85,6.16],[9.08,6.37],[5.15,6.31],[0.98,6.14],[-4.40,6.29],[-8.30,6.26],
    [-10.27,4.03],[-13.79,3.85],[-13.73,-1.74],[-13.52,-5.19]],
  replacesBuildings:['NL.IMBAG.Pand.0707100000374065'],
  description:'Eenbeukige hervormde kerk met driezijdig koor, een ingebouwde middeleeuwse westtoren en een zeshoekige ingesnoerde naaldspits.',
  realWorld:{address:'Dorpsplein 2, Nieuwland',monument:30531,towerMonument:30532,
    construction:'14e-eeuwse toren, 15e-eeuws koor en 16e-eeuws schip',bagRegistrationYear:1833,
    bagFootprintM2:247.17,groundNapM:groundNap,naveRidgeNapM:14.32,highestAHNNapM:25.992,spireTopNapM:26.52},
  sources:['https://www.monumenten.nl/monument/30531','https://www.monumenten.nl/monument/30532',
    'https://www.bezoeklekenlinge.nl/nl/locaties/4206248808/hervormde-kerk-nieuwland',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0113.php',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Nieuwland',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0707100000374065',
    'https://www.ahn.nl/ahn-viewer'],
}});
