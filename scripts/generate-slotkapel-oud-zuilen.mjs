import { Manifold, downFaces, dome, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'slotkapel-oud-zuilen';
const origin = [133370, 459901];
const angle = 21.65 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.651;
const base = -.72;
const relative = nap => nap - groundNap;

function withRoof(outline, planes) {
  return planes.reduce((mesh, [a, b, d]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(d) / n);
  }, prism(outline, base, relative(25)));
}

const gable = [[.001, 1.488, 15.673], [.007, -1.493, 17.924]];
const nave = withRoof([[-9.65, -4.27], [5.26, -4.24], [5.26, 5.73], [-9.64, 5.71]], gable);
const choir = withRoof([[3.69, -4.25], [6.11, -4.23], [9.07, -1.35], [9.09, 2.90],
  [6.09, 5.73], [3.69, 5.72]], [...gable, [-1.43, -.029, 22.365], [-1.029, -1.086, 21.806],
  [-1.051, 1.062, 20.33],
]);
const vestry = withRoof([[8.76, -1.20], [11.43, -2.40], [12.07, -1.02],
  [12.05, 2.51], [11.36, 3.92], [8.78, 2.79]], [[-.578, 0, 11.905]]);
const front = withRoof(rect(-9.68, -4.29, -8.73, 5.71), [
  [.001, 1.488, 15.94], [.007, -1.493, 18.20],
]);

const turretCenter = [-9.02, .73];
const turretBase = rect(-9.70, -.10, -8.30, 1.57);
const head = rect(-9.657, .026, -8.371, 1.437);
const rider = union([
  hull([...ring3(rect(-9.59, .12, -8.41, 1.35), relative(15.07)),
    ...ring3(turretBase, relative(16.93)), ...ring3(turretBase, relative(18.35))]),
  hull([...ring3(rect(-9.68, -.02, -8.34, 1.51), relative(18.26)), ...ring3(head, relative(18.54))]),
  prism(head, relative(18.49), relative(20.21)),
  dome([0, 0], [[.683, relative(19.97)], [.55, relative(20.56)], [.33, relative(21.54)], [0, relative(22.76)]], 8)
    .rotate([0, 0, 22.5]).translate([...turretCenter, 0]),
]);

function niche([x, y], [tx, ty], [ix, iy], w, lo, hi, depth) {
  const r = w / 2;
  const contour = [[-r, lo], [r, lo], [r, hi - 1.16*r], [0, hi], [-r, hi - 1.16*r]];
  return hull(contour.flatMap(([u, n]) => [-.26, depth].map(d =>
    [x + u * tx + d * ix, y + u * ty + d * iy, relative(n)])));
}
const openings = [
  niche([-9.66, .72], [0, 1], [1, 0], 1.72, 1.92, 5.85, .58),
  niche([-9.66, .10], [0, 1], [1, 0], .91, 8.52, 11.02, .38),
  niche([-9.66, 1.39], [0, 1], [1, 0], .91, 8.52, 11.02, .38),
  niche([-9.66, .72], [0, 1], [1, 0], .91, 12.82, 14.62, .32),
  niche([-9.75, .73], [0, 1], [1, 0], .88, 18.85, 19.95, .33),
  niche([-8.39, .73], [0, 1], [-1, 0], .86, 18.85, 19.95, .30),
];
for (const x of [-6.60, -2.73, 1.12, 4.93]) {
  openings.push(niche([x, -4.25], [1, 0], [0, 1], 1.48, 4.20, 8.27, .38));
  openings.push(niche([x, 5.71], [1, 0], [0, -1], 1.48, 4.20, 8.27, .38));
}
openings.push(niche([7.56, -2.83], [.71, .71], [-.71, .71], 1.41, 4.29, 8.02, .41));
openings.push(niche([7.55, 4.31], [-.71, .71], [-.71, -.71], 1.41, 4.29, 8.02, .40));

const parts = union([nave, choir, vestry, front, rider]).subtract(union(openings));
const chapel = new Manifold(parts.getMesh());
const unsupported = downFaces(chapel, base);
if (unsupported.length || chapel.decompose().length !== 1 || chapel.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus: chapel.genus(), parts: chapel.decompose().length}));
}

await writeLandmark({slug, base, nodes: [['building:kapel', chapel]], catalog: {
  name: 'Slotkapel (Oud-Zuilen)', origin, xAxis, groundOffsetMetres: 0,
  groundSamplePoints: [[-11.31,-4.51],[-11.22,-1.7],[-11.19,.9],[-11.15,3.8],[-11.0,6.17],[-7.6,7.23],
    [-4.3,7.32],[-.7,7.32],[2.98,7.34],[6.26,7.36],[8.95,5.97],[11.3,5.5],[13.46,3.12],
    [13.52,.38],[13.21,-2.62],[10.27,-4.14],[8.46,-5.43],[5.01,-5.86],[1.5,-5.81],
    [-1.91,-5.83],[-5.48,-5.91],[-8.26,-5.91]],
  replacesBuildings: ['NL.IMBAG.Pand.0333100000015389'],
  description: 'Zaalkapel aan de Vecht, met westelijke dakruiter, driezijdig koor en lage consistorie.',
  realWorld: {address: 'Dorpsstraat 10, Oud Zuilen', monument:26473, rebuilt:1848, groundNapM:groundNap,
    highestAhnNapM:22.638, turretTopNapM:22.76},
  sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/26473',
    'https://www.openmonumentendag.nl/monument/slotkapel-van-oud-zuilen/',
    'https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Oud-Zuilen)', 'https://www.coenkoppen.nl/dagelijks-utrecht/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0333100000015389','https://www.ahn.nl/ahn-viewer'],
}});
