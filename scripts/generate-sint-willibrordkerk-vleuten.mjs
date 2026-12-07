import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-willibrordkerk-vleuten';
const origin = [129454,457391];
const angle = 58.75 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.562;
const base = -0.75;
const relative = nap => nap - groundNap;
function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(32)));
}


const nave = roofed([[-25.72,2.44],[-1.95,2.45],[-1.94,11.35],[-25.72,11.32]],
  [[0,1.623,9.052],[0.002,-1.618,31.473]]);

const southAisle = roofed([[-24.68,-4.47],[-6.23,-4.47],[-6.24,2.63],[-24.68,2.60]],
  [[-.001,.480,9.357]]);
const northAisle = roofed([[-24.70,11.10],[-6.21,11.08],[-6.30,18.25],[-24.70,18.28]],
  [[-.001,-.480,16.012]]);
const aisleBays = [
  roofed(rect(-24.68,18.06,-19.58,19.57),[[.012,.297,-.934]]),
  roofed(rect(-15.53,18.05,-10.48,19.57),[[.013,.330,-1.67]]),
  roofed(rect(-24.21,-5.30,-19.47,-4.35),[[.011,-.438,2.286]]),
  roofed(rect(-15.48,-5.79,-10.44,-4.34),[[.011,-.438,2.286]]),
];
const westEntries = [
  roofed([[-26.84,-1.83],[-26.84,.69],[-24.69,1.94],[-24.19,1.94],[-24.19,-4.47],
    [-24.68,-4.47],[-24.68,-3.09]],[[1.069,-.034,33.812],[1.045,-1.014,33.295]]),
  roofed(rect(-26.86,11.68,-24.60,16.19),[[-.155,-1.238,20.345],[-.161,1.513,-19.099]]),
];

const southTransept = roofed([[-6.31,-5.90],[1.98,-5.90],[1.98,7.23],[-6.37,7.23]],
  [[1.632,.012,23.854],[-1.636,0,16.536]]);
const northTransept = roofed([[-6.39,6.70],[1.99,6.70],[1.98,19.55],[-6.35,19.68]],
  [[1.601,-.007,23.858],[-1.639,-.006,16.552]]);
const northRearChapel = roofed([[1.28,10.96],[6.58,11.13],[6.92,19.46],[1.29,19.55]],
  [[.004,-.643,17.786]]);
const southRearChapel = roofed([[1.58,-2.61],[7.38,-2.46],[7.40,2.98],[1.55,3.23]],
  [[.013,.629,8.843]]);

const choir = roofed([[-2.56,2.40],[7.53,2.44],[8.93,3.88],[10.37,5.08],
  [9.97,7.80],[8.69,10.52],[6.54,11.18],[-2.56,11.36]],
  [[-.057,1.646,9.043],[-.042,-1.631,31.683],[-1.577,-.053,29.988],
    [-1.127,.919,20.182],[-.972,-.81,30.509]]);

// De oude pastorie en het lage achterste gebouw liggen in hetzelfde BAG-pand.
const rectory = roofed([[-4.36,-25.55],[2.03,-25.55],[2.03,-11.99],[-4.36,-11.96]],
  [[1.688,-.004,17.538],[-1.786,-.002,13.73]]);
const rectorySide = roofed([[.82,-24.61],[9.22,-24.61],[8.38,-17.18],[.82,-17.18]],
  [[.006,1.59,49.353],[-.002,-1.59,-21.075]]);
const rectoryRear = roofed([[.74,-20.97],[6.39,-20.97],[8.40,-17.19],[8.38,-14.83],
  [.74,-14.83]], [[-.005,-.008,12.093],[-1.564,.012,22.409]]);
const rectoryLink = roofed(rect(-1.66,-17.23,9.94,-5.50),[[-.014,-.011,9.593]]);
const churchLink = roofed([[3.02,-4.60],[8.09,-4.59],[8.09,1.91],[10.22,1.92],
  [10.22,-3.58],[14.15,-3.59],[14.15,-14.83],[8.09,-14.83],[8.10,-8.70],[3.02,-8.73]],
  [[0,.003,6.137]]);
const cloisterLink = roofed([[9.42,-11.78],[29.24,-12.08],[29.24,-17.17],[32.40,-17.17],
  [32.32,-2.46],[28.69,-2.46],[28.72,2.34],[19.73,2.34],[19.73,-2.46],
  [16.13,-2.46],[16.13,-5.79],[9.42,-5.62]], [[0,.008,4.971]]);
const hallMain = roofed(rect(19.73,-6.33,28.72,2.34),[[-.001,-.001,6.257]]);
const hallEnd = roofed(rect(29.56,-17.17,36.22,-11.90),[[.001,.002,4.263]]);

const westTowerFoot = [[-31.15,4.04],[-30.49,8.65],[-31.16,9.72],[-29.97,11.56],
  [-26.37,11.78],[-25.04,10.04],[-24.59,3.28],[-28.68,3.73]];
const tower = hull([...ring3(rect(-30.49,3.40,-24.71,10.44),base),
  ...ring3(rect(-30.20,3.64,-24.96,10.04),relative(28.55))]);
const stairPassage = roofed(rect(-25.19,11.21,-24.60,11.79),[[0,0,7.50]]);
const lowerTower = roofed(westTowerFoot,[[0,0,6.61]]);
const belfryCap = hull([
  ...ring3(rect(-30.17,3.72,-25.06,9.95),relative(27.93)),
  ...ring3(rect(-30.42,3.44,-24.82,10.20),relative(28.53)),
  ...ring3(rect(-30.40,3.45,-24.84,10.17),relative(28.67)),
]);
const steepleCentre = [-27.80,6.79];
const steepleRing = (r) => circle(steepleCentre,r,8,Math.PI/8);
const spireShoulder = hull([...ring3(rect(-30.41,3.45,-24.83,10.16),relative(28.57)),
  ...ring3(steepleRing(2.46),relative(32.20))]);
const spire = hull([...ring3(steepleRing(2.42),relative(32.07)),
  ...ring3(steepleRing(.27),relative(52.42))]);

const stairCentre = [-25.98,10.91];
const stairOutline = circle(stairCentre,1.37,8,Math.PI/8);
const stairTower = prism(stairOutline,base,relative(18.14));
const stairCap = hull([...ring3(circle(stairCentre,1.34,8,Math.PI/8),relative(17.92)),
  ...ring3(circle(stairCentre,1.52,8,Math.PI/8),relative(18.30)),
  [...stairCentre,relative(23.37)]]);
const crossingCentre = [-2.27,6.98];
const flecheFoot = circle(crossingCentre,1.18,8,Math.PI/8);
const fleche = hull([...ring3(flecheFoot,relative(18.62)),...ring3(flecheFoot,relative(21.54)),
  ...ring3(circle(crossingCentre,.23,8,Math.PI/8),relative(26.98))]);

function attachedPinnacle(centre,width,foot,shoulder,top) {
  const ring = r => circle(centre,r,6,Math.PI/6);
  return hull([...ring3(ring(width),relative(foot)),...ring3(ring(width),relative(shoulder)),
    [...centre,relative(top)]]);
}
const pinnacles = [
  attachedPinnacle([-29.69,6.78],.61,29.20,31.76,35.87),
  attachedPinnacle([-27.74,4.62],.54,29.53,31.88,35.65),
  attachedPinnacle([-27.73,8.97],.54,29.53,31.86,35.73),
  attachedPinnacle([-25.87,6.78],.55,29.24,31.88,35.62),
  attachedPinnacle([1.66,14.20],.74,7.40,17.22,21.08),
  attachedPinnacle([-12.9,11.1],.58,9.79,16.86,20.86),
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
  ...[-22.12,-17.80,-13.02,-8.37].flatMap(x => [
    pier([x,-4.44],[0,-1],.99,7.52,.47),
    pier([x,18.24],[0,1],.97,7.48,.61),
  ]),
  pier([-6.24,19.60],[0,1],.95,12.36,.41),
  pier([1.58,19.55],[0,1],.96,12.40,.41),
  pier([-6.18,-5.78],[0,-1],.98,12.41,.63),
  pier([1.76,-5.80],[0,-1],.95,12.43,.57),
  pier([8.91,4.27],[.78,-.63],.96,12.44,.95),
  pier([10.01,5.23],[.88,-.48],.93,12.94,1.02),
  pier([9.90,7.87],[.90,.43],.95,12.85,1.05),
  pier([8.75,10.44],[.71,.70],.98,12.74,.90),
  pier([-29.15,3.49],[0,-1],1.27,17.57,.79),
  pier([-29.13,10.34],[0,1],1.24,17.48,.77),
  pier([-30.32,4.36],[-1,0],1.28,21.45,.53),
  pier([-30.33,9.47],[-1,0],1.20,20.67,.68),
];

const recesses = [
  niche([-30.42,6.76],[-1,0],2.08,1.62,6.21,1.24,.63,1.31),
  niche([-30.35,6.76],[-1,0],3.02,7.12,16.06,1.86,.55,1.37),
  niche([-2.29,-5.90],[0,-1],3.64,4.55,12.84,1.47,.61,1.31),
  niche([-2.31,19.60],[0,1],3.61,4.53,12.83,1.45,.58,1.31),
  niche([9.16,4.13],[.80,-.60],1.45,5.89,12.12,.8,.41,1.38),
  niche([10.11,6.50],[1,0],1.77,5.71,12.62,.92,.44,1.29),
  niche([9.39,9.24],[.79,.61],1.57,5.72,12.31,.91,.42,1.31),
  niche([-25.96,12.18],[0,1],.91,14.38,17.64,.52,.33,1.34),
  niche([-27.23,10.88],[-1,0],.90,13.91,17.45,.49,.33,1.34),
  niche([-4.35,-14.99],[-1,0],1.02,5.16,8.29,.43,.34),
  niche([-4.35,-18.54],[-1,0],1.11,5.18,8.26,.45,.34),
  niche([-4.35,-21.93],[-1,0],1.14,5.18,8.34,.45,.33),
];
for (const x of [-21.67,-17.39,-12.99,-8.72]) {
  const bay = x < -19.58 || (x > -15.53 && x < -10.48);
  recesses.push(
    niche([x,bay ? 19.57 : 18.25],[0,1],2.39,bay ? 1.90 : 3.03,bay ? 4.12 : 7.30,
      .72,.41,1.31),
    niche([x,bay ? (x < -19.58 ? -5.30 : -5.79) : -4.47],[0,-1],2.39,bay ? 1.90 : 3.03,bay ? 4.11 : 7.31,
      .71,.39,1.31),
    niche([x === -12.99 ? -14.73 : x,11.33],[0,1],2.25,10.60,12.72,.72,.44,1.31),
    niche([x,2.44],[0,-1],2.24,10.69,12.73,.72,.43,1.31),
  );
}
for (const [at,normal] of [
  [[-30.23,6.80],[-1,0]],[[-24.93,6.80],[1,0]],
  [[-27.61,3.62],[0,-1]],[[-27.61,10.06],[0,1]],
]) {
  const [nx,ny] = normal;
  for (const w of [-1.44,0,1.44]) {
    const opening = [at[0]-w*ny,at[1]+w*nx];
    recesses.push(niche(opening,normal,1.19,20.32,27.34,.98,.46,1.38));
    if (ny !== 1) recesses.push(niche(opening,normal,1.02,16.81,19.56,.60,.37,1.38));
  }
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

const parts = [nave,southAisle,northAisle,...aisleBays,...westEntries,southTransept,northTransept,
  northRearChapel,southRearChapel,choir,rectory,rectorySide,rectoryRear,rectoryLink,churchLink,
  cloisterLink,hallMain,hallEnd,tower,lowerTower,stairPassage,belfryCap,spireShoulder,spire,stairTower,
  stairCap,fleche,...pinnacles,...piers];
const church = weldExportSolid(union(parts).subtract(union(recesses)).simplify(.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported.slice(0,30)));
const sections=church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(section => section.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Sint-Willibrordkerk (Vleuten)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-32.32,2.70],[-32.40,6.27],[-32.39,9.77],[-30.29,12.86],
    [-27.95,16.92],[-25.51,20.64],[-21.74,20.84],[-17.63,19.62],[-13.06,20.84],
    [-8.75,19.64],[-5.48,20.88],[-1.72,20.91],[2.49,20.68],[6.73,20.79],[8.11,17.94],
    [8.14,14.44],[8.51,11.97],[12.15,8.97],[12.24,4.03],[13.17,0.84],[17.31,-.92],
    [19.10,3.56],[23.10,3.56],[27.73,3.56],[30.91,1.16],[33.68,-2.73],[33.66,-7.84],
    [33.70,-10.83],[37.34,-10.83],[37.42,-15.80],[34.35,-18.40],[29.58,-18.39],
    [27.67,-16.31],[27.21,-13.36],[22.87,-13.31],[18.80,-13.07],[15.48,-15.59],
    [11.77,-16.23],[10.11,-19.38],[10.35,-23.76],[8.00,-25.76],[3.83,-26.73],
    [-1.39,-26.83],[-5.37,-26.67],[-5.72,-22.75],[-5.64,-18.22],[-5.72,-13.50],
    [-3.11,-10.43],[-4.71,-7.20],[-7.62,-6.21],[-12.68,-6.92],[-16.22,-6.95],
    [-20.95,-6.87],[-25.89,-5.31],[-28.00,-2.80],[-28.01,1.74]],
  replacesBuildings:['NL.IMBAG.Pand.0344100000022459'],
  description:'Neogotische kruisbasiliek van Nicolaas Molenaar met westtoren, naaldspits, dakruiter en aangebouwde pastorie.',
  realWorld:{address:'Pastoor Ohllaan 34, Vleuten',construction:'1884–1885, zijbeuken verbouwd in 1935',
    architect:'Nicolaas Molenaar',monumentStatus:'rijksmonument 520228',bagRecordedYear:1903,bagFootprintM2:1421.17,
    groundNapM:groundNap,naveRidgeNapM:20.43,highestAHNNapM:52.418,spireTopNapM:52.42},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/520228',
    'https://monumentenregister.cultureelerfgoed.nl/complexen/520226',
    'https://www.canonvannederland.nl/nl/utrecht/leidsche-rijn/pontificale-dorpskerk',
    'https://commons.wikimedia.org/wiki/Category:Willibrorduskerk_(Vleuten)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000022459',
    'https://www.ahn.nl/ahn-viewer'],
}});
