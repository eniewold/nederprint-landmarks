import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'adventskerk-pkn-alphen-aan-den-rijn';
const origin = [105278,460297];
const angle = -3.00 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.887;
const base = Math.fround(-.78);
const relative = nap => nap - groundNap;
const ring = (outline,nap) => ring3(outline,relative(nap));

function roofed(outline, planes, floor=base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n], -relative(c)/n);
  }, prism(outline, floor, relative(48)));
}

const mainRoof = [[0,1.140,23.235],[.005,-1.136,24.020]];
const nave = roofed([[-17.96,-8.70],[16.19,-8.38],[16.16,8.52],[-17.96,8.84]],mainRoof);
const crossingRoof = [[1.141,-.002,25.389],[-1.144,0,21.948]];
const transept = roofed([[-13.49,-14.37],[10.17,-14.39],[10.19,15.08],[-13.47,15.09]],crossingRoof);
const gables = [
  roofed(rect(-13.49,-14.43,10.17,-14.06),[[1.153,0,25.73],[-1.158,0,22.17]]),
  roofed(rect(-13.47,14.75,10.19,15.15),[[1.155,0,25.67],[-1.158,0,22.15]]),
  roofed(rect(15.91,-8.31,16.22,8.46),[[.006,1.145,23.39],[.012,-1.15,24.25]]),
  roofed(rect(-17.98,-8.69,-17.61,8.77),[[-.008,1.151,23.33],[-.004,-1.15,24.27]]),
];

const oppositeStairRoof = [[.006,-1.426,7.027],[1.385,-.001,2.521],
  [.002,1.375,34.184],[-1.407,.002,39.674]];
const oppositeStair = roofed([[9.73,-12.76],[15.78,-12.99],[16.43,-12.55],
  [16.22,-6.69],[9.73,-6.67]],oppositeStairRoof);
const rearPortals = [
  roofed([[-18.72,-12.16],[-13.27,-12.16],[-13.27,-6.74],[-18.72,-6.89]],
    [[-.039,1.076,17.4],[-.034,-1.112,-3.065]]),
  roofed([[-18.71,7.67],[-13.27,7.58],[-13.27,12.88],[-18.70,12.89]],
    [[-.03,-1.109,18.861],[-.028,1.074,-3.622]]),
];
const frontPorches = [];
for (const [cy,y0,y1,xEnd,ridge] of [[-4.30,-6.74,-1.96,18.60,7.84],[.40,-1.98,2.64,18.73,7.83],
  [4.91,2.63,7.46,18.62,7.82]]) {
  const shape=rect(15.78,y0,xEnd,y1);
  frontPorches.push(roofed(shape,[[0,1.115,ridge-1.115*cy],[0,-1.115,ridge+1.115*cy]]));
}

const towerCore = [[9.97,7.50],[16.16,7.45],[16.40,13.27],[15.98,13.70],[10.16,13.37],[9.98,12.96]];
const tower = roofed(towerCore,[[0,0,36.78]]);
const roofEdge = [[9.88,7.33],[16.45,7.31],[16.54,13.52],[16.02,13.83],[9.90,13.67]];
const towerRoof = roofed(roofEdge,
  [[-.020,-1.514,57.992],[-1.511,.006,61.934],[.015,1.499,25.825],[1.489,-.01,22.127]],
  relative(36.62));
const roofRim = hull([...ring([[10.13,7.64],[16.01,7.60],[16.20,13.18],[15.92,13.52],[10.30,13.21],[10.15,12.89]],35.77),
  ...ring(roofEdge,36.62)]);
const flecheBase = rect(-2.61,-.40,-.44,1.28);
const flecheTop = rect(-2.53,-.25,-.53,1.16);
const roofLantern = [
  roofed(flecheBase,[[0,0,25.47]],relative(21.86)),
  hull([...ring(flecheBase,25.45),...ring(flecheTop,25.76),[-1.51,.49,relative(27.18)]]),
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
  for(let i=0;i<=10;i++) {
    const a=Math.PI*i/10;
    profile.push([r*Math.cos(a),head-rise+rise*Math.sin(a)]);
  }
  return cut(point,normal,profile,depth,h => h > sill+.05);
}
function roundWindow(point,normal,nap,radius,depth) {
  return cut(point,normal,circle([0,nap],radius,18),depth,h => h>=nap);
}
function pier(point,normal,width,head,depth) {
  const foot=groundNap+base, r=width/2;
  return hull([...facePoints(point,normal,rect(-r,foot,r,head),-.16),
    ...facePoints(point,normal,rect(-r,foot,r,head-1.60*depth),depth)]);
}

const piers = [];
for (const side of [-1,1]) {
  const y=side>0?15.10:-14.40;
  for (const [x,w,h] of [[-8.88,.55,16.92],[5.60,.55,16.56]]) {
    piers.push(pier([x,y],[0,side],w,h,.54));
  }
}
piers.push(pier([16.22,7.59],[1,0],.52,34.6,.34),
  pier([16.38,12.89],[1,0],.55,34.5,.30),
  pier([10.27,13.43],[0,1],.54,34.4,.28),
  pier([15.76,13.61],[0,1],.53,34.5,.29),
  pier([10.01,7.76],[-1,0],.46,34.37,.22),
  pier([10.03,12.95],[-1,0],.48,34.39,.24));

const cuts = [
  arch([16.22,.42],[1,0],8.21,7.23,19.77,3.98,.62),
  arch([-17.98,.32],[-1,0],8.10,7.25,19.56,3.91,.54),
  arch([-1.55,-14.41],[0,-1],8.23,7.61,19.36,3.95,.57),
  arch([-1.55,15.15],[0,1],8.11,7.57,19.31,3.95,.58),
];
for (const [y,x] of [[-4.29,18.59],[.37,18.72],[4.90,18.61]]) {
  cuts.push(arch([x,y],[1,0],2.97,2.17,5.88,1.35,1.00));
}
for (const face of [[[16.22,.40],[1,0]],[[-17.99,.40],[-1,0]],[[-1.55,-14.42],[0,-1]],
  [[-1.55,15.15],[0,1]]]) {
  const [[x,y],[nx,ny]]=face;
  cuts.push(arch([x,y],[nx,ny],.78,20.72,22.02,.37,.31));
}
for (const d of [-3.61,-2.61,-1.63,1.63,2.61,3.61]) {
  cuts.push(arch([-17.98,.39+d],[-1,0],.72,3.53,5.77,.44,.28),
    arch([-1.55+d,-14.42],[0,-1],.78,3.56,5.91,.45,.28),
    arch([-1.55+d,15.15],[0,1],.78,3.55,5.91,.47,.29));
}
for (const y of [-9.36,10.31]) {
  cuts.push(arch([-18.72,y],[-1,0],1.53,2.22,4.95,.69,.58));
}
for (const [x,y,normal] of [[-16.64,-12.17,[0,-1]],[-15.46,-12.17,[0,-1]],
  [-16.49,12.89,[0,1]],[-15.32,12.89,[0,1]],[13.2,-12.89,[0,-1]],
  [16.41,-9.65,[1,0]]]) {
  cuts.push(arch([x,y],normal,.95,3.39,5.73,.54,.39));
}
cuts.push(arch([16.42,-9.69],[1,0],1.46,2.07,5.42,.66,.55),
  roundWindow([16.42,-9.68],[1,0],10.75,.75,.30));

const clockFaces = [[[16.28,10.52],[1,0]],[[13.20,13.59],[0,1]],[[9.98,10.48],[-1,0]]];
for (const [point,normal] of clockFaces) {
  const [nx,ny]=normal;
  cuts.push(roundWindow(point,normal,28.75,1.13,.37));
  for (const h of nx<0 ? [16.28,24.77] : [6.63,16.28,24.77]) {
    cuts.push(arch(point,normal,1.06,h-.98,h+.84,.56,.45));
  }
  for(const d of [-1.17,0,1.17]) {
    const pos=[point[0]-d*ny,point[1]+d*nx];
    cuts.push(arch(pos,normal,.87,31.72,35.04,.47,.56),
      arch(pos,normal,.65,35.68,36.58,.33,.36));
  }
}
cuts.push(arch([16.19,10.48],[1,0],1.68,2.08,4.89,.81,.62),
  arch([16.20,10.48],[1,0],1.10,9.30,11.44,.52,.33));
for (const y of [-.24,1.01]) {
  cuts.push(arch([-2.61,y],[-1,0],.58,23.81,25.02,.34,.29),
    arch([-.43,y],[1,0],.58,23.81,25.01,.35,.29));
}

const windowMullions=[];
for (const [point,normal] of [[[16.22,.42],[1,0]],[[-17.98,.32],[-1,0]],
  [[-1.55,-14.41],[0,-1]],[[-1.55,15.15],[0,1]]]) {
  const [x,y]=point,[nx,ny]=normal;
  for(const d of [-2.16,-.72,.72,2.16]) {
    const centre=[x-d*ny,y+d*nx];
    windowMullions.push(hull([...facePoints(centre,normal,rect(-.15,6.41,.15,15.41),-.83),
      ...facePoints(centre,normal,rect(-.15,7.32,.15,15.41),-.05)]));
  }
}

// De posities van de acht kleine dakkapellen volgen de orthofoto.
const dormers=[];
for(const [x,y] of [[-11.31,3.54],[-10.57,-2.61],[7.34,2.13],[7.77,-3.89]]) {
  const [a,b,c]=mainRoof[y>0?1:0];
  const slope=.60*Math.sign(-y);
  const height=a*x+b*y+c+1.04;
  dormers.push(roofed(rect(x-.56,y-.73,x+.56,y+.73),
    [[.82,slope,height-.82*x-slope*y],[-.82,slope,height+.82*x-slope*y]]));
}
for(const [x,y] of [[-5.31,7.23],[1.51,7.18],[-5.27,-8.05],[1.49,-7.77]]) {
  const [a,b,c]=crossingRoof[x < -1.55 ? 0 : 1];
  const slope=.60*Math.sign(-1.55-x);
  const height=a*x+b*y+c+1.04;
  dormers.push(roofed(rect(x-.73,y-.56,x+.73,y+.56),
    [[slope,.82,height-slope*x-.82*y],[slope,-.82,height-slope*x+.82*y]]));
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
const solid = union([nave,transept,...gables,oppositeStair,...rearPortals,...frontPorches,...dormers,
  tower,towerRoof,roofRim,...roofLantern,...piers]).subtract(union(cuts));
const church = weldExportSolid(union([solid,...windowMullions]).simplify(.0015));
const unsupported=downFaces(church,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,40)));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:church.decompose().map(part => part.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Adventskerk (PKN) (Alphen aan den Rijn)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-20.10,-11.99],[-20.10,-7.11],[-19.47,-3.60],[-19.53,.61],
    [-19.52,4.58],[-20.16,8.08],[-20.13,12.74],[-17.03,14.00],[-13.81,16.32],
    [-9.75,16.77],[-5.58,16.48],[-1.41,16.44],[2.75,16.49],[7.09,16.82],
    [11.53,16.65],[15.52,15.13],[17.71,13.89],[17.78,9.85],[19.85,7.73],
    [20.11,4.71],[20.22,.39],[20.13,-3.84],[20.08,-7.10],[17.97,-9.18],
    [17.91,-12.60],[14.68,-14.44],[11.19,-15.73],[7.68,-15.77],[4.12,-15.74],
    [.24,-15.79],[-4.02,-15.83],[-8.23,-16.10],[-12.56,-15.70],[-16.11,-13.68]],
  replacesBuildings:['NL.IMBAG.Pand.0484100000012762'],
  description:'Kruiskerk van W.Ch. Kuijper met vieringdakruiter, terzijde geplaatste klokkentoren en drie portalen.',
  realWorld:{address:'Julianastraat 69, Alphen aan den Rijn',architect:'W.Ch. Kuijper jr.',
    construction:'1920–1922',consecration:'13 juli 1922',bagRecordedYear:1921,
    monument:'gemeentelijk monument',groundNapM:groundNap,naveRidgeNapM:23.72,
    highestAHNNapM:42.389,spireRoofTopNapM:41.80},
  sources:['https://www.adventskerk.info/index.php?pageid=148',
    'https://www.vriendenvandeadventskerk.info/adventskerk',
    'https://www.openmonumentendag.nl/monument/adventskerk/',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0011.php',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0484100000012762',
    'https://www.ahn.nl/ahn-viewer'],
}});
