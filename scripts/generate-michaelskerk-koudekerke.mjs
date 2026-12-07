import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'michaelskerk-koudekerke';
const origin = [27685,389753];
const angle = .06 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.824;
const base = -0.75;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(40)));
}

const nave = roofed([[-13.10,-5.06],[9.28,-5.06],[9.30,5.60],[8.65,5.60],
  [8.64,5.25],[-3.70,5.29],[-8.75,5.32],[-13.11,5.34]],[
  [.008,1.551,16.486],[-.006,-1.571,17.591],
  [1.635,-.004,30.982],[-1.553,.002,23.431],
]);
const porch = roofed([[-15.86,-2.79],[-12.85,-2.78],[-12.85,3.21],[-15.86,3.22]],[
  [.004,1.126,8.731],[.031,-1.138,9.955],[1.43,-.015,29.683],
]);
const vestry = roofed([[9.10,-2.75],[16.04,-2.74],[16.04,6.01],[15.54,5.62],
  [9.07,5.62]], [[-.001,-.009,7.828]]);
const vestryHatch = hull([...ring3(rect(9.06,3.70,10.36,5.08),relative(7.62)),
  [9.20,3.72,relative(8.76)],[9.20,5.07,relative(8.76)],
]);
const chimneys = [
  roofed(rect(-9.13,-.03,-8.22,.84),[[0,0,17.94]]),
  roofed(rect(3.92,-.13,4.78,.74),[[0,0,18.05]]),
];

const shaftFoot = rect(-3.73,-1.31,-.85,1.81);
const shaftTop = rect(-3.64,-1.20,-.94,1.70);
const shaft = hull([...ring3(shaftFoot,relative(14.03)),...ring3(shaftTop,relative(19.02))]);
const clockStage = hull([
  ...ring3(rect(-3.61,-1.16,-.98,1.66),relative(18.86)),
  ...ring3(rect(-3.59,-1.09,-1.01,1.60),relative(21.86)),
]);
const belfry = hull([
  ...ring3(rect(-3.55,-1.08,-1.03,1.59),relative(21.66)),
  ...ring3(rect(-3.54,-1.07,-1.04,1.58),relative(24.68)),
]);
const cornices = [
  hull([...ring3(rect(-3.57,-1.07,-1.02,1.59),relative(21.69)),
    ...ring3(rect(-3.69,-1.21,-.91,1.73),relative(21.92)),
    ...ring3(rect(-3.69,-1.21,-.91,1.73),relative(22.02)),
  ]),
  hull([...ring3(rect(-3.54,-1.07,-1.04,1.58),relative(24.28)),
    ...ring3(rect(-3.86,-1.40,-.72,1.90),relative(24.80)),
    ...ring3(rect(-3.86,-1.40,-.72,1.90),relative(24.97)),
  ]),
];
const spireFoot = rect(-3.75,-1.30,-.83,1.80);
const spireShoulder = rect(-3.36,-.84,-1.19,1.35);
const spireBoot = hull([
  ...ring3(spireFoot,relative(24.89)),...ring3(spireShoulder,relative(25.50)),
]);
const spire = hull([
  ...ring3(spireShoulder,relative(25.43)),[-2.25,.25,relative(28.646)],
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
// Het tweede vlak aan de voet van de steunberen laat het versneden metselwerk aflezen.
function twoStagePier(point,normal,width,head,reach) {
  const high = pier(point,normal,width,head,reach*.66);
  const low = pier(point,normal,width+.12,5.28,reach);
  return high.add(low);
}
for (const [x,width,reach] of [[-12.72,.60,.71],[-8.48,.61,.72],[-4.09,.75,.75],
  [.36,.58,.76],[4.65,.69,.79],[8.98,.65,.82]]) {
  const y = x < -8.65 ? 5.34 : x > 8.76 ? 5.60 : 5.28;
  piers.push(twoStagePier([x,y],[0,1],width,8.24,reach));
}
for (const [x,width,reach] of [[-12.88,.43,.57],[-8.41,.63,.58],[-4.02,.76,.58],
  [.21,.57,.60],[4.50,.69,.60],[8.89,.77,.61]]) {
  piers.push(twoStagePier([x,-5.06],[0,-1],width,8.16,reach));
}

const vestryPiers = [
  pier([15.49,-2.73],[0,-1],.86,8.76,.11),
  pier([15.51,5.63],[0,1],.87,8.73,.14),
];
const openings = [
  niche([-15.85,.21],[-1,0],2.14,2.77,6.20,.19,.59),
  niche([-14.49,-2.78],[0,-1],.86,3.77,6.15,.22,.33),
  niche([-14.49,3.22],[0,1],.86,3.77,6.15,.22,.33),
  niche([10.71,-2.75],[0,-1],1.70,2.72,6.45,.78,.42,1.51),
  niche([14.24,-2.74],[0,-1],1.57,3.50,6.43,.83,.44,1.56),
  niche([16.04,-.91],[1,0],1.55,3.52,6.48,.86,.46,1.57),
  niche([16.04,1.64],[1,0],1.55,3.52,6.48,.86,.46,1.57),
  niche([16.04,4.20],[1,0],1.56,3.52,6.48,.86,.46,1.57),
  niche([9.90,5.62],[0,1],.93,2.79,6.31,.45,.37),
  niche([-2.28,-1.24],[0,-1],.92,16.96,18.30,.14,.33),
  niche([-2.28,1.71],[0,1],.94,16.99,18.30,.14,.34),
];
for (const x of [-10.54,-6.25,-1.95,2.36,6.64]) {
  openings.push(
    niche([x,-5.06],[0,-1],1.74,4.96,7.98,.97,.44,1.57),
    niche([x,5.30],[0,1],1.72,4.98,7.99,.98,.44,1.55),
  );
}
for (const [point,normal] of [[[ -1.04,.25],[1,0]],[[-3.55,.25],[-1,0]],
  [[-2.29,-1.07],[0,-1]],[[-2.29,1.58],[0,1]]]) {
  openings.push(niche(point,normal,1.41,22.17,24.22,.60,.58,1.13));
}

const clocks = [[[-1.00,.24],[1,0]],[[-3.60,.24],[-1,0]],
  [[-2.30,-1.10],[0,-1]],[[-2.30,1.60],[0,1]]].map(([point,normal]) =>
  hull([...facePoints(point,normal,circle([0,20.43],.69,18),-.13),
    ...facePoints(point,normal,circle([0,20.53],.49,18),.08)]),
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

const solid = union([nave,porch,vestry,vestryHatch,shaft,clockStage,belfry,
  spireBoot,spire,...cornices,...chimneys,...piers,...vestryPiers,...clocks]).subtract(union(openings));
const church = weldExportSolid(solid.simplify(.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported.slice(0,30)));
const sections = church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(section => section.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Michaëlskerk (Koudekerke)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17.18,-4.12],[-17.35,-1.92],[-17.30,.24],[-17.29,2.61],
    [-17.19,4.40],[-14.43,4.47],[-14.29,6.73],[-12.79,7.48],[-10.56,6.79],
    [-8.50,7.41],[-6.30,6.82],[-4.08,7.42],[-2.04,6.84],[.33,7.46],[2.36,6.85],
    [4.67,7.45],[6.62,6.77],[8.97,7.50],[11.13,7.03],[13.17,7.14],[15.48,7.41],
    [17.36,7.12],[17.52,4.99],[17.43,2.64],[17.53,.22],[17.42,-2.08],
    [16.97,-4.10],[14.15,-4.08],[11.64,-4.18],[10.78,-6.14],[8.76,-7.04],
    [6.65,-6.51],[4.51,-7.04],[2.43,-6.52],[.19,-7.05],[-1.99,-6.53],
    [-4.02,-7.04],[-6.30,-6.53],[-8.41,-7.06],[-10.58,-6.53],[-12.92,-7.04],
    [-14.45,-6.18],[-14.36,-4.04]],
  replacesBuildings:['NL.IMBAG.Pand.0717100000005173'],
  description:'Walcherse zaalkerk onder een steil schilddak met vierkante houten dakruiter, westportaal en neogotische consistorie.',
  realWorld:{address:'Dorpsplein 1, Koudekerke',construction:'omstreeks 1614, ingrijpend verbouwd in 1836',
    monumentStatus:'rijksmonument 36861',bagRecordedYear:1600,bagFootprintM2:310.32,groundNapM:groundNap,
    naveRidgeNapM:17.04,highestAHNNapM:28.646,spireTopNapM:28.646},
  sources:['https://kennis.cultureelerfgoed.nl/index.php/Monumenten/36861',
    'https://pknkoudekerke.nl/wp-content/uploads/2021/02/Bouwhistorische-verkenning-Michaelskerk.pdf',
    'https://commons.wikimedia.org/wiki/Category:Michaëlskerk_(Koudekerke)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0717100000005173',
    'https://www.ahn.nl/ahn-viewer'],
}});
