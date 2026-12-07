import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-heribertkerk-odijk';
const origin = [144515,451220];
const angle = 18.21 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 3.751;
const base = -0.75;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(29)));
}

// Het huidige kerkschip is het behouden laatgotische koor.
const nave = roofed([[-24.24,-5.23],[-10.31,-5.23],[-5.83,-4.23],[-5.83,0.83],
  [-9.92,2.38],[-24.24,2.38]],[
  [0.003,-1.203,13.270],[-0.004,1.223,16.990],
  [-1.184,0.449,3.619],[-1.013,-0.797,3.605],
]);
const choirFoot = roofed([[-10.37,-5.22],[-6.33,-5.22],[-6.34,-4.53],[-5.75,-4.43],
  [-4.78,-1.46],[-6.42,1.88],[-6.41,2.38],[-9.96,2.38]],[
  [-1.184,0.449,3.619],[-1.013,-0.797,3.605],[0,0,9.85],
]);
const westPilaster = roofed(rect(-24.44,-2.62,-23.79,-0.48),[
  [0,1.20,17.33],[0,-1.20,13.62],[0,0,15.46],
]);
const edgePilasters = [
  roofed(rect(-24.35,-5.30,-23.80,-4.38),[[0,1.223,17.05]]),
  roofed(rect(-24.35,1.44,-23.80,2.43),[[0,-1.203,13.26]]),
];

// Overdekte lantaarn op de westgevel met verdiept uitgevoerde galmgaten.
const belfryCentre = [-23.26,-1.54];
const belfryFoot = rect(-24.31,-2.52,-22.21,-0.56);
const belfry = prism(belfryFoot,relative(12.57),relative(17.48));
const spireFoot = rect(-24.27,-2.48,-22.25,-0.60);
const spireBent = circle(belfryCentre,0.57,8,Math.PI/8);
const spireShoulder = hull([...ring3(spireFoot,relative(17.33)),...ring3(spireBent,relative(18.47))]);
const spireNeedle = hull([...ring3(spireBent,relative(18.43)),[...belfryCentre,relative(20.45)]]);

const vestry = roofed([[-6.43,1.89],[-6.34,-4.53],[-5.77,-4.53],[-5.74,-11.08],
  [-3.54,-11.02],[-3.49,-11.88],[-0.43,-11.79],[-0.42,-11.02],[1.65,-11.07],
  [1.83,0.74],[-1.35,1.89]],[
  [-0.927,0.004,8.731],[-0.012,-0.909,8.536],[0.915,0.006,12.139],[0.004,0.868,16.67],
  [0.005,0.022,9.786],
]);
const vestryRoofWest = roofed([[-5.83,-4.38],[-1.88,-4.31],[-1.83,-0.63],
  [-5.19,-0.66],[-5.83,-1.44]],
  [[-0.013,0.942,11.211],[-0.012,-0.909,8.536],[0,0,9.74]]);

// De lage verbinding en de afzonderlijke kappen van activiteitencentrum de Meenthoek.
const connection = roofed([[-1.35,0.57],[1.62,0.56],[5.89,1.72],[6.42,-0.47],
  [16.17,1.87],[14.84,5.60],[16.58,6.02],[15.23,7.90],[4.02,8.01],[-1.35,6.03]],
  [[0.010,0.009,6.420]]);
const communityLowRoof = roofed([[4.43,2.03],[6.57,-0.15],[15.88,2.06],
  [14.74,5.73],[16.57,6.08],[15.83,8.52],[7.13,8.28],[5.02,5.15]],
  [[-0.083,0.361,6.275],[0.398,0.095,4.669],[-0.389,-0.094,14.222], [0,0,8.49]]);
const communityHall = roofed([[3.91,7.23],[7.89,6.44],[16.58,6.02],[16.89,6.54],[14.19,17.77],
  [13.68,18.08],[2.44,15.38],[2.13,14.87]],[
  [0.092,-0.383,12.58],[0.398,0.095,4.669],[-0.389,-0.094,14.222],
  [-0.083,0.361,6.275],[0,0,8.65],
]);
const communityLantern = roofed([[6.50,9.79],[7.42,7.48],[12.44,8.86],[12.68,9.16],
  [11.53,13.46],[11.18,13.45]],[
  [-0.066,0.282,7.754],[0.073,-0.225,11.684],[-0.528,-0.141,17.293],
  [0.397,0.095,6.38],[0,0,10.07],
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

const clock = hull([
  ...facePoints([-24.44,-1.54],[-1,0],[[-0.55,13.55],[0.55,13.55],[0.55,14.73],[-0.55,14.73]],-0.11),
  ...facePoints([-24.44,-1.54],[-1,0],[[-0.47,13.88],[0.47,13.88],[0.47,14.63],[-0.47,14.63]],0.10),
]);

const piers = [];
for (const x of [-18.69,-13.93,-10.51]) {
  piers.push(pier([x,2.37],[0,1],0.92,10.56,0.27));
  piers.push(pier([x,-5.22],[0,-1],0.92,10.63,0.26));
}

const recesses = [
  niche([-24.44,-1.55],[-1,0],1.51,3.83,6.28,0.70,0.50),
  niche([-24.44,-1.55],[-1,0],0.97,6.73,7.66,0.46,0.23),
  cut([-24.44,-1.55],[-1,0],circle([0,9.30],0.51,12),0.25,i => i<=6),
  cut([-24.44,-1.55],[-1,0],circle([0,11.44],0.46,12),0.23,i => i<=6),
  niche([-24.31,-1.54],[-1,0],1.02,15.62,17.16,0.48,0.27,1.35),
  niche([-22.21,-1.54],[1,0],1.02,15.66,17.15,0.47,0.27,1.35),
  niche([-23.25,-2.52],[0,-1],1.06,15.58,17.15,0.46,0.27,1.35),
  niche([-23.25,-0.56],[0,1],1.06,15.60,17.14,0.46,0.27,1.35),
  niche([1.66,-8.77],[1,0],1.01,4.51,6.45,0.39,0.30),
  niche([1.73,-5.88],[1,0],1.05,4.51,6.48,0.39,0.30),
  niche([1.77,-2.95],[1,0],1.05,4.51,6.47,0.39,0.30),
  niche([-1.96,-11.84],[0,-1],1.12,3.87,6.15,0.39,0.32),
];
for (const x of [-20.72,-16.24,-12.24]) {
  recesses.push(niche([x,2.38],[0,1],1.36,5.97,10.10,0.73,0.39,1.39));
  recesses.push(niche([x,-5.23],[0,-1],1.36,5.92,10.00,0.76,0.40,1.48));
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

const church = weldExportSolid(union([nave,choirFoot,westPilaster,...edgePilasters,belfry,spireShoulder,
  spireNeedle,clock,vestry,vestryRoofWest,connection,communityLowRoof,communityHall,communityLantern,...piers])
  .subtract(union(recesses)).simplify(0.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported));
const sections=church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(s => s.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Sint Heribertkerk (Odijk)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-25.51,-5.83],[-25.7,-2.13],[-25.59,2.76],[-23.05,3.71],[-19.27,3.86],
    [-15.49,3.77],[-11.36,3.93],[-7.58,3.46],[-4.46,3.28],[-2.65,5.43],[0.1,7.24],
    [1.12,12.11],[0.90,15.25],[3.86,16.96],[8.46,18.31],[12.72,19.03],[15.56,18.22],
    [17.30,11.82],[18.00,7.43],[17.31,1.45],[13.17,-0.24],[8.87,-1.58],[3.77,-0.89],
    [2.91,-4.23],[3.18,-8.93],[2.32,-12.42],[-2.85,-13.18],[-6.42,-12.07],
    [-7.32,-7.04],[-11.57,-6.79],[-16.29,-6.81],[-20.82,-6.78]],
  replacesBuildings:['NL.IMBAG.Pand.0312100000004262'],
  description:'Het Witte Kerkje met laatgotisch koor, een westgevel met dakruiter en de aangebouwde consistorie en Meenthoek.',
  realWorld:{address:'Zeisterweg 34, Odijk',monument:11290,
    construction:'Koor uit 1548, westgevel en dakruiter omstreeks 1820',bagRegistrationYear:1750,
    bagFootprintM2:463.77,groundNapM:groundNap,naveRidgeNapM:15.13,highestAHNNapM:18.00,spireTopNapM:20.45},
  sources:['https://www.monumenten.nl/monument/11290',
    'https://www.dbnl.org/tekst/sten009monu01_01/sten009monu01_01_0062.php',
    'https://www.bunnik.nl/fileadmin/bestanden/Projecten/Kerkenvisie/Presentatie_Programma_kerken_naar_de_toekomst__08-05-2025_.pdf#page=9',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Odijk)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0312100000004262',
    'https://www.ahn.nl/ahn-viewer'],
}});
