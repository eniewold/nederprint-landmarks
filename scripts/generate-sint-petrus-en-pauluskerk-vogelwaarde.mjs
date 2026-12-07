import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-petrus-en-pauluskerk-vogelwaarde';
const origin = [56274,371750];
const angle = 1.93 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.047;
const base = -.75;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(40)));
}

const mainRoof = [[-.007,.953,15.187],[.011,-.951,15.916]];
const nave = roofed([[-13.55,-4.22],[-10.86,-6.76],[6.06,-6.76],[15.24,-6.76],
  [17.58,-6.74],[17.55,7.99],[5.41,8.0],[2.25,8.0],[-10.91,7.36],
  [-13.48,4.35]],mainRoof);
const choir = roofed([[-16.61,1.72],[-15.90,1.45],[-15.84,-.73],[-18.08,-1.89],
  [-18.04,-4.13],[-15.49,-4.78],[-13.24,-4.47],[-12.87,4.43],[-15.87,4.47],
  [-16.55,3.54]], [
  ...mainRoof,[1.109,-.419,29.961],[.876,.740,26.741],[1.30,0,32.15],
]);
const northWing = roofed([[-16.21,6.83],[-12.04,6.82],[-11.46,11.38],
  [-8.04,11.41],[-3.51,11.39],[1.35,11.38],[1.86,12.02],[4.00,9.33],
  [5.26,9.34],[5.37,7.80],[-1.40,6.22],[-9.57,6.95]], [
  [.009,-1.343,21.264],[-.012,1.466,.841],[1.231,.414,19.313],[-1.367,-.029,9.049],
]);
const northAnnex = roofed([[-16.61,1.72],[-16.22,10.14],[-11.95,10.05],
  [-11.10,6.63],[-12.94,1.29]], [[.002,.003,3.358]]);
const southWing = roofed([[-14.99,-9.00],[-14.32,-10.40],[-11.95,-9.29],[-11.39,-11.01],
  [-10.87,-10.39],[-3.33,-10.35],[1.59,-10.29],[2.83,-10.25],
  [2.83,-6.22],[-12.91,-3.22]], [
  [-.016,1.368,20.399],[.003,-1.467,1.914],[1.077,.651,25.206],[-1.417,-.008,8.927],
]);
const southRear = roofed([[-20.54,-8.04],[-20.40,-5.14],[-18.03,-4.14],[-18.08,-1.89],
  [-15.84,-.73],[-12.82,-2.16],[-13.04,-8.94],[-17.96,-9.10]],[[.005,.001,4.058]]);
const vestries = [
  roofed([[2.51,-10.25],[6.02,-10.26],[6.09,-6.65],[2.51,-6.65]],[[0,.03,3.78]]),
  roofed([[10.54,-11.13],[15.13,-11.15],[15.16,-10.18],[16.07,-9.42],
    [16.14,-7.90],[15.25,-7.42],[15.26,-6.57],[10.61,-6.58]],[[0,0,3.52]]),
  roofed([[2.06,9.42],[5.31,9.38],[5.36,8.01],[6.13,8.00],[6.10,7.85],
    [2.00,7.72]],[[0,0,2.46]]),
];

const streetGable = roofed([[17.08,-6.76],[17.59,-6.74],[17.55,8.40],
  [17.01,8.41]], [[-.007,.965,15.66],[.011,-.964,16.33]]);
const towerFoot = [[15.06,-1.92],[18.75,-1.93],[18.77,-1.30],[19.43,-1.30],
  [19.43,2.47],[18.78,2.47],[18.80,3.24],[15.04,3.24]];
const towerHead = rect(15.06,-1.33,18.79,2.45);
const tower = hull([...ring3(towerFoot,base),...ring3(towerHead,relative(15.01))]);
const belfry = hull([
  ...ring3(rect(15.11,-1.30,18.75,2.41),relative(14.55)),
  ...ring3(rect(15.24,-1.13,18.63,2.23),relative(22.52)),
]);

function frontal(point,normal,width,sill,shoulder,head) {
  const edge = width/2;
  const front = [[-edge,sill],[edge,sill],[edge,shoulder],[0,head],[-edge,shoulder]];
  const back = [[-edge,sill-1.10],[edge,sill-1.10],[edge,shoulder+.31],
    [0,head+.02],[-edge,shoulder+.31]];
  return hull([...facePoints(point,normal,front,.10),...facePoints(point,normal,back,-.73)]);
}
const frontals = [
  frontal([18.63,.54],[1,0],3.40,21.90,22.58,24.49),
  frontal([15.24,.54],[-1,0],3.40,21.90,22.56,24.42),
  frontal([16.93,-1.13],[0,-1],3.41,21.88,22.60,24.47),
  frontal([16.93,2.23],[0,1],3.40,21.88,22.61,24.45),
];

function octagon([x,y],radius) {
  return Array.from({length:8},(_,i) => {
    const phi=(i+.5)*Math.PI/4;
    return [x+radius*Math.cos(phi),y+radius*Math.sin(phi)];
  });
}
const spireCentre = [16.94,.55];
const spireBoot = hull([
  ...ring3(rect(15.27,-1.10,18.59,2.20),relative(22.16)),
  ...ring3(octagon(spireCentre,1.41),relative(24.99)),
]);
const spire = hull([
  ...ring3(octagon(spireCentre,1.44),relative(24.73)),[16.91,.54,relative(33.70)],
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


const piers = [];
function deepPier(point,normal,width,head,reach) {
  return pier(point,normal,width,head,reach*.59)
    .add(pier(point,normal,width+.12,head*.69,reach));
}
for (const [x,y,width,head,reach] of [[-11.05,11.38,.83,6.38,.46],[-7.72,11.39,.69,6.36,.45],
  [-3.15,11.37,.73,6.49,.52],[1.53,11.31,.79,6.43,.57],[5.89,8.01,.71,7.58,.53],
  [10.40,8.00,.64,7.63,.57],[14.87,8.00,.65,7.55,.61],[17.25,7.97,.70,7.67,.62]]) {
  piers.push(deepPier([x,y],[0,1],width,head,reach));
}
for (const [x,y,width,head,reach] of [[-11.36,-10.36,.76,6.35,.57],[-7.57,-10.38,.58,6.51,.49],
  [-2.99,-10.35,.73,6.54,.56],[1.68,-10.31,.81,6.50,.47],[5.84,-6.76,.70,7.53,.61],
  [10.33,-6.76,.63,7.54,.54],[14.79,-6.78,.65,7.58,.60],[17.25,-6.73,.79,7.61,.62]]) {
  piers.push(deepPier([x,y],[0,-1],width,head,reach));
}
piers.push(
  deepPier([18.76,-1.24],[1,0],.67,15.11,.61),
  deepPier([18.77,2.12],[1,0],.65,14.95,.58),
  deepPier([17.57,-5.97],[1,0],.76,8.02,.58),
  deepPier([17.48,7.74],[1,0],.62,8.24,.59),
);

const openings = [
  niche([19.42,.58],[1,0],1.86,.13,4.63,.98,.69,1.54),
  niche([19.35,.55],[1,0],1.53,5.25,11.41,1.06,.78,1.60),
  niche([18.81,.03],[1,0],.62,12.43,14.37,.37,.49,1.45),
  niche([18.81,1.05],[1,0],.62,12.44,14.38,.37,.49,1.45),
  niche([17.62,-4.74],[1,0],1.18,1.72,3.96,.55,.44,1.49),
  niche([17.63,6.16],[1,0],1.17,1.69,3.99,.53,.45,1.51),
  niche([-18.05,-2.99],[-1,0],1.26,5.11,9.85,.79,.53,1.49),
  niche([-16.37,2.55],[-1,0],1.42,5.14,10.36,.97,.72,1.51),
  niche([-16.91,-1.44],[-.46,-.89],1.50,5.16,10.03,.96,.72,1.55),
];
for (const [x,y] of [[-9.60,11.41],[-5.49,11.38],[-.83,11.36],
  [8.14,8.00],[12.72,8.00],[15.99,8.00]]) {
  openings.push(niche([x,y],[0,1],2.20,2.42,6.96,1.06,.55,1.56));
}
for (const [x,y] of [[-9.37,-10.42],[-5.36,-10.37],[-.55,-10.33],
  [8.27,-6.77],[12.67,-6.78],[16.08,-6.72]]) {
  openings.push(niche([x,y],[0,-1],2.15,2.39,7.06,1.08,.54,1.59));
}
for (const [point,normal] of [[[18.69,.55],[1,0]],[[15.18,.55],[-1,0]],
  [[16.93,-1.19],[0,-1]],[[16.93,2.30],[0,1]]]) {
  const [nx,ny]=normal;
  for (const shift of [-.54,.54]) {
    const pos = [point[0]-ny*shift,point[1]+nx*shift];
    openings.push(niche(pos,normal,.71,17.68,21.44,.81,.51,1.53));
  }
}

const clocks = [[ [18.72,.54],[1,0]],[[16.93,-1.22],[0,-1]]].map(([point,normal]) =>
  hull([...facePoints(point,normal,circle([0,22.74],.66,18),-.16),
    ...facePoints(point,normal,circle([0,22.87],.47,18),.09)]),
);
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

const solid = union([nave,choir,northWing,northAnnex,southWing,southRear,streetGable,tower,
  belfry,spireBoot,spire,...vestries,...frontals,...piers,...clocks]).subtract(union(openings));
const church = weldExportSolid(solid.simplify(.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported.slice(0,30)));
const sections = church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(section => section.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Sint Petrus en Pauluskerk (Vogelwaarde)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-22.01,-8.67],[-22.18,-6.39],[-21.74,-4.00],[-19.47,-3.15],
    [-19.09,.12],[-17.97,2.89],[-17.96,5.66],[-17.80,8.79],[-16.77,11.47],
    [-13.89,11.60],[-11.34,13.33],[-8.23,13.10],[-5.76,12.91],[-3.18,13.24],
    [-.81,12.94],[1.82,13.46],[4.38,11.90],[6.97,9.48],[9.31,9.50],
    [11.00,9.74],[13.17,9.50],[15.01,9.91],[17.59,9.95],[19.03,8.28],
    [19.11,5.74],[20.41,3.54],[20.83,1.27],[20.84,-1.32],[19.14,-3.49],
    [19.20,-6.14],[19.43,-8.54],[17.28,-10.79],[15.81,-12.47],
    [12.41,-12.46],[9.14,-11.53],[8.55,-8.21],[6.97,-11.37],[4.23,-11.57],
    [1.71,-11.83],[-.61,-11.76],[-3.07,-12.08],[-5.27,-11.75],
    [-7.58,-12.06],[-9.89,-11.76],[-11.53,-12.45],[-14.47,-11.85],[-17.86,-10.60]],
  replacesBuildings:['NL.IMBAG.Pand.0677100000596740'],
  description:'Neogotische pseudobasiliek van P. Soffers met een driezijdig koor, half ingebouwde geveltoren en naaldspits.',
  realWorld:{address:'Kerkstraat 15, Vogelwaarde',construction:'1875–1876, verlengd in 1926',
    architect:'P. Soffers, uitbreiding door J.Th.J. Cuypers',bagRecordedYear:1877,
    bagFootprintM2:695.20,groundNapM:groundNap,naveRidgeNapM:15.58,
    highestAHNNapM:24.272,estimatedSpireTopNapM:33.70},
  sources:['https://www.dbnl.org/tekst/sten009monu09_01/sten009monu09_01_0103.php',
    'https://www.hmsdz.nl/post/parochiekernen',
    'https://commons.wikimedia.org/wiki/File:Vogelwaarde_-_HH_Petrus_en_Pauluskerk_1.jpg',
    'https://www.nederland-in-beeld.nl/Zeeland/Vogelwaarde/Kerkstraat.html',
    'https://fietsknooppunten.blogspot.com/2017/03/coesendonkroute.html',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0677100000596740',
    'https://www.ahn.nl/ahn-viewer'],
}});
