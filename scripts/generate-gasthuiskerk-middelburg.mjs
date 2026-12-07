import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gasthuiskerk-middelburg';
const origin = [32044,391513];
const angle = -15.40 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 3.415;
const base = -0.75;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(40)));
}

const naveRoof = [[.012,1.709,18.626],[-.014,-1.686,30.226]];
const nave = roofed([[-18.69,-1.86],[-1.76,-1.78],[6.87,-1.84],[7.12,-.24],
  [6.25,8.95],[.10,9.05],[-9.90,8.95],[-14.56,8.96],[-17.18,9.27],
  [-18.43,2.4]],naveRoof);
const westGable = roofed([[-18.72,-1.85],[-17.99,-1.87],[-16.48,9.11],[-17.18,9.27],
  [-18.36,3.54]], [[.011,1.719,18.84],[-.014,-1.693,30.48]]);
const eastGable = roofed([[5.81,-1.81],[6.86,-1.81],[7.10,-.23],[6.32,8.93],
  [5.72,8.95]], [[.009,1.70,18.75],[-.014,-1.687,30.415]]);
const eastFinial = roofed(rect(5.58,2.99,6.52,4.14),[[0,0,25.52]]);
const choir = roofed([[6.42,-.49],[11.52,.83],[13.46,2.03],[13.06,7.99],
  [11.19,8.61],[6.26,7.65]], [
  [-.335,1.370,13.317],[.224,-1.380,19.691],[-1.57,-.165,35.00],
]);
const gate = roofed([[11.49,2.26],[14.93,2.81],[15.35,2.67],
  [14.63,6.72],[15.05,6.83],[14.96,7.49],[11.20,8.61]], [
  [-.58,-1.271,27.846],[-.803,1.157,19.171],[-1.501,-.197,33.48],
]);
const gateFinial = roofed(rect(14.20,4.46,15.11,5.37),[[0,0,12.76]]);

const hall = roofed([[5.90,-14.88],[11.94,-16.62],[12.22,-3.25],
  [5.72,-3.15],[6.07,-10.51]], [[1.192,-.018,1.789],[-1.202,.016,22.326]]);
const hallEnd = roofed([[10.65,-14.69],[11.98,-14.87],[12.22,-3.25],
  [10.62,-3.22]],[[.025,0,9.03]]);
const vestibule = roofed([[-1.22,-9.50],[3.64,-10.52],[6.09,-10.52],
  [6.05,-3.13],[2.67,-3.04],[-1.80,-1.77]],[
  [1.185,-.012,8.032],[-.027,-1.226,2.588],[0,0,9.45],
]);
const hallLink = roofed([[1.08,-10.39],[6.11,-10.51],[6.04,-1.72],[-1.98,-1.70],[-1.62,-2.32],[.36,-2.57]],
  [[-.144,.002,10.17],[0,.21,6.83]]);
const linkEave = roofed([[2.57,-10.49],[6.21,-10.48],[6.39,-3.15],[2.55,-3.03]],[
  [-.15,.002,10.197],
]);

function octagon(x,y,rx,ry) {
  return Array.from({length:8},(_,i) => {
    const phi=(i+.5)*Math.PI/4;
    return [x+rx*Math.cos(phi),y+ry*Math.sin(phi)];
  });
}

// De uitkragende klokkentoren steunt op een naar de gevel afgeschuinde console.
const corbel = hull([
  ...ring3(rect(-18.27,3.18,-17.29,3.94),relative(21.14)),
  ...ring3(rect(-18.92,2.93,-16.92,4.43),relative(22.40)),
]);
const tower = hull([
  ...ring3(rect(-18.79,3.04,-16.99,4.32),relative(22.30)),
  ...ring3(octagon(-17.72,3.62,1.30,1.28),relative(24.26)),
]);
const lantern = hull([
  ...ring3(octagon(-17.72,3.62,1.19,1.17),relative(24.12)),
  ...ring3(octagon(-17.60,3.61,1.18,1.23),relative(26.65)),
]);
const rim = hull([
  ...ring3(octagon(-17.61,3.61,1.10,1.13),relative(26.34)),
  ...ring3(octagon(-17.59,3.61,1.38,1.42),relative(26.65)),
  ...ring3(octagon(-17.59,3.61,1.37,1.41),relative(26.76)),
]);
const cupola = hull([
  ...ring3(octagon(-17.59,3.61,1.25,1.28),relative(26.67)),
  ...ring3(octagon(-17.48,3.58,1.17,1.21),relative(27.30)),
  ...ring3(octagon(-17.243,3.289,.44,.44),relative(27.835)),
]);
const roofDormer = hull([...ring3(rect(-11.45,5.95,-10.05,7.19),relative(16.90)),
  [-10.80,6.04,relative(20.64)],[-10.74,7.06,relative(19.76)],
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
function steppedPier(point,normal,width,head,reach) {
  const high = pier(point,normal,width,head,reach*.66);
  const low = pier(point,normal,width+.12,7.82,reach);
  return high.add(low);
}
for (const [x,y,width,reach] of [[-16.94,9.20,.78,.70],[-10.90,8.97,.80,.72],
  [-5.42,8.97,.92,.72],[.18,9.04,.94,.71],[5.64,8.95,.91,.68]]) {
  piers.push(steppedPier([x,y],[0,1],width,13.74,reach));
}
for (const x of [-14.45,-9.03,-3.51]) {
  piers.push(steppedPier([x,-1.81],[0,-1],.81,13.57,.18));
}
piers.push(
  steppedPier([-18.51,2.04],[-1,0],.83,13.82,.33),
  steppedPier([-18.14,4.25],[-1,0],.78,13.83,.40),
  steppedPier([10.67,8.40],[0,1],.72,10.52,.58),
  steppedPier([12.01,.92],[0,-1],.72,10.80,.55),
  steppedPier([14.91,7.15],[1,0],.88,10.02,.37),
  steppedPier([15.12,3.05],[1,0],.79,9.91,.24),
);

const frontNormal = [-.992,.126];
const openings = [
  niche([-18.30,3.47],frontNormal,2.72,3.40,11.02,1.21,.92,1.60),
  niche([-18.23,3.50],frontNormal,3.58,12.18,20.13,1.73,.80,1.55),
  niche([6.91,3.74],[1,0],3.40,15.01,18.49,1.76,.54,1.17),
  niche([12.80,1.62],[.48,-.88],1.90,5.72,11.85,.89,.53,1.10),
  niche([15.12,4.52],[.985,.174],2.65,3.52,7.03,.86,.92,1.02),
  niche([13.46,2.51],[0,-1],1.76,3.45,7.04,.49,.79,1.03),
  cut([15.10,4.67],[.985,.174],circle([0,8.85],.50,16),.37,i=>i<=8),
  niche([12.20,-8.40],[1,0],1.80,4.16,7.29,.29,.45),
  niche([12.10,-13.02],[1,0],1.64,4.93,7.87,.26,.44),
];
for (const x of [-13.84,-8.19,-2.62,2.96]) {
  openings.push(
    niche([x,8.99],[0,1],3.13,6.77,13.03,1.44,x < -10 ? .32 : .57,1.52),
    niche([x,-1.80],[0,-1],2.84,7.01,12.96,1.34,.40,1.50),
  );
}
for (const normal of [[1,0],[-1,0],[0,1],[0,-1]]) {
  const [nx,ny] = normal;
  openings.push(niche([-17.65+nx*1.12,3.61+ny*1.16],normal,1.10,25.04,26.37,.39,.38,1.07));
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

const solid = union([nave,westGable,eastGable,eastFinial,choir,gate,gateFinial,
  hall,hallEnd,vestibule,hallLink,linkEave,corbel,tower,lantern,rim,cupola,roofDormer,
  ...piers]).subtract(union(openings));
const church = weldExportSolid(solid.simplify(.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported.slice(0,30)));
const sections = church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(section => section.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Gasthuiskerk (Middelburg)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-20.05,-.90],[-20.30,1.61],[-20.18,4.03],[-19.82,6.55],
    [-19.45,9.38],[-17.75,11.14],[-15.98,10.55],[-14.00,10.32],[-11.10,11.00],
    [-8.65,10.24],[-5.46,11.00],[-2.64,10.40],[.15,11.04],[2.79,10.33],
    [5.63,10.91],[7.41,9.74],[9.57,9.82],[11.17,10.33],[13.18,9.45],
    [15.73,8.70],[16.36,6.50],[16.67,4.30],[16.68,1.84],[14.44,.95],
    [13.18,-.71],[13.97,-3.64],[13.94,-6.14],[13.96,-8.52],[13.90,-11.05],
    [13.84,-13.58],[13.43,-16.40],[12.27,-18.05],[9.54,-17.61],[7.02,-16.67],
    [4.53,-15.91],[4.57,-13.72],[4.43,-11.73],[1.04,-11.40],[-2.49,-10.65],
    [-2.73,-7.95],[-2.96,-5.15],[-4.17,-3.02],[-8.26,-3.12],[-12.42,-3.16],
    [-16.41,-3.16],[-19.58,-3.27]],
  replacesBuildings:['NL.IMBAG.Pand.0687100000028654'],
  description:'Laatgotische gasthuiskapel met hoge puntgevels, een natuurstenen kloklantaarn, driezijdig koor en de lagere aanbouwen aan de Nieuwstraat.',
  realWorld:{address:'Lange Delft 94, Middelburg',construction:'1493–1494 als kapel van het Sint-Barbaragasthuis',
    monumentStatus:'rijksmonument 29171',bagRecordedYear:1924,bagFootprintM2:472.16,
    groundNapM:groundNap,naveRidgeNapM:24.50,highestAHNNapM:27.835,turretTopNapM:27.835},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/29171',
    'https://www.gasthuiskerk.nl/gasthuiskerk/kerkgebouw/',
    'https://commons.wikimedia.org/wiki/Category:Gasthuiskerk,_Middelburg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0687100000028654',
    'https://www.ahn.nl/ahn-viewer'],
}});
