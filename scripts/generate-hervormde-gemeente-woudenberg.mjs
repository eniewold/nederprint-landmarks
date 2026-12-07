import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-gemeente-woudenberg';
const origin = [156730,455006];
const angle = .97 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 3.482;
const base = -.72;
const relative = nap => nap - groundNap;

function withRoof(outline, planes) {
  return planes.reduce((mesh, [a,b,d]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(d)/n);
  },prism(outline,base,relative(30)));
}

function recess(x, y, tx, ty, ix, iy, width, lo, hi, depth, round = true) {
  const r = width / 2;
  const contour = round
    ? [[-r,lo],[r,lo],[r,hi-1.42*r],[.62*r,hi-.73*r],[0,hi],[-.62*r,hi-.73*r],[-r,hi-1.42*r]]
    : [[-r,lo],[r,lo],[r,hi],[-r,hi]];
  return hull(contour.flatMap(([u,z], i) => [-.24,depth].map(d =>
    [x + u*tx + d*ix,y + u*ty + d*iy,relative(!round && i >= 2 ? z - 1.16*(d+.24) : z)])));
}

const nave = withRoof([[-13.87,-6.10],[13.62,-6.21],[13.65,6.12],[-13.86,5.91]],[
  [.003,-1.21,18.406],[-.012,1.206,18.852],[-1.161,-.009,26.706],
]);
const northWing = withRoof(rect(-.37,2.4,9.65,12.44), [
  [-1.142,-.004,22.196],[1.159,.011,12.143],[.003,-1.231,26.655],
]);
const southWing = withRoof(rect(-.30,-12.46,9.79,-2.67), [
  [-1.146,-.02,22.093],[1.155,-.002,12.159],[-.016,1.244,27.184],
]);
const rearWing = withRoof([[12.31,-4.21],[20.28,-4.22],[20.29,4.35],[12.33,4.35]], [
  [.003,-.774,10.52],[-.016,.776,10.885],[-1.096,-.008,29.017],
]);
const northPorch = withRoof(rect(9.58,5.75,12.01,9.64), [[-.713,-.011,15.081]]);
const southPorch = withRoof(rect(9.58,-9.72,12.00,-6.12), [[-.708,.022,15.16]]);
const towerFoot = rect(-19.74,-3.50,-13.62,3.01);
const towerShaft = rect(-19.68,-3.44,-13.64,2.95);
const towerCrown = hull([
  ...ring3(rect(-19.63,-3.41,-13.67,2.91),relative(20.37)),
  ...ring3(rect(-19.96,-3.73,-13.37,3.24),relative(21.12)),
  ...ring3(rect(-19.96,-3.73,-13.37,3.24),relative(21.72)),
]);
const shoulder = [[-18.74,-3.10],[-14.64,-3.10],[-14.06,-2.52],[-14.06,2.12],
  [-14.64,2.70],[-18.74,2.70],[-19.32,2.12],[-19.32,-2.52]];
const spire = hull([
  ...ring3(rect(-19.93,-3.69,-13.40,3.18),relative(21.63)),
  ...ring3(shoulder,relative(24.28)),
  [-16.59,-.19,relative(38.08)],
]);
const tower = union([prism(towerFoot,base,relative(12.04)),prism(towerShaft,relative(11.9),relative(21.35)),towerCrown,spire]);

const openings = [recess(-19.74,-.23,0,1,1,0,1.68,3.55,7.77,.57)];
for (const [x,y,tx,ty,ix,iy] of [[-19.68,-.23,0,1,1,0],
  [-16.66,-3.44,1,0,0,1],[-16.66,2.95,1,0,0,-1]]) {
  openings.push(recess(x,y,tx,ty,ix,iy,1.38,16.91,20.07,.59));
  openings.push(recess(x,y,tx,ty,ix,iy,.76,13.43,15.02,.37));
}
for (const x of [-10.65,-6.63,-2.52]) {
  openings.push(recess(x,-6.11,1,0,0,1,1.33,5.63,10.25,.46));
  openings.push(recess(x,5.92,1,0,0,-1,1.33,5.63,10.25,.46));
}
for (const x of [1.71,3.65,5.60,7.52]) {
  openings.push(recess(x,-12.46,1,0,0,1,1.04,5.85,10.30,.41));
  openings.push(recess(x,12.44,1,0,0,-1,1.04,5.85,10.30,.41));
}
for (const x of [14.90,16.65,18.34]) {
  openings.push(recess(x,-4.22,1,0,0,1,.98,4.75,7.09,.38));
  openings.push(recess(x,4.35,1,0,0,-1,.98,4.75,7.09,.38));
}
for (const y of [-2.32,1.21]) openings.push(recess(20.29,y,0,1,-1,0,1.13,4.65,6.43,.34,false));
openings.push(recess(10.73,9.64,1,0,0,-1,1.17,3.64,6.64,.42,false),
  recess(10.72,-9.72,1,0,0,1,1.17,3.64,6.64,.42,false));

const detailedChurch = union([nave,northWing,southWing,rearWing,northPorch,southPorch,tower]).subtract(union(openings));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus:church.genus(), parts:church.decompose().length}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Hervormde Gemeente Woudenberg (Woudenberg)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-20.91,-4.01],[-20.91,-.14],[-20.82,3.60],[-17.63,4.15],[-14.3,4.17],
    [-13.84,7.03],[-10.19,7.05],[-6.3,7.06],[-1.47,7.14],[-1.5,13.47],[2.12,13.51],
    [5.91,13.49],[9.78,13.54],[11.27,11.02],[13.14,9.69],[14.78,6.91],[15.42,5.4],[19.63,5.4],
    [21.37,2.93],[21.42,-.45],[21.38,-3.93],[18.88,-5.34],[15.34,-5.48],[13.31,-7.41],
    [12.92,-10.65],[10.78,-11.24],[9.72,-13.54],[6,-13.54],[2.12,-13.52],[-1.4,-13.5],
    [-1.4,-7.23],[-5.34,-7.23],[-9.66,-7.22],[-13.91,-7.26],[-15.04,-4.68],[-17.91,-4.67]],
  replacesBuildings:['NL.IMBAG.Pand.0351100000004144'],
  description:'Dorpskerk met middeleeuwse westtoren, scherp ingesnoerde spits, twee dwarsvleugels met schildkappen en lagere consistorie.',
  realWorld:{address:'Middenstraat 20 en 20A, Woudenberg',towerMonument:39541,groundNapM:groundNap,highestAhnNapM:37.271,towerSpireNapM:38.08},
  sources:['https://www.hervormdwoudenberg.nl/onze-gemeente/dorpskerk/',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/39541',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Woudenberg)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0351100000004144','https://www.ahn.nl/ahn-viewer'],
}});
