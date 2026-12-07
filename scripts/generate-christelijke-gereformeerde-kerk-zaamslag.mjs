import { Manifold, circle, downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'christelijke-gereformeerde-kerk-zaamslag';
const origin = [52215, 370151];
const angle = -4.34 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.94;
const base = Math.fround(-.72);
const relative = nap => nap - groundNap;

function roofed(outline, planes, floor=base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n], -relative(c)/n);
  }, prism(outline, floor, relative(25)));
}

const hallRoof = [[.0011,.918,14.61],[.0011,-.923,11.27]];
const nave = roofed([[-12.84,-7.83],[10.76,-7.84],[10.82,-3.69],
  [11.26,-3.69],[11.27,-3.12],[10.83,-3.12],[10.87,-.81],[11.37,-.81],
  [11.38,-.24],[10.89,-.22],[10.99,3.54],[-12.84,3.49]], hallRoof);
const westGable = roofed(rect(-12.93,-7.84,-12.49,3.50), hallRoof);
const eastGable = roofed(rect(10.49,-7.84,10.93,3.54), hallRoof);
const northWing = roofed([[5.24,5.40],[6.57,5.40],[6.57,3.36],[10.99,3.37],
  [11.19,15.56],[5.24,15.56]], [[.86,-.011,.547],[-.846,.011,14.306],[0,0,7.49]]);
const northWingPassage = roofed([[6.50,3.38],[11.05,3.38],[11.10,5.60],[6.50,5.60]],
  [[.007,.003,4.474]]);
const backHall = roofed([[10.78,-1.45],[22.06,-1.54],[22.21,5.70],
  [10.94,5.82]], [[0,.008,4.983]]);
const backWing = roofed([[10.97,5.34],[22.20,5.34],[22.37,15.28],[11.14,15.56]],
  [[.842,-.011,-3.767],[-.866,.027,24.101],[0,.005,7.421]]);

// De kleine dakkapellen zijn als eigen kappen aanwezig. Roeden en goten zijn weggelaten.
const northDormer = roofed(rect(-2.87,.42,-1.75,2.52),
  [[.85,-.71,14.67],[-.85,-.71,10.743]],relative(8.7));
const southDormer = roofed(rect(-2.86,-5.56,-1.70,-3.62),
  [[.83,.68,17.13],[-.83,.68,13.345]],relative(8.35));

function facePoints([x,y],[nx,ny],profile,d) {
  return profile.map(([w,nap]) => [x - w*ny + d*nx, y + w*nx + d*ny, relative(nap)]);
}

function cut(point,normal,profile,depth,top) {
  const inner = profile.map(([w,h]) => [w,top(h) ? h-depth*2.00 : h]);
  const outer = profile.map(([w,h]) => [w,top(h) ? h+.75 : h]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,profile,0),
    ...facePoints(point,normal,outer,.46)]);
}

function arch(point,normal,width,sill,head,rise,depth) {
  const r = width/2;
  const profile = [[-r,sill],[r,sill]];
  for (let i=0;i<=8;i++) {
    const t=Math.PI*i/8;
    profile.push([r*Math.cos(t),head-rise+rise*Math.sin(t)]);
  }
  return cut(point,normal,profile,depth,h => h > sill + .1);
}

function oculus(point,normal,z,radius,depth) {
  return cut(point,normal,circle([0,z],radius,16),depth,h => h > z-.001);
}

function pilaster(point,normal,width,head,depth) {
  const foot = base+groundNap;
  const face = rect(-width/2,foot,width/2,head);
  const lip = rect(-width/2,foot,width/2,head-depth*1.2);
  return hull([...facePoints(point,normal,face,-.13),...facePoints(point,normal,lip,depth)]);
}

const entranceCanopy = hull([
  ...facePoints([-12.9,-1.88],[-1,0],rect(-1.22,3.54,1.22,4.53),-.20),
  ...facePoints([-12.9,-1.88],[-1,0],rect(-1.22,4.51,1.22,4.72),.68),
]);
const piers = [pilaster([-12.93,-3.61],[-1,0],.37,10.43,.17),
  pilaster([-12.93,-.33],[-1,0],.36,10.44,.17),
  pilaster([-12.93,-7.58],[-1,0],.48,7.58,.19),
  pilaster([-12.93,3.21],[-1,0],.48,7.81,.20)];
for (const x of [-9.09,-5.47,-1.87,1.71,5.31,8.95]) {
  piers.push(pilaster([x,-7.832],[0,-1],.36,7.35,.14),
    pilaster([x,3.5],[0,1],.39,7.62,.17));
}
const cuts = [
  arch([-12.93,-1.87],[-1,0],1.53,5.57,9.21,.74,.38),
  arch([-12.93,-1.87],[-1,0],1.72,2.02,3.12,.13,.36),
  arch([-12.93,-1.87],[-1,0],1.18,4.49,5.04,.08,.23),
  arch([-12.93,-4.95],[-1,0],1.87,2.57,4.55,.14,.31),
  oculus([-12.93,-1.87],[-1,0],10.45,.49,.28),
  oculus([-12.93,-5.36],[-1,0],7.05,.53,.27),
  oculus([-12.93,1.56],[-1,0],7.02,.52,.27),
  oculus([10.94,-1.87],[1,0],10.08,.46,.25),
  arch([10.94,-1.87],[1,0],1.40,5.28,8.86,.69,.32),
  arch([-10.70,3.50],[0,1],.70,3.16,4.52,.38,.28),
  arch([-9.66,3.50],[0,1],.70,3.16,4.52,.38,.28),
];
for (const x of [-7.34,-3.71,-.09,3.52,7.16]) {
  cuts.push(arch([x,-7.825],[0,-1],1.43,3.31,6.85,.69,.43),
    arch([x,3.49],[0,1],1.47,3.31,6.95,.71,.43));
}
for (const x of [13.05,15.46,17.84,20.18]) {
  cuts.push(arch([x,-1.50],[0,-1],1.12,2.64,4.42,.09,.30));
}
for (const y of [8.14,11.22,14.02]) {
  cuts.push(arch([5.24,y],[-1,0],1.72,2.78,4.25,.12,.34));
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

const form = union([nave,westGable,eastGable,northWing,northWingPassage,backHall,backWing,
  northDormer,southDormer,entranceCanopy,...piers]).subtract(union(cuts));
const church = weldExportSolid(form.simplify(.002));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:church.decompose().map(part => part.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Christelijke Gereformeerde Kerk (Zaamslag)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-14.56,-9.24],[-14.66,-6.84],[-14.62,-4.35],[-14.63,-1.92],[-14.65,.55],
    [-14.58,2.92],[-13.55,5.12],[-10.76,5.20],[-7.62,5.19],[-4.29,5.16],[-1.28,5.19],[1.30,5.19],
    [3.61,6.02],[3.57,8.68],[3.55,11.90],[3.67,14.72],[5.11,17.05],[8.46,17.15],
    [11.97,17.16],[15.55,16.98],[19.07,16.96],[22.56,16.89],[24.03,14.95],
    [24.00,11.45],[23.97,8.42],[23.87,5.18],[23.83,1.85],[23.71,-1.93],[21.52,-3.16],
    [18.13,-3.26],[14.68,-3.22],[12.33,-4.67],[12.39,-7.45],[10.70,-9.42],[7.33,-9.45],
    [3.68,-9.45],[.21,-9.43],[-3.40,-9.38],[-6.93,-9.37],[-10.55,-9.41]],
  replacesBuildings:['NL.IMBAG.Pand.0715100000037341','NL.IMBAG.Pand.0715100000037342'],
  description:'Neoromaanse zaalkerk onder zadeldak met drie rondvensters in de straatgevel en een aangesloten achtercomplex.',
  realWorld:{address:'Axelsestraat 9, Zaamslag',bagRecordedYear:1884,annexBagRecordedYear:1991,
    monument:'gemeentelijk monument',groundNapM:groundNap,naveRidgeNapM:12.96,highestAHNNapM:12.984},
  sources:['https://www.terneuzen.nl/app/uploads/2026/02/2024-10-30-Kerkenvisie-Terneuzen.pdf#page=89',
    'https://cgkzaamslag.nl/',
    'https://www.rd.nl/artikel/een-nieuw-kerkinterieur-voor-de-christelijke-gereformeerde-kerk-in-zaamslag',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0715100000037341',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0715100000037342',
    'https://www.ahn.nl/ahn-viewer'],
}});
