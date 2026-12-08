import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'remonstrantse-kerk-zwammerdam';
const origin = [109934, 457729];
const angle = 20.08 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .09;
const base = -.72;
const z = nap => nap - groundNap;
const box = (x0, x1, y0, y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];

function roof(outline, planes) {
  return planes.reduce((mesh, [a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length], -z(height)/length);
  }, prism(outline, base, z(14)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

// De zaalkerk heeft een hoge steile kap, een gepleisterde voorgevel en een gemetselde achtergevel.
const nave = roof([[-6.701,-3.427],[6.122,-3.284],[6.130,-1.826],[6.424,-1.823],
  [6.462,3.588],[6.463,5.052],[-6.713,5.117],[-6.765,1.671]], [
  [-.004,1.415,9.401],[-.013,-1.478,11.801],
]);
const front = roof([[-6.716,-3.425],[-6.402,-3.424],[-6.419,5.115],[-6.726,5.118],
  [-6.773,1.679]], [
  [-.004,1.414,9.639],[-.014,-1.476,12.063],
]);
const rear = roof([[6.048,-3.282],[6.125,-3.281],[6.132,-1.822],[6.636,-1.823],
  [6.683,3.608],[6.471,3.606],[6.472,5.052],[6.121,5.054]], [
  [-.004,1.418,9.713],[-.013,-1.477,12.104],
]);

const westApexNap = 11.318;
const westCrown = loft([
  [9.624,box(-6.700,-6.266,.352,1.283)],
  [10.26,box(-6.747,-6.265,.348,1.287)],
  [10.88,box(-6.736,-6.316,.371,1.269)],
  [11.241,box(-6.718,-6.342,.385,1.245)],
  [westApexNap,box(-6.701,-6.357,.418,1.209)],
]);
const eastCrown = loft([
  [9.611,box(6.181,6.628,.312,1.218)],
  [10.26,box(6.191,6.747,.308,1.238)],
  [10.95,box(6.213,6.739,.339,1.220)],
  [11.298,box(6.236,6.701,.352,1.192)],
]);

// De consistorie uit 1939 sluit als een lage platte aanbouw op de achtergevel aan.
const consistory = roof([[5.971,-1.825],[10.002,-1.839],[10.027,3.587],[6.453,3.605],
  [5.965,3.575]], [[-.017,-.004,3.086]]);
const rearRoofEdge = loft([
  [2.740,box(9.445,9.980,-1.816,3.560)],
  [2.948,box(9.457,10.097,-1.849,3.595)],
  [3.024,box(9.481,10.081,-1.835,3.584)],
]);

function niche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const w = width/2;
  const profile = [[-w,sill],[w,sill],[w,spring],[.79*w,spring+.58*rise],[.45*w,spring+.88*rise],
    [0,spring+rise],[-.45*w,spring+.88*rise],[-.79*w,spring+.58*rise],[-w,spring]];
  const surface = (off,raise) => profile.map(([along,h]) =>
    [x+off*nx-along*ny,y+off*ny+along*nx,z(h+(h>=spring?raise:0))]);
  return hull([...surface(-depth,0),...surface(.40,depth+.53)]);
}
function roundWindow([x,y],[nx,ny],radius,nap) {
  const rim = (off,lift) => Array.from({length:12}, (_,i) => {
    const a = i * Math.PI / 6;
    const across = radius * Math.cos(a);
    return [x+off*nx-across*ny,y+off*ny+across*nx,z(nap+radius*Math.sin(a)+lift)];
  });
  return hull([...rim(-.245,0),...rim(.37,.623)]);
}

const cuts = [
  niche([-6.759,.838],[-1,-.005],1.61,.14,2.52,.62,.48),
  niche([-6.759,.837],[-1,-.005],1.75,3.49,5.68,1.04,.46),
  roundWindow([-6.754,.836],[-1,-.006],.24,8.48),
  roundWindow([6.652,.805],[1,-.005],.25,8.17),
  niche([6.655,.851],[1,-.006],.60,5.21,5.74,.06,.24),
];
for (const x of [-4.805,-1.972,.929,3.916]) {
  const southY = -3.428+.0113*(x+6.701);
  const northY = 5.115-.00491*(x+6.713);
  cuts.push(niche([x,southY],[.0113,-.99994],1.39,1.68,3.57,.54,.32));
  cuts.push(niche([x+.068,northY],[.00491,.99999],1.32,1.62,3.48,.57,.30));
}
for (const [y,nap] of [[-2.70,4.76],[-1.85,5.73],[-.99,6.77],[-.05,7.88],
  [1.73,7.86],[2.67,6.81],[3.56,5.71],[4.42,4.77]]) {
  cuts.push(niche([-6.733,y],[-1,0],.25,nap,nap+.63,.13,.115));
}

const building = union([nave,front,rear,westCrown,eastCrown,consistory,rearRoofEdge])
  .subtract(union(cuts)).simplify(.00023);
const unsupported = downFaces(building,base);
if (building.status()!=='NoError' || building.genus()!==0 || building.decompose().length!==1 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',building]],catalog:{
  name:'Remonstrantse Kerk (Zwammerdam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-8.23,-4.58],[-8.31,-2.61],[-8.32,-.87],[-8.28,.97],
    [-8.34,2.81],[-8.20,4.70],[-7.62,6.25],[-5.65,6.40],[-3.73,6.40],
    [-1.76,6.33],[.22,6.28],[2.18,6.25],[4.18,6.23],[6.20,6.18],
    [7.60,5.58],[9.36,5.12],[11.27,4.44],[11.45,2.76],[11.45,.82],[11.38,-1.28],
    [10.19,-3.17],[8.46,-3.24],[6.48,-4.56],[4.63,-4.60],[2.65,-4.60],
    [.62,-4.62],[-1.39,-4.66],[-3.39,-4.68],[-5.43,-4.71]],
  replacesBuildings:['NL.IMBAG.Pand.0484100000000740'],
  description:'Remonstrantse schuilkerk met een steile kap, vier rondboogvensters op de lange gevel en een lage consistorie uit 1939.',
  realWorld:{address:'Molenstraat 10, Zwammerdam',builtYearBAG:1636,rebuiltYear:1676,
    consistoryYear:1939,municipalMonument:'0484/WN090',groundNapM:groundNap,
    bagFootprintM2:130.3,measuredGableHeightNapM:westApexNap},
  sources:['https://www.openmonumentendag.nl/monument/remonstrantse-kerk-3/',
    'https://archimon.nl/zuidholland/alphenadrijn.html',
    'https://commons.wikimedia.org/wiki/File:Zwammerdam_Remonstrantse_kerk.jpg',
    'https://eenzeeuwinbergen.com/pelgrimspad-deel-1-etappe-4/',
    'https://www.rodi.nl/alphenaandenrijn/218114/opening-nieuwbouw-schuilkerk-zwammerdam',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0484100000000740',
    'https://www.ahn.nl/ahn-viewer'],
}});
