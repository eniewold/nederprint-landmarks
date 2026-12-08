import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nieuwe-kerk-s-gravenhage';
const origin = [78995,457634];
const angle = -67.45 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 5.127;
const base = Math.fround(-.85);
const relative = nap => nap - groundNap;
const ring = (outline,nap) => ring3(outline,relative(nap));

function roofed(outline, planes, floor=base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n], -relative(c)/n);
  }, prism(outline, floor, relative(48)));
}

const naveRoof = [[-.003,1.308,25.289],[.008,-1.298,25.381]];
const nave = roofed([[-16.17,-6.91],[11.68,-7.12],[13.17,-4.28],
  [13.21,4.27],[11.67,7.00],[-16.17,6.99]],naveRoof);
const backGable = roofed([[-16.35,-5.70],[-15.98,-5.69],[-15.99,5.75],[-16.35,5.75]],
  [[-.003,1.338,25.93],[.008,-1.331,26.06]]);
const transept = roofed([[-3.79,-13.02],[8.95,-12.99],[8.93,13.33],[-3.84,13.15]],
  [[1.285,.007,21.21],[-1.284,-.019,27.75]]);
const raisedGables = [
  roofed(rect(-3.59,-13.18,8.74,-12.86),[[1.31,0,21.40],[-1.31,0,27.99]]),
  roofed(rect(-3.61,13.09,8.64,13.53),[[1.315,0,21.56],[-1.31,0,28.16]]),
];
const lowerAisleRoof = [[.003,1.34,26.05],[-.006,-1.32,26.52]];
const sideVolumes = [
  roofed([[-11.25,-9.84],[-3.65,-9.79],[-3.60,-5.43],[-11.25,-5.37]],
    [[-.008,.015,13.17]]),
  roofed([[-11.34,5.53],[-3.54,5.53],[-3.46,9.95],[-11.30,9.98]],
    [[-.003,.007,12.989]]),
  roofed([[-11.34,5.55],[-3.45,5.55],[-3.44,8.29],[-11.34,7.22]],
    [[.003,.011,16.75],[.008,-1.41,26.82]]),
  roofed([[-11.10,-7.63],[-3.40,-8.13],[-3.41,-5.45],[-11.10,-5.44]],
    [[.014,.023,17.135],[-.008,1.43,27.68]]),
  roofed([[8.61,-9.71],[12.91,-9.68],[13.79,-8.79],[13.79,-7.51],[13.48,-7.21],
    [13.48,-5.63],[8.64,-5.57]], [[-.015,.070,13.975]]),
  roofed([[8.56,5.56],[13.87,5.56],[13.75,9.22],[12.83,10.10],[8.90,10.03]],
    [[-.005,-.017,13.259]]),
  roofed([[8.84,-9.17],[12.39,-9.06],[13.17,-7.52],[13.09,-5.62],[8.84,-5.78]],
    [lowerAisleRoof[0],[-1.05,.10,30.05],[0,0,19.84]]),
  roofed([[8.87,5.66],[13.14,5.67],[13.07,8.00],[10.49,10.03],[8.88,10.03]],
    [lowerAisleRoof[1],[-1.02,-.10,30.92],[0,0,19.91]]),
  roofed([[12.96,-6.64],[17.53,-6.63],[17.59,4.41],[13.13,4.36],[12.89,6.15],[11.04,6.3],[11.06,-6.27]],
    [[-.011,0,14.07]]),
];
const cornerRoom = roofed([[-15.36,-6.65],[-10.87,-6.69],[-10.90,-10.35],[-12.02,-11.48],
  [-14.21,-11.50],[-15.35,-10.34]],[[1.278,.204,34.738],[-1.351,.017,-1.471],[-.058,1.233,26.532]]);

function taper(outline,bottom,topOutline,top) {
  return hull([...ring(outline,bottom),...ring(topOutline,top)]);
}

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
  for(let i=0;i<=10;i++) {
    const a=Math.PI*i/10;
    profile.push([r*Math.cos(a),head-rise+rise*Math.sin(a)]);
  }
  return cut(point,normal,profile,depth,h => h > sill+.05);
}
const cuts = [];
const projections = [];

function pier(point,normal,width,head,depth) {
  const foot=groundNap+base, r=width/2;
  return hull([...facePoints(point,normal,rect(-r,foot,r,head),-.16),
    ...facePoints(point,normal,rect(-r,foot,r,head-1.42*depth),depth)]);
}

function pediment(point,normal,width,low,head,depth) {
  const w=width/2;
  const shape=[[-w,low],[w,low],[0,head]];
  return hull([...facePoints(point,normal,shape,-.18),
    ...facePoints(point,normal,[[-w,low+depth*2.18],[w,low+depth*2.18],[0,head]],depth)]);
}

for(const side of [-1,1]) {
  const faceY=side<0?-13.18:13.53;
  const centre=[2.6,faceY];
  cuts.push(arch(centre,[0,side],8.05,11.25,20.80,3.98,.63),
    arch([2.6,faceY],[0,side],1.22,21.70,23.18,.40,.34));
  for (const x of [-.03,5.27]) cuts.push(arch([x,faceY],[0,side],1.15,6.55,9.42,.51,.48));
  cuts.push(arch(centre,[0,side],2.42,5.21,9.16,.77,.82));
  projections.push(pediment(centre,[0,side],3.72,9.92,11.02,.38));
  const pierY=side<0?-12.98:13.25;
  for (const x of [-3.11,8.24]) {
    projections.push(pier([x,pierY],[0,side],.98,18.42,.58));
    projections.push(pediment([x,pierY],[0,side],1.17,16.31,17.11,.58));
  }
}
// De grote raamopening geeft het volume van het glas-in-lood. De grove stijlen zijn deel van de gevel.
const windowMullions=[];
for (const y of [-13.18,13.53]) {
  const side=Math.sign(y);
  for (const x of [1.32,3.90]) {
    windowMullions.push(hull([...facePoints([x,y],[0,side],rect(-.19,10.26,.19,18.44),-.81),
      ...facePoints([x,y],[0,side],rect(-.19,11.15,.19,18.44),-.02)]));
  }
}

for (const [x,y,side] of [[-9.17,9.93,1],[-6.58,9.93,1],[-4.87,9.93,1],
  [-9.17,-9.82,-1],[-6.58,-9.83,-1],[-4.87,-9.83,-1],
  [10.33,10.02,1],[12.21,10.02,1],[10.33,-9.67,-1],[12.17,-9.67,-1]]) {
  cuts.push(arch([x,y],[0,side],1.12,8.75,11.86,.48,.41),
    arch([x,y],[0,side],1.02,5.45,7.72,.41,.42));
}
cuts.push(arch([-13.03,-11.49],[0,-1],1.56,5.2,8.05,.68,.44),
  arch([-13.04,-11.49],[0,-1],1.57,9.63,12.46,.60,.39));
for (const y of [-3.02,0,3.15]) cuts.push(arch([-16.35,y],[-1,0],1.30,11.38,15.48,.57,.45));

// De klokkentoren loopt van vierkante metselwerkschacht naar een achtkantige houten bekroning.
const cx=-13.269, cy=8.819;
const square=(radius) => rect(cx-radius,cy-radius,cx+radius,cy+radius);
const oct=(radius) => circle([cx,cy],radius,8,Math.PI/8);
const baseTower=[[-16.61,5.75],[-16.61,6.74],[-15.42,6.95],[-15.42,10.99],[-14.85,10.98],
  [-14.01,12.51],[-12.34,12.51],[-11.47,10.97],[-10.92,10.97],[-10.92,5.79]];
const masonryCorners=rect(-15.39,5.97,-10.98,10.91);
const shaft = [
  roofed(baseTower,[[0,0,17.90]]),
  taper(masonryCorners,16.75,masonryCorners,25.15),
  taper(masonryCorners,25.15,square(2.62),26.53),
  taper(square(2.62),26.53,square(2.62),26.95),
  taper(square(2.35),26.89,square(2.04),29.06),
  taper(square(2.04),29.06,square(2.25),29.40),
  taper(square(2.25),29.40,square(2.25),29.59),
  taper(square(1.82),29.53,square(1.79),31.10),
  taper(square(1.79),31.10,square(2.04),31.40),
  taper(square(2.04),31.40,oct(1.94),32.04),
  taper(oct(1.94),31.92,oct(1.96),33.47),
  taper(oct(1.94),33.38,oct(1.58),34.72),
  taper(oct(1.59),34.64,oct(1.24),35.03),
  taper(oct(1.21),34.94,oct(1.21),37.04),
  taper(oct(1.21),37.04,oct(.98),37.36),
  taper(oct(.95),37.28,oct(.70),37.61),
  taper(oct(.69),37.52,oct(.87),38.03),
  taper(oct(.87),38.03,oct(.73),38.83),
  taper(oct(.73),38.76,oct(.43),39.54),
  hull([...ring(oct(.44),39.46),[cx,cy,relative(40.37)]]),
];
for (const [point,normal] of [[[cx,10.92],[0,1]],[[cx,5.97],[0,-1]],
  [[-15.39,cy],[-1,0]],[[-10.98,cy],[1,0]]]) {
  const [nx,ny]=normal;
  for (const d of [-.91,.91]) {
    const pos=[point[0]-d*ny,point[1]+d*nx];
    cuts.push(arch(pos,normal,1.02,18.67,24.83,.59,.63));
  }
  cuts.push(arch([cx+nx*1.80,cy+ny*1.80],normal,1.48,29.88,31.28,.68,.29));
}
for (const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  cuts.push(arch([cx+dx*1.16,cy+dy*1.16],[dx,dy],.78,35.12,36.40,.43,.22));
}
cuts.push(arch([cx,12.48],[0,1],1.81,5.21,8.88,.59,.62),
  arch([cx-.85,12.33],[0,1],.87,9.65,13.62,.45,.53),
  arch([cx+.85,12.33],[0,1],.87,9.65,13.62,.45,.53));

const ridgeFinials=[];
for (const y of [-12.87,13.23]) {
  const foot = rect(1.92,y-.40,3.23,y+.40);
  const inside = rect(2.16,y-.24,3.00,y+.26);
  ridgeFinials.push(taper(inside,23.32,foot,25.32),
    roofed(foot,[[.76,0,24.24],[-.76,0,28.15]],relative(25.32)));
}
ridgeFinials.push(roofed(rect(-16.29,-.55,-15.58,.65),[[0,0,26.81]],relative(23.86)));

const dormers=[];
for(const [x,y,top] of [[-8.16,-3.18,23.23],[-7.43,3.81,22.64],
  [7.62,-3.77,22.72],[6.62,3.69,22.81]]) {
  dormers.push(roofed(rect(x-.57,y-.74,x+.57,y+.74),
    [[.89,0,top-.89*x],[-.89,0,top+.89*x]]));
}

// De grotere dakopbouwen zijn zichtbaar op de recente luchtfoto en in de hoogtevlakken.
const roofHousings = [
  roofed(rect(-9.27,-3.35,-6.88,-1.25),[[.010,-.004,23.79]]),
  roofed(rect(-8.98,2.52,-6.78,4.35),[[-.002,-.081,22.14]]),
  roofed(rect(3.43,-12.50,5.63,-10.03),[[.015,.023,23.71]]),
  roofed(rect(3.47,10.43,5.28,12.79),[[.026,.001,23.39]]),
  roofed(rect(5.47,7.36,6.78,10.33),[[.045,.012,22.26]]),
  roofed(rect(5.78,-12.59,7.08,-8.93),[[.083,-.009,22.01]]),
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
const solid = union([nave,backGable,transept,...raisedGables,...sideVolumes,cornerRoom,
  ...shaft,...projections,...ridgeFinials,...dormers,...roofHousings]).subtract(union(cuts));
const church = weldExportSolid(union([solid,...windowMullions]).simplify(.0015));
const unsupported=downFaces(church,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,40)));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:church.decompose().map(part => part.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:"Nieuwe Kerk ('s-Gravenhage)",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17.85,-11.0],[-17.82,-7.4],[-17.83,-3.7],[-17.81,-.12],
    [-17.79,3.60],[-17.81,7.24],[-16.68,10.85],[-14.92,13.78],[-11.76,13.87],
    [-8.98,11.37],[-5.37,11.41],[-4.93,13.33],[-2.90,14.68],[-.22,14.68],
    [2.77,14.60],[5.77,14.58],[8.69,14.81],[10.13,12.08],[11.79,11.45],[14.67,10.03],
    [15.17,6.19],[18.89,4.95],[18.94,1.39],[18.89,-2.14],[18.83,-5.78],
    [15.39,-7.37],[15.11,-9.91],[12.19,-11.11],[10.48,-11.07],[9.83,-14.22],
    [7.31,-14.53],[4.13,-14.49],[.67,-14.51],[-2.62,-14.63],[-4.87,-13.56],
    [-5.02,-11.26],[-8.37,-11.21],[-11.10,-11.99],[-13.53,-12.80]],
  replacesBuildings:['NL.IMBAG.Pand.0518100000336345'],
  description:'Neorenaissancistische kruiskerk uit 1893 aan de Duinstraat in Scheveningen, met een houten torenbekroning.',
  realWorld:{address:'Duinstraat 4, Scheveningen',architect:'R. Kuipers',bagRecordedYear:1893,
    monument:'gemeentelijk monument',groundNapM:groundNap,naveRidgeNapM:25.36,
    highestAHNNapM:40.207,estimatedTowerTopNapM:40.37},
  sources:['https://www.monumentenzorgdenhaag.nl/monumenten/duinstraat-4',
    'https://www.archimon.nl/zuidholland/scheveningen.html',
    'https://www.stichtingcarillondenhaag.nl/nieuwe-kerk-duinstraat/',
    'https://zoek.officielebekendmakingen.nl/gmb-2025-264126.pdf',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000336345',
    'https://www.ahn.nl/ahn-viewer'],
}});
