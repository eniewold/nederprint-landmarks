// Sint-Lambertuskerk aan Pastoor Clercxstraat 69 in Zijtaart, gebouwd in 1871–1872.
// +X langs de hoofdvorst naar de ingangstoren. Alle maten zijn meters.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-lambertuskerk-veghel-2';
const origin = [165684, 400379];
const angle = Math.atan2(0.397, 0.918);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 10.48;
const base = 0;
const nap = (z) => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 41);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, nap(low)), ...ring3(upper, nap(high))]);
}

// De drie beuken liggen onder twee doorlopende kapvlakken.
const navePlanes = [[-0.004, 1.209, 24.073], [-0.004, -1.209, 28.232]];
const nave = roofed([
  [-16.82, -1.32], [-10.40, -2.13], [-10.39, -4.51],
  [14.47, -4.51], [14.47, 7.93], [-12.09, 7.93], [-12.63, 6.35],
  [-16.88, 6.35],
], navePlanes);
const choir = roofed([
  [-19.18, 0.20], [-16.86, -1.35], [-14.45, -1.35], [-14.45, 5.29],
  [-16.90, 5.29], [-18.60, 3.60], [-19.18, 2.82],
], [...navePlanes, [1.124, 0.688, 42.07], [0.908, -0.760, 41.22], [1.375, 0.02, 48.57]]);

// Lage dienstruimten in de BAG-omtrek aan weerszijden van het koor.
const sacristy = roofed(rect(-19.42, -6.73, -9.94, -0.53), [[0.003, 0.02, 15.46]]);
const sacristyWing = roofed(rect(-15.73, -7.88, -13.91, -6.58), [[0, 0.02, 13.89]]);
const vestry = roofed([
  [-16.86, 5.14], [-11.94, 5.14], [-11.94, 7.90], [-9.95, 7.90],
  [-9.95, 8.67], [-16.86, 8.72],
], [[0.009, -0.027, 15.48]]);

const towerFoot = rect(14.44, -1.31, 19.90, 4.63);
const towerShaft = rect(14.46, -1.27, 19.87, 4.59);
const tower = taper(towerFoot, towerShaft, groundNap, 33.53);
const tx = 17.18;
const ty = 1.66;
const squareSpire = (r) => rect(tx - r, ty - r, tx + r, ty + r);
const spireFoot = rect(14.36, -1.38, 19.97, 4.70);
const spire = union([
  taper(towerShaft, spireFoot, 33.35, 33.60),
  taper(spireFoot, squareSpire(1.81), 33.60, 35.33),
  taper(squareSpire(1.81), squareSpire(1.34), 35.33, 37.73),
  taper(squareSpire(1.34), squareSpire(0.14), 37.73, 47.80),
]);

const waterCourses = [22.96, 26.02].map(z => {
  const rim = rect(14.35, -1.39, 19.99, 4.71);
  return union([
    taper(towerShaft, rim, z - 0.28, z),
    taper(rim, towerShaft, z, z + 0.20),
  ]);
});

function buttress([x, y], [nx, ny], width, out, high, shoulder = high - 1.15) {
  const outline = (w, d) => [[-0.22, -w / 2], [d, -w / 2], [d, w / 2], [-0.22, w / 2]]
    .map(([u, v]) => [x + nx * u - ny * v, y + ny * u + nx * v]);
  const foot = outline(width, out);
  const mid = outline(width, out * 0.50);
  return union([
    taper(foot, foot, groundNap, shoulder - 0.60),
    taper(foot, mid, shoulder - 0.60, shoulder),
    taper(mid, outline(width * 0.90, out * 0.12), shoulder, high),
  ]);
}

const northBays = [-9.84, -5.95, -1.95, 2.12, 6.02, 10.07, 14.32];
const southBays = [-9.83, -5.95, -1.95, 2.13, 6.00, 10.04, 14.29];
const buttresses = [
  ...northBays.slice(0, -2).map(x => buttress([x, 7.92], [0, 1], 0.66, 1.04, 18.42)),
  ...southBays.slice(0, -1).map(x => buttress([x, -4.50], [0, -1], 0.68, 1.06, 18.30)),
  buttress([14.30, 7.76], [Math.SQRT1_2, Math.SQRT1_2], 0.57, 0.83, 18.29),
  buttress([14.25, -4.32], [Math.SQRT1_2, -Math.SQRT1_2], 0.57, 0.84, 18.26),
  buttress([-16.72, 5.19], [-0.54, 0.84], 0.59, 0.60, 21.46),
  buttress([-18.62, 3.56], [-0.74, 0.67], 0.59, 0.70, 21.27),
  buttress([-19.10, 2.83], [-0.91, 0.42], 0.64, 0.51, 21.21),
  buttress([-19.13, 0.50], [-0.95, -0.32], 0.62, 0.52, 20.60),
  buttress([-17.08, -1.23], [-0.51, -0.86], 0.62, 0.52, 21.10),
];

function niche([x, y], [nx, ny], width, sill, head, depth, crown) {
  const h = width / 2;
  const outline = [[-h, sill], [h, sill], [h, head - crown],
    [0.67 * h, head - 0.33 * crown], [0, head], [-0.67 * h, head - 0.33 * crown], [-h, head - crown]];
  const ring = (d, drop) => outline.map(([side, z]) => [
    x + nx * d - ny * side, y + ny * d + nx * side, nap(z === sill ? z : z - drop),
  ]);
  return hull([...ring(0.46, -0.70), ...ring(-depth, 1.50 * depth)]);
}

function clock([x, y], [nx, ny]) {
  const ring = (d, drop) => circle([0, 31.52], 0.58, 12)
    .map(([u, z]) => [x + nx * d - ny * u, y + ny * d + nx * u, nap(z - drop)]);
  return hull([...ring(0.53, -0.78), ...ring(-0.26, 0.42)]);
}

const fronts = [
  [[19.87, ty], [1, 0]], [[tx, 4.59], [0, 1]],
  [[14.46, ty], [-1, 0]], [[tx, -1.27], [0, -1]],
];
const shift = ([x, y], [nx, ny], d) => [x - ny * d, y + nx * d];
const belfry = fronts.flatMap(([p, n]) => [
  clock(p, n),
  ...[-0.66, 0.66].map(v => niche(shift(p, n, v), n, 0.96, 26.55, 30.99, 0.36, 0.88)),
  ...[-1.80, -0.9, 0, 0.9, 1.80].map(v => niche(shift(p, n, v), n, 0.47, 23.43, 25.55, 0.24, 0.32)),
]);
const entrances = [
  niche([19.88, ty], [1, 0], 2.49, 10.64, 15.13, 0.43, 1.00),
  niche([19.87, ty], [1, 0], 1.28, 17.55, 21.59, 0.35, 0.84),
  niche([tx, -1.29], [0, -1], 1.07, 17.85, 21.40, 0.33, 0.72),
  niche([tx, 4.61], [0, 1], 1.07, 17.85, 21.40, 0.33, 0.72),
];
const naveWindows = [
  ...[-8.0, -4.02, 0.07, 4.1, 8.0, 12.22].flatMap(x => [
    niche([x, 7.92], [0, 1], 1.43, 12.93, 17.44, 0.37, 0.99),
    niche([x, -4.50], [0, -1], 1.43, 12.93, 17.44, 0.37, 0.99),
  ]),
  niche([14.46, 6.29], [1, 0], 1.23, 12.46, 17.58, 0.35, 0.80),
  niche([14.46, -2.96], [1, 0], 1.23, 12.46, 17.58, 0.35, 0.80),
];
const choirWindows = [
  niche([-19.17, 1.49], [-1, 0], 1.38, 15.48, 20.48, 0.38, 1.01),
  niche([-18.16, -0.48], [-0.55, -0.83], 1.42, 15.39, 20.50, 0.36, 1.01),
  niche([-17.82, 4.37], [-0.70, 0.72], 1.38, 15.39, 20.74, 0.38, 1.05),
  niche([-15.90, -1.47], [0.125, -0.992], 1.28, 15.53, 20.68, 0.34, 0.90),
  niche([-15.9, 6.35], [0, 1], 1.29, 15.73, 20.56, 0.34, 0.93),
  niche([-19.41, -4.5], [-1, 0], 1.10, 11.58, 14.21, 0.31, 0.51),
  niche([-16.85, 7.12], [-1, 0], 1.05, 11.62, 14.21, 0.30, 0.56),
];

// Kleine dakkapellen op beide dakvlakken, bevestigd aan het hoofddak.
const dormers = [
  roofed(rect(-12.48, -1.49, -10.92, 0.06), [
    [0.96, 0.17, 35.5], [-0.96, 0.17, 13.0],
  ], nap(21.3)),
  roofed(rect(-3.74, 4.16, -2.49, 5.18), [
    [0.97, -0.18, 27.1], [-0.97, -0.18, 21.07],
  ], nap(21.7)),
  roofed(rect(0.07, -2.19, 1.24, -1.07), [
    [0.97, 0.16, 23.32], [-0.97, 0.16, 24.57],
  ], nap(20.8)),
];

const church = union([nave, choir, sacristy, sacristyWing, vestry, tower, spire, ...waterCourses, ...buttresses, ...dormers])
  .subtract(union([...belfry, ...entrances, ...naveWindows, ...choirWindows]));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Sint-Lambertuskerk (Zijtaart)',
    origin, xAxis, groundOffsetMetres: -0.23,
    groundSamplePoints: [[-22, 0], [-22, 6], [-8, 11], [0, 11], [14, 11], [22, 7], [23, 1],
      [20, -6], [11, -8], [3, -8], [-5, -8], [-14, -10]],
    replacesBuildings: ['NL.IMBAG.Pand.0860100001101371'],
    description: 'Neogotische kerk uit 1871–1872 in Zijtaart met drie beuken onder een doorlopende kap, veelhoekig koor, lage dienstruimten en een vierzijdige naaldspits aan de Pastoor Clercxstraat. De lokale +X-as wijst naar de ingangstoren.',
    realWorld: {
      naveRidgeMetresAboveNap: 26.15, spireEavesMetresAboveNap: 33.60,
      estimatedSpireMetresAboveNap: 47.80, referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0860100001101371',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://franciscusparochiemeierijstad.nl/algemeen/geschiedenis/h-lambertus-zijtaart/',
      'https://www.bezoekmeierijstad.nl/locaties-overzicht/1894170664/sint-lambertuskerk-zijtaart',
      'https://zijtaart.nl/de-geschiedenis-van-zijtaart/het-ontstaan-van-zijtaart.html',
      'https://commons.wikimedia.org/wiki/Category:Sint-Lambertuskerk_(Zijtaart)',
    ],
  },
});
