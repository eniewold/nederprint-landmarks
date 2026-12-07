import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nieuwe-kerk-zeist';
const origin = [145700,455894];
const angle = -29.06 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 6.55;
const base = -.72;
const relative = nap => nap - groundNap;

function withRoof(outline, planes) {
  return planes.reduce((mesh, [a,b,d]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(d)/n);
  },prism(outline,base,relative(49)));
}

function recess(x, y, tx, ty, ix, iy, width, lo, hi, depth, pointed = false) {
  const r = width / 2;
  const contour = pointed
    ? [[-r,lo],[r,lo],[r,hi-1.17*r],[0,hi],[-r,hi-1.17*r]]
    : [[-r,lo],[r,lo],[r,hi],[-r,hi]];
  return hull(contour.flatMap(([u,z], i) => [-.26,depth].map(d =>
    [x + u*tx + d*ix,y + u*ty + d*iy,relative(!pointed && i >= 2 ? z - 1.17*(d+.26) : z)])));
}

const main = withRoof([[-5.58,-24.29],[11.28,-23.93],[11.12,9.58],[-5.23,9.68]], [
  [1.344,0,19.166],[-1.354,-.003,27.181],
]);
const westArm = withRoof([[-14.11,-.78],[-7.91,-10.46],[-1.94,-19.81],[6.26,-14.53],[.1,-3.38],[-6.43,4.40]], [
  [1.133,.727,29.652],[-1.129,-.722,9.279],
]);
const eastArm = withRoof([[.92,-15.60],[8.72,-20.56],[14.12,-10.70],[19.84,-.44],[12.68,4.27],
  [5.51,-6.45]], [[-1.134,.721,36.269],[1.14,-.724,2.458]]);
const lowerVolumes = [
  prism([[-9.98,-12.3],[-9.35,-13.27],[-9.81,-13.57],[-7.61,-16.95],[-6.49,-17.85],[-4.3,-17.8],
    [-4.25,-11.71],[-7.95,-10.23]],base,relative(9.34)),
  prism([[10.14,-17.71],[12.22,-17.65],[13.36,-16.86],[15.68,-12.14],[14.05,-10.98],[11.94,-10.77],[10.23,-12.3]],base,relative(9.33)),
  prism([[7.9,4.3],[13.64,4.98],[14.18,5.05],[13.51,9.52],[5.55,9.69],[5.52,10.93],
    [.39,10.91],[.36,9.62],[.27,8.35],[7.49,8.01]],base,relative(9.72)),
  prism([[-19.64,7.83],[-16.62,8.54],[-12.93,-.04],[-9.90,-.20],[-8.75,1.77],[-5.7,1.44],
    [-.82,5.9],[-.18,9.64],[-.53,12.58],[-14.4,12.36],[-21,12.57]],base,relative(9.84)),
  prism([[-21.36,15.9],[-19.64,7.95],[-8.20,7.94],[-3.0,12.03],[-.53,12.26],[-.53,19.02],[-19.62,23.37]],base,relative(10.39)),
];
const vestibuleWest = withRoof([[-4.66,-26.10],[-2.72,-28.76],[-.34,-28.46],[1.3,-25.99],
  [.88,-19.45],[-4.42,-20.11]], [[.763,.124,16.241],[.084,.968,36.687]]);
const vestibuleEast = withRoof([[5.12,-25.82],[6.29,-28.47],[8.71,-28.57],[10.61,-25.76],
  [10.27,-25.57],[10.29,-17.71],[6.13,-17.84]], [[-.765,.122,20.749],[-.113,.95,36.917]]);
const rearLantern = withRoof(rect(-16.53,13.7,-12.90,18.02), [
  [-.326,1.532,-15.911],[1.822,.107,38.763],[-.27,-1.532,33.836],[-1.587,.024,-10.475],
]);
const aisleGables = [
  withRoof([[-10.53,-9.69],[-7.31,-12.08],[-4.67,-7.95],[-8.18,-5.64]],
    [[.739,-1.136,13.519],[-.692,1.115,21.119]]),
  withRoof([[10.31,-7.68],[13.68,-10.19],[16.19,-6.37],[12.19,-4.21]],
    [[-.76,-1.068,18.747],[.644,1.184,18.224]]),
];
const tower = withRoof([[-.55,-28.56],[6.45,-28.49],[6.43,-21.18],[-.54,-21.18]], [
  [2.061,.005,37.454],[-2.109,.002,49.925],
]);
const streetGable = withRoof(rect(.53,-29.55,5.37,-27.92), [
  [2.061,0,37.38],[-2.109,0,49.83],
]);
const sideTurret = withRoof([[5.08,-25.55],[8.07,-26.39],[8.12,-24.17],[6.74,-22.87],[5.08,-23.26]], [
  [-.318,-1.303,-2.836],[-.139,1.43,62.995],
]);
const balcony = hull([
  ...ring3(rect(2.07,-29.54,3.83,-29.46),relative(13.16)),
  ...ring3(rect(1.95,-30.46,3.95,-29.42),relative(14.32)),
  ...ring3(rect(1.95,-30.46,3.95,-29.42),relative(15.27)),
]);

const openings = [
  recess(2.95,-29.55,1,0,0,1,1.62,23.49,37.35,.49),
  recess(2.95,-29.55,1,0,0,1,.65,16.94,22.26,.37),
  recess(2.95,-29.55,1,0,0,1,1.04,14.95,16.51,.35),
  recess(-.55,-24.62,0,1,1,0,1.33,30.73,37.22,.44),
  recess(6.44,-24.45,0,1,-1,0,1.33,30.73,37.22,.44),
  recess(-1.51,-28.60,1,0,0,1,1.48,6.51,9.42,.51),
  recess(7.46,-28.52,1,0,0,1,1.48,6.51,9.42,.48),
];
for (const x of [-2.30,-.31,1.59,3.54,5.54,7.56,9.50]) {
  const top = 14.28 + .54*(3.25-Math.min(3.25,Math.abs(x-3)));
  openings.push(recess(x,9.60,1,0,0,-1,.86,10.37,top,.36));
}
for (const [x,y,tx,ty,ix,iy] of [
  [-10.91,1.23,.85,.53,.53,-.85], [16.49,1.71,-.84,.55,-.55,-.84],
]) {
  for (const shift of [-2.12,-1.06,0,1.06,2.12]) {
    const high = 15.58 - Math.abs(shift)*.82;
    openings.push(recess(x+tx*shift,y+ty*shift,tx,ty,ix,iy,.62,9.62,high,.40));
  }
}
for (const x of [-16.82,-14.78,-12.71,-10.64,-8.60]) {
  const y=23.37 + (-4.35)*(x+19.62)/19.09;
  openings.push(recess(x,y,.975,-.222,-.222,-.975,.88,7.39,9.66,.35));
}

const detailedChurch = union([main,westArm,eastArm,...lowerVolumes,vestibuleWest,vestibuleEast,rearLantern,
  ...aisleGables,tower,streetGable,sideTurret,balcony]).subtract(union(openings));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus:church.genus(), parts:church.decompose().length}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Nieuwe Kerk (Zeist)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-22.65,15.81],[-21.26,23.08],[-18.95,24.5],[-14.76,23.54],[-10.59,22.59],[-6.3,21.59],
    [-1.01,20.39],[.7,18.87],[.65,14.3],[3.57,12.02],[8.34,11.02],[13.94,10.65],[15.31,8.0],
    [16.78,4.24],[20.71,.69],[21.21,-.74],[18.65,-4.8],[16.33,-8.57],[17.03,-12.36],
    [15.32,-15.36],[12.58,-18.96],[11.56,-24.52],[10.82,-27.62],[8.93,-29.8],[5.92,-30.75],
    [2.91,-31.44],[-.26,-30.78],[-3.5,-29.95],[-5.48,-27.17],[-5.83,-23.26],[-5.52,-19.37],
    [-8.71,-17.57],[-10.7,-14.58],[-10.38,-11.21],[-12.88,-5.09],[-15.17,-1.23],[-16.48,3.3],
    [-19.45,6.20],[-21.02,8.35],[-21.95,12]],
  replacesBuildings:['NL.IMBAG.Pand.0355100000735639'],
  description:'Amsterdamse-Schoolkerk met drie samenkomende zadeldaken, de hoge toegangstoren op de zichtas en groeperingen van smalle gevelvensters.',
  realWorld:{address:'Boulevard 2A, Zeist',architects:['J.M. Paap','J.J. van Straalen'],year:1927,groundNapM:groundNap,highestAhnNapM:43.428},
  sources:['https://bethelzeist.nl/gebouwen/','https://www.openmonumentendag.nl/monument/nieuwe-kerk-5/',
    'https://items.amsterdamse-school.nl/details/objects/202','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0355100000735639','https://www.ahn.nl/ahn-viewer'],
}});
