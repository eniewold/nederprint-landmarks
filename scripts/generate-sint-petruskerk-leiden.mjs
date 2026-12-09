import { box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-petruskerk-leiden';
const origin = [93975, 462845];
const angle = -6.3 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.11;
const base = -0.5;
const z = nap => nap - groundNap;
const block = (x0, y0, x1, y1, top) => box(x0, y0, base, x1, y1, z(top));

function profile(from, to, silhouette) {
  return union(silhouette.slice(1).map(([right, high], i) => {
    const [left, low] = silhouette[i];
    return hull([from,to].flatMap(x => [
      [x,left,base], [x,right,base], [x,left,z(low)], [x,right,z(high)],
    ]));
  }));
}

// De rechte nok en de knikken in de kap zijn gemeten in het AHN en de 3D BAG.
const nave = union([
  block(-13.27, -9.24, 29.65, 6.32, 16.0),
  profile(-13.25, 28.1, [[-9.24, 16.07], [-6.84, 17.50], [-1.48, 25.95],
    [3.86, 17.50], [6.32, 16.28]]),
  profile(-5.17, 24.44, [[-17.26, 10.36], [-13.12, 14.72], [-9.06, 10.88]]),
  profile(-5.13, 25.82, [[6.14, 11.10], [10.14, 14.73], [13.66, 11.05]]),
  block(-5.18, -17.25, 24.45, -8.97, 10.52),
  block(-5.14, 6.1, 25.85, 13.66, 11.12),
]);

const choirPlan = [[25.7, -8.8], [31.16, -8.35], [34.7, -3.4],
  [34.7, 3.05], [30.07, 6.31], [25.7, 6.31]];
const choir = union([
  prism(choirPlan, base, z(16.82)),
  hull([...ring3(choirPlan, z(16.6)), [25.74, -1.48, z(25.94)],
    [28.02, -1.48, z(25.80)], [34.62, -0.88, z(17.67)]]),
]);

const chapelSouthPlan = [[23.87, -16.96], [25.35, -15.85], [27.81, -13.69],
  [27.55, -11.54], [25.78, -10.16], [23.68, -9.99]];
const chapelNorthPlan = [[-0.18, 12.9], [3.48, 12.9], [4.67, 16.97],
  [3.13, 19.96], [0.07, 19.93], [-1.77, 16.95]];
const chapel = (plan, eaves, crown) => union([
  prism(plan, base, z(eaves + 0.05)),
  hull([...ring3(plan, z(eaves)), crown.map((n, i) => i === 2 ? z(n) : n)]),
]);
const chapels = [
  chapel(chapelSouthPlan, 5.85, [24.0, -13.05, 8.44]),
  chapel(chapelNorthPlan, 4.93, [1.85, 16.38, 9.02]),
];

const ancillary = [
  [[[-7.24,-17.5],[-5.08,-15.32],[-4.5,-16.97],[5.49,-16.94],[5.54,-19.58],[-2.63,-19.88],[-3.01,-20.26],[-4.95,-18.04],[-5.79,-18.85]], 6.19],
  [[5.6,-18.86],[14.78,-18.67],[14.77,-16.99],[5.6,-16.99]],
  [[[13.6,-19.7],[14.72,-19.66],[14.78,-21.05],[23.79,-20.98],[23.87,-16.83],[13.62,-16.83]], 6.01],
  [[[-5.99,13.69],[0.10,13.20],[0.12,16.75],[-2.96,17.91],[-5.07,16.01],[-5.96,16.84],[-7.28,15.41]], 5.54],
  [[[3.32,13.11],[16.29,13.11],[16.19,16.51],[5.36,16.38],[5.33,17.1],[4.22,17.2]], 6.3],
  [[[5.14,18.05],[15.97,17.86],[15.62,13.27],[25.17,13.45],[25.19,16.62],[34.66,16.61],[34.69,18.14],[25.43,18.12],[25.46,24.33],[5.17,24.34]], 5.31],
  [[[25.55,6.11],[34.64,6.11],[34.56,13.28],[25.62,13.28]], 8.22],
  [[[34.31,14.95],[40.46,14.95],[45.26,20.36],[43.41,26.06],[36.47,31.72],[32.29,27.15],[34.66,24.92]], 4.21],
  [[[38.34,9.43],[39.7,8.29],[42.91,8.69],[44.44,10.6],[44.46,13.05],[47.03,16.09],[42.51,20.21],[37.84,15.44]], 5.21],
].map(entry => {
  const [outline, height] = Array.isArray(entry[0][0]) ? entry : [entry, 5.43];
  return prism(outline, base, z(height));
});

const eastHouse = union([
  block(-7.3, -6.48, 7.30, 6.48, 11.45),
  profile(-7.32, 7.32, [[-6.49,11.45],[-4.42,13.45],[0,20.28],[4.42,13.45],[6.49,11.45]]),
]).rotate([0, 0, 48]).translate([46.15, 24.42, 0]);

const porchNorth = chapel([[-16.88,7.53],[-14.44,4.85],[-12.28,5.55],[-13.06,7.1],[-15.46,9.03]], 5.54, [-14.45,6.24,9.40]);
const porchSouth = chapel([[-16.95,-9.83],[-14.44,-7.11],[-12.15,-7.12],[-12.81,-9.01],[-15.47,-11.33]], 9.82, [-13.24,-8.12,15.54]);

const towerX = -18.76;
const towerY = -1.17;
const towerPlan = rect(-23.78, -6.18, -13.12, 3.85);
const cornice = hull([
  ...ring3(rect(-23.77, -6.17, -13.14, 3.84), z(41.55)),
  ...ring3(rect(-24.13, -6.54, -12.79, 4.20), z(42.15)),
  ...ring3(rect(-24.13, -6.54, -12.79, 4.20), z(42.50)),
]);

// De ingezwenkte voet wordt gevolgd door een slanke achtzijdige spits.
const spireSections = [[42.30, 4.42], [45.65, 3.22], [49.3, 2.43], [54.6, 1.71],
  [61.6, 1.03], [66.9, 0.52]];
function octagon(radius) {
  return circle([towerX + 0.31, towerY - 0.52], radius, 8, Math.PI / 8);
}
const spire = union(spireSections.slice(1).map(([high, small], i) => {
  const [low, large] = spireSections[i];
  return hull([...ring3(octagon(large), z(low - 0.02)), ...ring3(octagon(small), z(high))]);
}));
const cx = towerX + 0.31;
const cy = towerY - 0.52;
const crossArm = rect(cx - 1.44, cy - 0.46, cx + 1.44, cy + 0.46);
const cross = union([
  box(cx - 0.45, cy - 0.45, z(64.8), cx + 0.45, cy + 0.45, z(70.25)),
  hull([...ring3(rect(cx - 0.45, cy - 0.45, cx + 0.45, cy + 0.45), z(67.28)),
    ...ring3(crossArm, z(68.32)), ...ring3(crossArm, z(69.15))]),
]);

function niche([x,y], [nx,ny], width, sill, shoulder, apex, depth) {
  const ring = (dist, lift) => [[-width/2,sill],[width/2,sill],[width/2,shoulder+lift],
    [0,apex+lift],[-width/2,shoulder+lift]].map(([u,h]) =>
    [x + nx*dist - ny*u, y + ny*dist + nx*u, z(h)]);
  return hull([...ring(-depth, 0), ...ring(0.28, depth + 0.37)]);
}

function clockFace([x,y], [nx,ny]) {
  const ring = (dist, radius, lift) => circle([0,0], radius, 20).map(([u,v]) =>
    [x + nx*dist - ny*u, y + ny*dist + nx*u, z(29.20 + lift + v)]);
  return hull([...ring(-0.2, 1.43, 0), ...ring(0.25, 1.47, 0.47)]);
}
const details = [
  clockFace([-23.78,-1.17],[-1,0]), clockFace([-13.12,-1.17],[1,0]),
  clockFace([-18.62,3.85],[0,1]), clockFace([-18.62,-6.18],[0,-1]),
  niche([-23.78,-1.15],[-1,0],3.7,0.31,3.98,5.57,0.51),
  niche([-23.78,-1.17],[-1,0],2.08,33.65,37.14,38.52,0.54),
  niche([-13.12,-1.17],[1,0],2.08,33.65,37.14,38.52,0.54),
  niche([-18.62,3.85],[0,1],2.08,33.65,37.14,38.52,0.54),
  niche([-18.62,-6.18],[0,-1],2.08,33.65,37.14,38.52,0.54),
];
for (const x of [-1.35, 6.22, 13.69, 21.22]) {
  for (const step of [-0.92,0,0.92]) {
    details.push(niche([x+step,13.66],[0,1],0.63,7.63,9.59,10.23,0.36),
      niche([x+step,-17.25],[0,-1],0.63,7.51,9.38,10.04,0.36));
  }
}
const buttresses = [];
for (const x of [-5.0, 2.45, 9.97, 17.42, 24.24]) {
  for (const [y, side] of [[-17.24,-1],[13.65,1]]) {
    const bottom = rect(x-.5,y-.83,x+.5,y+.83);
    const top = rect(x-.44,y-inner(side),x+.44,y+outer(side));
    buttresses.push(hull([...ring3(bottom,base),...ring3(top,z(9.18))]));
  }
}
function inner(side) { return side < 0 ? 0.14 : 0.57; }
function outer(side) { return side < 0 ? 0.57 : 0.14; }

const church = union([nave, choir, ...chapels, ...ancillary, porchSouth, porchNorth, eastHouse,
  prism(towerPlan, base, z(42.09)), cornice, spire, cross, ...buttresses,
]).subtract(union(details)).simplify(0.00015);
const unsupported = downFaces(church, base).filter(group => group.area > 0.01);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({status:church.status(), genus:church.genus(),
    parts:church.decompose().map(part => part.boundingBox()), unsupported}));
}

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Sint-Petruskerk (Leiden)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-25,-4],[-25,3],[-16,-12],[-16,10],[34,-10]],
    replacesBuildings: ['NL.IMBAG.Pand.0546100000045961'],
    description: 'Driebeukige basiliek van Kropholler met geknikt schipdak, zware fronttoren en ingezwenkte spits.',
    realWorld: { address:'Lammenschansweg 40A, Leiden', buildYear:1936, monumentNumber:515066,
      groundNapM:groundNap, naveRidgeNapM:25.95, highestDsmNapM:65.80, estimatedTopNapM:70.25 },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/515066',
      'https://commons.wikimedia.org/wiki/Category:Sint-Petruskerk,_Leiden',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000045961',
      'https://www.ahn.nl/dataroom'],
  },
});
