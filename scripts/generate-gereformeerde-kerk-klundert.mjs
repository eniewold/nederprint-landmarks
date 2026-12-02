// Gereformeerde Kerk Klundert, gebouwd in 1889 en sterk gewijzigd in 1955–1956.
// BAG en AHN/LoD2.2 bepalen de zaalkap en aanbouwen. Foto's geven de rechthoekige
// venstertraveeën, het ingangspartijreliëf en de achtkantige klokkenstoel op de nok.
import {
  box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark,
} from './efteling-kit.mjs';

const slug = 'gereformeerde-kerk-klundert';
const origin = [95790, 408750];
const angle = -66.48 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.26;
const base = 0;
const nap = (z) => z - groundNap;

function roofed(outline, planes) {
  let solid = prism(outline, base, 19.9);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function gableX(y, peak, slope) {
  return [[0, -slope, peak + slope * y], [0, slope, peak - slope * y]];
}

const hall = roofed([
  [-14.45, -4.01], [7.71, -4.07], [16.68, -4.19], [16.76, 13.08],
  [-3.23, 13.09], [-3.24, 13.20], [-14.34, 13.23],
], [
  ...gableX(4.54, 14.91, 0.599), [1.054, 0, 25.02], [-1.125, 0, 28.52],
]);
const sideGable = roofed([
  [-5.76, -6.31], [-5.25, -7.60], [7.06, -7.66], [7.10, -7.37],
  [7.66, -7.37], [7.69, -3.48], [-5.78, -3.47],
], [
  ...gableX(-5.60, 11.57, 0.582), [1.045, 0, 16.15], [-1.085, 0, 18.78],
]);
const lowerWing = roofed([
  [-4.75, -17.20], [7.04, -17.24], [7.09, -7.48], [7.00, -7.49],
  [-5.27, -7.48], [-4.93, -14.98],
], [
  [1.015, 0, 11.58], [-1.034, 0, 14.08], [0, 0.771, 20.10], [0, 0, 9.00],
]);
const rearWing = roofed([
  [-13.40, -14.91], [-4.70, -14.98], [-4.61, -7.57], [-5.48, -5.15],
  [-5.20, -3.90], [-13.37, -3.92],
], [
  [1.04, 0, 17.30], [0, 1.014, 18.56], [-1.06, 0, -0.50], [0, 0, 4.78],
]);
const northUtility = roofed([
  [-14.29, 13.10], [-3.44, 13.05], [-3.20, 13.65], [-4.16, 13.69],
  [-4.14, 15.12], [-4.93, 16.03], [-14.28, 16.07],
], [[-0.007, -0.220, 6.27]]);
const rearEntry = roofed(rect(-16.78, 1.19, -14.28, 4.05), [[0.003, -0.015, 3.02]]);

function taper(center, ringSpecs) {
  const ring = ([z, radius]) => circle(center, radius, 8, Math.PI / 8).map(([x, y]) => [x, y, nap(z)]);
  return union(ringSpecs.slice(1).map((current, i) => hull([
    ...ring(ringSpecs[i]), ...ring(current),
  ])));
}

const [rx, ry] = [1.32, 4.62];
const bellcote = taper([rx, ry], [
  [13.71, 0.86], [14.94, 1.08], [15.63, 1.00], [18.43, 1.00],
  [19.10, 1.27], [19.34, 1.27], [19.64, 0.68],
]);

function facadeCutter([x, y], [nx, ny], width, foot, head, depth) {
  const half = width / 2;
  const corners = [[-half, foot], [half, foot], [half, head, true], [-half, head, true]];
  const rim = (d, drop) => corners.map(([s, h, top = false]) => [
    x - ny * s + nx * d, y + nx * s + ny * d, nap(h - (top ? drop : 0)),
  ]);
  return hull([...rim(0.52, -0.70), ...rim(-depth, 1.38 * depth)]);
}

const windows = [
  ...[-1.88, 2.40, 6.65, 10.77].map(y => facadeCutter([16.72, y], [1, 0], 2.04, 4.16, 9.13, 0.36)),
  facadeCutter([16.72, 4.44], [1, 0], 2.46, 0.43, 2.79, 0.50),
  ...[-10.60, -4.91, 1.11, 7.30, 13.11].map(x => facadeCutter([x, 13.08], [0, 1], 2.08, 4.13, 9.10, 0.39)),
  ...[10.64, 14.41].map(x => facadeCutter([x, -4.13], [0, -1], 2.07, 4.12, 9.08, 0.37)),
  ...[-10.70, -7.05].map(x => facadeCutter([x, -4.00], [0, -1], 1.96, 4.44, 9.09, 0.32)),
  ...[-10.27, -5.10, 5.29, 10.44].map(y => facadeCutter([-14.36, y], [-1, 0], 1.69, 4.49, 8.82, 0.29)),
  ...[-2.85, 0.95, 4.82].map(x => facadeCutter([x, -17.21], [0, -1], 2.18, 1.10, 5.31, 0.34)),
  ...[-10.54, -7.63].map(x => facadeCutter([x, -14.92], [0, -1], 1.47, 1.06, 3.15, 0.30)),
];

// Vier blinde galmopeningen houden de kleine klokkenstoel aaneengesloten op 1:1000.
for (const [at, n] of [
  [[rx + 0.93, ry], [1, 0]], [[rx - 0.93, ry], [-1, 0]],
  [[rx, ry + 0.93], [0, 1]], [[rx, ry - 0.93], [0, -1]],
]) windows.push(facadeCutter(at, n, 0.88, 15.76, 18.69, 0.34));

const facadeRibs = [
  ...[-3.97, 0.28, 4.52, 8.76, 12.87].map(y =>
    box(16.52, y - 0.19, base, 16.90, y + 0.19, nap(9.45))),
  ...[-13.78, -7.80, -1.94, 4.27, 10.19, 16.51].map(x =>
    box(x - 0.19, 12.88, base, x + 0.19, 13.27, nap(9.51))),
];
const entranceFrame = hull([
  ...ring3(rect(16.56, 3.12, 16.69, 5.77), nap(2.50)),
  ...ring3(rect(16.61, 2.98, 16.96, 5.90), nap(2.95)),
  ...ring3(rect(16.61, 2.98, 16.96, 5.90), nap(3.13)),
]);

const church = union([
  hall, sideGable, lowerWing, rearWing, northUtility, rearEntry, bellcote, ...facadeRibs, entranceFrame,
]).subtract(union(windows));

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw: ' + church.decompose().length + ' delen, genus ' + church.genus());
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Onondersteunde neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Gereformeerde Kerk',
    origin, xAxis,
    groundOffsetMetres: -0.20,
    groundSamplePoints: [[19, 0], [19, 12], [12, -8], [9, -19], [-6, -19], [-16, -12], [-18, 4], [-16, 17], [-1, 15], [11, 15]],
    replacesBuildings: ['NL.IMBAG.Pand.1709100000020290'],
    description: 'Gereformeerde zaalkerk in Klundert met schilddak, klokkenstoel en lage aanbouwen. Het model volgt de vorm na de verbouwing van 1955–1956. +X wijst naar de voorgevel aan het Von Kropffplein.',
    realWorld: {
      hallRidgeMetresAboveNap: 14.91, bellcoteRoofMetresAboveNap: 19.64,
      referenceGroundMetresAboveNap: 0.26,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1709100000020290',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://020apps.nl/mip/beschrijvingen/Klundert.pdf#page=14',
      'https://gkklundert.nl/wp-content/uploads/2026/01/ANBI-transparantie-gegevens-Diaconie.pdf',
      'https://www.breda-en-omgeving.nl/fotos-klundert-deel-1.htm',
    ],
  },
});
