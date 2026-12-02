// Oud-Katholieke Petrus en Pauluskerk, Oosteinderweg 394 in Aalsmeer-Oost.
// Kerkzaal, geveltoren en lage aangebouwde dienstruimte binnen hetzelfde BAG-pand.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'petrus-en-pauluskerk-aalsmeer';
const origin = [114990, 477593];
const angle = Math.atan2(-0.883, 0.469);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -0.50;
const base = 0;
const nap = z => z - groundNap;

function roofed(outline, planes) {
  let solid = prism(outline, base, 20);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, nap(low)), ...ring3(upper, nap(high))]);
}

// De twee doorgaande zadeldakvlakken houden de bijna rechte BAG-zijgevels aan.
const nave = roofed([
  [-12.32, -5.36], [-2.41, -5.28], [11.98, -5.31], [11.68, 4.12], [-12.43, 4.19],
], [[0.003, 0.80, 11.68], [0.005, -0.81, 11.061]]);
const serviceAnnex = roofed([
  [2.83, -5.14], [2.83, -8.17], [9.35, -8.10], [9.32, -5.12],
], [[0.001, 0.121, 3.33]]);

const tx = -11.54;
const ty = -0.42;
const facadeProjection = rect(-12.56, -2.30, -11.26, 1.43);
const stoneTower = taper(facadeProjection, facadeProjection, groundNap, 11.40);
const stoneCrown = rect(-12.71, -2.47, -11.09, 1.60);
const crownSeat = rect(-12.56, -2.28, -11.29, 1.43);
const stoneCornice = union([
  taper(crownSeat, stoneCrown, 11.05, 11.34),
  taper(stoneCrown, stoneCrown, 11.34, 11.63),
]);

// Houten klokkenhuis met de kleine spits boven het stenen middenrisaliet.
const lanternFoot = rect(-12.55, -1.42, -10.52, 0.59);
const lanternTop = rect(-12.52, -1.40, -10.56, 0.56);
const lantern = taper(lanternFoot, lanternTop, 9.75, 14.72);
const capEaves = rect(-12.68, -1.55, -10.40, 0.71);
const octagon = (r, cut) => [
  [tx - r + cut, ty - r], [tx + r - cut, ty - r],
  [tx + r, ty - r + cut], [tx + r, ty + r - cut],
  [tx + r - cut, ty + r], [tx - r + cut, ty + r],
  [tx - r, ty + r - cut], [tx - r, ty - r + cut],
];
const shoulder = octagon(0.82, 0.23);
const spire = union([
  taper(lanternTop, capEaves, 14.55, 14.82),
  taper(capEaves, capEaves, 14.82, 15.04),
  taper(capEaves, shoulder, 15.04, 15.25),
  taper(shoulder, octagon(0.09, 0.03), 15.25, 18.88),
]);

function endPier([x, y]) {
  const shape = (w, d) => rect(x - d / 2, y - w / 2, x + d / 2, y + w / 2);
  return union([
    taper(shape(0.61, 0.37), shape(0.61, 0.37), groundNap, 7.30),
    taper(shape(0.61, 0.37), shape(0.45, 0.32), 7.30, 7.56),
  ]);
}
const pilasters = [[-12.31, -5.06], [-12.41, 3.88], [11.79, 3.86], [11.89, -4.98]].map(endPier);

function niche([x, y], [nx, ny], width, sill, head, depth, crown) {
  const w = width / 2;
  const outline = [[-w, sill], [w, sill], [w, head - crown], [0.75 * w, head - 0.25 * crown],
    [0, head], [-0.75 * w, head - 0.25 * crown], [-w, head - crown]];
  const ring = (d, drop) => outline.map(([side, z]) => [
    x + nx * d - ny * side, y + ny * d + nx * side, nap(z === sill ? z : z - drop),
  ]);
  return hull([...ring(0.59, -0.75), ...ring(-depth, 1.53 * depth)]);
}

const entrance = [
  niche([-12.55, ty], [-1, 0], 1.95, -0.29, 4.18, 0.48, 0.68),
  niche([-12.55, ty], [-1, 0], 1.65, 5.84, 9.12, 0.43, 0.76),
  niche([-12.34, -3.60], [-1, 0], 1.49, 3.52, 6.46, 0.32, 0.68),
  niche([-12.40, 2.68], [-1, 0], 1.49, 3.52, 6.46, 0.32, 0.68),
];

const sideWindows = [
  ...[-8.06, -3.48, 1.12, 5.76, 9.51].map(x =>
    niche([x, 4.155], [0, 1], 1.43, 3.05, 6.96, 0.31, 0.65)),
  ...[1.16, 5.88, 9.01].map(x =>
    niche([x, -5.30], [0, -1], 1.42, 3.18, 6.93, 0.32, 0.63)),
  niche([9.34, -6.84], [1, 0], 0.87, -0.29, 2.09, 0.30, 0.10),
];

const belfry = [
  niche([-12.53, ty], [-1, 0], 1.02, 12.02, 13.79, 0.35, 0.39),
  niche([-10.54, ty], [1, 0], 0.91, 12.03, 14.00, 0.32, 0.40),
  niche([tx, -1.41], [0, -1], 0.91, 12.11, 14.06, 0.34, 0.42),
  niche([tx, 0.57], [0, 1], 0.93, 12.07, 14.04, 0.35, 0.40),
];
function clock([x, y], [nx, ny]) {
  const rim = (distance, drop) => circle([0, 13.91], 0.49, 12).map(([v, z]) =>
    [x + nx * distance - ny * v, y + ny * distance + nx * v, nap(z - drop)]);
  return hull([...rim(0.54, -0.72), ...rim(-0.30, 0.46)]);
}
const clocks = [clock([-12.53, ty], [-1, 0]), clock([tx, -1.41], [0, -1])];

const church = union([nave, serviceAnnex, stoneTower, stoneCornice, lantern, spire, ...pilasters])
  .subtract(union([...entrance, ...sideWindows, ...belfry, ...clocks]));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Petrus en Pauluskerk (Aalsmeer)',
    origin, xAxis, groundOffsetMetres: -0.23,
    groundSamplePoints: [[-15, -4], [-15, 0], [-15, 4], [-10, 6], [-5, 6], [0, 6], [5, 6], [10, 6],
      [14, 4], [14, 0], [14, -4], [11, -9], [6, -10], [0, -7]],
    replacesBuildings: ['NL.IMBAG.Pand.0358100021571530'],
    description: 'Oud-katholieke zaalkerk aan Oosteinderweg 394 uit 1860–1861. De voorgevel heeft een gemetseld middenrisaliet met houten klokkenhuis en naaldspits. De lokale +X-as volgt de kerknok naar de achterzijde.',
    realWorld: {
      naveRidgeMetresAboveNap: 11.35, lanternTopMetresAboveNap: 15.04,
      estimatedSpireMetresAboveNap: 18.88, referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0358100021571530',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://aalsmeer.oudkatholiek.nl/contact/',
      'https://aalsmeer.oudkatholiek.nl/over-ons/geschiedenis/',
      'https://aalsmeer.oudkatholiek.nl/verhuur/',
      'https://www.visitaalsmeer.nl/locatie/oud-katholieke-kerk/',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0007.php',
    ],
  },
});
