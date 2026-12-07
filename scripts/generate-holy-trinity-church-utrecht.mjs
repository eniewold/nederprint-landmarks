import { Manifold, downFaces, dome, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'holy-trinity-church-utrecht';
const origin = [138000, 455784];
const angle = 78 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.404;
const base = -.72;
const relative = nap => nap - groundNap;

function withRoof(outline, planes) {
  return planes.reduce((mesh, [a, b, d]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(d) / n);
  }, prism(outline, base, relative(23)));
}

function arch(x, y, tx, ty, ix, iy, w, lo, hi, depth) {
  const r = w / 2;
  const contour = [[-r, lo], [r, lo], [r, hi - 1.17*r], [0, hi], [-r, hi - 1.17*r]];
  return hull(contour.flatMap(([u, n]) => [-.24, depth].map(d =>
    [x + u * tx + d * ix, y + u * ty + d * iy, relative(n)])));
}

const gable = [[-.034, 1.3, 16.234], [-.035, -1.287, 11.412]];
const nave = withRoof([[-9.43, 1.89], [-8.98, -5.69], [8.55, -5.51], [8.87, 1.91]], gable);
const choir = withRoof([[6.7, -5.43], [8.83, -5.49], [11.02, -3.60], [11.25, -.65],
  [9.07, 1.98], [6.82, 1.89]], [...gable, [-1.134, .456, 22.691], [-.929, -.794, 18.945]]);
const vestry = withRoof([[1.26, 1.63], [8.83, 1.74], [8.79, 6.55], [1.32, 6.56]], [
  [-.009, -1.308, 14.539], [-.008, 1.255, 4.092],
]);
const porch = withRoof([[-5.58, -5.40], [-5.13, -8.23], [-2.20, -8.22], [-2.16, -5.34]], [
  [1.142, -.312, 9.065], [-1.152, -.239, 1.116],
]);

const turretCenter = [4.42, -1.88];
const turretBase = rect(3.66, -2.63, 5.19, -1.13);
const lantern = rect(3.85, -2.43, 4.99, -1.30);
const rider = union([
  hull([...ring3(rect(3.82, -2.36, 5.02, -1.40), relative(12.32)), ...ring3(turretBase, relative(14.55)),
    ...ring3(turretBase, relative(15.05))]),
  hull([...ring3(rect(3.72, -2.56, 5.12, -1.23), relative(14.91)), ...ring3(lantern, relative(15.18))]),
  prism(lantern, relative(15.12), relative(16.08)),
  dome([0,0], [[.56, relative(15.98)], [.43, relative(16.40)], [.19, relative(17.57)], [0, relative(18.47)]], 8)
    .rotate([0, 0, 22.5]).translate([...turretCenter, 0]),
]);

const buttresses = [];
for (const [x, y, a, peak, width] of [
  [-8.80,-5.62,0,10.18,.99],[-1.85,-5.71,0,7.53,.92],[1.68,-5.8,0,7.18,.93],
  [4.54,-5.84,0,8.33,.97],[8.84,-5.37,35,7.84,.93],[11.03,-3.56,79,7.53,.92],
  [11.06,-.66,114,7.47,.94],[-8.75,1.87,180,9.77,.98],[-5.07,1.90,180,7.24,.94],[-1.43,1.91,180,7.63,.93],
]) {
  const foot = rect(-width/2,-.81,width/2,.27);
  const tip = rect(-.36,-.28,.36,.33);
  buttresses.push(hull([...ring3(foot,base), ...ring3(foot,relative(peak-.76)), ...ring3(tip,relative(peak))])
    .rotate([0,0,a]).translate([x,y,0]));
}
const cuts = [
  arch(-3.69,-8.22,1,0,0,1,1.60,2.52,5.61,.50),
  arch(-9.24,-2.36,0,1,1,0,1.43,4.90,9.25,.49),
  arch(-9.25,-.42,0,1,1,0,1.35,4.94,9.14,.47),
  arch(4.41,-2.41,1,0,0,1,.91,15.23,15.95,.28),
];
for (const x of [-7.02,-.25,2.93,6.57]) cuts.push(arch(x,-5.60,1,0,0,1,1.16,4.29,7.83,.48));
for (const x of [-6.83,-3.22,.02]) cuts.push(arch(x,1.88,1,0,0,-1,1.22,4.62,8.02,.47));
cuts.push(arch(10.03,-4.55,.76,.65,-.65,.76,1.16,4.35,7.65,.41));
cuts.push(arch(11.13,-2.11,0,1,-1,0,1.24,4.37,7.59,.41));
cuts.push(arch(10.19,.57,-.66,.75,-.75,-.66,1.16,4.36,7.66,.43));

const detailedChurch = union([nave, choir, vestry, porch, rider, ...buttresses]).subtract(union(cuts));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church, base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus: church.genus(), parts: church.decompose().length}));
}

await writeLandmark({slug, base, nodes: [['building:kerk', church]], catalog: {
  name: 'Holy Trinity Church (Utrecht)', origin, xAxis, groundOffsetMetres: 0,
  groundSamplePoints: [[-11.35,-5.53],[-10.86,-2.82],[-11.47,.59],[-10.31,3.54],[-7.05,3.54],
    [-3.35,3.52],[.03,4.36],[.36,6.71],[2.28,8.11],[5.01,8.07],[8.95,8.21],[10.61,6.44],[10.91,2.90],
    [12.26,1.31],[12.72,-1.47],[12.53,-3.79],[10.58,-5.62],[8.04,-7.03],[4.32,-7.29],
    [.76,-7.21],[-2.48,-9.59],[-5.63,-9.71],[-7.59,-8.54],[-9.87,-7.68]],
  replacesBuildings: ['NL.IMBAG.Pand.0344100000024004'],
  description: 'Neogotische anglicaanse zaalkerk met steunberen, driezijdig koor, ingangsportaal, sacristie en smalle dakruiter.',
  realWorld: {address:'Van Limburg Stirumplein 2, Utrecht', construction:'1911–1913', architect:'P.H.J. Houtzagers',
    groundNapM:groundNap, highestAhn5NapM:18.095, turretTopNapM:18.47},
  sources: ['https://holytrinityutrecht.nl/our-building/','https://www.openmonumentendagutrecht.nl/openstellingen/holy-trinity-church/',
    'https://commons.wikimedia.org/wiki/Category:Holy_Trinity_Church_(Utrecht)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000024004','https://www.ahn.nl/ahn-viewer'],
}});
