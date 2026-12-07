import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'eben-haezer-nieuw-en-sint-joosland';
const origin = [34840,389634];
const angle = 44.95 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.777;
const base = -0.75;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(40)));
}

const naveRoof = [[-.006,.784,13.603],[-.009,-.788,13.425]];
const nave = roofed([[-12.32,-5.65],[-7.60,-5.64],[1.68,-5.64],[6.36,-5.65],
  [6.36,5.55],[-3.29,5.52],[-12.35,5.48]],naveRoof);
const eastHip = roofed([[5.15,-5.64],[5.94,-5.66],[10.61,-3.12],[11.03,-2.84],
  [11.03,2.60],[6.39,5.26],[6.37,5.69],[5.15,5.65]],[
  ...naveRoof,[-.442,.673,15.854],[-.402,-.739,15.577],[-.840,-.013,18.265],
]);
const vestry = roofed([[10.43,-2.87],[15.07,-2.72],[16.52,-1.22],[16.50,.88],
  [15.05,2.47],[12.23,2.45],[12.22,3.75],[10.52,3.74]],[
  [-.047,-.833,8.802],[-.039,.861,9.013],[-.898,-.019,20.882],
]);
const frontWings = roofed([[-12.76,-5.15],[-12.31,-6.05],[-11.87,-6.00],
  [-11.74,5.82],[-12.20,5.88],[-12.77,5.48]],[
  [-.006,.784,13.894],[-.009,-.788,13.740],
]);
const towerFoot = [[-15.29,-1.61],[-14.86,-2.02],[-13.78,-1.81],[-12.28,-1.72],
  [-12.28,1.58],[-14.86,1.85],[-15.24,1.39]];
const towerShaft = hull([
  ...ring3(towerFoot,base),...ring3(rect(-15.13,-1.50,-11.98,1.49),relative(13.45)),
]);
const stairFoot = circle([-12.48,-1.77],1.27,12,Math.PI/12);
const stairTower = prism(stairFoot,base,relative(9.98));
const stairCap = hull([...ring3(stairFoot,relative(9.88)),[-12.28,-1.52,relative(11.02)]]);
const belfry = hull([
  ...ring3(rect(-15.09,-1.42,-12.06,1.43),relative(13.28)),
  ...ring3(rect(-14.97,-1.37,-12.32,1.28),relative(18.86)),
]);
const topRim = hull([
  ...ring3(rect(-14.97,-1.36,-12.33,1.27),relative(18.54)),
  ...ring3(rect(-15.17,-1.58,-12.11,1.49),relative(18.85)),
  ...ring3(rect(-15.17,-1.58,-12.11,1.49),relative(19.04)),
]);
const spireFoot = rect(-15.10,-1.51,-12.20,1.41);
const spireNeck = rect(-14.55,-.99,-12.66,.94);
const spireBoot = hull([
  ...ring3(spireFoot,relative(18.99)),...ring3(spireNeck,relative(19.85)),
]);
const spire = hull([
  ...ring3(spireNeck,relative(19.80)),[-13.435,-.365,relative(24.963)],
]);
const dormer = hull([...ring3(rect(-15.03,-.57,-13.80,.49),relative(18.86)),
  [-14.18,-.05,relative(21.28)],[-13.71,-.05,relative(21.22)],
]);
const northDormer = hull([...ring3(rect(-14.20,.40,-13.21,1.33),relative(18.87)),
  [-13.72,.80,relative(21.00)],[-13.70,.22,relative(20.96)],
]);
const southDormer = hull([...ring3(rect(-14.20,-1.38,-13.16,-.48),relative(18.88)),
  [-13.70,-.83,relative(21.00)],[-13.69,-.27,relative(20.96)],
]);

function roofVent(x,y,sign) {
  return hull([...ring3(rect(x-.49,y-.40,x+.49,y+.40),relative(10.24)),
    [x,y+sign*.40,relative(12.68)],[x,y-sign*.53,relative(13.35)],
  ]);
}
const roofVents = [roofVent(-5.84,-3.68,-1),roofVent(3.35,-3.64,-1),
  roofVent(-5.84,3.58,1),roofVent(3.35,3.54,1)];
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
for (const x of [-12.02,-7.59,-3.01,1.42,6.12]) {
  piers.push(pier([x,-5.65],[0,-1],.55,9.17,.43),
    pier([x+.09,5.49],[0,1],.51,9.32,.42));
}
piers.push(
  pier([10.67,-3.07],[.54,-.84],.58,8.85,.29),
  pier([10.45,3.03],[.58,.81],.64,8.89,.32),
  pier([-15.02,1.44],[-1,0],.53,13.17,.22),
  pier([-15.09,-1.39],[-1,0],.52,13.15,.22),
);

const openings = [
  niche([-15.15,-.02],[-1,0],1.97,1.75,6.01,1.05,.58,1.39),
  cut([-15.16,.00],[-1,0],circle([0,8.41],.87,18),.54,i=>i<=9),
  niche([-15.15,-.49],[-1,0],.50,10.48,12.19,.25,.30),
  niche([-15.15,.48],[-1,0],.50,10.48,12.19,.25,.30),
  niche([-12.76,-3.74],[-1,0],1.56,4.32,8.93,1.07,.42,1.58),
  niche([-12.76,3.75],[-1,0],1.58,4.32,8.91,1.08,.42,1.57),
  niche([16.51,-.14],[1,0],1.46,3.35,5.84,.49,.42,1.10),
  niche([-14.82,-.04],[-1,0],.55,19.77,20.37,.12,.43),
  niche([-13.71,1.10],[0,1],.49,19.70,20.33,.16,.29),
  niche([-13.70,-1.15],[0,-1],.49,19.70,20.33,.16,.29),
];
for (const x of [-9.77,-5.39,-.82,3.79]) {
  openings.push(
    niche([x,-5.65],[0,-1],1.70,4.26,8.51,.94,.43,1.58),
    niche([x,5.51],[0,1],1.71,4.28,8.55,.97,.45,1.56),
  );
}
openings.push(niche([8.18,-4.43],[.50,-.866],1.45,4.31,8.35,.93,.58,1.54),
  niche([8.15,4.32],[.49,.872],1.44,4.33,8.38,.93,.58,1.54));
for (const [point,normal] of [[[-15.03,-.03],[-1,0]],[[-12.25,-.03],[1,0]],
  [[-13.65,1.34],[0,1]],[[-13.66,-1.39],[0,-1]]]) {
  openings.push(niche(point,normal,1.28,14.24,17.90,1.03,.47,1.54));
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

const solid = union([nave,eastHip,vestry,frontWings,towerShaft,stairTower,stairCap,
  belfry,topRim,spireBoot,spire,dormer,northDormer,southDormer,...roofVents,...piers])
  .subtract(union(openings));
const church = weldExportSolid(solid.simplify(.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported.slice(0,30)));
const sections = church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(section => section.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Eben Haëzer (Nieuw- en Sint Joosland)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-16.65,-2.35],[-16.72,-.06],[-16.65,2.37],[-15.18,3.23],
    [-14.22,4.77],[-13.86,6.61],[-12.14,7.24],[-9.94,6.71],[-7.54,7.31],
    [-5.40,6.72],[-3.14,7.33],[-.86,6.75],[1.35,7.36],[3.90,6.80],
    [6.36,7.17],[8.29,5.83],[9.90,5.03],[12.79,4.81],[14.93,3.95],
    [17.02,2.52],[18.00,.77],[18.03,-1.23],[17.31,-3.07],[15.50,-4.09],
    [12.83,-4.35],[10.64,-4.52],[8.31,-6.11],[6.42,-7.38],[3.99,-6.93],
    [1.50,-7.52],[-.79,-7.02],[-2.97,-7.42],[-5.34,-6.96],[-7.42,-7.41],
    [-9.70,-6.94],[-12.18,-7.42],[-13.94,-6.45],[-14.04,-4.39],[-15.09,-3.51]],
  replacesBuildings:['NL.IMBAG.Pand.0687100000030112'],
  description:'Neogotische zaalkerk met gemetselde westtoren, slanke spits, lage consistorie en spitsboogvensters.',
  realWorld:{address:'Kerkplein 1, Nieuw- en Sint Joosland',construction:'1882–1883',
    monumentStatus:'gemeentelijk monument',bagRecordedYear:1882,bagFootprintM2:287.08,
    groundNapM:groundNap,naveRidgeNapM:13.60,highestAHNNapM:24.963,spireTopNapM:24.963},
  sources:['https://pknieuwensintjooslandritthem.nl/geschiedenis/geschiedenis-kerk-nieuw-en-sint-joosland/',
    'https://www.zeeland.com/nl-nl/visit/532_nl/eben-ha-c3-abzer-kerk',
    'https://commons.wikimedia.org/wiki/Category:Eben_Ha%C3%ABzerkerk,_Nieuw_en_Sint_Joosland',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0687100000030112',
    'https://www.ahn.nl/ahn-viewer'],
}});
