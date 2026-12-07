import { Manifold, downFaces, dome, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'janskerk-utrecht';
const origin = [136817, 456155];
const angle = 17.1 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 3.215;
const base = -.72;
const relative = nap => nap - groundNap;

function withRoof(outline, planes) {
  return planes.reduce((mesh, [a, b, d]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(d) / n);
  }, prism(outline, base, relative(37)));
}

function arch(x, y, tx, ty, ix, iy, w, lo, hi, depth) {
  const r = w / 2;
  const outline = [[-r, lo], [r, lo], [r, hi - 1.18*r], [0, hi], [-r, hi - 1.18*r]];
  return hull(outline.flatMap(([u, n]) => [-.24, depth].map(d =>
    [x + u * tx + d * ix, y + u * ty + d * iy, relative(n)])));
}

const westGable = [[.003, 1.316, 24.736], [-.003, -1.325, 21.394]];
const romanesqueNave = withRoof([[-32.23, -6.34], [-6.42, -6.38], [-.92,-3.0], [-.95, .18],
  [-6.41, 3.66], [-31.97, 3.91]], westGable);
const westFacade = withRoof([[-32.29,-6.40],[-31.4,-6.42],[-31.39,3.98],[-32.05,3.96]], [
  [.003, 1.316, 25.033], [-.003, -1.325, 21.704],
]);
const northAisle = withRoof([[-31.96,3.64],[-6.3,3.38],[-6.38,8.49],[-18.72,8.44],[-18.72,8.83],[-31.93,8.94]],
  [[-.004,-.605,15.154]]);
const southAisle = withRoof([[-32.18,-10.84],[-9.57,-10.75],[-9.52,-5.98],[-31.96,-6.05]], [[-.005,.664,16.907]]);
const northVestibule = withRoof([[-18.76,8.25],[-6.43,8.26],[-5.58,13.63],[-14.80,13.66],
  [-14.80,14.93],[-18.79,14.95]], [[-.005,1.435,-2.078],[.009,-1.504,29.443]]);
const southDoor = withRoof([[-9.62,-15.08],[-6.55,-15.12],[-6.50,-10.87],[-6.27,-6.08],[-9.56,-6.03]],
  [[.009,.643,16.886],[.866,-.057,13.736]]);

const southTransept = withRoof([[-6.92,-15.15],[3.55,-15.18],[3.70,-7.95],[2.99,-1.1],
  [-6.85,-1.16],[-6.45,-8.39]], [[1.247,-.01,24.307],[-1.306,.037,21.775]]);
const northTransept = withRoof([[-6.45,-1.38],[3.58,-1.21],[3.42,12.81],[-5.43,12.81],
  [-6.45,8.66]], [[1.247,-.01,24.307],[-1.325,-.021,21.786],[.004,-1.378,35.074]]);
const crossing = withRoof([[-1.09,-7.74],[4.07,-8.00],[4.36,6.20],[-1.06,5.29]],
  [[.302,1.086,24.556],[.346,-1.142,22.050]]);

const lateGothicRoof = [[-.011,1.409,33.69],[-.013,-1.425,30.551]];
const choirHall = withRoof([[3.28,-8.03],[15.37,-10.22],[27.04,-5.12],[27.06,5.14],[13.62,6.21],[3.32,6.22]],
  lateGothicRoof);
const easternApse = withRoof([[24.73,-5.88],[28.38,-4.58],[31.83,-3.95],[33.88,-4.62],[34.72,-2.25],
  [34.72,-.39],[33.90,1.73],[31.84,1.29],[30.06,3.86],[29.02,4.52],[26.24,5.45],[24.73,5.51]],
  [...lateGothicRoof,[-1.352,.04,65.75],[-1.051,-.861,57.062],[-1.015,.843,58.064]]);
const southChoirAisle = withRoof([[3.36,-15.23],[12.92,-15.41],[13.40,-16.38],[14.22,-16.06],
  [12.26,-11.68],[15.46,-10.27],[14.72,-8.71],[3.41,-8.03]], [
  [-.024,1.609,41.622],[-.043,-1.656,3.712],[-1.105,-.804,26.357],
]);
const northChoirAisle = withRoof([[3.44,6.22],[16.27,5.46],[16.74,6.92],[15.75,7.36],
  [15.84,10.03],[13.64,12.47],[12.74,12.84],[3.46,12.83]], [
  [-.052,-1.429,35.521],[-.004,1.532,8.284],[-1.757,.144,42.807],[-1.133,-1.201,47.225],
]);
const eastPorch = withRoof([[28.75,4.31],[30.22,3.97],[31.31,5.61],[30.36,6.25]],
  [[-.437,-1.268,40.877]]);

const bellRoof = dome([0,0], [[1.44,relative(29.50)],[1.94,relative(34.15)],
  [1.50,relative(34.76)],[1.53,relative(36.75)],[1.61,relative(36.91)],[1.30,relative(37.70)],
  [.78,relative(38.56)],[.18,relative(39.16)],[0,relative(39.21)]], 12).translate([15.65,-1.17,0]);
const bellFoot = hull([
  ...ring3(rect(13.71,-3.05,17.92,.54),relative(26.90)),
  ...ring3(rect(14.03,-2.80,17.63,.37),relative(33.58)),
]);

const cuts = [
  arch(-32.15,-1.22,0,1,1,0,1.91,3.18,7.36,.63),
  arch(-32.14,-1.16,0,1,1,0,4.54,8.18,19.65,.53),
  arch(-32.14,-1.12,0,1,1,0,1.49,20.05,21.65,.37),
  arch(-31.98,5.77,0,1,1,0,1.32,4.85,8.33,.38),
];
const westCap = hull([...ring3(rect(-32.13,-1.59,-31.12,-.79),relative(22.09)),
  ...ring3(rect(-32.19,-1.67,-31.10,-.58),relative(24.31))]);

for (const x of [-27.1,-23.2,-19.35,-15.49,-11.70]) {
  cuts.push(arch(x,-6.32,1,0,0,1,1.37,13.28,16.78,.40));
  cuts.push(arch(x,3.82,1,0,0,-1,1.32,13.17,16.54,.40));
  cuts.push(arch(x,-10.80,1,0,0,1,1.61,5.10,8.52,.40));
}
for (const x of [6.9,11.4]) {
  cuts.push(arch(x,12.82,1,0,0,-1,1.62,6.70,15.82,.48));
  cuts.push(arch(x,-15.40,1,0,0,1,1.61,6.67,15.48,.47));
}
cuts.push(arch(18.75,5.94,1,0,0,-1,1.64,8.35,20.22,.59));
cuts.push(arch(23.10,5.58,1,0,0,-1,1.64,8.35,20.22,.56));
cuts.push(arch(18.75,-8.70,.92,.39,-.39,.92,1.62,8.36,20.21,.52));
cuts.push(arch(23.10,-6.80,.92,.39,-.39,.92,1.62,8.36,20.21,.52));
for (const [x,y,tx,ty,ix,iy] of [[30.45,3.31,-.59,.81,-.81,-.59],[32.60,1.53,-.94,.34,-.34,-.94],
  [34.71,-1.22,0,1,-1,0],[32.61,-4.25,.95,.31,-.31,.95]]) {
  cuts.push(arch(x,y,tx,ty,ix,iy,2.12,8.34,18.00,.56));
}
for (const x of [-4.33,.79]) {
  cuts.push(arch(x,12.81,1,0,0,-1,1.65,7.60,16.43,.46));
  cuts.push(arch(x,-15.16,1,0,0,1,1.65,7.48,16.39,.46));
}
for (const [x,y,tx,ty,ix,iy] of [[14.11,-1.17,0,1,1,0],[17.19,-1.17,0,1,-1,0],
  [15.65,-2.68,1,0,0,1],[15.65,.34,1,0,0,-1]]) {
  cuts.push(arch(x,y,tx,ty,ix,iy,1.03,34.94,36.69,.36));
}

const buttresses = [];
for (const [x,y,a,l,h] of [
  [4.25,-15.31,0,1.26,14.7],[9.12,-15.4,0,1.19,14.6],[13.3,-15.51,30,1.19,14.7],
  [4.27,12.77,180,1.31,15.1],[9.66,12.81,180,1.29,14.95],[13.42,12.71,167,1.20,14.85],
  [15.66,10.49,133,1.27,14.65],[20.41,5.48,180,2.12,19.40],[25.64,5.47,180,2.10,19.38],
  [29.60,4.14,146,1.94,19.45],[29.49,-4.38,35,2.84,19.43],
]) {
  const foot = rect(-.54,-l,.54,.32);
  const inner = rect(-.45,-l*.30,.45,.37);
  buttresses.push(hull([...ring3(foot,base), ...ring3(foot,relative(h-1.42)), ...ring3(inner,relative(h))])
    .rotate([0,0,a]).translate([x,y,0]));
}

const detailedChurch = union([romanesqueNave, westFacade, westCap, northAisle, southAisle, northVestibule, southDoor,
  southTransept, northTransept, crossing, choirHall, easternApse, southChoirAisle, northChoirAisle, eastPorch,
  bellRoof, bellFoot, ...buttresses]).subtract(union(cuts));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church, base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus: church.genus(), parts: church.decompose().length}));
}

await writeLandmark({slug, base, nodes: [['building:kerk', church]], catalog: {
  name: 'Janskerk (Utrecht)', origin, xAxis, groundOffsetMetres: 0,
  groundSamplePoints: [[-34.49,-10.73],[-34.30,-6.02],[-34.36,-1.63],[-34.37,3.35],[-33.83,7.72],[-30.49,16.63],
    [-24.36,16.71],[-18.29,16.72],[-12.48,15.02],[-8.23,14.92],[-3.35,14.89],[1.45,15.03],
    [6.45,15.38],[11.27,15.46],[15.97,14.32],[18.59,9.25],[23.43,8.81],[28.14,8.36],
    [34.18,6.94],[36.62,2.02],[36.34,-3.53],[33.34,-9.76],[24.64,-8.15],[18.78,-10.71],
    [15.59,-17.24],[10.78,-18.04],[5.05,-18.05],[-1.68,-16.96],[-7.95,-16.87],[-11.46,-14.08],[-17.04,-12.71],
    [-23.26,-12.65],[-29.04,-12.74]],
  replacesBuildings: ['NL.IMBAG.Pand.0344100000078583','NL.IMBAG.Pand.0344100000078584'],
  description: 'Kapittelkerk met romaans schip en dwarsschip, hoger laatgotisch koor met dakruiter en bestaande lage aangebouwde volumes.',
  realWorld: {address:'Janskerkhof 26, Utrecht', monument:36169, groundNapM:groundNap, highestAhnNapM:38.922,
    roofTurretM:39.21, highChoirRidgeM:31.95},
  sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/36169',
    'https://www.openmonumentendagutrecht.nl/openstellingen/janskerk/','https://www.vanhoogevest.nl/projecten/pthu-janskerk-utrecht/',
    'https://commons.wikimedia.org/wiki/Category:Janskerk,_Utrecht',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000078584',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000078583','https://www.ahn.nl/ahn-viewer'],
}});
