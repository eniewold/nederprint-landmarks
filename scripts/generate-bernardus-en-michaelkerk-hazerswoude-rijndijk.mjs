import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='bernardus-en-michaelkerk-hazerswoude-rijndijk';
const origin=[98348,460696];
const angle=52.84*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.11;
const base=Math.fround(-.78);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

const outline=[[-23.578,12.893],[-23.580,8.404],[-24.914,8.405],[-24.913,5.938],
  [-23.563,5.939],[-23.563,1.314],[2.367,1.317],[2.369,-7.233],[1.552,-7.233],
  [1.548,-22.073],[2.498,-22.071],[2.498,-23.265],[12.115,-23.247],[12.118,-7.352],
  [15.230,-7.353],[15.230,10.332],[11.983,10.331],[11.983,10.845],[5.768,14.256],
  [5.072,14.043],[4.276,13.429],[3.544,13.929],[3.519,14.640],[-4.540,14.637],
  [-5.191,14.043],[-5.224,12.892]];
const footprint=prism(outline,base,relative(36));

function roofed(zone,planes,limit=footprint) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(zone,base,relative(36))).intersect(limit);
}

const navePlanes=[[-.005,1.160,8.121],[.001,-1.157,25.033]];
const nave=roofed(rect(-24.97,1.27,4.24,14.72),navePlanes);
const choirPlan=[[3.06,1.30],[4.02,1.34],[9.09,4.10],[9.20,4.58],[9.08,10.43],
  [8.88,10.71],[4.29,13.44],[3.15,14.10],[2.99,13.36]];
const choir=roofed(choirPlan,[...navePlanes,[-1.290,.002,21.172],
  [-.692,1.109,10.954],[-.636,-1.125,27.108]]);
const westGable=roofed(rect(-23.74,1.28,-23.18,12.91),
  [[-.005,1.160,8.44],[.001,-1.157,25.35]]);
const buildings=[
  roofed(rect(1.47,-8.29,15.25,4.64),[[-.002,-.006,4.45]]),
  roofed(rect(4.14,10.31,12.10,14.40),[[.010,.013,3.274]]),
  roofed(rect(8.82,4.47,15.28,11.55),[[-.019,-1.119,16.228],
    [-.020,1.132,-.491],[-1.137,.009,21.202]]),
  roofed(rect(1.48,-23.35,12.15,-7.14),[[.816,-.003,8.871],[-1.025,0,21.169],
    [.006,-1.154,2.143],[.016,1.197,36.569]]),
  roofed(rect(10.36,-21.84,12.17,-7.70),[[-.163,-.002,12.204]]),
  roofed(rect(3.88,-23.32,8.31,-19.94),[[.797,.036,8.619],[-.805,.043,18.666],[.009,1.071,36.031]]),
  roofed(rect(2.42,-23.29,4.38,-21.94),[[.781,-.177,-2.101]]),
  roofed(rect(1.49,-13.68,3.23,-11.08),[[-.163,-.002,12.207]]),
  roofed(rect(1.47,-11.25,4.28,-8.87),[[-.106,1.052,22.153],[.816,-.003,8.871]]),
];

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

const tc=[-23.73,7.26];
const lowerTower=rect(-24.91,5.94,-21.66,8.40);
const shaft=rect(-24.96,5.58,-21.96,8.98);
const clockStage=rect(-24.90,5.66,-22.01,8.91);
const belfry=r=>circle(tc,r,8,Math.PI/8);
const tower=[
  taper(lowerTower,groundNap+base,shaft,9.68),
  prism(shaft,relative(9.68),relative(16.40)),
  taper(shaft,16.32,rect(-25.08,5.48,-21.85,9.07),16.70),
  taper(rect(-25.05,5.51,-21.89,9.04),16.66,clockStage,17.04),
  prism(clockStage,relative(16.98),relative(19.09)),
  taper(clockStage,18.90,belfry(1.67),19.43),
  prism(belfry(1.67),relative(19.43),relative(21.86)),
  taper(belfry(1.65),21.69,belfry(1.84),22.10),
  taper(belfry(1.83),22.08,belfry(1.25),23.48),
  taper(belfry(1.24),23.46,belfry(.115),31.53),
];

function facePoints([x,y],[nx,ny],shape,d) {
  return shape.map(([w,nap])=>[x-w*ny+d*nx,y+w*nx+d*ny,relative(nap)]);
}

function cut(point,normal,shape,depth,top) {
  const inner=shape.map(([w,h])=>[w,top(h)?h-depth*2.00:h]);
  const outer=shape.map(([w,h])=>[w,top(h)?h+.67:h]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,shape,0),
    ...facePoints(point,normal,outer,.49)]);
}

function lancet(point,normal,width,sill,head,rise,depth) {
  const r=width/2,spring=head-rise;
  const shape=[[-r,sill],[r,sill],[r,spring],[.70*r,spring+.60*rise],
    [.33*r,head-.17*rise],[0,head],[-.33*r,head-.17*rise],[-.70*r,spring+.60*rise],[-r,spring]];
  return cut(point,normal,shape,depth,h=>h>sill+.02);
}

function pier(point,normal,width,head,depth) {
  const floor=groundNap+base, half=width/2;
  return hull([...facePoints(point,normal,rect(-half,floor,half,head),-.20),
    ...facePoints(point,normal,rect(-half,floor,half,head-depth*1.52),depth)]);
}

function pediment(point,normal,width,sill,head,depth) {
  const w=width/2;
  return hull([...facePoints(point,normal,[[-w,sill],[w,sill],[0,head]],-.20),
    ...facePoints(point,normal,[[-w,sill+depth*2.13],[w,sill+depth*2.13],[0,head]],depth)]);
}

const cuts=[], projections=[];
for(const [y,n] of [[1.32,-1],[12.88,1]]) {
  for(const x of [-19.9,-15.99,-12.16,-8.28,-4.41,-.49]) {
    if(n===-1 || x< -5.0) cuts.push(lancet([x,y],[0,n],1.50,2.96,8.45,1.04,.47));
  }
  for(const x of [-21.92,-18.04,-14.12,-10.28,-6.37,-2.46,1.43]) {
    if(n===-1 || x< -5.0) projections.push(pier([x,y],[0,n],.63,9.15,.42));
  }
}
for(const [p,n] of [
  [[6.51,2.80],[.476,-.880]],[[9.18,7.36],[1,0]],[[6.55,11.83],[.484,.875]],
]) cuts.push(lancet(p,n,1.95,6.32,11.97,1.27,.50));

for(const y of [3.62,10.92]) {
  const point=[-23.59,y], normal=[-1,0];
  cuts.push(lancet(point,normal,1.71,3.15,8.49,1.32,.56));
  projections.push(pediment(point,normal,2.68,7.99,11.23,.52));
}
cuts.push(lancet([-24.91,7.21],[-1,0],1.80,.23,5.99,1.60,.56),
  lancet([-24.96,7.23],[-1,0],.73,8.97,12.66,.58,.34));
projections.push(pediment([-24.91,7.21],[-1,0],2.42,5.05,9.66,.43));

for(const [p,n] of [[[-24.90,7.26],[-1,0]],[[-22.01,7.26],[1,0]],
  [[-23.73,5.66],[0,-1]],[[-23.73,8.91],[0,1]]]) {
  cuts.push(cut(p,n,circle([0,17.96],.78,22),.29,h=>h>=17.94));
}
const ringBelfry=belfry(1.67);
for(let i=0;i<ringBelfry.length;i++) {
  const [x,y]=ringBelfry[i], [xx,yy]=ringBelfry[(i+1)%ringBelfry.length];
  const d=Math.hypot(xx-x,yy-y);
  cuts.push(lancet([(x+xx)/2,(y+yy)/2],[(yy-y)/d,(x-xx)/d],.76,19.82,21.60,.36,.25));
}

function pinnacle(x,y,width,shoulder,head,[dx,dy]) {
  const t=width/2;
  return hull([...ring(rect(x+dx-t,y+dy-t,x+dx+t,y+dy+t),shoulder-1.62),
    ...ring(rect(x-t,y-t,x+t,y+t),shoulder),[x,y,relative(head)]]);
}
const pinnacles=[
  pinnacle(-23.55,1.65,.66,9.85,11.10,[.42,0]),pinnacle(-23.55,12.56,.66,9.69,10.94,[.42,0]),
  pinnacle(-23.55,4.86,.66,13.28,14.50,[.42,0]),pinnacle(-23.55,9.55,.66,13.83,15.05,[.42,0]),
  ...[-1,1].flatMap(a=>[-1,1].map(b=>pinnacle(tc[0]+a*1.23,tc[1]+b*1.22,.55,21.48,22.86,[-a*.70,-b*.70]))),
];

function houseGable(y,w,top) {
  const m=1.03;
  return roofed(rect(1.56,y-w/2,4.34,y+w/2),[[0,m,top-m*y],[0,-m,top+m*y]]);
}
const rectoryGables=[houseGable(-19.37,3.40,13.19),houseGable(-15.27,1.36,12.61),
  houseGable(-12.15,1.37,12.60),houseGable(-8.99,2.77,12.93)];
for(const y of [-19.40,-15.25,-12.16,-9.12]) {
  cuts.push(lancet([1.55,y],[-1,0],1.24,1.48,4.36,.63,.36),
    lancet([1.55,y],[-1,0],1.19,5.05,8.54,.65,.36));
}
for(const y of [-19.37,-15.27,-12.15,-8.99]) {
  cuts.push(cut([1.56,y],[-1,0],rect(-.39,10.01,.39,11.34),.28,h=>h>10.03));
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






const solid=union([nave,choir,westGable,...buildings,...tower,...projections,
  ...rectoryGables]).subtract(union(cuts));
const church=weldExportSolid(union([solid,...pinnacles]).simplify(.0015));
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,40)));
if(church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:church.decompose().map(part=>part.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Bernardus en Michaëlkerk (Hazerswoude-Rijndijk)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-25.18,.24],[-25.30,3.63],[-26.44,6.38],[-26.43,8.79],[-25.14,11.63],
    [-24.45,14.17],[-20.42,14.47],[-16.34,14.50],[-12.28,14.49],[-8.23,14.48],
    [-5.03,16.10],[-.75,16.24],[3.16,16.23],[7.00,15.47],[10.23,13.74],
    [13.52,12.33],[16.77,10.52],[16.75,6.48],[16.81,2.45],[16.79,-1.66],[16.75,-5.95],
    [13.80,-7.87],[13.62,-12.12],[13.74,-16.43],[13.74,-20.71],[12.66,-24.78],
    [8.35,-24.89],[4.40,-25.03],[.40,-22.82],[.02,-18.81],[.05,-14.65],[.04,-10.51],
    [.58,-6.17],[.13,-1.86],[-3.97,-.20],[-8.19,-.24],[-12.32,-.24],[-16.47,-.24],[-20.72,-.24]],
  replacesBuildings:['NL.IMBAG.Pand.1672100000000194'],
  description:'Scheepjeskerk met een eenbeukig schip, driezijdig koor, half ingebouwde toren en bebouwing van de aangesloten pastorie.',
  realWorld:{address:'Rijndijk 106–108, Hazerswoude-Rijndijk',architect:'Van Vogelpoel',
    construction:'1854–1855',rectoryArchitect:'Jos Tonnaer',rectoryConstruction:'1904–1908',
    bagRecordedYear:1905,monument:'gemeentelijk monument',groundNapM:groundNap,naveRidgeNapM:16.63,
    highestAHNNapM:31.432,spireRoofTopNapM:31.53},
  sources:['https://scheepjeskerk.nl/geschiedenis','https://scheepjeskerk.nl/',
    'https://www.openmonumentendag.nl/monument/scheepjeskerk/',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0054.php',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1672100000000194',
    'https://www.ahn.nl/ahn-viewer'],
}});
