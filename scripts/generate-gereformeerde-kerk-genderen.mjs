// Gereformeerde Kerk Genderen, Delftse School (1950), uitgebreid in 1973 en 1995.
// De kruiskap en aangebouwde volumes volgen BAG en AHN/LoD2.2. De gemetselde
// trapgevel en de open klokkenwand worden als schuin uitgespaard reliëf gedrukt.
import {
  box, circle, downFaces, hull, prism, rect, union, writeLandmark,
} from './efteling-kit.mjs';

const slug = 'gereformeerde-kerk-genderen';
const origin = [134005, 416550];
const angle = 117.53 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.50;
const base = 0;
const nap = (z) => z - groundNap;

function roofed(outline, planes) {
  let solid = prism(outline, base, 20);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function gableX(y, peak, slope) {
  return [[0, -slope, peak + slope * y], [0, slope, peak - slope * y]];
}

function gableY(x, peak, slope) {
  return [[-slope, 0, peak + slope * x], [slope, 0, peak - slope * x]];
}

function hipX(y, pitch, peak, start, end) {
  return [
    ...gableX(y, peak, pitch),
    [pitch, 0, peak - pitch * start], [-pitch, 0, peak + pitch * end],
  ];
}

const nave = roofed(rect(-18.18, -2.57, 2.71, 8.32), gableX(2.98, 14.56, 1.261));
const crossRoof = roofed([
  [-13.13, -5.84], [-2.17, -5.87], [-2.17, 8.82], [-2.68, 11.79], [-13.12, 11.89],
], [
  ...gableY(-7.59, 14.53, 1.267),
  [0, 1.256, 15.15], [0, -1.252, 22.82],
]);

const streetWing = roofed(rect(-15.43, -12.91, 14.05, -6.21), hipX(-9.57, 1.269, 9.12, -11.88, 10.88));
const streetWingLink = roofed([
  [-15.44, -12.91], [-14.95, -12.91], [-11.83, -8.55], [11.09, -8.57],
  [11.07, -6.22], [2.65, -6.31], [2.55, -2.27], [-15.43, -2.32],
], [[0.003, -0.023, 7.59]]);
const streetWingRear = roofed([
  [10.80, -6.63], [16.22, -6.63], [16.22, -4.25], [17.65, -4.25],
  [17.65, 1.91], [19.05, 1.91], [19.05, 4.72], [10.80, 5.12],
], [[-0.007, -0.004, 5.02]]);
const rearLink = roofed([
  [2.51, -6.33], [11.08, -6.24], [10.94, 5.88], [7.05, 6.04], [4.72, 5.83],
  [4.70, -0.08], [3.80, -0.08], [3.39, -2.38], [2.49, -2.38],
], [[-0.001, -0.010, 6.56]]);
const gardenWing = roofed([
  [4.32, 6.40], [4.83, 5.79], [10.91, 4.58], [19.59, 4.59],
  [19.59, 11.17], [4.32, 11.17],
], hipX(8.00, 1.231, 9.15, 7.79, 16.40));
const gardenUtility = roofed([
  [-2.67, 8.21], [4.37, 8.17], [4.34, 11.19], [2.72, 11.19], [2.72, 11.77], [-2.88, 11.82],
], [[0.003, 0.011, 4.35]]);
const utilityConnection = roofed(rect(2.52, -2.44, 4.86, 8.50), [[-0.93, 0, 10.86]]);

// De bakstenen trapgevel bestaat uit een klokveld en twee paar lagere velden.
const facade = [
  box(-18.23, -2.57, base, -17.19, 8.31, nap(11.13)),
  box(-18.27, -0.55, base, -17.26, 6.47, nap(13.71)),
  box(-18.32, 1.36, base, -17.20, 4.56, nap(17.05)),
];
const bellWall = box(-8.88, 11.36, base, -5.54, 11.96, nap(11.69));

const lisenes = [
  ...[-2.40, 8.13].map(y => box(-18.46, y - 0.21, base, -18.08, y + 0.21, nap(11.13))),
  ...[-0.45, 6.37].map(y => box(-18.50, y - 0.21, base, -18.12, y + 0.21, nap(13.71))),
  ...[1.46, 4.46].map(y => box(-18.55, y - 0.20, base, -18.16, y + 0.20, nap(17.05))),
];

// Gebundelde panelen uit de luchtfoto, als aan het dak vast reliëf.
const roofArrays = [
  box(-11.64, -8.42, nap(7.68), -2.87, -7.43, nap(8.00)),
  box(-1.22, -8.32, nap(7.68), 2.45, -6.44, nap(8.00)),
  box(5.65, -8.37, nap(7.68), 10.77, -7.32, nap(8.00)),
  box(4.21, -5.93, nap(6.48), 6.62, -0.46, nap(6.80)),
  box(7.07, -5.95, nap(6.48), 10.45, 0.37, nap(6.79)),
  box(13.45, -5.88, nap(4.80), 15.94, 2.54, nap(5.15)),
  ...[[-11.26, -0.62], [0.20, 2.38]].map(([x0, x1]) =>
    roofed(rect(x0, -12.64, x1, -11.24), [[0, 1.269, 21.49]])),
];
function facadeCutter([x, y], [nx, ny], ring, depth) {
  const rim = (d, drop) => ring.map(([s, h, top = false]) => [
    x - ny * s + nx * d, y + nx * s + ny * d, nap(h - (top ? drop : 0)),
  ]);
  return hull([...rim(0.52, -0.65), ...rim(-depth, 1.34 * depth)]);
}

function shallowArch(at, normal, width, foot, head, depth = 0.35) {
  const half = width / 2;
  const arch = Math.min(0.37, half * 0.70);
  return facadeCutter(at, normal, [
    [-half, foot], [half, foot], [half, head - arch, true],
    [0.71 * half, head - 0.31 * arch, true], [0, head, true],
    [-0.71 * half, head - 0.31 * arch, true], [-half, head - arch, true],
  ], depth);
}

const recesses = [
  shallowArch([-18.32, 2.96], [-1, 0], 1.14, 1.70, 4.05, 0.45),
  ...[2.26, 3.65].flatMap(y => [
    shallowArch([-18.32, y], [-1, 0], 0.96, 4.42, 6.75),
    shallowArch([-18.32, y], [-1, 0], 0.96, 7.15, 9.42),
    shallowArch([-18.32, y], [-1, 0], 0.96, 9.84, 11.89),
    shallowArch([-18.32, y], [-1, 0], 0.96, 12.26, 13.97),
  ]),
  ...[0.44, 5.43].flatMap(y => [
    shallowArch([-18.27, y], [-1, 0], 0.92, 4.42, 6.72),
    shallowArch([-18.27, y], [-1, 0], 0.92, 7.15, 9.33),
    shallowArch([-18.27, y], [-1, 0], 0.92, 9.81, 11.42),
  ]),
];
for (const [z, r] of [[16.0, 0.49], [14.77, 0.32]]) {
  recesses.push(facadeCutter([-18.32, 2.96], [-1, 0],
    circle([0, z], r, 12).map(([s, h]) => [s, h, h >= z]), 0.26));
}

// De galmgaten zijn diepe blinde nissen. De muur blijft aaneengesloten op schaal.
for (const x of [-7.93, -6.49]) {
  recesses.push(shallowArch([x, 11.96], [0, 1], 0.94, 8.91, 10.84, 0.36));
  recesses.push(shallowArch([x, 11.96], [0, 1], 1.03, 3.32, 7.90, 0.38));
}
for (const x of [-11.78, -10.19, -4.57, -3.30]) {
  recesses.push(shallowArch([x, 11.79], [0, 1], 0.89, 3.27, 6.87, 0.30));
}

for (const y of [-11.69, -9.60]) {
  recesses.push(shallowArch([-15.43, y], [-1, 0], 1.17, 2.21, 4.10, 0.30));
}
recesses.push(shallowArch([-15.43, -7.53], [-1, 0], 1.07, 1.71, 4.06, 0.33));
for (const x of [-13.31, -10.66, -8.04, -5.39, -2.74, 0.01, 2.66, 5.30, 7.95, 10.56, 12.88]) {
  recesses.push(shallowArch([x, -12.91], [0, -1], 1.13, 2.21, 4.18, 0.28));
}
for (const x of [6.65, 9.39, 12.11, 14.84, 17.57]) {
  recesses.push(shallowArch([x, 11.17], [0, 1], 1.00, 2.17, 4.43, 0.27));
}

const church = union([
  nave, crossRoof, streetWing, streetWingLink, streetWingRear, rearLink, gardenWing, gardenUtility,
  utilityConnection, ...facade, ...lisenes, bellWall, ...roofArrays,
]).subtract(union(recesses));

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden kerk: ' + church.decompose().length + ' delen, genus ' + church.genus());
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Onondersteunde neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Gereformeerde Kerk',
    origin, xAxis,
    groundOffsetMetres: -0.16,
    groundSamplePoints: [[-20, 4], [-20, -1], [-19.5, -6], [-12.5, -14], [17, -9], [21, 7], [-2, 13]],
    replacesBuildings: ['NL.IMBAG.Pand.0738100000007787'],
    description: 'Gereformeerde wederopbouwkerk in Genderen uit 1950, met gemetselde trapgevel, zijdelingse klokkenwand, afgeschild transeptdak en latere aanbouwen. +X wijst naar de achterzijde.',
    realWorld: {
      naveRidgeMetresAboveNap: 14.56, frontGableMetresAboveNap: 17.05,
      bellWallMetresAboveNap: 11.69, referenceGroundMetresAboveNap: 1.50,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0738100000007787',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://open.gemeentealtena.nl/fileadmin/Altena_bestanden/woo/Actief_openbare_informatie/Onderzoeken/Altena_KerkenPaspoort_klein.pdf#page=25',
      'https://www.gereformeerdekerkgenderen.nl/contact/',
      'https://www.breda-en-omgeving.nl/fotos-genderen.htm',
    ],
  },
});
