import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-josephkerk-zeist';
const origin = [144816,455690];
const angle = 42.03 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 5.466;
const base = -.72;
const relative = nap => nap - groundNap;

function withRoof(outline, planes) {
  return planes.reduce((mesh, [a,b,d]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(d)/n);
  },prism(outline,base,relative(40)));
}

function octagon(x,y,r,corner) {
  return [[-r,-r+corner],[-r+corner,-r],[r-corner,-r],[r,-r+corner],[r,r-corner],
    [r-corner,r],[-r+corner,r],[-r,r-corner]].map(([u,v])=>[x+u,y+v]);
}

function recess(x, y, tx, ty, ix, iy, width, lo, hi, depth) {
  const r = width / 2;
  const contour = [[-r,lo],[r,lo],[r,hi-1.18*r],[0,hi],[-r,hi-1.18*r]];
  return hull(contour.flatMap(([u,z]) => [-.23,depth].map(d =>
    [x + u*tx + d*ix,y + u*ty + d*iy,relative(z)])));
}

const nave = withRoof([[-18.94,1.94],[12.15,1.91],[12.33,14.48],[-18.94,14.53]], [
  [0,-1.484,38.972],[.002,1.485,15.616],[1.46,0,43.32],
]);
const northAisle = withRoof([[-18.30,13.07],[8.87,13.06],[8.34,19.70],[-17.28,19.62],[-18.03,18.75]], [
  [-.003,-1.33,39.877],[-.004,1.338,-2.434],
]);
const southAisle = withRoof([[-17.83,-4.59],[-8.23,-4.93],[7.95,-3.86],[8.45,2.4],[-18.31,2.55]], [
  [0,1.32,18.913],[-.005,-1.325,18.629],
]);
const transept = withRoof([ [7.64,-3.89],[8.01,-4.83],[14.93,-4.86],[17.24,2.16],
  [17.41,16.0],[17.58,20.62],[8.34,20.64],[8.17,13.51],[7.19,7.82] ], [
  [1.035,.001,14.769],[-1.111,.017,40.607],[-1.132,-.022,41.193],
]);
const transeptNorthEnd = withRoof(rect(7.10,13.42,17.58,20.64), [[.963,-.004,9.712],[-.950,.007,33.621]]);
const transeptSouthEnd = withRoof(rect(7.62,-4.83,17.23,2.97), [[.964,-.012,9.594],[-.948,.001,33.626]]);
const choir = withRoof([[11.88,2.28],[17.25,2.15],[23.58,2.67],[26.45,5.7],[26.53,10.26],
  [23.71,13.12],[17.25,13.89],[11.97,13.91]],[
  [-.018,-1.146,36.548],[-.002,1.175,18.148],[-.971,-.354,47.622],
  [-.956,.44,41.189],[.62,-.899,18.888],[-.366,.969,24.622],
]);
const choirGables = [
  withRoof([[20.55,5.25],[25.77,5.18],[26.45,5.70],[26.53,10.26],[25.80,10.72],[20.55,10.72]],
    [[0,1.27,13.43],[0,-1.23,33.42],[-.16,0,29.03]]),
  withRoof([[20.73,3.8],[23.58,2.67],[26.33,5.64],[25.73,6.35],[23.21,6.71]],
    [[-.366,.969,24.622],[.612,.884,5.009]]),
  withRoof([[20.71,12.12],[23.71,13.12],[26.44,10.17],[25.44,9.43],[23.11,9.04]],
    [[.62,-.899,18.888],[-.364,-.941,39.439]]),
];
const choirLantern = union([
  prism(octagon(20.64,8.15,1.46,.46),relative(18.81),relative(24.92)),
  hull([...ring3(octagon(20.64,8.15,1.45,.46),relative(24.76)),[20.55,8.16,relative(26.72)]]),
]);
const choirNorthChapel = withRoof([[17.35,12.85],[23.71,13.12],[26.26,14.94],[26.30,17.96],[23.89,20.58],[17.32,20.63]], [
  [.015,1.053,-1.329],[-.009,-.987,34.158],[-.505,-.57,37.112],
]);
const choirSouthChapel = withRoof([[17.16,-5.15],[24.26,-5.08],[26.23,1.07],[23.57,2.67],[17.18,2.30]], [
  [.006,-1.042,15.386],[-.006,.995,18.646],[-.324,.699,24.107],
]);
const sacristy = withRoof([[14.86,-4.95],[14.9,-11.04],[25.67,-11.06],[25.83,-4.98]], [
  [-.003,-1.191,4.594],[.003,1.191,24.357],[1.29,.008,-7.978],[-1.282,-.006,44.267],
]);
const southPorch = withRoof(rect(-3.39,-9.35,1.91,-3.8), [[.024,-1.222,3.622],[.014,1.103,19.598],[.938,-.008,12.6],[-.934,.017,11.348]]);
const westChapelNorth = withRoof([[-18.18,13.18],[-13.16,13.1],[-12.68,19.58],[-17.28,19.62],[-18.03,18.75]], [
  [.037,-.009,13.667],[1.086,-.017,30.617],[.056,-1.097,32.859],
]);
const westChapelSouth = withRoof([[-18.31,-2.9],[-16.61,-4.12],[-12.79,-4.45],[-12.75,2.14],[-18.22,2.8]], [
  [.08,1.062,15.82],[1.082,.02,30.264],[.024,-.005,13.324],
]);
const pastorie = withRoof([[-20.98,-5.28],[-20.47,-13.27],[-21.38,-14.07],[-21.31,-15.44],[-20.26,-16.26],
  [-19.89,-22.33],[-7.58,-21.72],[-7.77,-14.58],[-8.16,-5.08]], [
  [.964,.045,33.556],[-.962,-.045,5.064],[.069,-1.544,6.654],[-.067,1.563,46.799],
]);
const pastorieExtension = prism([[-8.11,-21.60],[-3.96,-21.33],[-3.44,-20.74],[-3.6,-16.31],
  [-4.02,-15.63],[-8.13,-15.74]],base,relative(9.89));
const connection = prism(rect(-8.57,-6.50,-3.23,-4.13),base,relative(8.60));

const towerX = -15.68;
const towerY = 7.96;
const towerShaft = union([
  prism(rect(-19.24,3.83,-12.20,12.28),base,relative(15.96)),
  prism(rect(-19.10,4.18,-12.25,11.71),relative(15.80),relative(40.61)),
]);
const towerCrown = hull([
  ...ring3(rect(-19.04,4.24,-12.30,11.66),relative(39.61)),
  ...ring3(rect(-19.16,4.16,-12.20,11.74),relative(40.17)),
  ...ring3(rect(-19.16,4.16,-12.20,11.74),relative(40.57)),
]);
const lantern = prism(octagon(towerX,towerY,2.24,.74),relative(40.39),relative(43.27));
const spire = hull([
  ...ring3(octagon(towerX,towerY,2.23,.74),relative(42.99)),
  ...ring3(octagon(towerX,towerY,1.88,.65),relative(45.18)),
  [towerX,towerY,relative(52.42)],
]);
const piers = [[-19.32,4.58],[-19.32,11.38],[-12.27,4.58],[-12.27,11.38]].map(([x,y]) =>
  hull([...ring3(rect(x-.65,y-.60,x+.65,y+.60),base),...ring3(rect(x-.49,y-.46,x+.49,y+.46),relative(40.38))]));
const crownPinnacles = [[-18.7,4.54],[-18.7,11.24],[-12.7,4.54],[-12.7,11.24]].map(([x,y]) =>
  hull([
    ...ring3(rect(x-.36,y-.31,x+.36,y+.31),relative(39.23)),
    ...ring3(rect(x-.53,y-.53,x+.53,y+.53),relative(40.37)),
    [x,y,relative(44.17)],
  ]));
const stairTurret = union([
  prism([[-16.99,2.87],[-14.28,2.34],[-12.99,3.53],[-13.78,5.1],[-16.7,5.06]],base,relative(29.08)),
  hull([...ring3([[-16.99,2.87],[-14.28,2.34],[-12.99,3.53],[-13.78,5.1],[-16.7,5.06]],relative(28.69)),
    [-15.12,3.84,relative(32.16)]]),
]);
const sideSpireTowers = [[17.13,12.50,29.47],[17.05,3.56,28.95]].map(([x,y,tip])=>union([
  prism(octagon(x,y,1.37,.46),base,relative(22.71)),
  hull([...ring3(octagon(x,y,1.37,.46),relative(22.68)),[x,y,relative(tip)]]),
]));
const gableBays = [];
for (const x of [-14.45,-8.84,-1.80]) {
  const planes = [[1.13,0,21.32-1.13*x],[-1.13,0,21.32+1.13*x]];
  gableBays.push(withRoof(rect(x-1.56,11.66,x+1.56,15.88),planes));
  gableBays.push(withRoof(rect(x-1.52,-.12,x+1.52,4.69),planes));
}

const openings = [recess(-19.24,towerY,0,1,1,0,2.31,5.66,11.74,.65),
  recess(-19.10,towerY,0,1,1,0,2.46,17.11,24.48,.61)];
for (const [x,y,tx,ty,ix,iy] of [[-19.10,7.96,0,1,1,0],[-15.68,4.18,1,0,0,1],[-15.68,11.71,1,0,0,-1]]) {
  for (const shift of [-1.12,1.12]) {
    openings.push(recess(x+tx*shift,y+ty*shift,tx,ty,ix,iy,1.38,29.06,36.68,.64));
    if (y!==4.18 || shift<0) openings.push(recess(x+tx*shift,y+ty*shift,tx,ty,ix,iy,1.18,23.58,27.90,.47));
  }
}
for (const [x,y,tx,ty,ix,iy] of [[-17.92,7.96,0,1,1,0],[-13.44,7.96,0,1,-1,0],[-15.68,5.72,1,0,0,1],[-15.68,10.20,1,0,0,-1]]) {
  openings.push(recess(x,y,tx,ty,ix,iy,1.11,40.65,44.31,.45));
}
for (const x of [-14.43,-8.83,-1.79,4.15]) {
  openings.push(recess(x,19.67,1,0,0,-1,1.68,7.23,12.52,.47));
  if (x>-12) openings.push(recess(x,15.88,1,0,0,-1,1.41,15.65,20.09,.43));
  if (x!==-8.83) openings.push(recess(x,-4.57,1,0,0,1,1.65,7.45,12.09,.45));
}
openings.push(recess(12.58,20.64,1,0,0,-1,2.68,11.25,19.49,.6),
  recess(12.55,-4.83,1,0,0,1,2.66,11.09,19.46,.6),
  recess(26.53,8.03,0,1,-1,0,1.74,11.07,20.13,.53));
for (const [x,y,ty,ix] of [[25.11,4.30,.71,-.71],[25.08,11.65,-.71,-.71]]) {
  openings.push(recess(x,y,.70,ty,ix,.70*Math.sign(ty),1.32,9.55,16.80,.42));
}
for (const y of [-19.32,-16.83,-12.51,-9.43]) {
  openings.push(recess(-20.58,y,0,1,1,0,1.08,7.22,10.01,.36),
    recess(-20.58,y,0,1,1,0,1.07,11.22,13.43,.34));
}

const detailedChurch = union([nave,northAisle,southAisle,transept,transeptNorthEnd,transeptSouthEnd,choir,...choirGables,choirLantern,
  choirNorthChapel,choirSouthChapel,sacristy,southPorch,westChapelNorth,westChapelSouth,pastorie,pastorieExtension,
  connection,towerShaft,towerCrown,lantern,spire,stairTurret,...piers,...crownPinnacles,...sideSpireTowers,...gableBays]).subtract(union(openings));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus:church.genus(), parts:church.decompose().map(part=>part.boundingBox())}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Sint Josephkerk (Zeist)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-22.3,-20.55],[-21.03,-23.48],[-17.22,-23.46],[-13.21,-23.29],[-8.9,-22.89],[-5.58,-22.44],
    [-2.49,-21.98],[-2.15,-18.48],[-2.49,-14.53],[-6.58,-13.15],[-7.17,-10.26],[-6.29,-7.1],
    [-4.92,-9.49],[-3.39,-10.77],[1.12,-10.48],[3.32,-8.88],[3.20,-5.24],[7.13,-5.03],[11.97,-6.05],
    [13.42,-7.2],[13.62,-12.15],[19.1,-12.28],[22.75,-12.26],[26.96,-12.23],[27.16,-7.95],[27.38,-3.8],
    [27.43,.25],[27.51,4.9],[27.69,8.54],[27.62,13.74],[27.62,18.21],[24.57,21.54],[20.33,21.86],[16.19,21.87],
    [12.13,21.97],[8.18,22.03],[4.12,21.82],[-.09,21.92],[-4.34,21.98],[-8.9,22.05],[-13.17,22.07],[-17.34,21.24],
    [-19.17,19.59],[-20.29,15.57],[-21.58,11.2],[-21.61,7.26],[-21.46,3.61],[-21.59,-.34],[-22.01,-4.35],[-22.32,-8.63],[-22.51,-13.34]],
  replacesBuildings:['NL.IMBAG.Pand.0355100000741264'],
  description:'Neogotische kerk met een hoge westtoren, polygonale koorlantaarn, lagere zijbeuken en aangebouwde pastorie.',
  realWorld:{address:'Rozenstraat 22, Zeist',monument:510278,architect:'Wolter te Riele',groundNapM:groundNap,highestAhnNapM:51.928,towerSpireNapM:52.42},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/510278','https://www.openmonumentendag.nl/monument/st-josephkerk-2/',
    'https://kerkfotografie.nl/sint-josephkerk-zeist/nggallery/thumbnails','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0355100000741264','https://www.ahn.nl/ahn-viewer'],
}});
