import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'st-johannes-de-doper-wijk-bij-duurstede';
const origin = [152291,442697];
const angle = 8.28 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 5.888;
const base = -0.75;
const relative = nap => nap - groundNap;
function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(60)));
}


const nave = roofed([[-22.32,-5.43],[13.46,-5.40],[13.46,5.72],[-22.32,5.70]],
  [[.001,1.315,25.63],[-.002,-1.320,26.079]]);
const southAisle = roofed([[-20.83,-9.33],[8.91,-9.35],[8.89,-5.21],[-20.82,-5.23]],
  [[.003,.709,22.378]]);
const northAisle = roofed([[-20.61,5.59],[8.83,5.51],[8.84,10.77],[4.63,10.78],
  [4.32,9.52],[-20.58,9.52]], [[0,-.730,22.755]]);
const westNorthWing = roofed([[-28.50,9.55],[-28.12,4.62],[-20.50,4.60],[-20.58,9.53],[-25.10,9.60]],
  [[.007,-.596,17.643],[.559,-.055,27.869]]);
const westSouthWing = roofed([[-26.59,-4.42],[-21.70,-4.13],[-20.53,-5.17],[-20.67,-9.32],
  [-25.25,-9.58],[-25.01,-9.04],[-27.15,-7.33],[-26.61,-7.10]],
  [[.007,.587,17.364],[.463,.234,25.55]]);

const northTransept = roofed([[8.72,-.01],[18.38,-.01],[18.22,11.27],[8.75,11.30]],
  [[1.419,-.015,6.961],[-1.407,.022,44.67]]);
const southTransept = roofed([[8.50,-11.42],[18.28,-11.09],[18.25,.25],[8.49,.22]],
  [[1.418,-.016,6.88],[-1.406,-.007,44.63]]);
const choir = roofed([[13.2,-4.91],[26.46,-4.84],[28.82,-2.16],[29.14,-1.67],[29.14,1.65],
  [28.85,2.18],[26.58,4.57],[26.04,4.85],[13.2,5.12]],
  [[.003,1.380,25.687],[-.018,-1.378,26.389],[-1.119,1.013,53.522],[-1.169,-.970,54.973]]);

const northChapel = roofed([[18.15,4.51],[22.95,4.57],[23.74,6.58],[23.75,7.23],[23.10,10.02],
  [22.56,9.52],[20.11,11.1],[20.08,10.36],[18.16,9.56]],
  [[.173,-.866,21.172],[-.959,.282,36.407],[-.847,-.645,40.796]]);
const southChapel = roofed([[18.15,-10.23],[22.81,-9.18],[23.23,-4.73],[18.13,-4.72]],
  [[.008,1.321,27.807],[-1.298,.011,45.151]]);
const vestry = roofed([[23.04,-13.80],[25.66,-14.12],[26.73,-14.94],[28.11,-14.13],
  [28.06,-5.32],[26.43,-4.60],[25.09,-4.56],[23.04,-6.61]],
  [[-1.411,-.005,49.238],[1.444,-.010,-23.848],[.038,-1.755,-.399],[.101,1.585,30.119]]);
const vestryCore = roofed(rect(18.14,-10.36,25.12,-4.71),[[0,0,9.78]]);
const lowLink = roofed([[-.65,-9.12],[8.52,-9.12],[8.61,-10.29],[23.35,-10.29],[23.28,-13.96],
  [16.03,-13.99],[16.04,-15.60],[12.95,-15.51],[12.98,-15.60],[-.61,-15.61]],
  [[0,.010,9.883]]);

const rectoryFront = roofed([[-.72,-27.46],[3.04,-27.45],[3.08,-14.77],[-.61,-14.83]],
  [[1.285,-.004,14.098],[-1.038,.003,20.16]]);
const rectorySouth = roofed([[2.36,-27.45],[12.91,-27.41],[12.96,-20.71],[2.36,-20.71]],
  [[.004,1.22,46.868],[-.016,-.870,-3.436],[-1.005,.020,28.172]]);
const rectoryNorth = roofed([[2.42,-20.99],[12.96,-20.95],[12.95,-15.00],[2.42,-14.94]],
  [[-.014,.795,31.402],[-.004,-1.218,-3.883],[-1.013,-.017,27.476]]);

// Vierkante westtoren met terugliggende achtkante leien spits.
const towerLower = [[-29.08,-4.39],[-20.21,-4.46],[-20.19,4.64],[-29.00,4.62]];
const towerUpper = [[-29.02,-4.37],[-20.29,-4.43],[-20.23,4.58],[-28.94,4.56]];
const tower = hull([...ring3(towerLower,base),...ring3(towerUpper,relative(33.49))]);
const crown = hull([
  ...ring3(rect(-28.94,-4.31,-20.34,4.52),relative(33.10)),
  ...ring3(rect(-29.08,-4.47,-20.19,4.69),relative(33.44)),
  ...ring3(rect(-29.08,-4.47,-20.19,4.69),relative(33.55)),
]);
const steepleCentre = [-24.39,.77];
const spireFoot = hull([
  ...ring3(circle(steepleCentre,3.77,8),relative(33.40)),
  ...ring3(circle(steepleCentre,3.04,8),relative(34.56)),
]);
const spire = hull([
  ...ring3(circle(steepleCentre,3.04,8),relative(34.48)),
  ...ring3(circle(steepleCentre,.26,8),relative(49.74)),
]);

const crossingCentre = [13.36,-.18];
const fleche = hull([
  ...ring3(circle(crossingCentre,1.16,8,Math.PI/8),relative(23.58)),
  ...ring3(circle(crossingCentre,1.05,8,Math.PI/8),relative(28.67)),
  ...ring3(circle(crossingCentre,.23,8,Math.PI/8),relative(36.2)),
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


function panel(point,normal,width,sill,head,depth) {
  const edge = width / 2;
  return cut(point,normal,[[-edge,sill],[edge,sill],[edge,head],[-edge,head]],depth,i => i>=2);
}

const piers = [];
for (const [x,reach] of [[-24.79,.58],[-20.24,1.01],[-17.65,1.01],
  [-13.17,.49],[-8.75,1.02],[-4.82,.48],[.18,1.02],[4.25,.41]]) {
  piers.push(pier([x,9.51],[0,1],.81,14.75,reach));
}
for (const [x,reach] of [[-24.95,.49],[-20.39,1.01],[-17.82,1.00],
  [-13.40,.48],[-8.91,1.03],[-4.43,.49]]) {
  piers.push(pier([x,-9.33],[0,-1],.80,14.73,reach));
}
for (const [point,normal] of [
  [[28.74,-2.10],[.91,-.41]],[[28.75,2.08],[.91,.41]],
  [[26.13,4.69],[.43,.90]],[[20.05,10.39],[0,1]],
  [[22.68,8.94],[.70,.71]],
]) piers.push(pier(point,normal,.88,17.20,.86));

const recesses = [
  niche([-29.02,.04],[-1,0],2.96,5.02,11.90,1.83,1.29,1.45),
  niche([-29.04,.04],[-1,0],3.72,12.12,21.96,1.93,.55,1.38),
  niche([-28.47,7.24],[-1,0],1.45,7.23,10.91,.69,.36,1.34),
  niche([-26.67,-6.25],[-1,0],1.37,7.19,10.84,.69,.34,1.34),
  niche([13.57,11.29],[0,1],4.15,11.89,21.52,1.98,.60,1.38),
  niche([13.60,-11.25],[0,-1],4.15,11.68,21.41,1.85,.58,1.39),
  niche([29.14,0],[1,0],1.90,10.31,20.35,1.19,.47,1.36),
  niche([27.76,3.42],[.73,.68],1.72,10.31,20.43,1.16,.45,1.36),
  niche([27.80,-3.37],[.73,-.68],1.75,10.21,20.29,1.14,.44,1.36),
  niche([20.89,10.61],[.55,.83],1.26,10.28,15.32,.81,.33,1.31),
];
for (const x of [-22.42,-15.41,-11.08,-6.72,-2.17,2.65,6.52]) {
  const partY = x > 4.65 ? 10.77 : 9.52;
  recesses.push(
    niche([x,partY],[0,1],2.48,8.50,14.10,1.03,.47,1.45),
    niche([x,-9.33],[0,-1],2.45,8.51,14.10,1.04,.47,1.45),
  );
}
for (const [at,normal] of [
  [[-29.01,.07],[-1,0]],[[-20.26,.07],[1,0]],
  [[-24.64,-4.43],[0,-1]],[[-24.65,4.59],[0,1]],
]) {
  const [nx,ny] = normal;
  for (const w of [-.86,.86]) {
    const opening = [at[0]-w*ny,at[1]+w*nx];
    recesses.push(niche(opening,normal,1.31,26.49,30.07,.63,.54,1.1));
    recesses.push(niche(opening,normal,.91,23.21,24.38,.29,.26,1.27));
  }
}
function clock(point,normal) {
  return hull([...facePoints(point,normal,circle([0,31.23],1.12,22),-.08),
    ...facePoints(point,normal,circle([0,31.29],.95,22),.09)]);
}
const clocks = [clock([-29.03,.07],[-1,0]),clock([-24.67,-4.43],[0,-1]),
  clock([-24.67,4.58],[0,1])];
for (const y of [-25.55,-22.66,-19.58,-16.70]) {
  recesses.push(
    panel([-.69,y],[-1,0],1.18,11.05,13.01,.35),
    panel([-.70,y],[-1,0],1.15,7.03,9.33,.35),
  );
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

const parts = [nave,southAisle,northAisle,westNorthWing,westSouthWing,northTransept,southTransept,
  choir,northChapel,southChapel,vestry,vestryCore,lowLink,rectoryFront,rectorySouth,rectoryNorth,tower,
  crown,spireFoot,spire,fleche,...piers,...clocks];
const church = weldExportSolid(union(parts).subtract(union(recesses)).simplify(.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported.slice(0,30)));
const sections=church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(section => section.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'St. Johannes de Doper (Wijk bij Duurstede)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-30.54,-8.37],[-30.43,-4.94],[-30.36,-1.25],[-30.28,2.39],[-30.01,5.94],
    [-29.78,9.95],[-27.06,10.8],[-23.66,11.00],[-19.8,11.78],[-16.44,11.59],[-12.12,11.49],
    [-8.45,11.82],[-4.24,11.64],[.1,11.87],[4.11,11.94],[8.12,12.42],[12.21,12.55],
    [16.48,12.52],[20.41,12.32],[23.86,11.22],[25.1,8.1],[28.18,6.01],[30.39,4.42],
    [31.31,1.82],[31.27,-1.09],[30.75,-4.23],[29.30,-7.12],[29.28,-10.8],[29.31,-14.64],
    [26.65,-16.19],[23.19,-15.44],[19.68,-15.33],[16.78,-16.57],[14.13,-18.54],
    [14.08,-22.64],[14.1,-26.35],[12.41,-28.61],[8.40,-28.60],[4.11,-28.62],[.21,-28.66],
    [-2.02,-27.55],[-2.08,-23.09],[-2.02,-18.82],[-1.98,-14.66],[-2.02,-10.81],
    [-5.64,-10.96],[-9.02,-11.66],[-13.06,-11.21],[-17.53,-11.57],[-20.7,-11.56],[-24.46,-10.92]],
  replacesBuildings:['NL.IMBAG.Pand.0352100000001351'],
  description:'Kruisvormige katholieke pseudobasiliek met westtoren en oudere neogotische dwarsarmen en koor.',
  realWorld:{address:'Klooster Leuterstraat 35, Wijk bij Duurstede',
    construction:'koor en dwarsarmen 1907–1908, schip en toren 1937',architect:'Wolter te Riele en A.J.M. Vosman',
    monumentStatus:'gemeentelijk monument',bagRecordedYear:1920,bagFootprintM2:1392.39,
    groundNapM:groundNap,naveRidgeNapM:25.86,crossingSpireTopNapM:36.2,highestAHNNapM:49.738,spireTopNapM:49.74},
  sources:['https://www.wijkbijduurstede.nl/fileadmin/wijk_bij_duurstede/Monumenten/Lijst_gemeentelijke_monumenten_Gemeente_Wijk_bij_Duurstede_2022.pdf',
    'https://oud-utrecht.nl/images/pdf-bestanden/Jaarboek/JOUT_2000-01.pdf#page=151',
    'https://www.archimon.nl/utrecht/wijkbijduurstede.html',
    'https://www.openmonumentendag.nl/monument/r-k-kerk-st-johannes-de-doper/',
    'https://commons.wikimedia.org/wiki/Category:Johannes_de_Doperkerk,_Wijk_bij_Duurstede',
    'https://www.wijksnieuws.nl/lokaal/lokaal/1092579/article',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0352100000001351',
    'https://www.ahn.nl/ahn-viewer'],
}});
