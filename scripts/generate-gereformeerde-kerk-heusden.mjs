// De voormalige Gereformeerde kerk in Heusden (Gasthuisstraat 3).
// Hoofdvorm uit BAG en AHN/LoD2.2, lijstgevel uit foto’s, dakdetails uit de luchtfoto.
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gereformeerde-kerk-heusden';
const origin = [137881, 416187];
const angle = 54.16 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.70;
const base = 0;
const nap = (z) => z - groundNap;

const roofPlanes = [
  [1.260, 0.010, 14.218], [-1.390, 0.010, 23.668],
  [-0.070, -1.200, 15.284], [0.070, 1.220, 10.826],
];

function roofed(outline, lift = 0) {
  let solid = prism(outline, base, 14);
  for (const [a, b, c] of roofPlanes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c + lift) / length);
  }
  return solid;
}

const hall = roofed([
  [-3.61, -1.38], [-2.96, -2.91], [-1.38, -2.98], [4.45, -3.30],
  [9.47, -3.38], [9.54, 5.79], [-3.00, 6.46], [-3.65, 6.46],
]);
const rearWing = prism([
  [-7.33, -7.43], [-4.25, -7.42], [-1.63, -7.47], [-1.35, -2.90],
  [-3.53, -1.40], [-3.30, 3.40], [-3.09, 6.45], [-7.33, 6.45],
], base, nap(5.96));

// Eén gevelprofiel met ingezwenkte schouders en een brede horizontale lijst.
const frontX = 9.56;
const facadeProfile = [
  [-3.39, groundNap], [5.82, groundNap],
  [5.82, 8.44], [5.34, 8.48], [4.86, 8.56], [4.44, 8.80], [4.09, 9.14],
  [3.83, 9.61], [3.55, 10.63], [3.53, 10.99],
  [-1.09, 10.99], [-1.16, 10.60], [-1.42, 9.69], [-1.74, 9.17], [-2.09, 8.82],
  [-2.49, 8.58], [-2.95, 8.48], [-3.39, 8.45],
];
const facade = prism(facadeProfile.map(([span, z]) => [span, nap(z)]), 0, 0.93)
  .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, frontX - 0.93, 0, 0, 1]);
const cornice = union([
  box(8.80, -1.05, base, 9.56, 3.52, nap(11.07)),
  hull([
    ...ring3(rect(8.82, -0.99, 9.49, 3.43), nap(10.47)),
    ...ring3(rect(8.85, -1.14, 9.74, 3.61), nap(11.04)),
    ...ring3(rect(8.85, -1.14, 9.74, 3.61), nap(11.18)),
  ]),
]);
// De dakramen en PV-rijen zijn aan het dak vast reliëf op actuele posities.
const skylights = [[1.63, -1.81], [4.44, -1.85], [1.70, 4.35], [4.46, 4.26]]
  .map(([x, y]) => roofed(rect(x - 0.43, y - 0.44, x + 0.43, y + 0.44), 0.26));
const solarArrays = [
  box(-7.23, -6.76, nap(5.80), -5.57, 5.71, nap(6.23)),
  box(-5.41, -6.82, nap(5.80), -3.81, 5.66, nap(6.23)),
  box(-3.64, -7.00, nap(5.80), -2.38, -3.43, nap(6.20)),
];

function facadeCutter([x, y], [nx, ny], profile, depth) {
  const rim = (d, drop) => profile.map(([s, h, top = false]) => [
    x - ny * s + nx * d, y + nx * s + ny * d, nap(h - (top ? drop : 0)),
  ]);
  return hull([...rim(0.65, -0.75), ...rim(-depth, 1.32 * depth)]);
}

function roundArch(at, normal, width, foot, head, depth) {
  const r = width / 2;
  const spring = head - r;
  return facadeCutter(at, normal, [
    [-r, foot], [r, foot], [r, spring, true], [0.92 * r, spring + 0.38 * r, true],
    [0.71 * r, spring + 0.71 * r, true], [0.38 * r, spring + 0.92 * r, true],
    [0, head, true], [-0.38 * r, spring + 0.92 * r, true], [-0.71 * r, spring + 0.71 * r, true],
    [-0.92 * r, spring + 0.38 * r, true], [-r, spring, true],
  ], depth);
}

const recesses = [
  ...[[0.83, -3.09], [2.91, -3.21], [5.06, -3.30]].map(at =>
    roundArch(at, [0, -1], 1.16, 3.95, 6.87, 0.34)),
  roundArch([frontX, -1.28], [1, 0], 1.35, 4.48, 7.72, 0.37),
  roundArch([frontX, 3.77], [1, 0], 1.35, 4.48, 7.72, 0.37),
  roundArch([frontX, 1.22], [1, 0], 1.22, 7.53, 10.27, 0.32),
  roundArch([frontX, 1.22], [1, 0], 1.26, 6.03, 7.53, 0.36),
  facadeCutter([frontX, 1.22], [1, 0], [[-0.60, 2.74], [0.60, 2.74], [0.60, 5.72, true], [-0.60, 5.72, true]], 0.39),
];

const church = union([hall, rearWing, facade, cornice, ...skylights, ...solarArrays])
  .subtract(union(recesses));

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw: ' + church.decompose().length + ' delen, genus ' + church.genus());
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Onondersteunde neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Gereformeerde kerk',
    origin, xAxis,
    groundOffsetMetres: -0.16,
    groundSamplePoints: [[10.5, 1.2], [11.3, -1.8], [11.2, 4], [-8.75, 4.75], [-0.2, -4.24], [4, -4.4], [2, 7.5]],
    replacesBuildings: ['NL.IMBAG.Pand.0797100000000529'],
    description: 'Voormalige gereformeerde zaalkerk in de vesting Heusden, met ingezwenkte lijstgevel uit 1865, schilddak en lage achterbouw. Het pand heeft tegenwoordig een woonfunctie. +X wijst naar de Gasthuisstraat.',
    realWorld: {
      hallRidgeMetresAboveNap: 13.06, facadeCorniceMetresAboveNap: 11.18,
      rearRoofMetresAboveNap: 5.96,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0797100000000529',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://zoek.officielebekendmakingen.nl/gmb-2024-12816',
      'https://020apps.nl/mip/beschrijvingen/Heusden.pdf#page=20',
      'https://breda-en-omgeving.nl/fotos-heusden-vesting-6.htm',
      'https://heusden.nieuws.nl/nieuws/monumenten-in-heusden-het-kerkgebouw-van-de-gereformeerde-gemeente-heusden',
      'https://commons.wikimedia.org/wiki/File:Heusden_-_Gasthuisstraat_3_Gereformeerde_kerk.jpg',
    ],
  },
});
