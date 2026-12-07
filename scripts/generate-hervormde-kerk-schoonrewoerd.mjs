import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-schoonrewoerd';
const origin = [136361, 436926];
const angle = 5.72 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.995;
const base = -.72;
const relative = nap => nap - groundNap;

function withRoof(outline, planes) {
  return planes.reduce((mesh, [a, b, d]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(d) / n);
  }, prism(outline, base, relative(25)));
}

function arch(x, y, tx, ty, ix, iy, width, lo, hi, depth) {
  const r = width / 2;
  const contour = [[-r, lo], [r, lo], [r, hi - 1.16*r], [0, hi], [-r, hi - 1.16*r]];
  return hull(contour.flatMap(([u, n]) => [-.23, depth].map(d =>
    [x + u * tx + d * ix, y + u * ty + d * iy, relative(n)])));
}

const nave = withRoof([[.69, 3.14], [16.5, 2.96], [16.57, 15.18], [1.32, 15.38]], [
  [0, 1.1, 5.499], [-.022, -1.11, 26.159],
]);
const choir = withRoof([[15.45, 2.95], [16.25, 2.98], [21.05, 5.76], [21.55, 11.93],
  [17.02, 15.13], [15.6, 15.16]], [
  [0, 1.10, 5.499], [-.022, -1.11, 26.159],
  [-.604, -1.019, 34.687], [-1.285, .108, 35.765], [-.611, 1.08, 15.704],
]);
const eastPortal = withRoof([[21.29, 7.19], [22.96, 7.09], [23.15, 10.37], [21.37, 10.50]], [[.008, -.012, 6.795]]);

const centre = withRoof([[-10.49, -2.35], [0.46, -2.91], [1.15, 4.77], [-3.88, 5.16],
  [-5.55, 5.52], [-10.40, 5.19]], [[.004, .004, 10.145],[-1.625, .134, 8.301],[1.381, -.075, 17.424]]);
const joiningHall = prism([[-13.73, -2.11], [-6.31, -2.37], [-5.02, 4.93], [-10.03, 5.23],
  [-11.57, 4.23], [-13.48, 1.92]], base, relative(5.914));

const westWing = withRoof([[-26.00, -5.86], [-18.25, -10.02], [-9.80, 5.95], [-17.45, 10.18]], [
  [-.581, .319, -.997], [.573, -.312, 19.773], [.792, 1.451, 22.131], [-.863, -1.572, 7.64],
]);
const southWing = withRoof([[-9.96, -11.96], [-.08, -17.25], [6.06, -5.88], [1.10, -3.09],
  [-1.03, .17], [-4.47, -.46]], [
  [.656, -.343, 12.916], [-.616, .331, 16.389], [-.339, -.631, 8.984], [.351, .654, 21.768], [.026, .004, 13.172],
]);

const towerFoot = [[-6.49, 14.00], [-6.78, 4.84], [1.07, 4.65], [1.47, 13.63]];
const towerUpper = [[-6.37, 13.91], [-6.67, 4.92], [1.04, 4.72], [1.34, 13.56]];
const spire = hull([
  ...ring3([[-6.05, 5.95], [.83, 5.74], [1.07, 13.4], [-5.86, 13.59]], relative(23.41)),
  [-2.57, 9.67, relative(32.59)],
]);
const crownVertices = [[-5.79,13.30],[-6.02,5.53],[.50,5.34],[.78,12.96]];
const crownPiers = crownVertices.map(([x, y]) =>
  prism(rect(x-.47, y-.47, x+.47, y+.47), relative(24.26), relative(25.40)));
const tower = union([prism(towerFoot, base, relative(9.7)), prism(towerUpper, relative(9.3), relative(24.68)),
  spire, ...crownPiers]);
const stair = withRoof([[-6.77, 5.28], [-4.78, 5.18], [-4.69, 7.08], [-6.72, 7.23]], [[0, .13, 23.13]]);
const pilasters = [[4.13, 3.10, 0], [8.44, 3.01, 0], [12.49, 3.02, 0], [16.11, 2.97, 8],
  [21.09, 5.67, 47], [21.47, 11.97, 120], [17.41, 15.05, 159], [12.41, 15.25, 180], [8.38, 15.29, 180], [4.17, 15.35, 180]]
  .map(([x,y,a]) => hull([...ring3(rect(-.49,-.53,.49,.35),base),
    ...ring3(rect(-.42,-.34,.42,.34),relative(8.7))]).rotate([0,0,a]).translate([x,y,0]));

const openings = [];
for (const x of [3.52,6.37,10.43,14.57]) {
  openings.push(arch(x,3.10,1,0,0,1,1.36,5.33,8.75,.41));
  openings.push(arch(x,15.31,1,0,0,-1,1.36,5.33,8.75,.42));
}
openings.push(arch(18.64,4.32,.862,.507,-.507,.862,1.46,5.36,8.58,.44));
openings.push(arch(19.55,13.36,.82,-.57,-.57,-.82,1.44,5.36,8.58,.46));
openings.push(arch(23.08,8.81,0,1,-1,0,1.66,3.15,6.26,.51));
for (const [x,y,tx,ty,ix,iy] of [[-6.53,9.52,0,1,1,0],[1.20,9.46,0,1,-1,0],[-2.63,4.82,1,0,0,1],[-2.54,13.74,1,0,0,-1]]) {
  for (const t of [-.69,.69]) openings.push(arch(x+t*tx,y+t*ty,tx,ty,ix,iy,.92,18.75,22.64,.52));
}

const detailedChurch = union([nave, choir, eastPortal, centre, joiningHall, westWing, southWing, tower, stair, ...pilasters])
  .subtract(union(openings));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church, base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus: church.genus(), parts: church.decompose().length}));
}

await writeLandmark({slug, base, nodes: [['building:kerk', church]], catalog: {
  name: 'Hervormde Kerk (Schoonrewoerd)', origin, xAxis, groundOffsetMetres: 0,
  groundSamplePoints: [[-27.5,-5.7],[-25.9,-2.14],[-22.4,4.6],[-18.43,11.67],[-15.15,10.53],
    [-11.31,8.47],[-8.37,6.21],[-8.45,10.60],[-8,14.54],[-5.66,15.53],[-1.92,16.22],[2.25,17.10],
    [6.94,17.06],[11.37,16.9],[16.13,16.92],[21.5,13.32],[24.79,11.3],[24.68,6.25],[21.62,4.21],
    [18.23,1.81],[13.62,1.31],[8.95,1.31],[4.28,.99],[2.42,-2.77],[7.54,-5.44],[5.49,-10.07],
    [3.42,-15.58],[.62,-18.54],[-4.53,-16.53],[-9.7,-14.68],[-11.55,-12.01],[-15.66,-9.6],[-18.30,-11.65],[-22.56,-8.47]],
  replacesBuildings: ['NL.IMBAG.Pand.0545100000339263'],
  description: 'Kerk met westtoren met vierkante borstwering, hoog schilddak boven het driezijdige koor en gekoppelde lage nevengebouwen.',
  realWorld: {address:'Dorpsstraat 33, Schoonrewoerd', monuments:[33558,33559], groundNapM:groundNap,
    highestAhnNapM:32.584, towerSpireNapM:32.59},
  sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/33558','https://monumentenregister.cultureelerfgoed.nl/monumenten/33559',
    'https://www.hervormdschoonrewoerd.nl/historie','https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Schoonrewoerd',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0545100000339263','https://www.ahn.nl/ahn-viewer'],
}});
