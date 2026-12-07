import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'johan-de-doper-polsbroek';
const origin = [117996,443166];
const angle = 5.546 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 0.277;
const base = -0.75;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(32)));
}

// De knikken van het mansardedak volgen de hellingen uit 3DBAG.
const nave = roofed([[-20.03,-6.93],[2.37,-6.93],[2.35,5.84],[-20.05,5.82]],[
  [0.005,0.613,14.148],[0.004,-0.602,13.437],
  [-0.008,2.209,22.757],[0.006,-1.858,18.585],
  [-0.872,-0.017,11.543],[-1.787,-0.008,11.721],
  [2.126,-0.044,49.980],[1.030,0,31.945],
]);
const northPorch = roofed(rect(-10.14,5.63,-7.62,7.27),[
  [0.006,-1.858,18.585],[0.012,0.486,3.126],
]);

// Kerkzaal en Silo zijn verbonden en delen één BAG-pandomtrek.
const link = roofed([ [2.16,-1.46],[5.50,-1.46],[5.48,1.98],[2.13,1.98] ],
  [[0.021,-0.009,3.429]]);
const communityHall = roofed([[5.28,-6.88],[17.86,-6.88],[17.86,7.67],[17.94,12.78],[5.25,12.78]],
  [[0.564,0.002,1.204],[-0.561,-0.001,14.212]]);
const communityExtension = roofed([[11.98,7.75],[17.86,7.48],[21.29,8.08],[21.13,14.01],[12.08,14.05]],
  [[-0.014,0.002,7.162],[-0.005,-2.865,44.082],[0.008,0.631,1.744]]);

const towerFoot = [[-21.74,-2.82],[-17.04,-2.82],[-17.04,2.04],[-21.74,2.04]];
const towerHead = [[-21.66,-2.73],[-17.20,-2.73],[-17.20,1.98],[-21.66,1.98]];
const tower = hull([...ring3(towerFoot,base),...ring3(towerHead,relative(15.51))]);

function towerRing(nap, expansion) {
  const ratio = (relative(nap)-base)/(relative(15.51)-base);
  const corners = [[-1,-1],[1,-1],[1,1],[-1,1]];
  return towerFoot.map((point,i) => point.map((value,axis) =>
    value+(towerHead[i][axis]-value)*ratio+expansion*corners[i][axis]));
}

const bandCourses = [7.28,11.00,15.51].map(nap =>
  hull([...ring3(towerRing(nap-0.43,-0.04),relative(nap-0.43)),
    ...ring3(towerRing(nap,0.16),relative(nap)),...ring3(towerRing(nap+0.12,0.16),relative(nap+0.12))]));

const towerCentre = [-19.71,-0.37];
const spireFoot = circle(towerCentre,1.72,8,Math.PI/8);
const octagonalFlare = circle(towerCentre,1.41,8,Math.PI/8);
const spireApron = hull([...ring3(spireFoot,relative(15.53)),...ring3(octagonalFlare,relative(16.45))]);
const spireNeedle = hull([...ring3(octagonalFlare,relative(16.39)),[...towerCentre,relative(25.47)]]);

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

function clock(point,normal) {
  const inner = circle([0,13.37],0.64,16);
  const front = circle([0,13.50],0.49,16);
  return hull([...facePoints(point,normal,inner,-0.14),...facePoints(point,normal,front,0.11)]);
}

function pier(point,normal,width,head,reach) {
  const r=width/2;
  const foot=base+groundNap;
  const face=[[-r,foot],[r,foot],[r,head],[-r,head]];
  const front=[[-r,foot],[r,foot],[r,head-1.42*reach],[-r,head-1.42*reach]];
  return hull([...facePoints(point,normal,face,-0.22),...facePoints(point,normal,front,reach)]);
}

const piers = [];
for (const x of [-18.04,-14.53,-10.80,-7.09,-3.22,0.97]) {
  piers.push(pier([x,-6.93],[0,-1],0.91,7.07,0.13));
  if (x !== -10.80) piers.push(pier([x,5.83],[0,1],0.91,7.24,0.12));
}

const recesses = [
  niche([-21.74,-0.41],[-1,0],1.39,0.31,2.89,0.56,0.50),
  niche([-21.72,-0.40],[-1,0],1.82,3.06,5.88,0.79,0.19,1.42),
  niche([-8.86,7.27],[0,1],1.21,0.56,3.61,0.57,0.31,1.42),
  niche([2.35,3.95],[1,0],1.40,2.05,6.53,0.90,0.38,1.70),
  niche([2.37,-3.91],[1,0],1.42,2.21,6.52,0.91,0.38,1.70),
];
for (const x of [-16.30,-12.59,-8.94,-5.17,-1.08]) {
  recesses.push(niche([x,-6.93],[0,-1],1.48,1.90,6.71,0.91,0.42,1.58));
  if (x !== -8.94) recesses.push(niche([x,5.83],[0,1],1.45,2.00,6.67,0.82,0.40,1.60));
}
const clocks = [];
for (const [at,normal,clockOffset,louverOffset] of [
  [[-21.67,-0.39],[-1,0],-1.10,0.36], [[-17.19,-0.39],[1,0],0,0],
  [[-19.43,-2.74],[0,-1],0,0], [[-19.42,1.99],[0,1],1.10,-0.36],
]) {
  const [nx,ny] = normal;
  const offset = w => [at[0]-w*ny,at[1]+w*nx];
  recesses.push(niche(offset(louverOffset),normal,1.04,12.30,14.60,0.56,0.36));
  if (clockOffset) clocks.push(clock(offset(clockOffset),normal));
  if (nx === -1) {
    for (const w of [-1.25,0,1.25]) {
      recesses.push(niche(offset(w),normal,0.92,6.21,8.70,0.47,0.23));
      recesses.push(niche(offset(w),normal,0.91,8.98,10.64,0.43,0.23));
    }
  }
  if (ny !== 0) {
    for (const w of [-1.18,0,1.18]) {
      recesses.push(niche(offset(w),normal,0.92,9.44,10.64,0.41,0.23));
    }
  }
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

const church = weldExportSolid(union([nave,northPorch,link,communityHall,communityExtension,tower,
  ...bandCourses,spireApron,spireNeedle,...clocks,...piers]).subtract(union(recesses)).simplify(0.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported));
const sections=church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(s => s.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Johan de Doper (Polsbroek)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-22.71,-3.47],[-23.09,0.36],[-22.48,3.13],[-20.94,6.56],[-16.87,7.02],
    [-12.01,7.05],[-8.75,8.30],[-5.58,7.10],[-0.95,7.10],[3.57,6.24],[4.14,10.64],
    [5.26,14.09],[10.61,14.19],[14.78,15.40],[18.80,15.01],[22.20,14.76],
    [22.57,11.17],[22.30,7.44],[19.15,5.16],[19.22,-0.35],[19.16,-5.12],
    [17.12,-8.19],[12.25,-8.17],[6.36,-8.22],[3.90,-6.36],[0.13,-8.35],
    [-4.78,-8.26],[-9.56,-8.30],[-14.64,-8.28],[-19.42,-8.04]],
  replacesBuildings:['NL.IMBAG.Pand.0331100000258270'],
  description:'Hervormde zaalkerk met mansardedak en een half ingebouwde middeleeuwse westtoren, met het aangebouwde verenigingsgebouw Silo.',
  realWorld:{address:'Dorp 24A, Polsbroek',monument:32159,towerMonument:32158,
    construction:'Toren omstreeks 1300, verhoogd in de 15e eeuw. Kerkzaal uit 1834.',
    bagFootprintM2:583.30,groundNapM:groundNap,naveRidgeNapM:13.78,highestAHNNapM:25.104,spireTopNapM:25.47},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/32159',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/32158',
    'https://rhcrijnstreek.nl/bronnen/lokale-historie/lopik/polsbroek/nederlands-hervormde-kerk/',
    'https://www.hervormdpolsbroekenvlist.nl/de-gemeente/gebouwen',
    'https://commons.wikimedia.org/wiki/Category:Johannes_de_Doperkerk_(Polsbroek)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0331100000258270',
    'https://www.ahn.nl/ahn-viewer'],
}});
