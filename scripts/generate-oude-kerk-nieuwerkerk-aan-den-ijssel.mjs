import {
  circle, downFaces, hull, prism, rect, ring3, union, writeLandmark,
} from './efteling-kit.mjs';

const slug = 'oude-kerk-nieuwerkerk-aan-den-ijssel';
const origin = [101253, 442731];
const angle = 3.55 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -1.35;
const base = Math.fround(-0.65);
const z = (nap) => nap - groundNap;

// BAG walls and piers, and AHN/3D BAG roof planes, in the stelsel of the ridge.
function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, height]) => {
    const normal = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / normal, b / normal, -1 / normal], -z(height) / normal);
  }, prism(outline, base, z(35)));
}

const northRoof = [0, -1.284, 14.503];
const southRoof = [0, 1.261, 13.668];
const nave = roofed(rect(-9.57, -5.91, 9.02, 6.09), [northRoof, southRoof]);

const choir = roofed([
  [8.98, -5.91], [11.24, -5.55], [14.75, -2.54],
  [14.75, 2.45], [11.27, 5.94], [8.98, 6.09],
], [northRoof, southRoof, [-0.858, 0.872, 20.936], [-0.89, -0.883, 21.759],
  [-1.248, 0.019, 24.445],
]);

// Two attached volumes: the low connecting bay and the rotated hip roof of the consistory.
const vestibule = roofed([
  [8.82, -5.40], [11.47, -5.15], [12.49, -8.97], [11.63, -10.09], [8.80, -10.06],
], [[1.63, 0, -11.72], [-1.67, -0.11, 22.54], [0, 1.71, 20.08], [0, 0, 6.21]]);

const consistory = roofed([
  [11.67, -8.65], [12.48, -9.43], [13.49, -10.37], [14.02, -9.88],
  [15.68, -11.55], [19.74, -7.87], [14.94, -2.83], [12.03, -5.39],
], [
  [1.17, 1.126, -1.939], [-1.221, -1.140, 18.476],
  [-1.150, 1.225, 35.749], [1.155, -1.236, -17.897],
]);

const towerCentre = [-10.91, -0.16];
const towerFoot = rect(-13.63, -2.89, -8.47, 2.61);
const towerTop = rect(-13.42, -2.66, -8.62, 2.39);
const bellCornice = rect(-13.68, -2.93, -8.38, 2.63);

function taper(lower, bottom, upper, top) {
  return hull([...ring3(lower, bottom), ...ring3(upper, top)]);
}

const octagon = (r) => circle(towerCentre, r, 8, Math.PI / 8);
const tower = [
  taper(towerFoot, base, towerTop, z(17.29)),
  taper(towerTop, z(16.93), bellCornice, z(17.52)),
  taper(rect(-13.67, -2.92, -8.39, 2.62), z(17.51), octagon(2.07), z(19.24)),
  taper(octagon(2.09), z(19.15), octagon(1.43), z(21.54)),
  hull([...ring3(octagon(1.43), z(21.42)), [-10.92, -0.12, z(27.27)]]),
];

function facePoints([x, y], [nx, ny], shape, depth) {
  return shape.map(([u, nap]) => [x - u * ny + depth * nx, y + u * nx + depth * ny, z(nap)]);
}

// Splayed lintels and shallow rooms keep the printed recesses supported.
function niche(point, normal, width, sill, head, rise, depth = 0.38) {
  const w = width / 2;
  const spring = head - rise;
  const shape = [
    [-w, sill], [w, sill], [w, spring], [0.76 * w, spring + rise * 0.52],
    [0, head], [-0.76 * w, spring + rise * 0.52], [-w, spring],
  ];
  const tilt = ([u, h], offset) => [u, h > sill + 0.02 ? h + offset : h];
  return hull([
    ...facePoints(point, normal, shape.map((p) => tilt(p, -1.25 * depth)), -depth),
    ...facePoints(point, normal, shape, 0),
    ...facePoints(point, normal, shape.map((p) => tilt(p, 0.72)), 0.53),
  ]);
}

function pier(point, normal, width, head, depth) {
  const w = width / 2;
  const floor = groundNap + base;
  return hull([
    ...facePoints(point, normal, rect(-w, floor, w, head), -0.22),
    ...facePoints(point, normal, rect(-w, floor, w, head - 1.45 * depth), depth),
  ]);
}

const facade = [];
const recesses = [];
for (const [y, direction] of [[6.05, 1], [-5.91, -1]]) {
  for (const x of [-7.11, -2.24, 2.26, 6.94]) {
    recesses.push(niche([x, y], [0, direction], 1.48, 1.87, 5.84, 0.84));
  }
  for (const x of [-9.27, -4.25, 0.08, 4.55, 9.08]) {
    facade.push(pier([x, y], [0, direction], 0.71, 4.98, 0.76));
  }
}

for (const [p, normal] of [
  [[12.72, 4.48], [0.707, 0.707]],
  [[14.75, -0.03], [1, 0]],
  [[12.88, -4.06], [0.65, -0.76]],
]) {
  recesses.push(niche(p, normal, 1.49, 1.95, 5.92, 0.88));
}

for (const [p, normal] of [
  [[-13.51, -2.57], [-1, 0]], [[-13.51, 2.32], [-1, 0]],
  [[-13.30, -2.90], [0, -1]], [[-13.30, 2.60], [0, 1]],
  [[-8.95, -2.90], [0, -1]], [[-8.95, 2.60], [0, 1]],
]) {
  facade.push(pier(p, normal, 0.77, 12.20, 0.91));
}

recesses.push(niche([-13.57, -0.19], [-1, 0], 1.74, -1.02, 2.22, 0.82, 0.52));
recesses.push(niche([10.67, -10.06], [0, -1], 0.92, -1.05, 1.53, 0.28));
for (const [p, normal] of [
  [[-13.46, -0.18], [-1, 0]], [[-8.55, -0.17], [1, 0]],
  [[-10.95, -2.70], [0, -1]], [[-10.95, 2.43], [0, 1]],
]) {
  const [nx, ny] = normal;
  for (const u of [-0.84, 0.84]) {
    const q = [p[0] - u * ny, p[1] + u * nx];
    recesses.push(niche(q, normal, 0.99, 11.55, 15.92, 0.95));
  }
  if (nx !== 1) recesses.push(niche(p, normal, 1.29, 5.12, 8.52, 0.80));
}

const church = union([nave, choir, vestibule, consistory, ...tower, ...facade])
  .subtract(union(recesses)).simplify(0.0015);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('De Oude Kerk moet uit één gesloten volume zonder doorgangen bestaan.');
}
const unsupported = downFaces(church, base).filter(({ area }) => area > 0.02);
if (unsupported.length) throw new Error('Steunvlakken boven het maaiveld: ' + JSON.stringify(unsupported));

await writeLandmark({
  slug,
  base,
  nodes: [['building:kerk', church]],
  catalog: {
    name: 'Oude Kerk (Nieuwerkerk aan den IJssel)',
    origin,
    xAxis,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-16, -2.5], [-16, 2.7], [-8, 8], [0, 7.7], [8, 7.5],
      [15.9, 3.1], [16, -2.2], [15.3, -13], [7, -9], [0, -8], [-7.7, -8]],
    replacesBuildings: ['NL.IMBAG.Pand.1892100000630284'],
    description: 'Laatgotische eenbeukige kerk met driezijdig koor, bijgebouwen en westtoren met ingesnoerde achtzijdige spits. De lokale x-as loopt van de toren naar het koor.',
    realWorld: {
      address: 'Kerkgang 3, 2912 CL Nieuwerkerk aan den IJssel',
      monument: 'rijksmonument 30450',
      construction: '1500–1525',
      restoration: '1927–1928; toren in 2000',
      bagRecordedYear: 1928,
      groundNapM: groundNap,
      naveRidgeNapM: 14.08,
      highestAHNNapM: 26.3574,
      estimatedSpireTipNapM: 27.27,
    },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/30450',
      'https://www.dbnl.org/tekst/_voo016voor12_01/_voo016voor12_01_0094.php',
      'https://hervormdnieuwerkerk.protestantsekerk.net/uploads/klant746/files/De-Oude-Kerk-versie-mei-2020%20%281%29.pdf',
      'https://www.openstreetmap.org/way/44921083',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1892100000630284',
      'https://www.ahn.nl/ahn-viewer',
      'https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk,_Nieuwerkerk_aan_den_IJssel',
    ],
  },
});

