import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hh-petrus-en-pauluskerk-aarlanderveen';
const origin = [109552,462501];
const angle = 40.70 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.924;
const base = Math.fround(-.90);
const relative = nap => nap - groundNap;
const ring = (outline,nap) => ring3(outline,relative(nap));

function roofed(outline, planes, floor=base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n], -relative(c)/n);
  }, prism(outline, floor, relative(58)));
}

const naveRoof = [[-.003,1.389,13.913],[.007,-1.392,21.033]];
const nave = roofed([[-10.15,-3.15],[22.75,-3.05],[23.36,-.16],
  [23.38,5.50],[22.51,8.16],[-10.20,8.20]],naveRoof);
const choir = roofed([[-12.28,.03],[-11.67,.38],[-9.87,-1.50],[-10.16,-2.16],
  [-9.42,-2.47],[-9.17,-1.81],[-7.55,-1.81],[-7.61,7.23],[-11.75,7.07],
  [-12.71,3.87],[-11.97,1.06],[-12.61,.74]],
  [...naveRoof,[1.096,-.792,28.084],[1.041,.856,23.432],[1.378,.006,28.386]]);
const transept = [
  roofed([[-2.90,-6.42],[3.96,-6.22],[3.97,-6.63],[4.75,-6.69],[4.73,-3.03],[-2.90,-2.77]],
    [[1.274,-.003,12.865],[-1.272,-.013,15.752]]),
  roofed([[-2.88,7.15],[4.84,7.14],[4.70,11.61],[3.95,11.61],[3.92,11.21],
    [1.73,11.20],[1.81,10.96],[-2.85,10.93]],[[1.275,.008,12.877],[-1.281,-.006,15.78]]),
];
const chapels = [
  roofed([[-6.67,-6.87],[-2.55,-6.87],[-2.46,-1.77],[-6.68,-1.77]],
    [[.029,1.188,14.307],[.033,-1.20,4.44],[1.127,.003,14.338]]),
  roofed([[-7.18,7.02],[-2.46,6.65],[-2.41,11.76],[-6.54,11.77]],
    [[-.014,1.13,-1.28],[.030,-1.215,20.66],[1.141,-.008,14.515]]),
];

const southAisle = roofed([[4.64,-5.18],[22.72,-5.12],[22.73,-2.04],[4.63,-2.02]],
  [[-.002,.076,6.865]]);
const northAisle = roofed([[4.53,7.63],[22.57,7.62],[22.55,10.35],[4.53,10.35]],
  [[-.001,-.085,7.33]]);
const annex = roofed([[-26.27,7.16],[-25.63,7.16],[-25.63,4.02],[-12.69,3.88],
  [-11.94,3.61],[-8.26,4.10],[1.99,10.96],[2.12,13.53],[-26.27,13.53]],
  [[-.002,-.002,2.882]]);
const connectingHall = [
  roofed([[-6.46,-10.50],[-4.09,-10.45],[-4.07,-6.49],[-6.66,-6.49]],
    [[.016,.009,2.339]]),
  roofed([[-4.22,-14.83],[1.91,-14.83],[1.69,-6.22],[-4.22,-6.06]],
    [[-.009,.005,3.896]]),
  roofed([[-9.66,6.67],[-6.95,6.67],[-6.95,9.12],[-9.67,9.13]],[[.005,-.082,5.141]]),
];
const rectory = roofed([[-14.05,-10.43],[-13.86,-23.84],[1.96,-23.74],[1.93,-14.81],
  [-4.02,-14.70],[-4.03,-10.32]],[
  [-.002,.638,22.741],[.62,.006,16.465],[0,-.647,.909],[-.537,-.073,5.002],
]);
const rectoryGable = roofed([[-7.40,-21.0],[1.94,-21.0],[1.92,-14.68],[-6.15,-14.63]],
  [[.011,-.652,-2.189],[-.002,.638,22.741]]);
const chimney = roofed(rect(-3.19,-18.68,-2.22,-17.67),[[0,0,11.52]],relative(8.13));

const towerBase = [[22.27,-.28],[25.16,-.14],[27.45,-.11],[27.47,-.40],
  [28.37,-.40],[28.37,.80],[28.15,.80],[28.14,1.53],[27.75,1.54],
  [27.70,4.10],[28.05,4.09],[28.04,4.85],[28.34,4.85],[28.34,5.84],
  [27.14,5.85],[27.13,5.53],[23.44,5.53],[22.22,5.63]];
const towerLower = roofed(towerBase,[[0,0,11.54]]);
const cx=25.145, cy=2.77;
const towerFoot = rect(22.27,-.09,27.75,5.53);
const masonry = rect(22.32,-.02,27.72,5.48);
const towerTop = rect(22.20,-.13,27.84,5.61);
const towerEdge = rect(22.04,-.29,28.00,5.78);
const tower = hull([...ring(towerFoot,groundNap+base),...ring(masonry,26.35)]);
const towerCornice = hull([...ring(masonry,26.07),...ring(towerTop,26.64),...ring(towerEdge,26.93)]);
const spireBoot= hull([...ring(towerEdge,26.93),...ring(circle([cx,cy],2.96,8,Math.PI/8),29.72)]);
const spire = hull([...ring(circle([cx,cy],2.96,8,Math.PI/8),29.72),[cx,cy,relative(50.25)]]);

function facePoints([x,y],[nx,ny],profile,d) {
  return profile.map(([w,nap]) => [x - w*ny + d*nx, y + w*nx + d*ny, relative(nap)]);
}

function cut(point,normal,profile,depth,top) {
  const inner=profile.map(([w,h]) => [w,top(h) ? h-depth*1.98 : h]);
  const outer=profile.map(([w,h]) => [w,top(h) ? h+.75 : h]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,profile,0),
    ...facePoints(point,normal,outer,.49)]);
}
function arch(point,normal,width,sill,head,rise,depth,power=1) {
  const r=width/2;
  const profile=[[-r,sill],[r,sill]];
  for(let i=0;i<=8;i++) {
    const a=Math.PI*i/8;
    profile.push([r*Math.cos(a),head-rise+rise*Math.sin(a)**power]);
  }
  return cut(point,normal,profile,depth,h => h > sill+.05);
}
function roundWindow(point,normal,nap,radius,depth) {
  return cut(point,normal,circle([0,nap],radius,18),depth,h => h>=nap);
}
function pier(point,normal,width,head,depth) {
  const foot=groundNap+base, r=width/2;
  return hull([...facePoints(point,normal,rect(-r,foot,r,head),-.16),
    ...facePoints(point,normal,rect(-r,foot,r,head-1.55*depth),depth)]);
}
function gablelet(point,normal,width,foot,head,reach) {
  const r=width/2;
  return hull([...facePoints(point,normal,[[-r,foot],[r,foot],[0,head]],-.67),
    ...facePoints(point,normal,[[-r,foot+reach*1.45],[r,foot+reach*1.45],[0,head-.35]],reach)]);
}

const entryTurretPoints = [[22.59,-2.71],[23.23,-2.72],[24.43,-3.07],
  [25.87,-1.46],[25.16,-.13],[22.54,-.12]];
const sideTurretPoints = [[22.53,5.30],[24.83,5.30],[24.86,6.06],[24.67,6.74],
  [24.38,7.01],[24.0,7.19],[23.08,7.26],[22.53,7.93]];
const portalTurrets = [
  hull([...ring(entryTurretPoints,groundNap+base),...ring(entryTurretPoints,4.83)]),
  hull([...ring(entryTurretPoints,4.80),[23.86,-1.04,relative(9.61)]]),
  hull([...ring(sideTurretPoints,groundNap+base),...ring(sideTurretPoints,4.91)]),
  hull([...ring(sideTurretPoints,4.88),[23.67,6.22,relative(9.89)]]),
];
const frontals=[
  gablelet([27.42,cy],[1,0],1.46,26.87,30.43,.30),
  gablelet([22.62,cy],[-1,0],1.46,26.87,30.38,.29),
  gablelet([cx,5.19],[0,1],1.44,26.87,30.38,.30),
  gablelet([cx,.34],[0,-1],1.43,26.87,30.38,.29),
];

const ridgeCentre=[-1.97,2.64];
const ridgeFoot = circle(ridgeCentre,.68,8,Math.PI/8);
const ridgeTop = circle(ridgeCentre,.56,8,Math.PI/8);
const fleche = [
  roofed(ridgeFoot,[[0,0,18.64]],relative(15.90)),
  hull([...ring(ridgeFoot,18.52),...ring(ridgeTop,19.05)]),
  hull([...ring(ridgeTop,18.97),[-1.97,2.64,relative(21.54)]]),
];

const cuts = [
  arch([27.75,2.79],[1,0],2.57,-.72,3.86,1.19,.67,1.60),
  roundWindow([27.74,2.76],[1,0],8.17,1.18,.53),
  roundWindow([-11.60,2.61],[-1,0],7.28,1.02,.29),
  roundWindow([1.13,-6.31],[0,-1],9.64,.96,.53),
  roundWindow([1.10,11.22],[0,1],9.73,1.03,.54),
];
for (const [point,normal] of [[[27.72,cy],[1,0]],[[22.32,cy],[-1,0]],[[cx,-.02],[0,-1]],[[cx,5.48],[0,1]]]) {
  const [nx,ny]=normal;
  for (const w of [-1.17,0,1.17]) {
    const pos=[point[0]-w*ny,point[1]+w*nx];
    cuts.push(arch(pos,normal,.76,19.08,25.32,.68,.44,1.44));
  }
  for (const w of [-.61,.61]) {
    const pos=[point[0]-w*ny,point[1]+w*nx];
    cuts.push(arch(pos,normal,.79,12.26,17.92,.76,.44,1.52));
    if(nx===0) cuts.push(arch(pos,normal,.72,5.75,9.56,.55,.42,1.48));
  }
}
cuts.push(arch([24.62,-2.82],[.50,-.866],.93,.67,3.51,.59,.36,1.48),
  arch([23.79,7.24],[0,1],.91,.54,3.61,.56,.37,1.46));
for (const x of [-.26,1.06,2.41]) {
  cuts.push(arch([x,-6.30],[0,-1],.81,4.77,7.79,.65,.41,1.55),
    arch([x,11.13],[0,1],.82,4.74,7.78,.65,.41,1.52));
}
for (const [point,normal] of [[[-12.10,2.55],[-1,0]],[[-11.13,.14],[-.64,-.77]],
  [[-12.38,4.97],[-.96,.29]]]) {
  cuts.push(arch(point,normal,1.15,5.24,10.21,.88,.36,1.52));
}

const piers=[];
for(const [x,width] of [[4.83,.70],[8.83,.74],[13.31,.74],[17.84,.77],[22.26,.68]]) {
  piers.push(pier([x,-5.13],[0,-1],width,7.03,.46),pier([x,10.35],[0,1],width,7.05,.44));
  const inside = x>22 ? 21.93 : x+.07;
  for (const s of [-1,1]) {
    const y=s<0?-5.17:10.34;
    piers.push(hull([[inside-.32,y-s*.09,relative(5.77)],[inside+.32,y-s*.09,relative(5.77)],
      [inside-.32,y-s*.09,relative(6.76)],[inside+.32,y-s*.09,relative(6.76)],
      [inside-.27,y-s*2.48,relative(5.78)],[inside+.27,y-s*2.48,relative(5.78)],
      [inside-.27,y-s*2.48,relative(9.05)],[inside+.27,y-s*2.48,relative(9.05)]]));
  }
}
for(const x of [6.65,11.18,15.81,20.06]) {
  for (const w of [-.70,0,.70]) {
    cuts.push(arch([x+w,-5.12],[0,-1],.52,3.01,5.69,.53,.38,1.52),
      arch([x+w,10.35],[0,1],.54,3.14,5.73,.54,.35,1.52),
      arch([x+w,-3.08],[0,-1],.53,7.10,8.89,.50,.35,1.54),
      arch([x+w,8.18],[0,1],.53,7.10,8.91,.50,.36,1.53));
  }
}
for(const x of [-10.91,-7.23,-3.45,.38]) {
  cuts.push(arch([x,-23.78],[0,-1],1.27,1.12,3.52,.15,.41),
    arch([x,-23.78],[0,-1],1.24,4.79,7.14,.15,.41));
}
for(const y of [-21.55,-18.54,-15.86]) {
  cuts.push(arch([1.94,y],[1,0],1.26,1.10,3.67,.20,.43),
    arch([1.94,y],[1,0],1.25,4.72,6.93,.17,.42));
}

const dormers=[];
for(const x of [-7.15,5.95,16.89]) {
  dormers.push(roofed(rect(x-.60,-.81,x+.60,.89),
    [[.89,.69,15.48-.89*x],[-.89,.69,15.48+.89*x]]));
  dormers.push(roofed(rect(x-.60,4.22,x+.60,5.84),
    [[.89,-.64,19.25-.89*x],[-.89,-.64,19.25+.89*x]]));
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
const solid = union([nave,choir,...transept,...chapels,southAisle,northAisle,annex,
  ...connectingHall,rectory,rectoryGable,chimney,towerLower,tower,towerCornice,spireBoot,spire,
  ...portalTurrets,...frontals,...fleche,...piers,...dormers]).subtract(union(cuts));
const church = weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,40)));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:church.decompose().map(part => part.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'HH. Petrus en Pauluskerk (Aarlanderveen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-27.75,7.63],[-27.56,10.56],[-27.55,13.80],[-23.11,14.70],
    [-18.24,14.71],[-13.71,14.71],[-9.39,14.67],[-4.76,14.75],[-.22,14.75],
    [3.47,13.16],[6.62,12.16],[10.78,12.08],[15.33,12.02],[19.79,12.05],
    [23.83,11.66],[24.37,9.18],[27.33,7.88],[29.59,6.96],[29.81,3.62],
    [29.81,.16],[27.84,-2.48],[25.49,-4.26],[22.56,-6.98],[18.12,-6.95],
    [13.71,-6.98],[9.20,-6.96],[5.01,-8.13],[3.03,-10.47],[3.19,-14.11],
    [3.33,-18.63],[3.56,-23.63],[-.87,-25.13],[-5.66,-25.26],[-10.45,-25.17],
    [-14.97,-24.94],[-15.46,-20.71],[-15.37,-15.99],[-15.46,-11.72],
    [-11.08,-9.17],[-7.85,-7.95],[-7.99,-4.55],[-11.03,-3.79],
    [-13.84,-1.58],[-14.47,2.61],[-18.41,2.55],[-22.85,2.58],[-26.44,2.78]],
  replacesBuildings:['NL.IMBAG.Pand.0484100000027469'],
  description:'Neogotische kruisbasiliek van Jos Cuypers met een hoge naaldspits, driezijdig koor en de verbonden pastorie.',
  realWorld:{address:'Noordeinde 26, Aarlanderveen',architect:'Jos Cuypers',construction:'1893–1894, ingewijd 1897',
    bagRecordedYear:1897,monument:'gemeentelijk monument',groundNapM:groundNap,naveRidgeNapM:17.51,
    highestAHNNapM:48.620,estimatedSpireTopNapM:50.25},
  sources:['https://www.rkgroenehart.nl/aarlanderveen/',
    'https://openmonumentendagalphenaandenrijn.nl/wp/wp-content/uploads/2024/08/OMD2024_klein.pdf#page=7',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0008.php',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0484100000027469',
    'https://www.ahn.nl/ahn-viewer'],
}});
