// Kerkgebouw van de Gereformeerde Gemeente in Nederland (buiten verband)
// aan de Wilhelminastraat in Dinteloord. De zaal volgt de BAG-contour en
// twee LoD2.2-vlakken, gecontroleerd met AHN. Foto's geven het gevelreliëf.
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gereformeerde-gemeenten-in-nederland-dinteloord';
const origin = [84497, 405993];
const angle = 51.823 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.22;
const base = 0;
const nap = (z) => z - groundNap;

const hallOutline = [[-8.27, -4.79], [9.56, -4.79], [9.56, 6.63], [-8.29, 6.56]];
const northWall = (x) => 6.56 + (x + 8.29) * 0.07 / 17.85;
const roofPlanes = [
  [0.008, -1.256, 12.694],
  [-0.001, 1.266, 10.853],
];

function roofed(outline, planes) {
  let solid = prism(outline, base, 20);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

const hall = roofed(hallOutline, roofPlanes);
const rearHall = roofed([
  [9.44, -2.40], [13.81, -2.38], [13.81, 4.13], [9.44, 4.13],
], [[-0.004, -0.001, 3.857]]);
const rearLink = roofed([
  [9.44, 4.04], [10.89, 4.04], [10.89, 6.63], [9.44, 6.63],
], [[0.028, -0.031, 2.875]]);

// Het entreeportaal ligt tussen twee korte vooruitstekende penanten.
const vestibule = box(-8.81, -1.10, base, -8.17, 2.82, nap(3.14));
const canopy = hull([
  ...ring3(rect(-8.76, -1.04, -8.14, 2.76), nap(2.84)),
  ...ring3(rect(-9.01, -1.31, -8.12, 3.02), nap(3.19)),
  ...ring3(rect(-8.99, -1.30, -8.11, 3.03), nap(3.29)),
]);
const entryStep = box(-8.94, -0.70, base, -8.18, 2.43, 0.12);

// De dakruiter heeft een vierkante schacht en een vierzijdige leien spits.
const bellcote = union([
  box(-0.02, 0.08, nap(10.49), 1.42, 1.52, nap(13.13)),
  hull([
    ...ring3(rect(-0.02, 0.08, 1.42, 1.52), nap(12.99)),
    ...ring3(rect(-0.14, -0.04, 1.54, 1.64), nap(13.16)),
    [0.68, 0.78, nap(17.40)],
  ]),
]);
const chimney = union([
  box(8.47, 0.26, nap(10.64), 9.41, 1.20, nap(11.98)),
  hull([
    ...ring3(rect(8.47, 0.26, 9.41, 1.20), nap(11.91)),
    ...ring3(rect(8.38, 0.17, 9.50, 1.29), nap(12.04)),
    ...ring3(rect(8.38, 0.17, 9.50, 1.29), nap(12.13)),
  ]),
]);

function facadeRelief([x, y], [nx, ny], width, low, high, depth = 0.27) {
  const rim = (distance, drop) => [-width / 2, width / 2].flatMap((t) => [
    [x - ny * t + nx * distance, y + nx * t + ny * distance, nap(low)],
    [x - ny * t + nx * distance, y + nx * t + ny * distance, nap(high - drop)],
  ]);
  return hull([...rim(0.35, -0.46), ...rim(-depth, 1.32 * depth)]);
}

function buttress(x, width, reach, top, side) {
  const wall = side > 0 ? northWall : () => -4.79;
  const profile = [
    [-0.13, groundNap], [reach, groundNap], [reach, 2.28],
    [0.43 * reach, 2.58], [0.43 * reach, top - 0.20], [-0.13, top],
  ];
  return hull(profile.flatMap(([offset, z]) => [x - width / 2, x + width / 2]
    .map((u) => [u, wall(u) + side * offset, nap(z)])));
}

const northButtresses = [
  [-8.04, 0.44, 0.64], [-3.72, 0.44, 0.64],
  [0.90, 0.40, 0.29], [5.15, 0.40, 0.29],
].map(([x, width, reach]) => buttress(x, width, reach, 4.39, 1));
const southButtresses = [
  [-8.04, 0.44, 0.65], [-3.68, 0.44, 0.62],
  [0.97, 0.40, 0.30], [5.24, 0.40, 0.29], [9.31, 0.45, 0.68],
].map(([x, width, reach]) => buttress(x, width, reach, 4.61, -1));

function eave(x0, x1, side) {
  const wall = side > 0 ? northWall : () => -4.79;
  const roof = side > 0 ? roofPlanes[0] : roofPlanes[1];
  const profile = [[-0.10, -0.31], [0.19, 0.01], [0.19, 0.15], [-0.10, 0.15]];
  return hull(profile.flatMap(([offset, dz]) => [x0, x1].map((x) => {
    const y = wall(x);
    return [x, y + side * offset, nap(roof[0] * x + roof[1] * y + roof[2] + dz)];
  })));
}
const eaves = [eave(-8.28, 9.52, 1), eave(-8.26, 9.53, -1)];
const frontSill = hull([
  ...ring3(rect(-8.23, -0.17, -8.10, 1.92), nap(4.00)),
  ...ring3(rect(-8.48, -0.17, -8.10, 1.92), nap(4.31)),
]);

const recesses = [
  facadeRelief([-8.81, 0.83], [-1, 0], 2.44, 0.39, 2.86, 0.49),
  facadeRelief([-8.29, 0.86], [-1, 0], 0.52, 4.33, 8.91, 0.31),
  facadeRelief([-8.29, 0.18], [-1, 0], 0.45, 4.33, 7.83),
  facadeRelief([-8.29, 1.54], [-1, 0], 0.45, 4.33, 7.83),
  facadeRelief([-8.29, 0.86], [-1, 0], 0.34, 9.95, 10.85, 0.22),
  facadeRelief([-8.29, -2.61], [-1, 0], 0.35, 1.56, 2.99, 0.22),
  facadeRelief([-8.29, 4.28], [-1, 0], 0.35, 1.56, 2.99, 0.22),
];
for (const side of [-1, 1]) {
  const wall = side > 0 ? northWall : () => -4.79;
  for (const x of [-6.83, -6.03]) {
    recesses.push(facadeRelief([x, wall(x)], [0, side], 0.49, 1.66, 3.26));
  }
  for (const [x0, x1] of [[-2.67, -1.04], [1.73, 3.35], [6.08, 7.71]]) {
    for (const x of [x0, (x0 + x1) / 2, x1]) {
      recesses.push(facadeRelief([x, wall(x)], [0, side], 0.52, 1.48, 4.01));
    }
  }
}

const church = union([
  hall, rearHall, rearLink, vestibule, canopy, entryStep, bellcote, chimney,
  ...northButtresses, ...southButtresses, ...eaves, frontSill,
]).subtract(union(recesses));

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten, verbonden gebouwvolume zonder gaten');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Niet-printbare ondervlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Gereformeerde Gemeente in Nederland (buiten verband)',
    origin, xAxis,
    groundOffsetMetres: -0.13,
    groundSamplePoints: [[-10.1, 0.8], [-9.9, -3.2], [-9.8, 4.7], [-6.2, 7.9], [10.4, -5.8]],
    replacesBuildings: ['NL.IMBAG.Pand.0851100000007836'],
    description: 'Zaalkerk aan de Wilhelminastraat in Dinteloord met een steil zadeldak, dakruiter en twee lage platte bouwdelen. +X volgt de nok vanaf de straat.',
    realWorld: {
      openingYear: 1930, ridgeMetresAboveNap: 11.78,
      bellcoteTipMetresAboveNap: 17.40, rearHallRoofMetresAboveNap: 3.81,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0851100000007836',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://gergeminnedbv.nl/',
      'https://zoek.officielebekendmakingen.nl/gmb-2020-171059.html',
      'https://www.digibron.nl/viewer/collectie/Digibron/id/tag%3Ade-saambinder%2C20230209%3Anewsml_e3b8beff31fd9ac90e1595c225fb52c7',
      'https://reliwiki.nl/index.php?title=Dinteloord,_Wilhelminastraat_20_-_Geref._Gem._in_Ned._Buiten_Verband',
      'https://breda-en-omgeving.nl/fotos-dinteloord-deel-1.htm',
    ],
  },
});
