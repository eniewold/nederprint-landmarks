import { Manifold, downFaces, dome, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nicolaikerk-utrecht';
const origin = [137048, 455023];
const angle = 18.14 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 3.275;
const base = -.72;
const relative = nap => nap - groundNap;

function withRoof(outline, planes) {
  return planes.reduce((mesh, [a, b, d]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(d) / n);
  }, prism(outline, base, relative(26)));
}
function slope(from, to, lower, upper) {
  return hull([...ring3(from, relative(lower)), ...ring3(to, relative(upper))]);
}
function arch(x, y, tx, ty, ix, iy, w, low, high, depth) {
  const r = w / 2;
  const contour = [[-r,low],[r,low],[r,high-1.17*r],[0,high],[-r,high-1.17*r]];
  return hull(contour.flatMap(([u,z])=>[-.23,depth].map(d =>
    [x+u*tx+d*ix,y+u*ty+d*iy,relative(z)])));
}

const highGable = [[.003,1.454,18.488],[.005,-1.456,24.171]];
const nave = withRoof([[-30.56,-4.37],[6.02,-4.28],[6.11,8.29],[-30.50,8.27]], highGable);
const southAisle = withRoof([[-26.25,-8.60],[-17.36,-9.07],[.55,-9.01],[5.60,-10.51],
  [5.50,-2.62],[-25.51,-2.52]], [[.014,1.540,29.35],[-.001,-1.677,10.397]]);
const northAisle = withRoof([[-25.65,5.75],[5.09,5.98],[5.24,13.18],[-3.29,13.28],[-25.34,12.96]],
  [[.015,-1.540,35.467],[-.007,1.797,2.84]]);

const choir = withRoof([[5.20,-4.60],[31.12,-2.43],[33.68,-.08],[34.06,1.01],[33.95,3.83],
  [31.03,6.83],[6.03,6.52]], [...highGable,[-1.022,.862,49.356],[-1.322,-.392,61.02]]);
const eastChapel = withRoof([[24.37,2.69],[33.95,3.10],[33.52,4.55],[31.03,6.84],[24.30,6.81]],
  [...highGable,[-.959,-.920,51.239],[-1.322,-.392,61.02],[0,0,19.10]]);

const northFirstCross = withRoof([[3.50,5.14],[11.52,5.10],[11.54,15.86],[2.65,15.70],[2.60,14.74],[4.07,14.75]],
  [[1.606,.025,4.267],[-1.644,-.018,31.643]]);
const northSecondCross = withRoof([[11.49,5.0],[18.70,5.03],[18.32,16.04],[11.60,15.87]],
  [[1.574,.019,-5.989],[-1.485,0,39.798]]);
const southFirstCross = withRoof([[4.06,-13.44],[8.46,-13.48],[11.74,-11.54],[11.70,-1.56],[4.10,-1.25]],
  [[1.532,.016,4.61],[-1.581,.005,30.978]]);
const southSecondCross = withRoof([[11.63,-11.55],[16.66,-11.45],[17.31,-8.64],[17.92,-1.43],[11.63,-1.55]],
  [[1.581,.012,-5.832],[-1.477,.004,39.862]]);
const sacristy = withRoof([[16.40,-11.49],[22.75,-11.38],[23.10,-8.10],[24.75,-8.43],
  [25.59,-5.66],[24.40,-4.29],[22.28,-4.27],[22.41,-2.42],[16.49,-2.44]], [[-1.047,-.004,32.223]]);
const southOratory = withRoof([[21.17,-6.27],[24.74,-8.43],[26.04,-5.17],[24.83,-3.79],[21.98,-4.30]],
  [[-.084,-1.073,5.937],[-.083,1.111,19.524],[-1.386,-.04,43.683]]);
const southDoor = withRoof([[-.12,-13.58],[5.36,-13.49],[5.87,-9.43],[-.03,-9.87]], [
  [1.253,-.005,6.698],[-1.272,-.006,13.539],
]);
const westAddition = withRoof([[-25.29,-10.43],[-22.00,-12.47],[-17.82,-12.53],[-17.33,-8.80],[-25.25,-8.37]],
  [[-.01,0,5.691]]);
const westAdditionGable = withRoof([[-22.05,-12.52],[-17.82,-12.53],[-17.32,-8.98],[-22.09,-9.19]],
  [[1.564,-.006,40.22],[-1.452,-.039,-20.533]]);

const northTowerFoot = [[-30.55,4.1],[-24.69,4.11],[-24.73,12.76],[-30.48,12.85]];
const northTowerBody = rect(-30.35,5.02,-24.99,10.91);
const westNorthPorch = withRoof([[-30.49,10.38],[-25.33,10.31],[-25.42,14.28],[-30.43,14.20]], [[-.024,-1.214,28.93]]);
const northTower = union([
  prism(northTowerFoot,base,relative(14.86)),
  prism(northTowerBody,relative(14.41),relative(26.42)),
  slope(rect(-30.23,5.12,-25.13,10.79),rect(-30.47,4.91,-24.84,10.97),25.72,26.50),
  hull([...ring3(rect(-30.33,5.04,-24.94,10.85),relative(26.42)),[-27.66,7.97,relative(29.76)]]),
]);

const southTowerFoot = [[-30.27,-10.56],[-24.36,-10.58],[-23.89,-1.41],[-30.58,-1.51]];
const southTowerBody = rect(-30.23,-7.03,-24.65,-1.62);
const southCrown = rect(-30.45,-7.19,-24.36,-1.23);
const southTower = union([
  prism(southTowerFoot,base,relative(18.61)),
  prism(southTowerBody,relative(17.16),relative(31.48)),
  slope(rect(-30.14,-6.92,-24.77,-1.72),southCrown,30.99,31.62),
  dome([0,0],[[2.04,relative(30.87)],[1.84,relative(32.12)],[1.61,relative(33.91)],[1.51,relative(35.24)],
    [1.50,relative(37.19)],[1.64,relative(37.55)],[1.24,relative(38.33)],[.62,relative(39.16)],[0,relative(39.74)]],8)
    .rotate([0,0,22.5]).translate([-27.56,-4.24,0]),
]);
const westSouthPorch = withRoof([[-30.37,-10.78],[-25.17,-10.83],[-25.04,-5.79],[-30.34,-5.91]],
  [[-.077,1.271,23.81]]);
const westFront = withRoof([[-30.67,-1.63],[-28.56,-1.63],[-28.68,5.30],[-30.60,5.26]],highGable);

const openings = [arch(-30.56,1.90,0,1,1,0,2.09,3.37,8.49,.62),
  arch(-30.56,1.96,0,1,1,0,2.39,10.21,16.66,.56),
  arch(-30.37,-8.6,0,1,1,0,1.77,3.58,10.07,.48),arch(-30.45,12.14,0,1,1,0,1.37,3.62,8.84,.42)];
for (const [x,y,tx,ty,ix,iy] of [[-30.22,-4.31,0,1,1,0],[-24.66,-4.36,0,1,-1,0],
  [-27.44,-7.04,1,0,0,1],[-27.41,-1.62,1,0,0,-1]]) {
  openings.push(arch(x,y,tx,ty,ix,iy,1.24,22.83,27.87,.45));
}
for (const [x,y,tx,ty,ix,iy] of [[-30.35,7.97,0,1,1,0],[-25.02,7.97,0,1,-1,0],
  [-27.7,5.02,1,0,0,1],[-27.75,10.9,1,0,0,-1]]) {
  openings.push(arch(x,y,tx,ty,ix,iy,1.27,20.80,24.73,.46));
}
for (const [x,y,tx,ty,ix,iy] of [[-28.93,-4.24,0,1,1,0],[-26.19,-4.24,0,1,-1,0],
  [-27.56,-5.62,1,0,0,1],[-27.56,-2.87,1,0,0,-1]]) {
  openings.push(arch(x,y,tx,ty,ix,iy,.91,34.98,37.46,.38));
}

for (const x of [-21.89,-14.5,-7.42,.25]) openings.push(arch(x,13.00,1,0,0,-1,1.85,5.74,11.38,.50));
for (const x of [-15.03,-12.58,-6.59]) openings.push(arch(x,-9.03,1,0,0,1,1.64,5.56,10.32,.42));
for (const x of [7.71,14.68]) {
  openings.push(arch(x,15.89,1,0,0,-1,2.66,6.26,14.53,.61));
  openings.push(arch(x,x<10?-13.42:-11.50,1,0,0,1,2.06,5.87,13.41,.56));
}
openings.push(arch(33.90,2.24,0,1,-1,0,2.67,6.60,14.79,.57));
openings.push(arch(32.43,-1.23,.72,.69,-.69,.72,1.80,5.61,12.27,.49));

const buttresses = [];
for (const [x,y,a,l,h] of [
  [-25.67,12.91,180,1.45,11.26],[-18.47,12.97,180,1.52,11.30],[-10.74,13.04,180,1.53,11.33],
  [-3.78,13.10,180,1.56,11.40],[4.53,15.70,180,1.45,10.84],[12.33,15.84,180,1.45,12.20],
  [17.91,16.0,180,1.42,10.80],[-10.28,-9.0,0,1.53,10.99],[-3.20,-9.02,0,1.55,10.94],
  [11.77,-11.49,0,1.22,13.53],[26.31,-2.43,0,1.31,12.32],[30.66,-2.44,0,1.31,12.33],
  [33.47,.05,47,1.35,12.59],[33.58,4.16,132,1.44,12.58],[-30.44,-10.35,-42,1.15,10.5],
]) {
  const footprint = rect(-.48,-l,.48,.42);
  const top = rect(-.41,-l*.33,.41,.38);
  buttresses.push(hull([...ring3(footprint,base),...ring3(footprint,relative(h-1.24)),...ring3(top,relative(h))])
    .rotate([0,0,a]).translate([x,y,0]));
}

const detailedChurch = union([nave,southAisle,northAisle,choir,eastChapel,northFirstCross,northSecondCross,
  southFirstCross,southSecondCross,sacristy,southOratory,southDoor,westAddition,westAdditionGable,
  northTower,southTower,westNorthPorch,westSouthPorch,westFront,...buttresses]).subtract(union(openings));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus: church.genus(), parts: church.decompose().length}));
}

await writeLandmark({slug, base, nodes: [['building:kerk', church]], catalog: {
  name: 'Nicolaïkerk (Utrecht)', origin, xAxis, groundOffsetMetres: 0,
  groundSamplePoints: [[-32.21,-11.44],[-32.11,-7.25],[-32.15,-3.14],[-32.20,1.38],[-32.15,6.46],[-32.10,10.93],
    [-31.96,15.55],[-26.22,15.65],[-21.70,14.52],[-16.11,14.40],[-8.23,14.49],[-.81,14.80],[3.22,16.81],
    [7.43,17.29],[13.62,17.49],[19.89,17.52],[21.46,11.87],[22.29,8.07],[28.82,8.44],[32.9,7.49],
    [36.72,5.07],[36.44,1.4],[36.02,-2.88],[32.65,-4.95],[28.58,-4.96],[27.83,-9.13],[23.94,-13.05],
    [18.38,-13.10],[14.12,-13.16],[7.38,-14.73],[3.68,-15.08],[-2.08,-11.84],[-7.55,-11.06],[-15.46,-11.01],
    [-19.94,-14.18],[-25.07,-12.41],[-28.54,-12.23]],
  replacesBuildings: ['NL.IMBAG.Pand.0344100000014155'],
  description: 'Laatromaanse westbouw met twee ongelijke torens, drie parallelle hallenkappen, gotisch koor en zijportalen.',
  realWorld: {address:'Nicolaaskerkhof 8, Utrecht', monument:36380, groundNapM:groundNap, highestAhn5NapM:40.707,
    southTowerRoofNapM:39.74, northTowerRoofNapM:29.76},
  sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/36380','https://erfgoed.utrecht.nl/verhalen/nicolaitoren',
    'https://commons.wikimedia.org/wiki/Category:Nicola%C3%AFkerk,_Utrecht',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000014155','https://www.ahn.nl/ahn-viewer'],
}});
