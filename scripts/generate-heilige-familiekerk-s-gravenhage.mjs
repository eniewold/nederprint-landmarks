import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'heilige-familiekerk-s-gravenhage';
const origin = [78260,454393];
const angle = 119.30 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.662;
const base = Math.fround(-.83);
const relative = nap => nap - groundNap;

function roofed(outline, planes, floor=base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n], -relative(c)/n);
  }, prism(outline, floor, relative(40)));
}
const horizontal = (outline,height,floor=base) => prism(outline,floor,relative(height));
const ring = (outline,nap) => ring3(outline,relative(nap));

const naveRoof = [[0,.955,24.688],[0,-.949,26.347]];
const nave = roofed(rect(-16.95,-6.49,36.98,8.13),naveRoof);
const westGable = roofed(rect(36.55,-5.17,37.04,6.95),
  [[0,1.00,24.87],[0,-.98,26.59]]);
const transept = roofed([[-10.50,-12.34],[-5.28,-12.34],[-5.28,-14.80],
  [-1.28,-14.79],[-1.27,-12.32],[3.41,-12.39],[3.29,-9.44],[3.79,-9.30],
  [3.79,11.20],[3.37,11.37],[3.47,14.31],[-1.22,14.24],[-1.22,15.04],
  [-5.26,15.04],[-5.26,14.23],[-10.50,14.22]],[[.978,.002,24.27],[-.978,.002,17.984]]);
const rearTransept = [
  roofed([[-16.72,-9.99],[-16.42,-12.10],[-10.29,-12.09],[-10.18,-5.72],[-16.80,-5.72]],
    [[-.009,-.007,13.89]]),
  roofed([[-16.67,5.90],[-10.20,5.90],[-10.20,14.23],[-16.70,14.22]],
    [[-.007,.013,13.85]]),
];
const sideAisles = [
  roofed([[3.24,-9.46],[4.05,-9.26],[14.07,-9.26],[14.13,-9.31],[26.68,-9.26],
    [27.10,-9.51],[30.40,-9.51],[32.84,-7.10],[32.90,-5.62],[3.24,-5.62]],
    [[.001,.994,19.945]]),
  roofed([[3.29,5.14],[36.91,5.14],[36.95,8.35],[32.43,10.88],[26.74,11.34],
    [26.20,11.06],[14.16,11.22],[3.89,11.16],[3.28,11.38]],
    [[-.002,-1.002,21.825]]),
];
const frontChapels = [
  roofed([[26.91,-9.43],[27.04,-10.35],[28.92,-12.30],[31.65,-12.29],
    [33.57,-10.35],[33.49,-8.84],[33.70,-7.19],[27.13,-7.12]],
    [[.617,1.36,7.40],[-1.041,1.069,55.00],[-1.388,.156,57.39],[1.54,.091,-31.81]]),
  roofed([[27.02,9.24],[33.64,9.25],[33.57,12.23],[31.66,14.13],
    [28.95,14.13],[27.04,12.19]],
    [[-.645,-1.327,47.67],[1.108,-1.083,-8.05],[1.518,-.055,-31.45],[-1.4,-.17,58.4]]),
];

function axialCap(cx,cy,radius,height,finish,n=24) {
  const section = circle([cx,cy],radius,n);
  const nose = [cx+.10,cy,relative(finish)];
  return [horizontal(section,height),hull([...ring(section,height-.07),nose])];
}
const lowerApse = [
  horizontal([[-16.36,-6.08],[-18.12,-6.06],[-19.26,-5.40],[-20.96,-4.41],
    [-22.22,-2.98],[-23.06,-1.18],[-23.38,.77],[-23.06,2.95],[-22.08,4.81],
    [-20.72,6.21],[-19.05,7.17],[-16.36,7.77]],8.54),
  hull([...ring([[-16.36,-6.08],[-18.12,-6.06],[-19.26,-5.40],[-20.96,-4.41],[-22.22,-2.98],
    [-23.06,-1.18],[-23.38,.77],[-23.06,2.95],[-22.08,4.81],[-20.72,6.21],[-19.05,7.17],
    [-16.36,7.77]],8.46),...ring([[-16.36,-4.55],[-18.39,-3.96],[-20.28,-2.18],
    [-21.08,.78],[-20.37,3.83],[-18.46,5.29],[-16.36,5.51]],12.35)]),
];
const upperApseOutline = [[-16.33,-4.55],[-18.39,-3.96],[-20.28,-2.18],[-21.08,.78],
  [-20.37,3.83],[-18.46,5.29],[-16.33,5.51]];
const upperApse = [
  horizontal(upperApseOutline,15.40,relative(11.05)),
  hull([...ring(upperApseOutline,15.32),[-16.31,.86,relative(21.79)]]),
];
const apsidalRooms = [
  roofed([[-16.50,5.71],[-19.05,6.30],[-20.14,7.28],[-20.44,8.68],
    [-19.68,9.37],[-17.16,10.07],[-16.46,9.87]],[[.197,-.970,20.765],[1.04,-.012,27.50]]),
  roofed([[-16.33,-5.36],[-18.83,-5.24],[-19.70,-5.75],[-20.41,-7.17],[-20.20,-8.34],
    [-19.51,-9.20],[-18.28,-9.54],[-16.32,-9.58]],[[.269,-.842,6.855],[.192,.984,19.107]]),
];

const rearBelfry = hull([
  ...ring(rect(-16.89,-.27,-15.86,2.00),23.65),
  ...ring(rect(-16.89,-.14,-15.86,1.94),27.22),
  ...ring(rect(-16.82,.38,-15.94,1.41),28.06),
]);
const stairTurrets = [
  ...axialCap(-9.65,14.69,1.53,17.34,22.09),
  ...axialCap(-9.66,-12.83,1.52,17.20,22.30),
];

const sideBayRoof = [
  [-.0007,1.22,17.70],
  [-.0006,-1.22,19.70],
];
const sideBays = [];
for (const [j,starts] of [[0,[4.49,10.51,22.50]],[1,[10.51,22.52]]]) {
  const ys=j === 0 ? [-10.46,-9.08] : [10.93,12.31];
  for (const x of starts) sideBays.push(roofed(rect(x,ys[0],x+3.60,ys[1]),[sideBayRoof[j]]));
}
for (const [x0,x1,y0,y1] of [[8.74,9.84,-9.45,-9.12],[14.69,15.90,-9.49,-9.11],
  [20.71,21.90,-9.53,-9.08],[8.74,9.89,11.04,11.39],
  [14.71,15.91,10.98,11.40],[20.71,21.92,10.95,11.37]]) {
  sideBays.push(roofed(rect(x0,y0,x1,y1),[[0,0,9.16]]));
}
sideBays.push(
  roofed(rect(-5.27,14.04,-1.24,16.67),[[1.346,-.073,13.375],[-1.403,-.045,4.258],[.073,-2.231,42.544]]),
  roofed(rect(-5.28,-14.80,-1.25,-12.10),[[1.327,.071,11.51],[-1.39,.065,5.05],[.02,1.68,29.24]]),
  roofed(rect(-1.35,-13.70,1.58,-12.07),[[-.012,.078,4.399]]),
);

const presbyteryOutline = [[-35.67,4.80],[-30.36,4.80],[-30.36,5.34],[-26.44,5.34],
  [-26.44,8.62],[-22.30,8.64],[-22.34,19.69],[-35.58,19.98]];
const presbytery = roofed(presbyteryOutline,[
  [1.402,-.006,59.48],[-.121,1.335,-1.302],[.032,-1.381,37.791],
  [-.995,-.005,-13.16],[0,0,13.74],
]);
const presbyteryMiddle = roofed([[-32.66,7.35],[-28.72,6.85],[-22.25,8.63],[-22.30,19.66],
  [-30.41,19.72],[-32.66,17.20]],[
  [-1.471,-.007,-34.231],[-.996,-.005,-13.17],[-.008,.98,.116],[-.021,-.984,27.758],[0,0,11.59],
]);
const connective = [
  roofed([[-22.42,12.25],[-18.25,12.25],[-18.25,15.46],[-22.42,15.46]],[[.047,.005,5.8]]),
  roofed([[-20.47,8.25],[-16.21,8.24],[-16.22,12.44],[-22.36,12.45],[-22.35,8.64]],
    [[.048,.005,5.8]]),
  roofed([[-18.28,12.28],[-9.40,12.25],[-9.36,19.67],[-18.25,19.69]],
    [[-.003,-.997,26.178],[-.019,1.010,-7.476],[1.00,.009,24.662],[-.94,-.057,-.964]]),
  roofed([[-9.56,14.62],[-8.75,14.29],[-8.26,15.36],[-9.36,16.58],[-9.63,16.56]],
    [[.066,.019,7.44]]),
  roofed(rect(-35.67,2.44,-30.37,5.23),[[-.002,.022,5.352]]),
];

const southComplex = [
  roofed([[-35.69,-17.87],[-26.32,-17.93],[-26.34,-11.72],[-35.68,-11.68]],
    [[.001,.568,14.902],[-.001,-.579,-2.148]]),
  roofed([[-26.49,-17.93],[-9.28,-18.10],[-9.30,-14.25],[-10.37,-12.02],
    [-24.43,-12.08],[-24.46,-15.70],[-26.46,-15.69]],[[.004,.134,6.003]]),
  roofed([[-16.45,-12.13],[-9.61,-12.14],[-9.61,-9.14],[-16.45,-9.96]],[[0,0,4.48]]),
];

function facePoints([x,y],[nx,ny],profile,d) {
  return profile.map(([w,nap]) => [x - w*ny + d*nx, y + w*nx + d*ny, relative(nap)]);
}

function cut(point,normal,profile,depth,top) {
  const inner=profile.map(([w,h]) => [w,top(h) ? h-depth*1.98 : h]);
  const outer=profile.map(([w,h]) => [w,top(h) ? h+.75 : h]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,profile,0),
    ...facePoints(point,normal,outer,.49)]);
}
function arch(point,normal,width,sill,head,rise,depth) {
  const r=width/2;
  const profile=[[-r,sill],[r,sill]];
  for(let i=0;i<=8;i++) {
    const a=Math.PI*i/8;
    profile.push([r*Math.cos(a),head-rise+rise*Math.sin(a)]);
  }
  return cut(point,normal,profile,depth,h => h > sill+.05);
}
const cuts = [
  arch([37.04,.87],[1,0],5.05,1.86,7.72,2.22,.71),
  arch([37.04,.87],[1,0],3.02,1.80,5.77,1.05,1.18),
  arch([-16.90,.84],[-1,0],.93,25.89,27.55,.47,.42),
];
for (const y of [-3.02,-1.10,.85,2.81,4.74]) {
  cuts.push(arch([37.04,y],[1,0],1.28,8.65,13.14,.63,.54));
}
for (const y of [-1.17,.85,2.89]) {
  cuts.push(arch([37.04,y],[1,0],1.34,14.48,18.42,.61,.58));
}
cuts.push(cut([37.04,.87],[1,0],[[-5.22,19.80],[5.22,19.80],[0,24.41]],.42,h => h>20));

const towers=[];
for (const cy of [-7.035,8.87]) {
  const tx=35.33, length=4.00, width=4.03;
  const shaft=rect(tx-length/2,cy-width/2,37.315,cy+width/2);
  const shoulder=rect(tx-1.89,cy-1.92,tx+1.89,cy+1.92);
  const drum=rect(tx-1.84,cy-1.84,tx+1.84,cy+1.84);
  const brim=rect(tx-1.97,cy-1.96,tx+1.97,cy+1.96);
  const spireShoulder=rect(tx-1.67,cy-1.66,tx+1.67,cy+1.66);
  towers.push(hull([...ring(shaft,groundNap+base),...ring(shaft,24.37),...ring(shoulder,25.34)]),
    hull([...ring(shoulder,24.84),...ring(drum,28.30)]),
    hull([...ring(drum,27.88),...ring(brim,28.33),...ring(spireShoulder,28.93)]),
    hull([...ring(spireShoulder,28.87),[tx,cy,relative(34.85)]]));
  const outward=Math.sign(cy);
  const faceY=cy+outward*1.88;
  cuts.push(arch([37.315,cy],[1,0],1.20,1.55,4.10,.27,.54),
    arch([37.21,cy],[1,0],2.42,24.91,27.84,1.12,.65),
    arch([tx,faceY],[0,outward],2.14,24.93,27.83,1.08,.67),
    arch([tx-1.88,cy],[-1,0],2.22,24.90,27.74,1.07,.60));
  if (outward>0) cuts.push(arch([37.32,cy],[1,0],1.19,23.41,24.58,.53,.27));
  for (const d of [-1.11,0,1.11]) {
    cuts.push(arch([37.32,cy+d],[1,0],.62,5.47,22.97,.47,.34),
      arch([tx+d,cy+outward*2.00],[0,outward],.56,5.61,23.00,.49,.32));
  }
}

for (const group of [7.03,13.24,19.45,25.63]) {
  for (const delta of [-1.34,0,1.34]) {
    const x=group+delta;
    cuts.push(arch([x,-6.49],[0,-1],.87,14.61,17.83,.47,.39),
      arch([x,8.13],[0,1],.90,14.84,18.22,.49,.37));
  }
}
for (const x of [6.8,12.24,18.32,24.40]) {
  cuts.push(arch([x,-9.28],[0,-1],1.18,5.69,9.38,.60,.48),
    arch([x,11.17],[0,1],1.18,5.62,9.61,.62,.47));
}
for (const [x,y,side] of [[-7.03,-12.33,-1],[-3.29,-14.80,-1],[.22,-12.33,-1],[2.25,-12.33,-1],
  [-6.91,14.23,1],[-3.35,15.04,1],[.10,14.27,1],[2.16,14.28,1]]) {
  cuts.push(arch([x,y],[0,side],1.34,10.63,14.27,.64,.49));
}
for (const [point,normal] of [[[-20.86,.77],[-1,0]],[[-20.41,-1.91],[-.90,-.43]],
  [[-18.92,-3.48],[-.58,-.81]],[[-20.41,3.53],[-.90,.43]],[[-18.85,4.82],[-.57,.82]]]) {
  cuts.push(arch(point,normal,1.03,12.85,15.01,.57,.44));
}
for (const y of [6.87,10.25,13.95,17.55]) {
  cuts.push(arch([-35.60,y],[-1,0],1.67,4.67,7.24,.15,.41),
    arch([-35.61,y],[-1,0],1.55,1.71,3.95,.15,.39));
}
for (const x of [-32.58,-27.72,-24.12]) {
  cuts.push(arch([x,19.70],[0,1],1.55,4.70,7.24,.15,.42));
}

const dormers=[];
for(const x of [5.06,11.32,17.57,23.88,30.15]) {
  dormers.push(roofed(rect(x-.62,-3.64,x+.62,-2.12),
    [[.81,.68,25.86-.81*x],[-.81,.68,25.86+.81*x]],relative(20.20)));
  dormers.push(roofed(rect(x-.62,3.85,x+.62,5.35),
    [[.81,-.67,26.59-.81*x],[-.81,-.67,26.59+.81*x]],relative(20.05)));
}

for (const y of [8.52,12.31,16.01]) {
  dormers.push(roofed(rect(-35.08,y-.80,-33.12,y+.80),
    [[0,.81,12.68-.81*y],[0,-.81,12.68+.81*y],[1.24,0,55.25]],relative(9.58)));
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
const solid = union([nave,westGable,transept,...rearTransept,...sideAisles,...frontChapels,roofed(rect(32.55,-7.26,33.53,-6.36),[[0,.99,19.90]]),
  ...lowerApse,...upperApse,...apsidalRooms,rearBelfry,...stairTurrets,...sideBays,presbytery,
  presbyteryMiddle,...connective,...southComplex,...towers,...dormers]).subtract(union(cuts));
const church=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,40)));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:church.decompose().map(part => part.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:"Heilige Familiekerk ('s-Gravenhage)",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-37.0,-17.7],[-36.9,-12.3],[-37.0,-3.0],[-37.0,2.2],
    [-37.0,7.8],[-36.9,13.8],[-36.9,19.3],[-34.8,21.6],[-29.5,21.4],[-24.2,21.2],
    [-20.6,20.5],[-16.6,21.0],[-11.3,21.0],[-7.5,18.0],[-4.5,18.2],
    [.3,16.1],[4.8,15.4],[6.2,12.5],[10.5,13.8],[15.2,13.4],[19.9,12.8],
    [24.7,13.7],[29.5,15.4],[33.7,14.6],[38.6,10.7],[38.8,6.3],[38.8,1.0],
    [38.8,-4.3],[38.8,-9.1],[34.1,-13.2],[29.7,-13.9],[25.4,-12.1],[20.5,-11.3],
    [15.6,-11.4],[10.5,-12.1],[6.1,-11.9],[4.8,-14.1],[.46,-15.0],[-4.15,-16.3],
    [-8.03,-18.6],[-13.0,-19.5],[-18.0,-19.6],[-22.98,-19.6],[-27.9,-19.6],[-32.8,-19.4]],
  replacesBuildings:['NL.IMBAG.Pand.0518100000218410'],
  description:'Neoromaanse kruisbasiliek van Jan Stuyt met twee geveltorens, een ronde koorafsluiting en aangebouwde pastorie.',
  realWorld:{address:'Kamperfoelieplein 29, Den Haag',architect:'Jan Stuyt',construction:'1921–1922',
    bagRecordedYear:1923,monument:'gemeentelijk monument',groundNapM:groundNap,naveRidgeNapM:25.52,
    highestAHNNapM:32.134,estimatedSpireTopNapM:34.85},
  sources:['https://www.monumentenzorgdenhaag.nl/monumenten/kamperfoelieplein-29-kamperfoeliestraat-279',
    'https://www.openmonumentendag.nl/monument/heilige-familiekerk/',
    'https://commons.wikimedia.org/wiki/Category:Heilige_Familiekerk_(Den_Haag)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000218410',
    'https://www.ahn.nl/ahn-viewer'],
}});
