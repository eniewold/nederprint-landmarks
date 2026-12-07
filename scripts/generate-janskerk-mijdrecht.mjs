import { Manifold, box, dome, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'janskerk-mijdrecht';
const origin = [119513, 469071];
const angle = 8.7 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -0.051;
const base = -0.72;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(c) / n);
  }, prism(outline, base, relative(23)));
}

function taper(from, to, lower, upper) {
  return hull([...ring3(from, relative(lower)), ...ring3(to, relative(upper))]);
}

function recess(x, y, tx, ty, ix, iy, width, lower, upper, depth) {
  const r = width / 2;
  const outline = [[-r, lower], [r, lower], [r, upper - 1.17 * r], [.55 * r, upper - .57 * r], [0, upper],
    [-.55 * r, upper - .57 * r], [-r, upper - 1.17 * r]];
  return hull(outline.flatMap(([lateral, z]) => [-.24, depth].map(d =>
    [x + lateral * tx + d * ix, y + lateral * ty + d * iy, relative(z)])));
}

const nave = roofed([[-14.05, -10.97], [2.28, -10.62], [2.29, 1.54], [-13.48, 1.79]], [
  [-.013, .943, 17.747], [-.044, -.988, 8.86],
]);
const southCrossarm = roofed([[-4.87, -4.3], [6.18, -4.3], [6.12, -10.74], [5.62, -12.06],
  [6.14, -12.51], [3.52, -15.64], [-1.77, -15.62], [-4.92, -13.13], [-5.20, -11.31]], [
  [-1.101, .011, 14.246], [1.041, .025, 13.056], [-.544, .9, 23.177], [.614, .807, 21.493], [-.012, 1.096, 24.87],
]);
const northCrossarm = roofed([[-5.02, -4.9], [6.65, -4.9], [6.59, 2.71], [5.98, 3.32], [3.05, 6.08],
  [-2.32, 6.18], [-5.02, 3.24]], [
  [1.095, -.008, 12.826], [-1.1, .028, 14.262], [.076, -1.12, 14.767],
  [-.741, -.724, 14.746], [.739, -.739, 13.974],
]);
const eastChoir = roofed([[.24, -10.65], [8.52, -10.15], [11.77, -7.17], [11.52, -2.37],
  [9.47, -.11], [7.77, 1.73], [.41, 1.69]], [
  [-.044, -.988, 8.86], [.013, 1.107, 18.632], [-1.151, .024, 20.994],
  [-.775, -.708, 15.101], [-.783, .748, 22.174],
]);
const northPorch = roofed([[-13.87, -2.41], [-10.93, -2.31], [-10.73, 2.36], [-13.42, 3.02]], [
  [-.084, -.942, 8.909], [0, .79, 10.77],
]);
const eastPorch = prism([[5.73, .19], [7.89, .22], [8.07, 2.42], [5.77, 2.6]], base, relative(8.06));
const coveredWalk = roofed([[-13.49, 1.29], [-3.61, 1.50], [5.63, 4.77],
  [11.26, 1.18], [16.18, 10.68], [10.33, 13.79], [8.20, 14.89]], [[-.006, .037, 2.682]]);
const sideHall = roofed([[4.52, 4.38], [14.08, -1.50], [19.93, 8.64], [7.95, 15.76],
  [7.20, 14.37], [6.38, 14.91], [4.45, 13.95], [5.38, 11.55], [2.92, 8.56]], [
  [.114, .188, 1.098], [-.11, -.191, 7.208], [-.259, .149, 7.176],
]);

const towerFoot = [[-18.69, -7.25], [-12.70, -7.45], [-12.50, -1.49], [-18.47, -1.29]];
const towerUpper = rect(-18.38, -7.13, -12.91, -1.57);
const crownInner = rect(-18.27, -7.02, -13.02, -1.68);
const towerTop = rect(-18.61, -7.36, -12.67, -1.38);
const spire = dome([0, 0], [[2.98, relative(24.23)], [2.13, relative(25.46)], [1.65, relative(27.30)],
  [.72, relative(34.15)], [.30, relative(37.40)], [0, relative(38.45)]], 8)
  .rotate([0, 0, 22.5]).translate([-15.61, -4.45, 0]);
const tower = union([
  prism(towerFoot, base, relative(8.9)), prism(towerUpper, relative(8.69), relative(24.26)),
  taper(crownInner, towerTop, 23.79, 24.38), spire,
  ...[8.83, 12.51, 17.1].map(z => taper(crownInner, rect(-18.46, -7.20, -12.84, -1.49), z - .31, z + .03)),
]);

const cuts = [];
for (const [x, y, tx, ty, ix, iy] of [
  [-18.38, -4.42, 0, 1, 1, 0],
  [-15.64, -7.13, 1, 0, 0, 1], [-15.64, -1.57, 1, 0, 0, -1],
]) {
  const wall = (z1, z2, w, d) => recess(x, y, tx, ty, ix, iy, w, z1, z2, d);
  cuts.push(wall(17.39, 23.40, 1.23, .42), wall(12.81, 16.65, 1.11, .33), wall(9.15, 11.96, 1.09, .35));
}
for (const x of [-11.74, -8.97, -6.13]) {
  cuts.push(recess(x, -10.82, 1, 0, 0, 1, 1.66, 2.24, 6.63, .49));
}
for (const x of [-2.3, .56, 2.99]) {
  cuts.push(recess(x, -15.62, 1, 0, 0, 1, 1.36, 2.48, 7.48, .47));
  cuts.push(recess(x, 6.11, 1, 0, 0, -1, 1.28, 3.28, 7.26, .48));
}
cuts.push(recess(11.62, -5.33, 0, 1, -1, 0, 1.53, 2.48, 7.14, .50));
cuts.push(recess(-18.57, -4.45, 0, 1, 1, 0, 1.75, .41, 3.26, .60));

cuts.push(recess(-12.91, -4.42, 0, 1, -1, 0, 1.23, 17.39, 23.40, .42));
const lowLink = prism([[4.06, 3.80], [5.15, 2.16], [7.89, 2.24], [7.58, 4.95], [4.08, 5.40]], base, relative(2.84));
const pilasters = [
  [-12.91, -10.84, 0], [-10.05, -10.83, 0], [-7.32, -10.77, 0],
  [-2.06, -15.36, 0], [3.58, -15.43, 16], [8.52, -10.02, 39], [11.61, -7.16, 86], [11.42, -2.52, 126],
].map(([x, y, a]) => hull([
  ...ring3(rect(-.45, -.67, .45, .36), base),
  ...ring3(rect(-.38, -.43, .38, .36), relative(6.7)),
]).rotate([0, 0, a]).translate([x, y, 0]));
const westernPlinth = box(-18.94, -7.45, base, -17.90, -1.26, relative(.45));
const detailedChurch = union([nave, southCrossarm, northCrossarm, eastChoir, northPorch, eastPorch,
  coveredWalk, sideHall, lowLink, tower, westernPlinth, ...pilasters]).subtract(union(cuts))
  .simplify(.001);
// Controleer de afgeronde geometrie die GLB en STL werkelijk bevatten.
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church, base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported));
if (church.decompose().length !== 1 || church.genus() !== 0) throw new Error('Meer dan één kerkvolume of een ongewenste holte');

await writeLandmark({slug, base, nodes: [['building:kerk', church]], catalog: {
  name: 'Janskerk (Mijdrecht)', origin, xAxis, groundOffsetMetres: 0,
  groundSamplePoints: [[-20.8,-7.2],[-20.8,-4.0],[-20.4,-1.23],[-16.29,1.58],[-15.04,4.73],[-11.31,5.98],
    [-8.0,7.86],[-3.1,10.8],[.9,12.8],[4.3,15.2],[7.63,17.1],[12.33,15.4],[16.18,13.3],[21.5,9.3],
    [20.44,6],[17.31,.16],[14.12,-4.59],[12.63,-8.56],[9.99,-10.6],[7.32,-14.42],[3.93,-17.07],
    [.28,-17.74],[-3.66,-17.15],[-6.74,-14.01],[-9.77,-12.79],[-13.7,-12.75],[-16.7,-9.41]],
  replacesBuildings: ['NL.IMBAG.Pand.0736100000004650'],
  description: 'Janskerk met kruisvormig kerkschip, driezijdige sluitingen, hoge westtoren met ingesnoerde spits en huidige aanbouwen.',
  realWorld: {address: 'Kerkstraat 11, Mijdrecht', monuments: [30142,30143], groundNapM:groundNap,
    highestAhn5NapM: 40.174, spireTopNapM: 38.45, towerCrownNapM:24.38},
  sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/30142','https://monumentenregister.cultureelerfgoed.nl/monumenten/30143',
    'https://commons.wikimedia.org/wiki/Category:Janskerk_(Mijdrecht)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0736100000004650','https://www.ahn.nl/ahn-viewer'],
}});
