// Oude Kerk aan de Maasdijk 57 in Aalburg (rijksmonument 6805).
// Het schip, de noordelijke aanbouw en de aangebouwde toren zijn één printvolume.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'oude-kerk-wijk-en-aalburg';
const origin = [137630, 418201];
const angle = Math.atan2(0.436, 1);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 3.55;
const base = 0;
const nap = z => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 33);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, nap(low)), ...ring3(upper, nap(high))]);
}

// De lange zaalkap eindigt in drie schuine dakvlakken boven het veelhoekige koor.
const nave = roofed([
  [-12.44, -5.55], [0.29, -5.59], [7.23, -5.73], [9.52, -3.21], [9.52, -0.02],
  [7.24, 2.69], [5.90, 3.39], [0.31, 3.39], [0.31, 3.16], [-12.44, 3.06],
], [
  [0.004, 1.558, 18.245], [0.004, -1.519, 13.445],
  [-1.48, 1.40, 28.38], [-2.41, -0.08, 32.13], [-1.79, -1.39, 26.20],
]);
const northAnnex = roofed(rect(0.90, 1.76, 7.10, 10.13), [
  [1.197, 0.002, 6.219], [-1.190, 0.002, 16.079],
]);

function buttress([x, y], [nx, ny], width, out, high) {
  const shape = (w, d) => [[-0.27, -w / 2], [d, -w / 2], [d, w / 2], [-0.27, w / 2]]
    .map(([u, v]) => [x + nx * u - ny * v, y + ny * u + nx * v]);
  const foot = shape(width, out);
  const mid = shape(width, 0.70 * out);
  return union([
    taper(foot, foot, groundNap, high - 1.65),
    taper(foot, mid, high - 1.65, high - 1.12),
    taper(mid, shape(width * 0.94, 0.13 * out), high - 1.12, high),
  ]);
}
const supports = [
  buttress([-5.24, -5.55], [0, -1], 0.85, 0.89, 9.11),
  buttress([0.75, -5.60], [0, -1], 0.94, 0.76, 9.18),
  buttress([7.21, -5.52], [0.32, -0.947], 0.80, 0.97, 9.38),
  buttress([9.34, -3.30], [0.80, -0.60], 0.80, 0.88, 9.06),
  buttress([9.42, -0.12], [0.96, 0.28], 0.79, 0.82, 9.03),
  buttress([7.44, 2.58], [0.45, 0.893], 0.76, 0.74, 8.67),
  buttress([-5.52, 3.14], [0, 1], 0.95, 0.60, 8.49),
  buttress([0.57, 3.37], [0, 1], 0.58, 0.34, 8.16),
];

// De afzonderlijke BAG-toren sluit langs dezelfde gemetselde wand aan op het schip.
const towerFoot = rect(-16.87, -3.98, -12.37, 1.47);
const towerTop = rect(-16.82, -3.94, -12.41, 1.43);
const shaft = taper(towerFoot, towerTop, groundNap, 19.52);
const bandOutside = rect(-16.91, -4.01, -12.32, 1.51);
const belfryCourse = union([
  taper(towerTop, bandOutside, 14.33, 14.61),
  taper(bandOutside, towerTop, 14.61, 14.84),
]);

const tx = -14.60;
const ty = -1.33;
const octagon = (rx, ry, cut) => [
  [tx - rx + cut, ty - ry], [tx + rx - cut, ty - ry],
  [tx + rx, ty - ry + cut], [tx + rx, ty + ry - cut],
  [tx + rx - cut, ty + ry], [tx - rx + cut, ty + ry],
  [tx - rx, ty + ry - cut], [tx - rx, ty - ry + cut],
];
const spireEaves = rect(-16.92, -4.03, -12.31, 1.53);
const spireShoulder = octagon(1.40, 1.52, 0.59);
const spireTip = octagon(0.105, 0.105, 0.038);
const spire = union([
  taper(towerTop, spireEaves, 19.32, 19.64),
  taper(spireEaves, spireShoulder, 19.64, 21.04),
  taper(spireShoulder, spireTip, 21.04, 32.70),
]);

function niche([x, y], [nx, ny], width, sill, head, depth, crown) {
  const half = width / 2;
  const outline = [[-half, sill], [half, sill], [half, head - crown],
    [0.71 * half, head - 0.28 * crown], [0, head],
    [-0.71 * half, head - 0.28 * crown], [-half, head - crown]];
  const ring = (d, drop) => outline.map(([side, z]) => [
    x + nx * d - ny * side, y + ny * d + nx * side, nap(z === sill ? z : z - drop),
  ]);
  return hull([...ring(0.50, -0.74), ...ring(-depth, 1.50 * depth)]);
}

const naveWindows = [
  ...[-9.73, -3.88, -1.26, 2.48, 5.38].map(x =>
    niche([x, -5.59], [0, -1], 1.33, 5.85, 8.71, 0.37, 0.71)),
  ...[-9.31, -3.10].map(x =>
    niche([x, 3.10], [0, 1], 1.25, 5.86, 8.21, 0.35, 0.72)),
  niche([8.41, -4.46], [0.738, -0.675], 1.25, 5.90, 8.74, 0.36, 0.70),
  niche([9.52, -1.63], [1, 0], 1.24, 5.90, 8.77, 0.35, 0.76),
  niche([8.53, 1.17], [0.764, 0.644], 1.22, 5.87, 8.63, 0.37, 0.66),
  niche([4.04, 10.13], [0, 1], 1.08, 4.12, 6.84, 0.38, 0.24),
  niche([0.91, 6.57], [-1, 0], 1.12, 5.14, 6.83, 0.32, 0.23),
  niche([7.10, 6.79], [1, 0], 1.05, 5.04, 6.97, 0.33, 0.21),
];

const towerFaces = [
  [[-16.83, ty], [-1, 0]], [[tx, -3.95], [0, -1]],
  [[-12.40, ty], [1, 0]], [[tx, 1.44], [0, 1]],
];
const shift = ([x, y], [nx, ny], d) => [x - ny * d, y + nx * d];
const belfry = towerFaces.flatMap(([p, n]) => [
  ...[-0.39, 0.39].map(v => niche(shift(p, n, v), n, 0.61, 16.07, 18.31, 0.37, 0.49)),
  ...[-0.39, 0.39].map(v => niche(shift(p, n, v), n, 0.24, 14.98, 15.66, 0.21, 0.20)),
]);
const entry = [
  niche([-16.86, ty], [-1, 0], 1.43, 3.70, 5.21, 0.38, 0.28),
  niche([-16.86, ty], [-1, 0], 0.63, 5.76, 7.41, 0.33, 0.35),
  ...[-0.67, 0.68].flatMap(d => [
    niche([-16.86, ty + d], [-1, 0], 0.17, 8.95, 10.51, 0.21, 0.17),
    niche([-16.86, ty + d], [-1, 0], 0.17, 11.60, 13.32, 0.20, 0.17),
    niche([tx + d, -3.97], [0, -1], 0.17, 9.71, 11.63, 0.20, 0.17),
    niche([tx + d, 1.45], [0, 1], 0.17, 10.09, 11.75, 0.20, 0.17),
  ]),
];

function spireClock([nx, ny]) {
  const widthAtShoulder = nx ? 1.40 : 1.52;
  const ring = (distance, drop) => circle([0, 22.87], 0.53, 12).map(([v, h]) => {
    const z = h - drop;
    const reach = widthAtShoulder - (widthAtShoulder - 0.105) * (z - 21.04) / (32.70 - 21.04) + distance;
    return [tx + nx * reach - ny * v, ty + ny * reach + nx * v, nap(z)];
  });
  return hull([...ring(0.42, -0.65), ...ring(-0.20, 0.34)]);
}
const clocks = [[-1, 0], [1, 0], [0, -1], [0, 1]].map(spireClock);

const church = union([nave, northAnnex, ...supports, shaft, belfryCourse, spire])
  .subtract(union([...naveWindows, ...belfry, ...entry, ...clocks]));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Oude Kerk (Wijk en Aalburg)',
    origin, xAxis, groundOffsetMetres: -0.47,
    groundSamplePoints: [[-18, -1], [-16, 4], [-12, 6], [-7, 6], [-4, 7], [0, 12], [5, 12], [8, 9],
      [12, 4], [12, -1], [10, -5], [6, -8], [-11, -8], [-15, -7]],
    replacesBuildings: ['NL.IMBAG.Pand.0738100000002958', 'NL.IMBAG.Pand.0738100000003699'],
    description: 'Oude Kerk Aalburg aan de Maasdijk met zaalkap, veelhoekig koor, noordelijke zijaanbouw en westtoren met ingesnoerde naaldspits. De lokale +X-as wijst langs het schip naar het koor.',
    realWorld: {
      naveRidgeMetresAboveNap: 15.84, northAnnexRidgeMetresAboveNap: 11.18,
      towerEavesMetresAboveNap: 19.64, estimatedSpireMetresAboveNap: 32.70, referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0738100000002958',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0738100000003699',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/6805',
      'https://open.gemeentealtena.nl/fileadmin/Altena_bestanden/woo/Actief_openbare_informatie/Onderzoeken/Altena_KerkenPaspoort_klein.pdf#page=15',
      'https://www.oudekerkaalburg.nl/',
      'https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Aalburg)',
    ],
  },
});
