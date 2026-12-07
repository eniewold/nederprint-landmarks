import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nieuwe-kerk-utrecht';
const origin = [137720,456816];
const angle = 41.43 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.541;
const base = -0.75;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(32)));
}

const entranceNave = roofed([[-20.34,-5.90],[-3.13,-6.00],[-3.14,6.17],[-20.34,6.04]],[
  [-0.008,0.994,17.697],[-0.001,-0.989,17.925],
]);
const rearNave = roofed([[-3.45,-6.05],[10.38,-6.05],[10.51,6.49],[-3.52,6.18]],[
  [0.018,-0.994,17.939],[0.013,1.001,17.816],
]);
const southTransept = roofed([[-9.60,-9.87],[3.32,-9.84],[3.24,0.04],[-9.71,0.11]],[
  [1.007,-0.035,21.135],[-0.993,-0.020,14.363],
]);
const northTransept = roofed([[-9.94,-0.19],[3.20,-0.11],[3.20,10.02],[-9.94,10.01]],[
  [0.986,0.013,21.138],[-1.001,0.034,14.256],
]);

// De lage zijkappen en de platte achterbouw volgen de gemeten dakvlakken.
const southFrontWing = roofed([[-13.93,-9.88],[-9.42,-9.87],[-9.39,-5.85],[-13.95,-5.84]],[
  [0.025,0.988,16.422],[0.030,-1.027,0.566],[1.018,-0.017,20.329],
]);
const northFrontWing = roofed([[-13.42,5.91],[-9.73,5.90],[-9.75,10.02],[-13.42,10.02]],[
  [0.027,-0.996,20.052],[0.022,0.956,4.152],[0.982,-0.011,22.962],
]);
const southRearWing = roofed([[3.04,-9.82],[6.79,-9.76],[6.86,-6.03],[2.98,-6.03]],[
  [-0.048,1.027,20.272],[-0.045,-1.04,3.953],[-0.962,-0.009,16.234],
]);
const northRearWing = roofed([[2.95,6.02],[6.83,6.04],[6.86,10.04],[2.84,10.03]],[
  [-0.029,0.954,4.281],[-0.027,-1.007,20.271],[-1.022,-0.007,16.698],
]);
const rear = roofed([[6.42,-9.77],[17.73,-9.72],[17.88,10.05],[6.39,10.04]],
  [[-0.011,-0.007,6.619]]);
const crossingOutline = rect(-4.52,-0.83,-2.50,0.48);
const crossingVent = roofed(crossingOutline,[[-0.049,-0.016,19.979]]);
const crossingRoof = hull([
  ...ring3(rect(-4.48,-0.79,-2.54,0.44),relative(20.08)),
  ...ring3(rect(-4.00,-0.47,-3.02,0.12),relative(20.59)),
  [-3.51,-0.18,relative(20.78)],
]);

// De twee torens bij de entree hebben een verschillende kap en hoogte.
const tallFoot = [[-20.32,-6.23],[-16.65,-6.15],[-16.65,-2.87],[-20.32,-2.84]];
const tallHead = [[-20.23,-6.16],[-16.71,-6.09],[-16.71,-2.96],[-20.25,-2.94]];
const shortFoot = [[-20.34,2.77],[-16.72,2.80],[-16.72,6.16],[-20.34,6.31]];
const shortHead = [[-20.26,2.83],[-16.76,2.88],[-16.76,6.14],[-20.26,6.24]];
const tall = hull([...ring3(tallFoot,base),...ring3(tallHead,relative(21.10))]);
const short = hull([...ring3(shortFoot,base),...ring3(shortHead,relative(18.47))]);

function cornice(inner,outer,nap) {
  return hull([...ring3(inner,relative(nap-0.46)),...ring3(outer,relative(nap)),
    ...ring3(outer,relative(nap+0.12))]);
}
const tallRim = [[-20.37,-6.29],[-16.57,-6.22],[-16.57,-2.84],[-20.37,-2.81]];
const shortRim = [[-20.38,2.69],[-16.63,2.74],[-16.63,6.27],[-20.38,6.38]];
const tallCornice = cornice(rect(-20.18,-6.04,-16.77,-3.04),tallRim,21.06);
const shortCornice = cornice(rect(-20.19,2.93,-16.83,6.05),shortRim,18.43);
const tallCentre = [-18.51,-4.58];
const tallSpire = hull([...ring3(tallHead,relative(21.09)),[...tallCentre,relative(27.93)]]);
const shortSpire = hull([...ring3(shortHead,relative(18.51)),[-18.59,4.68,relative(20.96)]]);
const spireDormer = roofed(rect(-19.07,-5.38,-18.04,-4.59),[
  [2.78,0,76.40],[-2.90,0,-28.54],[0,2.40,36.55],
]);

const westGable = roofed(rect(-20.40,-2.89,-19.19,2.89),[
  [-0.008,0.994,17.86],[-0.001,-0.989,18.08],
]);
const porch = roofed(rect(-20.97,-2.14,-19.97,2.19),[
  [0,1.29,8.48],[0,-1.29,8.55],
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
    const phi=Math.PI*i/8;
    profile.push([r*Math.cos(phi),head-rise+rise*Math.sin(phi)**power]);
  }
  return cut(point,normal,profile,depth,i => i>=2);
}

function dial(point,normal) {
  return hull([
    ...facePoints(point,normal,circle([0,19.65],0.71,18),-0.14),
    ...facePoints(point,normal,circle([0,19.78],0.53,18),0.11),
  ]);
}

const mainRecesses = [
  niche([-3.52,-0.83],[0,-1],0.92,18.95,19.90,0.23,0.25),
  niche([-3.52,0.48],[0,1],0.92,18.96,19.90,0.23,0.25),
  niche([-20.97,0.03],[-1,0],2.65,2.64,6.83,1.26,0.69),
  cut([-20.40,0.03],[-1,0],circle([0,16.14],0.53,16),0.38,i => i<=8),
  niche([-20.32,-4.52],[-1,0],1.28,2.59,5.54,0.66,0.39),
  niche([-20.34,4.62],[-1,0],1.28,2.61,5.56,0.67,0.39),
  cut([-20.32,-4.52],[-1,0],circle([0,7.44],0.59,16),0.35,i => i<=8),
  cut([-20.34,4.62],[-1,0],circle([0,7.44],0.59,16),0.35,i => i<=8),
  cut([-3.37,-9.86],[0,-1],circle([0,16.42],0.51,16),0.30,i => i<=8),
  cut([-3.34,10.02],[0,1],circle([0,16.41],0.51,16),0.30,i => i<=8),
];
for (const [y,head] of [[-2.06,13.63],[-1.02,14.13],[0.02,14.35],[1.06,14.13],[2.10,13.63]]) {
  mainRecesses.push(niche([-20.40,y],[-1,0],0.92,8.47,head,0.51,0.49));
}
for (const [x,head] of [[-5.46,13.69],[-4.41,14.28],[-3.36,14.56],[-2.31,14.28],[-1.26,13.69]]) {
  mainRecesses.push(niche([x,-9.86],[0,-1],0.93,8.46,head,0.50,0.47));
  mainRecesses.push(niche([x,10.02],[0,1],0.93,8.46,head,0.50,0.46));
}
for (const x of [-15.25,8.25]) {
  mainRecesses.push(niche([x,-6.02],[0,-1],1.24,8.07,11.38,0.58,0.34));
  mainRecesses.push(niche([x,6.20],[0,1],1.23,8.07,11.40,0.58,0.34));
}

const dials = [];
for (const [at,normal] of [
  [[-20.25,-4.56],[-1,0]],[[-16.71,-4.58],[1,0]],
  [[-18.49,-6.10],[0,-1]],[[-18.49,-2.94],[0,1]],
]) {
  const [nx,ny] = normal;
  const offset = w => [at[0]-w*ny,at[1]+w*nx];
  dials.push(dial(at,normal));
  for (const w of [-0.89,0.89]) {
    mainRecesses.push(niche(offset(w),normal,0.93,16.37,18.71,0.50,0.35,1.32));
  }
  if (nx === -1 || ny === -1) {
    for (const w of [-0.61,0.61]) {
      mainRecesses.push(niche(offset(w),normal,0.90,10.11,11.53,0.39,0.32));
      mainRecesses.push(niche(offset(w),normal,0.90,12.76,14.13,0.38,0.33));
    }
  }
}

for (const [at,normal] of [
  [[-20.27,4.57],[-1,0]],[[-16.77,4.53],[1,0]],
  [[-18.55,2.86],[0,-1]],[[-18.55,6.17],[0,1]],
]) {
  const [nx,ny] = normal;
  const offset = w => [at[0]-w*ny,at[1]+w*nx];
  for (const w of [-0.93,0,0.93]) {
    mainRecesses.push(niche(offset(w),normal,0.90,15.20,17.12,0.44,0.25));
  }
  if (nx === -1 || ny === 1) {
    for (const w of [-0.62,0.62]) {
      mainRecesses.push(niche(offset(w),normal,0.90,10.13,11.47,0.36,0.29));
      mainRecesses.push(niche(offset(w),normal,0.90,12.74,14.16,0.40,0.30));
    }
  }
}
for (const x of [-12.66,-10.77]) {
  mainRecesses.push(niche([x,-9.88],[0,-1],0.99,3.96,6.03,0.41,0.31));
  mainRecesses.push(niche([x,10.02],[0,1],0.99,4.00,6.03,0.41,0.31));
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

const church = weldExportSolid(union([entranceNave,rearNave,southTransept,northTransept,southFrontWing,
  northFrontWing,southRearWing,northRearWing,rear,crossingVent,crossingRoof,tall,short,tallCornice,shortCornice,
  tallSpire,shortSpire,spireDormer,westGable,porch,...dials]).subtract(union(mainRecesses)).simplify(0.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported));
const sections=church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(s => s.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Nieuwe Kerk (Utrecht)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-22.19,-6.40],[-22.31,-3.70],[-22.31,-0.94],[-22.33,1.97],[-22.17,4.75],
    [-21.79,7.28],[-18.85,7.64],[-15.72,7.50],[-14.43,10.94],[-11.09,11.15],
    [-7.13,11.25],[-3.00,11.29],[1.57,11.32],[6.54,11.34],[11.68,11.43],
    [16.68,11.50],[19.17,10.26],[19.08,6.13],[19.06,1.30],[18.97,-3.43],
    [18.96,-8.25],[16.65,-11.16],[12.06,-11.14],[6.99,-11.18],[1.50,-11.29],
    [-3.23,-11.28],[-7.72,-11.24],[-12.25,-11.24],[-14.82,-9.91],[-17.13,-7.42]],
  replacesBuildings:['NL.IMBAG.Pand.0344100000007174'],
  description:'Neoromaanse kruiskerk met twee ongelijke torens, vijf hoge rondboogvensters boven de entree en lage aanbouwen.',
  realWorld:{address:'Bollenhofsestraat 138A, Utrecht',architect:'C.B. Posthumus Meyjes',
    construction:'1910',monumentStatus:'gemeentelijk monument',bagFootprintM2:707.91,
    groundNapM:groundNap,naveRidgeNapM:18.04,highestAHNNapM:27.094,spireTopNapM:27.93},
  sources:['https://www.archimon.nl/utrecht/utrecht2.html',
    'https://omgevingsvisie.utrecht.nl/fileadmin/uploads/documenten/zz-omgevingsvisie/thematisch-beleid/erfgoed/Bijlagen-Utrechtse-visie-religieus-erfgoed.pdf#page=38',
    'https://commons.wikimedia.org/wiki/Category:Nieuwe_Kerk,_Utrecht',
    'https://www.cultureelerfgoed.nl/site/binaries/site-content/collections/documents/2013/01/01/kerkkappen-in-nederland-1800-1970/Kerkkappen%2Bin%2BNederland_1800-1970.pdf#page=101',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000007174',
    'https://www.ahn.nl/ahn-viewer'],
}});
