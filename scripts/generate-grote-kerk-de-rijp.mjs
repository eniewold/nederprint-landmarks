// Grote Kerk in De Rijp. Schip, kruisarmen, vijfzijdig koor en de westtoren.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'grote-kerk-de-rijp';
const origin = [118563, 508109];
const angle = Math.atan2(-0.136, 1);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.08;
const base = 0;
const nap = z => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 42);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, nap(low)), ...ring3(upper, nap(high))]);
}

const nave = roofed([[-23.56, -6.38], [1.71, -6.48], [1.71, 4.65], [-23.01, 4.75],
  [-23.05, 2.71], [-23.50, 2.70]], [[0.002, 1.453, 18.022], [-0.009, -1.501, 15.521]]);
const northTransept = roofed([[-4.742, -1.50], [7.073, -1.50], [6.954, 10.818], [-4.661, 10.675]],
  [[1.423, 0.030, 15.275], [-1.354, 0.003, 18.559]]);
const southTransept = roofed([[-5.06, 0], [7.07, 0], [7.135, -12.441], [-5.857, -12.454],
  [-5.857, -11.729], [-5.14, -11.741]],
  [[1.402, -0.018, 15.264], [-1.354, 0.003, 18.559]]);
const southGable = roofed([[-5.84, -12.48], [7.12, -12.48], [7.11, -11.99], [-5.84, -11.99]],
  [[1.402, -0.018, 15.53], [-1.354, 0.003, 18.83]]);
const northGable = roofed([[-4.70, 10.28], [7.018, 10.28], [6.954, 10.86], [-4.661, 10.70]],
  [[1.423, 0.030, 15.54], [-1.354, 0.003, 18.83]]);

// De kap van de koorsluiting heeft eigen dakvlakken die samenkomen op de nok.
const choirEaves = [[17.646, -6.209, 8.82], [19.76, -4.519, 8.85], [21.102, -1.841, 8.89],
  [21.169, 0.234, 8.93], [19.745, 3.133, 8.98], [17.543, 4.657, 9.02]];
const choirApex = [17.44, -0.80, 16.97];
function facet(p, q, ridge) {
  const dx = q[0] - p[0];
  const dy = q[1] - p[1];
  const dz = q[2] - p[2];
  const rx = ridge[0] - p[0];
  const ry = ridge[1] - p[1];
  const rz = ridge[2] - p[2];
  const determinant = dx * ry - dy * rx;
  const a = (dz * ry - rz * dy) / determinant;
  const b = (dx * rz - rx * dz) / determinant;
  return [a, b, p[2] - a * p[0] - b * p[1]];
}
const choir = roofed([[6.73, -6.34], ...choirEaves.map(([x, y]) => [x, y]), [6.75, 4.51]],
  [[-0.022, 1.466, 18.226], [0.014, -1.449, 15.763],
   ...choirEaves.slice(1).map((q, i) => facet(choirEaves[i], q, choirApex))]);

const northPorch = roofed([[12.96, 4.47], [16.87, 4.49], [16.756, 8.583],
  [13.952, 8.472], [13.977, 7.72], [12.94, 7.25]],
  [[1.551, -0.130, -17.693], [-1.676, -0.032, 31.272], [0.012, -1.42, 15.70]]);
const southPorch = roofed(rect(-11.38, -11.80, -5.70, -6.12),
  [[-0.028, 1.468, 20.854], [0.020, -1.333, -5.918]]);
const porchLink = roofed(rect(-6.07, -11.75, -4.64, -6.13), [[0.016, 0.12, 5.34]]);

// Westtoren, gotische geledingen, omloop, uurwerkkast en ingesnoerde spits.
const towerFoot = [[-24.76, -4.19], [-17.32, -4.16], [-17.34, 2.78], [-24.36, 2.79]];
const towerCoping = [[-24.91, -4.35], [-17.18, -4.32], [-17.19, 2.95], [-24.51, 2.95]];
const tower = [-20.88, -0.78];
const square = ([x, y], half) => rect(x - half, y - half, x + half, y + half);
const crown = r => circle(tower, r, 8, Math.PI / 8);
const spireTopNap = 36.75;
const details = [
  prism(towerFoot, base, nap(26.19)),
  hull([...ring3(towerFoot, nap(25.72)), ...ring3(towerCoping, nap(26.19)),
    ...ring3(towerCoping, nap(26.38))]),
  taper(square(tower, 2.43), square(tower, 1.27), 26.32, 28.57),
  prism(square(tower, 1.28), nap(28.52), nap(31.15)),
  taper(square(tower, 1.26), crown(1.70), 30.60, 31.27),
  taper(crown(1.64), crown(0.887), 31.24, 32.64),
  taper(crown(0.879), crown(0.435), 32.62, 34.58),
  taper(crown(0.431), crown(0.15), 34.56, spireTopNap),
  taper(rect(-25.26, -1.68, -24.24, 0.53), rect(-24.68, -1.59, -24.21, 0.47), groundNap, 0.52),
  prism(rect(13.16, 4.38, 13.95, 5.39), base, nap(6.48)),
  taper(rect(-21.11, -4.13, -19.79, -4.00), rect(-21.11, -4.42, -19.79, -4.00), 17.33, 17.75),
  prism(rect(-21.09, -4.40, -19.81, -4.00), nap(17.74), nap(18.64)),
];

const stringcourse = [[-24.88, -4.32], [-17.19, -4.29], [-17.21, 2.91], [-24.48, 2.92]];
for (const z of [9.80, 17.48]) {
  details.push(hull([...ring3(towerFoot, nap(z - 0.35)), ...ring3(stringcourse, nap(z)),
    ...ring3(stringcourse, nap(z + 0.11))]));
}

function buttress([x, y], [nx, ny], width, extension, head) {
  const plan = (edge, span) => [
    [x + ny * span - nx * 0.46, y - nx * span - ny * 0.46],
    [x - ny * span - nx * 0.46, y + nx * span - ny * 0.46],
    [x - ny * span + nx * edge, y + nx * span + ny * edge],
    [x + ny * span + nx * edge, y - nx * span + ny * edge],
  ];
  const foot = plan(extension, width / 2);
  const mid = plan(extension * 0.76, width / 2);
  return union([
    hull([...ring3(foot, base), ...ring3(foot, nap(head * 0.41)), ...ring3(mid, nap(head * 0.58))]),
    hull([...ring3(mid, nap(head * 0.56)), ...ring3(mid, nap(head - 1.79)),
      ...ring3(plan(0.08, width * 0.44), nap(head))]),
  ]);
}

for (const x of [-22.38, -18.60, -14.91, -11.15, -7.65]) {
  details.push(buttress([x, 4.71], [0, 1], 0.82, 1.02, 8.14));
}
for (const x of [-22.85, -19.02, -15.36, -11.63]) {
  details.push(buttress([x, -6.41], [0, -1], 0.86, 1.06, 8.23));
}
for (const [p, normal] of [
  [[9.97, 4.55], [0, 1]], [[13.57, 4.59], [0, 1]], [[17.56, 4.65], [0.27, 0.963]],
  [[10.07, -6.35], [0, -1]], [[13.60, -6.37], [0, -1]], [[17.15, -6.26], [0, -1]],
  [[19.59, -4.77], [0.634, -0.773]], [[20.97, -2.04], [0.945, -0.327]],
  [[21.115, 0.72], [0.958, 0.287]], [[19.63, 3.23], [0.651, 0.759]],
]) {
  details.push(buttress(p, normal, 0.87, 1.12, 8.45));
}
for (const x of [-4.24, 1.245, 6.72]) {
  details.push(buttress([x, -12.45], [0, -1], 0.86, 1.22, 8.58));
}
for (const y of [7.95, 10.23]) {
  details.push(buttress([7.03, y], [1, 0], 0.95, 1.15, 8.54));
}
details.push(
  buttress([-4.69, 8.85], [-1, 0], 3.17, 1.23, 8.68),
  prism(rect(-5.84, -12.46, -4.80, -11.71), base, nap(9.12)),
  prism(rect(7.10, -12.43, 8.33, -11.70), base, nap(8.10)),
  prism(rect(6.92, -9.75, 8.03, -9.21), base, nap(7.18)),
  buttress([-23.35, -4.22], [0, -1], 1.8, 2.12, 11.55),
  buttress([-23.02, 2.73], [0, 1], 1.36, 1.57, 11.78),
);

// Spitsboogvormige, oplopende nissen houden een gesloten wand achter het reliëf.
function niche([x, y], [nx, ny], width, foot, head, depth, crownHeight) {
  const r = width / 2;
  const spring = head - crownHeight;
  const outline = [[-r, foot], [r, foot], [r, spring], [r * 0.79, spring + 0.48 * crownHeight],
    [r * 0.43, spring + 0.78 * crownHeight], [0, head],
    [-r * 0.43, spring + 0.78 * crownHeight], [-r * 0.79, spring + 0.48 * crownHeight], [-r, spring]];
  const rim = (distance, drop) => outline.map(([side, z]) => [
    x + nx * distance - ny * side, y + ny * distance + nx * side,
    nap(z - (z > foot ? drop : 0)),
  ]);
  return hull([...rim(0.69, -0.88), ...rim(-depth, 1.29 * depth)]);
}

function roundNiche([x, y], [nx, ny], diameter, centre, depth) {
  const rim = (d, lift) => circle([0, centre], diameter * 0.5, 16).map(([v, z]) => [
    x + nx * d - ny * v, y + ny * d + nx * v, nap(z + lift),
  ]);
  return hull([...rim(0.55, 0.76), ...rim(-depth, -1.28 * depth)]);
}

const windows = [];
for (const x of [-20.55, -16.83, -13.07, -9.43, -6.10]) {
  windows.push(niche([x, 4.716], [0, 1], 1.93, 2.56, 7.72, 0.48, 1.03));
}
for (const x of [-20.94, -17.27, -13.48]) {
  windows.push(niche([x, -6.40], [0, -1], 1.91, 2.48, 7.81, 0.47, 1.03));
}
for (const [y, side] of [[4.58, 1], [-6.35, -1]]) {
  for (const x of [8.44, 11.77, 15.43]) {
    windows.push(niche([x, y], [0, side], 1.90, 2.66, 8.13, 0.49, 1.08));
  }
}
for (const [i, q] of choirEaves.slice(1).entries()) {
  const p = choirEaves[i];
  const length = Math.hypot(q[0] - p[0], q[1] - p[1]);
  const centre = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const normal = [(q[1] - p[1]) / length, (p[0] - q[0]) / length];
  windows.push(niche(centre, normal, Math.min(1.68, length * 0.75), 2.70, 8.09, 0.42, 1.1));
}
for (const x of [-1.36, 3.46]) {
  windows.push(niche([x, 10.77], [0, 1], 2.41, 2.83, 9.94, 0.56, 1.22));
}
windows.push(roundNiche([1.13, 10.815], [0, 1], 2.10, 11.68, 0.42),
  niche([1.16, 10.815], [0, 1], 0.79, 14.15, 15.28, 0.28, 0.48));
for (const x of [-2.64, 0.95, 4.83]) {
  windows.push(niche([x, -12.48], [0, -1], 2.05, 2.71, 8.68, 0.52, 1.08));
}
windows.push(niche([15.46, 8.53], [0, 1], 1.20, 0.38, 2.96, 0.39, 0.64),
  niche([-11.38, -9.48], [-1, 0], 1.24, 0.34, 2.76, 0.38, 0.45),
  niche([-11.38, -9.48], [-1, 0], 0.79, 3.52, 4.64, 0.32, 0.28));

const westNormal = [-0.998, 0.057];
function towerRecess([x, y], normal, width, foot, head, depth, tip) {
  windows.push(niche([x, y], normal, width, foot, head, depth, tip));
}
towerRecess([-24.56, -0.58], westNormal, 1.64, 0.57, 2.88, 0.47, 0.49);
towerRecess([-24.54, -0.58], westNormal, 2.04, 3.14, 8.90, 0.46, 1.17);
for (const y of [-2.62, -0.65, 1.34]) {
  towerRecess([-24.54 + 0.057 * (y + 0.65), y], westNormal, 1.57, 11.02, 16.90, 0.44, 1.15);
}
for (const [x, y, nx, ny] of [
  [-24.55, -0.68, ...westNormal], [-17.33, -0.68, 1, 0],
  [-20.95, 2.78, 0, 1], [-20.96, -4.16, 0, -1],
]) {
  for (const [offset, width, foot, head, depth] of [
    [-2.02, 1.20, 20.76, 24.97, 0.39], [0, 1.89, 20.15, 25.12, 0.55], [2.02, 1.20, 20.76, 24.97, 0.39],
    [-2.29, 0.63, 18.05, 20.09, 0.33], [-1.17, 0.63, 18.05, 20.09, 0.33],
    [0, 0.65, 18.05, 20.09, 0.33], [1.17, 0.63, 18.05, 20.09, 0.33], [2.29, 0.63, 18.05, 20.09, 0.33],
  ]) {
    towerRecess([x - ny * offset, y + nx * offset], [nx, ny], width, foot, head, depth,
      width > 1 ? 0.89 : 0.42);
  }
  const clockFace = tower.map((v, i) => v + [nx, ny][i] * 1.28);
  windows.push(roundNiche(clockFace, [nx, ny], 1.71, 29.82, 0.27));
}

const church = union([nave, northTransept, southTransept, northGable, southGable,
  choir, northPorch, southPorch, porchLink, ...details]).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume, gevonden ' + church.decompose().length +
    ' delen en genus ' + church.genus());
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk-en-westtoren', church]],
  catalog: {
    name: 'Grote Kerk (De Rijp)',
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-26,-3],[-26,0],[-26,3],[-15,6.6],[-10,6.6],[-7,6.8],[-7,11],
      [10,9.3],[16,9.8],[23,1],[23,-3],[20,-7.2],[15,-8.4],[4,-14.5]],
    replacesBuildings: ['NL.IMBAG.Pand.0365100000000170'],
    description: 'Laatgotische kruiskerk in De Rijp met vijfzijdig koor, twee aanbouwen en een westtoren met uurwerkkast en leien spits.',
    realWorld: {
      naveRidgeMetresAboveNap: 16.9, towerCorniceMetresAboveNap: 26.38,
      estimatedSpireMetresAboveNap: spireTopNap, referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0365100000000170',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/17081',
      'https://www.erfgoedalkmaar.nl/monumentenkaart/grote-kerk-de-rijp-2/',
      'https://www.laagholland.com/nl/locaties/3205806485/de-nederlands-hervormde-grote-kerk',
      'https://commons.wikimedia.org/wiki/Category:Grote_Kerk,_De_Rijp',
    ],
  },
});
