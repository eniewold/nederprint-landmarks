// Sint Theresiakerk, Lennisheuvel (gemeente Boxtel), 1925.
// De lengteas wijst van het koor naar de straatgevel. Dakhoogtes zijn NAP
// uit AHN en LoD2.2, de grondcontouren zijn uit BAG. Foto's en de
// gemeentelijke inventaris geven de onderdelen die het raster niet oplost.
import {
  box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark,
} from './efteling-kit.mjs';

const slug = 'sint-theresiakerk-boxtel';
const origin = [150007, 398158];
const angle = -16.55 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const base = 0;
const nap = (z) => z - 8.79;
const ridge = 3.33;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 33);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -c / length);
  }
  return solid;
}

function gable(outline, height, slope, bottom = base) {
  return roofed(outline, [
    [0, -slope, height + slope * ridge],
    [0, slope, height - slope * ridge],
  ], bottom);
}

function eave(point, outward, height, slope) {
  const scale = slope / Math.hypot(...outward);
  const a = -outward[0] * scale;
  const b = -outward[1] * scale;
  return [a, b, height - a * point[0] - b * point[1]];
}

function facadeRecess([x, y], [nx, ny], front, back, depth) {
  const toPoints = (ring, d) => ring.map(([s, h]) =>
    [x - ny * s + nx * d, y + nx * s + ny * d, h]);
  return hull([...toPoints(front, 0), ...toPoints(front, 0.2), ...toPoints(back, -depth)]);
}

function lancet(at, normal, width, foot, head, depth = 0.34) {
  const r = width / 2;
  const shoulder = head - 1.24 * r;
  const outline = (drop) => [
    [-r, foot], [r, foot], [r, shoulder - drop], [0, head - drop], [-r, shoulder - drop],
  ];
  return facadeRecess(at, normal, outline(0), outline(depth * 1.07), depth);
}

function circularRecess(at, normal, centerZ, radius, depth) {
  return facadeRecess(at, normal,
    circle([0, centerZ], radius, 20),
    circle([0, centerZ], radius - depth * 1.08, 20), depth);
}

// Schip met vijf traveeën, een zadeldak en hoekverzwaringen aan het kooreinde.
const naveOutline = [
  [-8.28, -3.69], [-2.84, -3.69], [-2.84, -2.63], [14.96, -2.63],
  [14.96, 9.01], [-2.85, 9.01], [-2.85, 10.04], [-8.28, 10.04],
];
const nave = gable(naveOutline, nap(24.52), 1.173);
const choir = gable(rect(-12.88, -0.07, -8.13, 6.55), nap(19.77), 1.12);

// De platte achterbouw en de sacristie behoren tot het kerk-BAG-pand.
// De naastgelegen pastorie heeft een eigen BAG-id en blijft zichtbaar.
const rearAnnex = prism([
  [-16.66, -0.08], [-12.72, -0.08], [-12.72, 6.54], [-16.68, 6.54],
], base, nap(13.42));
const sacristy = prism([
  [5.55, 8.82], [10.05, 8.82], [10.05, 11.11], [14.00, 11.11],
  [14.00, 11.29], [10.58, 11.29], [10.58, 19.19], [9.24, 19.19],
  [9.24, 18.20], [5.12, 18.20], [5.12, 13.19], [5.55, 13.19],
], base, nap(12.74));

// Vijfzijdige Theresiakapel met omlopend schilddak tegen de zuidelijke zijmuur.
const chapelOutline = [
  [10.36, -2.38], [10.36, -3.61], [11.39, -4.64],
  [12.93, -4.64], [14.00, -3.57], [14.00, -2.38],
];
const chapelEaves = nap(15.18);
const chapel = roofed(chapelOutline, [
  eave([10.36, -3.61], [-1, 0], chapelEaves, 1.12),
  eave([10.36, -3.61], [-1, -1], chapelEaves, 1.18),
  eave([11.39, -4.64], [0, -1], chapelEaves, 1.18),
  eave([12.93, -4.64], [1, -1], chapelEaves, 1.18),
  eave([14.00, -3.57], [1, 0], chapelEaves, 1.12),
]);

// Een vierkante torenschacht en een tentdak waarvan de onderste vlakken knikken.
// Het bovenste deel wordt door de 3D BAG niet gereconstrueerd.
const towerCenter = [12.02, 9.33];
const towerFoot = rect(9.98, 7.36, 14.06, 11.30);
const roofFoot = rect(9.77, 7.18, 14.25, 11.47);
const roofBreak = rect(10.27, 7.63, 13.75, 11.02);
const crownTop = nap(35.39);
const tower = union([
  prism(towerFoot, base, nap(28.52)),
  hull([...ring3(towerFoot, nap(28.16)), ...ring3(roofFoot, nap(28.45))]),
  hull([...ring3(roofFoot, nap(28.45)), ...ring3(roofBreak, nap(29.72))]),
  hull([...ring3(roofBreak, nap(29.72)), [...towerCenter, crownTop]]),
]);

// Het uitgebouwde portaal en de ongehinderd aflopende treden aan de straatkant.
const portal = gable(rect(14.86, 1.44, 16.08, 5.22), 6.37, 1.05);
const porchSteps = [
  box(15.88, 0.95, base, 17.12, 5.71, 0.23),
  box(15.88, 1.17, base, 16.78, 5.49, 0.46),
  box(15.88, 1.33, base, 16.44, 5.33, 0.69),
];

// Foto's tonen afzaten op de steunberen. Het profiel is aan beide zijden
// gelijk, met aparte buitenmuurposities voor de brede laatste travee.
const piers = [];
for (const side of [-1, 1]) {
  for (const [x, face, height] of [
    [-7.77, side < 0 ? -3.69 : 10.04, 7.38],
    [-2.53, side < 0 ? -2.63 : 9.01, 8.39],
    [1.71, side < 0 ? -2.63 : 9.01, 8.40],
    [6.00, side < 0 ? -2.63 : 9.01, 8.40],
    [10.05, side < 0 ? -2.63 : 9.01, 8.40],
  ]) {
    const section = [[-0.18, base], [0.64, base], [0.64, 4.00],
      [0.30, 4.47], [0.30, height - 0.55], [-0.18, height]];
    piers.push(hull(section.flatMap(([offset, z]) => [x - 0.46, x + 0.46]
      .map((u) => [u, face + side * offset, z]))));
  }
}

// Biechtstoeluitbouwen onder de schipvensters en kleine lessenaardakkapellen.
const confessionals = [
  roofed(rect(-2.01, -3.36, 1.32, -2.49), [[0, 0.68, 3.53]]),
  roofed(rect(-2.01, 8.83, 1.32, 9.76), [[0, -0.68, 8.35]]),
];
const dormers = [
  roofed(rect(3.55, -0.77, 4.86, 0.89), [[0, 0.47, 13.00]], 10.20),
  roofed(rect(3.73, 5.92, 5.09, 7.56), [[0, -0.47, 15.58]], 10.13),
];

const details = [
  lancet([16.08, ridge], [1, 0], 2.49, 0.69, 5.40),
  circularRecess([14.96, ridge], [1, 0], 7.92, 1.58, 0.36),
  lancet([14.96, 0.42], [1, 0], 0.98, 2.74, 4.47),
  lancet([14.96, 6.20], [1, 0], 0.98, 2.74, 4.47),
  lancet([14.06, 9.33], [1, 0], 1.15, 2.78, 5.30),
  lancet([-10.43, -0.07], [0, -1], 1.46, 2.94, 6.10),
  lancet([-10.43, 6.55], [0, 1], 1.46, 2.94, 6.10),
  lancet([-13.91, 6.54], [0, 1], 1.03, 0.55, 2.69),
  lancet([5.55, 10.42], [-1, 0], 0.97, 0.86, 2.74),
  lancet([5.55, 12.22], [-1, 0], 0.95, 0.86, 2.74),
];

for (const side of [-1, 1]) {
  for (const [x, south, north] of [
    [-5.59, -3.69, 10.04], [-0.43, -2.63, 9.01],
    [3.87, -2.63, 9.01], [7.95, -2.63, 9.01],
  ]) {
    details.push(lancet([x, side < 0 ? south : north], [0, side], 2.13, 3.53, 7.44));
  }
}
for (const [x, y, nx, ny] of [
  [12.16, -4.64, 0, -1], [10.875, -4.125, -Math.SQRT1_2, -Math.SQRT1_2],
  [13.465, -4.105, Math.SQRT1_2, -Math.SQRT1_2],
]) {
  details.push(lancet([x, y], [nx, ny], 0.93, 3.18, 5.43, 0.29));
}
for (const [x, y, nx, ny] of [
  [14.06, 9.33, 1, 0], [9.98, 9.33, -1, 0], [12.02, 11.30, 0, 1], [12.02, 7.36, 0, -1],
]) {
  for (const offset of [-0.70, 0.70]) {
    details.push(lancet([x - offset * ny, y + offset * nx], [nx, ny], 0.97, 13.72, 17.24, 0.32));
  }
  details.push(circularRecess([x, y], [nx, ny], 18.61, 0.71, 0.30));
}

const church = union([
  nave, choir, rearAnnex, sacristy, chapel, tower, portal, ...porchSteps,
  ...piers, ...confessionals, ...dormers,
]).subtract(union(details));

if (church.decompose().length !== 1) throw new Error('De kerk moet uit één verbonden volume bestaan');
const overhangs = downFaces(church, base);
if (overhangs.length > 0) throw new Error(`Niet-printbare ondervlakken: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Sint Theresiakerk',
    origin, xAxis,
    groundOffsetMetres: -0.28,
    groundSamplePoints: [[17.4, 1.3], [17.4, 6.9], [6.5, -3.4], [-9.4, 7.9], [-15.5, -1.7]],
    replacesBuildings: ['NL.IMBAG.Pand.0757100001441908'],
    description: 'Sint Theresiakerk in Lennisheuvel (Boxtel), met een eenbeukig schip, zijtoren en aangebouwde kapel. +X wijst naar de straatgevel.',
    realWorld: {
      naveRidgeMetresAboveNap: 24.52,
      choirRidgeMetresAboveNap: 19.77,
      towerTipMetresAboveNap: 35.39,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0757100001441908',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://heemkundeboxtel.nl/wp-content/uploads/m0087_omschrijving_fotoos.pdf',
      'https://www.lennisheuvel.nl/kerk',
    ],
  },
});
