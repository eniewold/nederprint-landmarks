import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nederlandse-gereformeerde-kerk-axel';
const origin = [51671,365211];
const angle = -14.55 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 3.90;
const base = -2.75;
const relative = nap => nap - groundNap;
function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(32)));
}


const westTransept = roofed([[-14.28,-10.39],[.13,-9.98],[.09,9.51],[-12.66,9.51],
  [-12.66,7.91],[-14.11,7.91]], [[1.016,.004,24.653],[-1.008,-.003,11.88]]);
const westNave = roofed([[-14.11,-6.47],[-8.23,-6.47],[-8.20,6.70],[-14.11,6.73]],
  [[-.027,1.006,17.508],[-.015,-1.002,16.889],[1.031,.005,29.755]]);
const eastTransept = roofed([[-.07,-10.02],[10.86,-9.69],[10.81,9.51],[-.06,9.51]],
  [[.991,.002,10.667],[-.988,-.013,21.031]]);
const nave = roofed([[-3.65,-4.32],[10.84,-4.48],[10.81,-6.09],[16.08,-6.00],
  [16.23,5.55],[10.83,5.57],[-3.65,5.36]],
  [[.012,1.002,16.105],[.007,-.985,15.485]]);
const westAnnex = roofed([[-17.21,-10.47],[-14.08,-10.38],[-13.83,-7.41],[-17.21,-7.41]],
  [[.894,.012,23.931]]);
const eastAnnex = roofed([[10.74,5.23],[14.07,5.37],[14.12,9.51],[10.74,9.51]],
  [[-.007,-.008,10.496]]);

// De gevel aan de Kerkdreef heeft een tuit in het midden en een zijtoren.
const eastGable = roofed([[15.45,-5.91],[16.10,-5.91],[16.24,2.50],[15.48,2.54]],
  [[0,1.00,16.68],[0,-1.03,15.58]]);
const gableTuit = roofed(rect(15.63,-1.56,16.29,.49),
  [[0,.94,18.19],[0,-.96,17.29]]);
const gablePiers = [
  roofed(rect(15.45,-6.08,16.31,-5.13),[[-.77,0,24.30]]),
  roofed(rect(15.53,1.91,16.20,2.79),[[0,0,12.76]]),
];

const rearGableNorth = roofed(rect(-14.35,8.94,.04,9.54),
  [[1.021,0,24.95],[-1.001,0,12.10]]);
const rearGableSouth = roofed([[-14.31,-10.42],[.02,-10.00],[.03,-9.37],[-14.29,-9.80]],
  [[1.026,0,24.69],[-1.009,0,11.95]]);
const rearGableCaps = [
  roofed(rect(-6.87,8.94,-5.82,9.55),[[0,0,18.63]]),
  roofed(rect(-6.88,-10.18,-5.86,-9.48),[[0,0,18.62]]),
];
const chimney = roofed(rect(-3.64,8.69,-2.65,9.68),
  [[0,0,18.81]]);

const towerFoot = [[13.19,2.36],[16.23,2.40],[16.23,5.55],[13.17,5.57]];
const towerHead = [[13.22,2.49],[16.11,2.49],[16.13,5.49],[13.21,5.52]];
const tower = hull([...ring3(towerFoot,base),...ring3(towerHead,relative(20.37))]);
const crown = hull([
  ...ring3(rect(13.25,2.52,16.06,5.45),relative(19.96)),
  ...ring3(rect(13.04,2.28,16.29,5.69),relative(20.36)),
  ...ring3(rect(13.04,2.28,16.29,5.69),relative(20.50)),
]);
const steeple = hull([
  ...ring3(rect(13.17,2.43,16.16,5.55),relative(20.43)),
  [14.70,4.075,relative(23.53)],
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

function pier(point,normal,width,head,reach) {
  const r=width/2;
  const foot=base+groundNap;
  const face=[[-r,foot],[r,foot],[r,head],[-r,head]];
  const front=[[-r,foot],[r,foot],[r,head-1.42*reach],[-r,head-1.42*reach]];
  return hull([...facePoints(point,normal,face,-0.22),...facePoints(point,normal,front,reach)]);
}


function panel(point,normal,width,sill,head,depth) {
  const edge = width / 2;
  return cut(point,normal,[[-edge,sill],[edge,sill],[edge,head],[-edge,head]],depth,i => i>=2);
}

const recessedFeatures = [
  niche([16.18,-.74],[1,0],3.02,4.03,7.86,1.46,.60),
  niche([16.16,-4.83],[1,0],.98,5.0,6.64,.25,.32),
  niche([16.18,1.27],[1,0],.90,4.52,6.32,.26,.33),
  niche([16.21,4.45],[1,0],.90,4.08,6.19,.34,.34),
  panel([16.20,3.37],[1,0],.89,8.67,11.57,.34),
  panel([16.20,4.59],[1,0],.89,8.67,11.57,.34),
  niche([16.17,-2.08],[1,0],1.09,8.39,13.54,.48,.41),
  niche([16.17,-.76],[1,0],1.13,8.39,14.01,.50,.44),
  niche([16.19,.58],[1,0],1.07,8.39,13.56,.48,.41),
  niche([16.27,-1.02],[1,0],.82,15.32,16.87,.42,.29),
  niche([14.92,-6.05],[0,-1],1.34,6.91,10.16,.58,.40),
  niche([12.83,-6.10],[0,-1],1.34,6.88,10.15,.58,.40),
  niche([11.10,-6.05],[0,-1],1.29,6.88,10.12,.54,.39),
  niche([8.89,-9.74],[0,-1],1.27,6.88,10.16,.54,.39),
  niche([6.91,-9.81],[0,-1],1.30,6.89,10.22,.55,.40),
  niche([4.90,-9.87],[0,-1],1.28,6.88,10.25,.54,.39),
  niche([6.20,9.51],[0,1],1.26,7.02,10.24,.53,.38),
  niche([4.10,9.51],[0,1],1.26,7.02,10.24,.53,.38),
];
for (const [x,head] of [[-9.17,11.31],[-7.72,12.06],[-6.34,12.77],[-4.92,12.06],[-3.47,11.34]]) {
  const ySouth = -10.42+(x+14.31)*.029;
  recessedFeatures.push(
    niche([x,ySouth],[.029,-.99958],1.10,6.66,head,.55,.46),
    niche([x,9.54],[0,1],1.10,6.72,head+.05,.55,.43),
  );
}
for (const [at,normal] of [
  [[13.23,4.01],[-1,0]],[ [16.12,4.02],[1,0]],
  [[14.68,2.47],[0,-1]],[ [14.68,5.51],[0,1]],
]) {
  const [nx,ny] = normal;
  for (const w of [-.61,.61]) {
    const opening = [at[0]-w*ny,at[1]+w*nx];
    recessedFeatures.push(niche(opening,normal,.87,13.98,17.64,.44,ny === 1 ? .29 : .47));
  }
}
function medallion(point,normal) {
  return hull([...facePoints(point,normal,circle([0,18.86],.67,20),-.12),
    ...facePoints(point,normal,circle([0,18.97],.42,20),.095)]);
}
const medallions = [
  medallion([13.22,4.02],[-1,0]),medallion([16.11,4.02],[1,0]),
  medallion([14.68,2.49],[0,-1]),medallion([14.68,5.51],[0,1]),
];
const wallPiers = [
  pier([-12.29,9.49],[0,1],.92,10.74,.26),
  pier([-.65,9.50],[0,1],.93,11.91,.32),
  pier([9.97,9.49],[0,1],.92,10.76,.29),
  pier([-13.93,-10.40],[0,-1],.92,11.48,.27),
  pier([-.86,-10.00],[0,-1],.93,11.66,.35),
  pier([10.37,-9.70],[0,-1],.94,11.20,.31),
  pier([15.58,-5.94],[0,-1],.97,11.72,.35),
];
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

const parts = [westTransept,westNave,eastTransept,nave,westAnnex,eastAnnex,eastGable,
  gableTuit,...gablePiers,rearGableNorth,rearGableSouth,...rearGableCaps,chimney,tower,
  crown,steeple,...medallions,...wallPiers];
const church = weldExportSolid(union(parts).subtract(union(recessedFeatures)).simplify(.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported.slice(0,30)));
const sections=church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(section => section.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Nederlandse Gereformeerde Kerk (Axel)',origin,xAxis,groundOffsetMetres:0,
  groundHeight:groundNap,
  groundSamplePoints:[[16.98,-5.88],[17.04,-4.37],[17.06,-2.88],
    [17.02,-1.25],[17.05,.41],[17.06,1.92],[17.01,3.73],[16.99,5.17]],
  replacesBuildings:['NL.IMBAG.Pand.0715100000002620'],
  description:'Gereformeerde kruiskerk van Tjeerd Kuipers met twee dwarsbeuken, asymmetrische tuitgevel en vierkante zijtoren.',
  realWorld:{address:'Kerkdreef 21, Axel',construction:'1899, uitbreiding en nieuwe voorgevel in 1918–1919',
    architect:'Tjeerd Kuipers',monumentStatus:'gemeentelijk monument',bagFootprintM2:569.95,
    streetGroundNapM:groundNap,rearGroundNapM:1.70,naveRidgeNapM:15.95,
    highTranseptRidgeNapM:18.24,highestAHNNapM:23.214,spireTopNapM:23.53},
  sources:['https://www.terneuzen.nl/app/uploads/2026/02/2024-10-30-Kerkenvisie-Terneuzen.pdf#page=98',
    'https://www.gkvaxel.nl/over-ons/geschiedenis-gebouw/',
    'https://www.gkvaxel.nl/activiteiten/fotoalbum/1/het-kerkgebouw.html',
    'https://www.openmonumentendag.nl/monument/nederlands-gereformeerde-kerk-axel/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0715100000002620',
    'https://www.ahn.nl/ahn-viewer'],
}});
