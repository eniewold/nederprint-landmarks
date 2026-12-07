import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nederlands-hervormde-kerk-zijderveld';
const origin = [137992,439498];
const angle = 13.84 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 3.207;
const base = -0.75;
const relative = nap => nap - groundNap;
function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(40)));
}


const roofPlanes = [[-.017,1.348,14.716],[-.005,-1.399,15.421]];
const nave = roofed([[-10.35,-4.32],[5.00,-4.32],[5.05,4.42],[-10.35,4.40]],roofPlanes);
const choir = roofed([[4.72,-4.31],[5.04,-3.84],[7.89,-1.91],[8.65,-1.25],
  [8.62,2.25],[7.55,2.68],[4.36,4.54],[4.71,4.54]],
  [...roofPlanes,[-1.85,-.076,24.497],[-.718,-1.41,19.047],[-.937,1.397,19.664]]);

const vestry = roofed([[7.50,-1.52],[8.71,-2.90],[8.7,-4.33],[13.41,-4.34],
  [13.41,3.29],[7.54,3.29]],
  [[.033,-1.48,11.812],[-.011,.575,8.631]]);
const vestryCap = roofed([[8.52,-1.61],[13.41,-1.61],[13.41,3.29],[8.52,3.29]],[
  [1.415,.009,-4.666],[-1.404,-.014,26.517],[.033,-1.48,11.812],[-.049,1.529,10.445],
]);

// De westgevel en de huidige torenvorm stammen uit de negentiende eeuw.
const westGable = roofed(rect(-10.52,-4.61,-9.75,4.59),
  [[0,1.38,15.03],[0,-1.42,15.74]]);
const towerBase = prism(rect(-12.61,-1.96,-8.33,1.74),base,relative(10.98));
const middle = hull([
  ...ring3(rect(-12.51,-1.86,-8.15,1.65),relative(10.72)),
  ...ring3(rect(-12.43,-1.79,-7.95,1.63),relative(15.96)),
]);
const belfry = hull([
  ...ring3(rect(-12.36,-1.68,-7.95,1.58),relative(15.84)),
  ...ring3(rect(-12.32,-1.65,-7.92,1.57),relative(19.42)),
]);
function towerBand(inner,outer,nap) {
  return hull([...ring3(inner,relative(nap-.46)),...ring3(outer,relative(nap-.11)),
    ...ring3(outer,relative(nap+.05))]);
}
const rims = [
  towerBand(rect(-12.56,-1.91,-8.34,1.70),rect(-12.67,-2.02,-8.19,1.80),10.99),
  towerBand(rect(-12.39,-1.72,-8.09,1.55),rect(-12.54,-1.91,-7.78,1.74),15.99),
  towerBand(rect(-12.30,-1.63,-7.97,1.54),rect(-12.55,-1.84,-7.71,1.79),19.43),
];

const spireCentre = [-10.06,-.13];
const spire = hull([
  ...ring3(circle(spireCentre,1.15,8,Math.PI/8),relative(19.37)),
  ...ring3(circle(spireCentre,.24,8,Math.PI/8),relative(29.31)),
]);

function pinnacle(x,y,foot,head,tip,width=.9) {
  const edge = width / 2;
  const shaft = rect(x-edge,y-edge,x+edge,y+edge);
  const crown = rect(x-edge-.07,y-edge-.07,x+edge+.07,y+edge+.07);
  return union([
    prism(shaft,relative(foot),relative(head)),
    hull([...ring3(shaft,relative(head-.24)),...ring3(crown,relative(head+.03)),
      [x,y,relative(tip)]]),
  ]);
}
const pinnacles = [
  ...[-11.80,-8.45].flatMap(x => [-1.14,1.08].map(y => pinnacle(x,y,18.79,20.23,21.08))),
  pinnacle(-9.85,-4.53,base+groundNap,8.94,10.21,.91),
  pinnacle(-9.84,4.37,base+groundNap,8.96,10.21,.90),
];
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


const piers = [
  pier([-2.29,-4.30],[0,-1],.90,7.99,.70),
  pier([4.20,-4.26],[0,-1],.94,8.39,.69),
  pier([4.00,4.39],[0,1],.90,8.40,.73),
];

function lancet(point,normal,width,sill,head,depth) {
  return niche(point,normal,width,sill,head,.74,depth,1.30);
}

const openings = [
  niche([-12.61,-.11],[-1,0],1.96,3.27,7.66,1.30,.54,1.36),
  cut([-12.61,-.11],[-1,0],circle([0,9.30],.53,18),.36,i => i<=9),
  lancet([-10.48,-3.48],[-1,0],1.14,4.99,8.44,.37),
  lancet([-10.48,3.24],[-1,0],1.14,4.99,8.46,.38),
  lancet([6.43,3.32],[.51,.86],1.50,4.77,8.34,.40),
  lancet([6.28,-3.28],[.56,-.83],1.54,4.78,8.35,.41),
  niche([13.41,-2.91],[1,0],1.16,4.36,6.12,.28,.31),
  niche([13.41,1.31],[1,0],1.14,4.35,6.15,.28,.31),
  niche([11.00,-4.34],[0,-1],1.49,3.25,6.00,.31,.41),
];
for (const x of [-7.72,-4.45,-1.21,2.02]) {
  openings.push(lancet([x,-4.32],[0,-1],1.31,4.72,7.95,.43));
  openings.push(lancet([x,4.40],[0,1],1.35,4.76,8.00,.44));
}
for (const y of [-.60,.39]) {
  openings.push(niche([-12.48,y],[-1,0],.70,11.36,12.81,.27,.25));
  openings.push(niche([-12.45,y],[-1,0],.70,13.70,15.02,.23,.27));
}
for (const [at,normal] of [
  [[-12.33,-.04],[-1,0]],[[-7.93,-.04],[1,0]], [[-10.08,-1.67],[0,-1]],[[-10.08,1.58],[0,1]],
]) {
  const [nx,ny] = normal;
  for (const w of [-.57,.57]) {
    const opening = [at[0]-w*ny,at[1]+w*nx];
    openings.push(niche(opening,normal,.87,16.18,nx === 1 ? 18.84 : 17.68,.37,.38,1.23));
  }
}
function clock(point,normal) {
  return hull([...facePoints(point,normal,circle([0,18.46],.71,20),-.09),
    ...facePoints(point,normal,circle([0,18.55],.53,20),.11)]);
}
const clocks = [clock([-12.32,-.05],[-1,0]),clock([-10.08,-1.65],[0,-1]),
  clock([-10.08,1.58],[0,1])];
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

const parts = [nave,choir,vestry,vestryCap,westGable,towerBase,middle,belfry,spire,
  ...rims,...pinnacles,...piers,...clocks];
const church = weldExportSolid(union(parts).subtract(union(openings)).simplify(.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported.slice(0,30)));
const sections=church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(section => section.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Nederlands Hervormde Kerk (Zijderveld)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-13.65,-2.59],[-13.79,-.08],[-13.63,2.35],[-11.72,3.83],
    [-11.48,5.75],[-9.01,5.62],[-6.33,5.57],[-3.70,5.62],[-.94,5.59],
    [1.79,5.59],[4.48,6.24],[7.26,4.82],[9.60,4.43],[12.12,4.41],[14.58,4.31],
    [14.55,1.72],[14.62,-.91],[14.58,-3.51],[13.44,-5.51],[10.78,-5.55],[8.22,-5.49],
    [6.25,-5.56],[4.60,-6.10],[2.12,-5.52],[-.60,-5.53],[-2.81,-6.16],[-5.37,-5.54],
    [-8.11,-5.57],[-10.76,-6.14],[-11.48,-4.88]],
  replacesBuildings:['NL.IMBAG.Pand.0620100000015140'],
  description:'Laatgotische dorpskerk met driezijdig koor, aangebouwde consistorie en vierkante westtoren met hoektorentjes.',
  realWorld:{address:'Kerkweg 1, Zijderveld',construction:'laatmiddeleeuws, westgevel en torenbekleding uit de negentiende eeuw',
    monumentStatus:'rijksmonument 15436',bagRecordedYear:1500,bagFootprintM2:203.53,
    groundNapM:groundNap,naveRidgeNapM:15.15,highestAHNNapM:29.304,spireTopNapM:29.31},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/15436',
    'https://nl.wikipedia.org/wiki/Hervormde_kerk_(Zijderveld)',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Zijderveld',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0620100000015140',
    'https://www.ahn.nl/ahn-viewer'],
}});
