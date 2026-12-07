import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'torenkerk-gapinge';
const origin = [32807,396502];
const angle = -3.68 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.759;
const base = -0.75;
const relative = nap => nap - groundNap;
function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(45)));
}


const roofPlanes = [[.008,1.532,16.729],[-.014,-1.525,19.032]];
const nave = roofed([[-13.50,-4.59],[-12.52,-4.82],[-8.75,-4.88],[3.38,-4.92],
  [3.38,6.03],[-8.75,6.06],[-12.83,6.14],[-13.50,6.14]],roofPlanes);
const choir = roofed([[3.02,-4.67],[6.36,-4.66],[10.98,-4.66],[11.81,-4.57],
  [14.89,-2.26],[15.24,-1.12],[15.24,2.47],[14.76,3.25],[12.04,5.66],
  [10.95,5.69],[3.02,5.70]],[
  ...roofPlanes,[-1.057,1.335,28.156],[-1.263,-1.160,32.004],[-1.756,.055,36.519],
]);
const vestry = roofed([[6.36,-9.23],[10.99,-9.23],[10.99,-5.49],[11.81,-5.48],
  [11.81,-4.56],[6.36,-4.56]], [[1.669,-.039,-4.305],[-1.569,-.002,23.084]]);
const chimney = roofed(rect(1.72,.39,2.55,1.22),[[0,0,18.70]]);
const westGable = roofed([[-13.94,-4.56],[-13.47,-3.97],[-13.53,-1.53],[-13.48,4.99],
  [-14.18,5.43],[-13.61,6.14],[-12.85,6.14],[-12.86,-4.62]],roofPlanes);

// Vierkante onderbouw met uitgebouwde westpoort en overgang naar de achtkante lantaarn.
const towerFoot = [[-16.25,-1.68],[-13.53,-1.53],[-12.08,-1.65],[-11.47,-1.39],
  [-11.43,3.28],[-15.38,3.29],[-16.25,3.29]];
const towerHead = rect(-16.09,-1.59,-11.61,3.18);
const squareTower = hull([...ring3(towerFoot,base),...ring3(towerHead,relative(18.61))]);
const belfryCentre = [-13.98,.78];
const oct = ([x,y],rx,ry) => Array.from({length:8},(_,index) => {
  const phi=(index+.5)*Math.PI/4;
  return [x+rx*Math.cos(phi),y+ry*Math.sin(phi)];
});
const transition = hull([
  ...ring3(rect(-16.04,-1.53,-11.66,3.13),relative(18.28)),
  ...ring3(oct(belfryCentre,2.33,2.36),relative(19.40)),
]);
const belfry = hull([
  ...ring3(oct(belfryCentre,2.26,2.29),relative(19.26)),
  ...ring3(oct(belfryCentre,2.30,2.31),relative(23.42)),
]);
const rim = hull([
  ...ring3(oct(belfryCentre,2.28,2.30),relative(23.02)),
  ...ring3(oct(belfryCentre,2.43,2.44),relative(23.38)),
  ...ring3(oct(belfryCentre,2.41,2.42),relative(23.50)),
]);
const spire = hull([
  ...ring3(oct([-14.14,.80],1.61,1.65),relative(23.43)),
  ...ring3(oct([-14.63,.80],.24,.24),relative(31.68)),
]);
const spireDormer = hull([
  ...ring3(rect(-15.68,.37,-14.86,1.21),relative(23.42)),
  [-15.49,.79,relative(24.87)],[-14.62,.79,relative(24.87)],
]);
const stairsFoot = [[-15.49,3.14],[-15.38,4.19],[-14.65,4.98],[-13.49,4.98],
  [-13.34,4.16],[-13.35,3.30],[-14.02,2.95],[-14.85,2.90]];
const stairs = prism(stairsFoot,base,relative(11.62));
const stairCap = hull([...ring3(stairsFoot,relative(11.48)),[-14.38,3.92,relative(12.58)]]);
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
for (const [x,y,reach] of [[-13.22,6.13,.77],[-9.01,6.07,.70],[-5.25,6.05,.64],
  [-1.33,6.04,.71],[2.57,6.03,.63],[7.19,5.70,.94],[11.50,5.69,.91]]) {
  piers.push(pier([x,y],[0,1],.91,8.48,reach));
}
for (const [x,y,reach] of [[-12.89,-4.81,.56],[-9.16,-4.81,.54],[-5.25,-4.89,.52],
  [-1.29,-4.90,.53],[2.53,-4.91,.60],[6.64,-4.67,.56],[11.35,-4.65,.85]]) {
  piers.push(pier([x,y],[0,-1],.92,8.24,reach));
}
piers.push(
  pier([14.92,-1.85],[.71,-.70],.93,8.26,1.01),
  pier([14.99,2.71],[.72,.69],.93,8.36,.98),
  pier([-16.24,-1.11],[-1,0],.92,8.18,.38),
  pier([-16.24,2.72],[-1,0],.92,8.19,.39),
);

const openings = [
  niche([-16.21,.77],[-1,0],2.65,.97,9.52,1.55,1.36,.94),
  niche([-16.14,.76],[-1,0],1.80,10.19,17.74,1.02,.52,1.50),
  niche([-13.93,-1.61],[0,-1],2.16,12.58,18.06,1.04,.44,1.46),
  niche([-13.92,3.21],[0,1],2.14,12.58,18.04,1.04,.44,1.46),
  niche([-14.43,4.95],[0,1],.93,3.02,5.57,.55,.37),
  niche([-10.89,6.13],[0,1],2.05,3.98,7.77,.82,.29,1.49),
  niche([-10.85,6.14],[0,1],1.24,1.79,3.55,.47,.42,1.18),
  niche([15.24,.65],[1,0],1.90,4.30,8.41,.84,.50,1.48),
  niche([13.52,4.40],[.66,.75],1.70,4.19,8.32,.81,.45,1.51),
  niche([13.50,-3.34],[.61,-.79],1.68,4.18,8.29,.81,.45,1.51),
  cut([8.58,-9.23],[0,-1],circle([0,5.78],.64,18),.45,i => i<=9),
];
for (const x of [-7.17,-3.35,.72,4.61,9.38]) {
  const nY = x < 3 ? 6.05 : 5.70;
  const sY = x < 3 ? -4.89 : -4.66;
  openings.push(
    niche([x,nY],[0,1],1.78,4.26,8.22,.81,.43,1.45),
    niche([x,sY],[0,-1],1.72,4.10,8.17,.80,.43,1.47),
  );
}
for (const index of [0,1,2,3,4,5,6,7]) {
  const theta=index*Math.PI/4;
  const normal=[Math.cos(theta),Math.sin(theta)];
  const face=[belfryCentre[0]+2.16*normal[0],belfryCentre[1]+2.17*normal[1]];
  openings.push(niche(face,normal,1.14,20.16,22.94,.52,index%2 ? .27 : .45,1.04));
}
const clocks = [[0,-1],[0,1]].map(normal => {
  const y=belfryCentre[1]+2.135*normal[1];
  const point=[belfryCentre[0],y];
  return hull([...facePoints(point,normal,circle([0,19.37],.62,16),-.12),
    ...facePoints(point,normal,circle([0,19.45],.47,16),.09)]);
});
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

const parts = [nave,choir,vestry,chimney,westGable,squareTower,transition,belfry,rim,spire,
  spireDormer,stairs,stairCap,...piers,...clocks];
const church = weldExportSolid(union(parts).subtract(union(openings)).simplify(.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported.slice(0,30)));
const sections=church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(section => section.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Torenkerk (Gapinge)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17.42,-2.72],[-17.48,-.10],[-17.43,2.55],[-16.91,4.82],
    [-15.64,6.32],[-13.98,7.79],[-11.95,7.30],[-9.21,7.86],[-6.74,7.22],[-4.21,7.26],
    [-1.41,7.87],[1.17,7.20],[3.80,7.11],[6.19,7.04],[8.76,7.05],[11.96,7.72],
    [13.32,6.48],[15.32,4.90],[16.77,3.07],[16.51,.59],[17.04,-1.65],[15.96,-3.70],
    [13.47,-5.43],[12.26,-6.55],[12.09,-8.92],[10.41,-10.51],[7.61,-10.50],[5.19,-9.26],
    [5.06,-6.14],[2.57,-6.62],[-.23,-6.16],[-2.81,-6.15],[-5.35,-6.51],[-7.75,-6.11],
    [-10.12,-6.05],[-12.67,-6.56],[-14.64,-5.53],[-14.65,-2.94]],
  replacesBuildings:['NL.IMBAG.Pand.0717100000019177'],
  description:'Laatgotische Mariakerk met driezijdig koor, aangebouwde sacristie en half ingebouwde achtkantige westtoren.',
  realWorld:{address:'Dorpsstraat 25, Gapinge',construction:'vijftiende eeuw, schip verhoogd omstreeks 1500',
    monumentStatus:'rijksmonument 37011',bagRecordedYear:1687,bagFootprintM2:345.33,
    groundNapM:groundNap,naveRidgeNapM:17.92,highestAHNNapM:31.679,spireTopNapM:31.68},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/37011',
    'https://www.openmonumentendag.nl/monument/protestantse-kerk-gapinge/',
    'https://commons.wikimedia.org/wiki/Category:Torenkerk_(Gapinge)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0717100000019177',
    'https://www.ahn.nl/ahn-viewer'],
}});
