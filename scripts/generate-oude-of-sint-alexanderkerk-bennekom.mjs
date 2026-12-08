import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'oude-of-sint-alexanderkerk-bennekom';
const origin = [174871, 445556];
const angle = 8.15 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 16.30;
const base = -.72;
const z = nap => nap - groundNap;
const box = (x0, x1, y0, y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];

function roof(outline, planes) {
  return planes.reduce((mesh, [a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length], -z(height)/length);
  }, prism(outline, base, z(35)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

// Het laatgotische schip rijst tussen de twee lagere zijbeuken bij de westtoren op.
const nave = roof([[-33.459,-2.083],[-14.455,-1.899],[-13.55,3.349],[-14.318,7.483],
  [-33.377,7.619]], [[-.004,.831,28.925],[-.0004,-.817,33.418]]);
const southAisle = roof([[-33.459,-6.152],[-31.178,-6.002],[-31.225,-7.107],
  [-26.785,-7.093],[-26.741,-6.051],[-23.624,-5.966],[-23.627,-7.169],[-19.143,-7.171],
  [-19.162,-6.031],[-15.335,-6.027],[-15.331,-1.858],[-33.451,-1.928]], [[-.004,.688,26.931]]);
const northAisle = roof([[-33.376,7.441],[-14.831,7.316],[-15.431,11.268],
  [-18.903,11.317],[-18.903,12.377],[-19.537,12.355],[-19.534,11.329],
  [-22.760,11.320],[-22.767,12.372],[-27.275,12.415],[-27.289,11.325],[-30.526,11.313],
  [-30.530,12.374],[-31.156,12.388],[-31.154,11.299],[-33.361,11.379]], [[-.0008,-.722,30.997]]);

// De hoge nieuwbouw uit 1857 toont twee parallelle topgevels aan beide zijden.
const westCross = roof([[-15.431,-10.248],[-15.880,-10.848],[-15.504,-11.259],[-14.905,-10.666],
  [-8.721,-10.713],[-8.697,15.934],[-14.966,16.023],[-15.599,16.638],[-15.994,16.268],
  [-15.409,15.626]], [[1.086,-.007,44.30],[-1.072,.010,18.323]]);
const eastCross = roof([[-8.963,-10.708],[-2.755,-10.719],[-2.154,-11.304],[-1.776,-10.884],
  [-2.367,-10.267],[-2.381,-6.36],[-1.404,-6.332],[-1.382,-5.823],[-2.392,-5.792],
  [-2.394,-4.812],[-.412,-4.807],[-.381,10.884],[-1.245,10.887],[-1.272,11.453],
  [-2.258,11.465],[-2.290,15.383],[-1.442,16.148],[-1.847,16.563],[-2.468,15.956],
  [-8.959,15.942]], [[1.052,-.008,37.133],[-1.106,.009,24.962]]);
const southPortal = roof([[-9.803,-10.501],[-9.814,-12.111],[-9.306,-12.119],[-9.307,-12.529],
  [-8.633,-12.533],[-8.629,-12.122],[-8.143,-12.123],[-8.125,-10.545]], [
  [.253,.757,30.782],[0,0,20.49],
]);
const northPortal = roof([[-9.650,15.756],[-9.629,17.355],[-9.117,17.368],[-9.081,17.734],
  [-8.417,17.733],[-8.423,17.320],[-7.970,17.335],[-7.936,15.779]], [
  [.029,-.606,30.125],[0,0,20.42],
]);

// De platgedekte verbindingsdelen en zalen van het bestaande Kerkheem vallen binnen hetzelfde pand.
const southLink = roof(box(-.812,24.412,-4.803,-1.163), [[.003,.032,19.819]]);
const centreLink = roof([[-.765,-1.458],[24.310,-1.429],[25.697,2.411],[24.300,4.914],
  [-.781,4.942]], [[.005,.654,20.641],[-.003,-.644,23.952]]);
const northLink = roof([[-.784,4.601],[24.627,4.509],[24.311,10.852],[-.754,10.886]], [
  [.001,-.261,22.111],
]);
const southFoyer = roof([[18.166,-9.207],[22.716,-9.209],[23.224,-9.130],[32.159,-9.142],
  [32.168,-5.179],[33.306,-5.131],[33.316,-4.566],[18.190,-4.600]], [[.003,.032,19.819]]);
const northeastWing = roof([[22.713,10.654],[22.716,16.675],[33.390,16.622],
  [33.301,-5.129],[23.418,-5.088],[23.382,10.677]], [[.808,-.006,.924],[-.835,-.001,48.693]]);
const southeastWing = roof([[22.537,-22.963],[33.280,-23.011],[33.342,-9.108],
  [32.173,-9.138],[31.989,-8.948],[22.603,-9.033]], [[.836,-.005,.646],[-.836,.005,47.560]]);
const foyerAwning = roof([[-31.220,-7.114],[-26.784,-7.092],[-26.755,-5.810],[-31.184,-5.794]], [[.009,.142,20.195]]);
const sideSteps = roof([[-23.629,-7.169],[-19.136,-7.173],[-19.164,-5.868],[-23.615,-5.811]], [[.007,.102,20.534]]);

// De vroeggotische toren heeft een travee met galmgaten onder de ingesnoerde naaldspits.
const tower = loft([
  [base+groundNap,box(-33.443,-25.587,-.621,5.940)],
  [23.84,box(-33.422,-25.600,-.589,5.907)],
  [29.81,box(-33.330,-25.633,-.511,5.830)],
  [30.40,box(-33.357,-25.580,-.553,5.865)],
  [31.16,box(-33.265,-25.685,-.480,5.790)],
  [35.73,box(-33.249,-25.717,-.451,5.754)],
  [36.35,box(-33.494,-25.477,-.690,6.003)],
  [36.61,box(-33.471,-25.504,-.663,5.978)],
]);
const tx = -30.193, ty = 2.556;
const oct = (rx,ry) => Array.from({length:8}, (_,i) => {
  const a = Math.PI/8+i*Math.PI/4;
  return [tx + rx*Math.cos(a), ty + ry*Math.sin(a)];
});
const tipNap = 51.012;
const spire = loft([
  [35.83,box(-33.013,-26.964,-.281,5.456)],
  [36.91,box(-32.882,-27.059,-.089,5.263)],
  [37.68,oct(3.037,2.917)],[38.52,oct(2.518,2.402)],
  [41.38,oct(1.853,1.736)],[45.93,oct(1.014,.940)],
  [49.73,oct(.273,.253)],[tipNap,[[tx,ty]]],
]);

function niche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const w = width/2;
  const profile = [[-w,sill],[w,sill],[w,spring],[.76*w,spring+.59*rise],[.45*w,spring+.88*rise],
    [0,spring+rise],[-.45*w,spring+.88*rise],[-.76*w,spring+.59*rise],[-w,spring]];
  const surface = (off,raise) => profile.map(([along,h]) =>
    [x+off*nx-along*ny,y+off*ny+along*nx,z(h+(h>=spring?raise:0))]);
  return hull([...surface(-depth,0),...surface(.42,depth+.56)]);
}
function roundWindow([x,y],[nx,ny],radius,nap) {
  const rim = (off,lift) => Array.from({length:12}, (_,i) => {
    const a = i * Math.PI / 6;
    const across = radius * Math.cos(a);
    return [x+off*nx-across*ny,y+off*ny+across*nx,z(nap+radius*Math.sin(a)+lift)];
  });
  return hull([...rim(-.30,0),...rim(.44,.759)]);
}

const cuts = [
  roundWindow([-33.248,.625],[-1,0],.54,35.18),
  roundWindow([-31.711,5.749],[0,1],.54,35.16),
  niche([-33.431,2.586],[-1,0],1.65,16.46,19.21,.85,.58),
  niche([-33.42,-3.563],[-1,0],1.70,18.01,20.29,.74,.50),
  niche([-33.36,8.92],[-1,0],1.72,18.03,20.35,.76,.50),
  niche([-33.369,2.611],[-1,0],1.31,22.49,25.39,.77,.41),
  niche([-33.331,.602],[-1,0],.47,23.32,27.53,.39,.23),
  niche([-33.33,4.665],[-1,0],.48,23.34,27.57,.38,.23),
  niche([-33.254,2.661],[-1,0],2.08,32.02,34.60,.79,.53),
  niche([-25.708,2.658],[1,0],2.04,32.02,34.61,.80,.52),
  niche([-29.536,-.459],[0,-1],1.64,32.02,34.60,.80,.48),
  niche([-29.540,5.746],[0,1],1.65,32.04,34.60,.79,.48),
  niche([-12.103,-10.701],[0,-1],2.13,18.90,24.95,1.04,.63),
  niche([-5.569,-10.713],[0,-1],2.14,18.90,24.92,1.03,.62),
  niche([-11.98,15.974],[0,1],2.13,18.93,24.94,1.00,.60),
  niche([-5.474,15.940],[0,1],2.13,18.91,24.92,1.01,.60),
  niche([-8.957,-12.525],[0,-1],1.03,16.53,18.61,.10,.39),
  niche([-8.746,17.729],[0,1],1.04,16.56,18.62,.10,.38),
];
for (const [x,y] of [[-28.966,-7.109],[-25.045,-6.016],[-21.310,-7.169],[-17.18,-6.027]]) {
  cuts.push(niche([x,y],[0,-1],1.43,18.58,20.48,.65,.36));
}
for (const [x,y] of [[-28.950,11.331],[-24.905,12.394],[-21.057,11.324],[-17.172,11.283]]) {
  cuts.push(niche([x,y],[0,1],1.45,18.59,20.51,.65,.36));
}
for (const [x,y,ny] of [[-12.024,-10.70,-1],[-5.640,-10.72,-1],[-11.956,15.979,1],[-5.502,15.940,1]]) {
  cuts.push(roundWindow([x,y],[0,ny],.68,28.45));
}
for (const y of [-7.93,-3.89,.38,4.56,8.71,12.85]) {
  cuts.push(niche([33.349,y],[1,0],.91,17.36,19.66,.08,.23));
}
for (const x of [24.36,26.87,29.24,31.72]) {
  cuts.push(niche([x,-22.984],[0,-1],1.03,17.35,19.45,.09,.26));
}

const building = union([nave,southAisle,northAisle,westCross,eastCross,southPortal,northPortal,
  southLink,centreLink,northLink,southFoyer,northeastWing,southeastWing,foyerAwning,sideSteps,tower,spire])
  .subtract(union(cuts)).simplify(.00023);
const unsupported = downFaces(building,base);
if (building.status()!=='NoError' || building.genus()!==0 || building.decompose().length!==1 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',building]],catalog:{
  name:'Oude of Sint-Alexanderkerk (Bennekom)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-35.40,-6.91],[-35.38,-3.52],[-35.34,.04],[-35.35,3.4],
    [-35.28,7.06],[-35.17,10.86],[-32.95,13.21],[-29.11,14.18],[-25.05,14.16],
    [-21.06,14.12],[-17.04,14.23],[-16.97,16.93],[-13.63,17.59],[-10.69,18.76],
    [-7.09,18.85],[-3.73,17.85],[-.35,15.25],[.03,12.61],[4.13,12.47],[8.23,12.53],
    [12.26,12.48],[16.36,12.53],[20.82,13.14],[21.21,17.36],[24.85,18.11],[28.42,18.03],
    [32.09,18.17],[35.09,14.99],[35.02,9.79],[34.94,4.43],[35.07,-1.08],[35.04,-6.47],
    [34.90,-11.71],[34.93,-16.73],[34.05,-22.47],[32.06,-24.34],[27.83,-24.58],
    [24.14,-24.64],[21.04,-22.24],[21.00,-17.70],[21.04,-13.02],[16.52,-10.82],
    [16.54,-6.42],[11.68,-6.31],[7.20,-6.37],[3.00,-6.27],[-.81,-7.91],
    [-.45,-11.77],[-3.86,-12.48],[-7.42,-13.78],[-10.93,-13.58],[-14.66,-13.09],
    [-16.95,-10.59],[-18.45,-8.81],[-21.74,-8.71],[-25.72,-8.46],[-29.65,-8.55],[-33.06,-8.34]],
  replacesBuildings:['NL.IMBAG.Pand.0228100000033177'],
  description:'Laatgotische dorpskerk met een vroeggotische westtoren, hoge dubbele dwarskap en het aaneengebouwde kerkelijk centrum ’t Kerkheem.',
  realWorld:{address:'Dorpsstraat 45 en Kerkhoflaan 34, Bennekom',builtYearBAG:1500,rijksmonument:14474,
    crossBuildingYear:1857,groundNapM:groundNap,bagFootprintM2:1515.4,highestAHN4NapM:51.012,
    spireApexNapM:tipNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/14474',
    'https://www.hervormd-bennekom.nl/oude_of_sint_alexanderkerk/',
    'https://hervormd-bennekom.protestantsekerk.net/verbouwing_kerkheem',
    'https://www.archieval.nl/detail.php?id=2305367','https://www.archieval.nl/detail.php?id=2914101',
    'https://commons.wikimedia.org/wiki/Category:Oude_Kerk_of_St_Alexanderkerk,_Bennekom',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0228100000033177',
    'https://www.ahn.nl/ahn-viewer'],
}});
