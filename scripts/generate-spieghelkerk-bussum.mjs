// Spieghelkerk van Theo Rueter, met het in 2017 aangebouwde Spieghelhuis.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'spieghelkerk-bussum';
const origin = [139068, 476385];
const angle = Math.atan2(0.405, 1);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.57;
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

// De twee hoge zadeldaken vormen een Grieks kruis. De westarm heeft een eindschild.
const eastWest = roofed(rect(-7.205, -8.75, 10.56, 0.02),
  [[-0.007, 1.306, 21.925], [0.008, -1.307, 10.414], [1.307, 0.015, 19.348]]);
const northSouth = roofed([[-2.385, -13.787], [6.205, -13.693], [6.205, 5.12], [-2.49, 5.12]],
  [[1.316, 0.006, 13.694], [-1.307, 0.004, 18.624]]);

// De drie binnenhoeken hebben geknikte tentdaken op lagere zijvolumes.
const southwest = roofed([[-7.19, -13.824], [-2.35, -13.776], [-2.33, -8.60],
  [-7.195, -8.58], [-7.18, -8.927]],
  [[1.275, -0.024, 18.570], [-1.392, 0.030, 5.803], [-0.008, 1.266, 26.853],
   [-0.005, -1.234, -1.696], [0, 3.91, 62.83], [0, -3.48, -22.10]]);
const southeast = roofed(rect(6.09, -13.695, 10.57, -8.58),
  [[1.250, 0.015, 1.921], [-1.374, 0.004, 24.883], [-0.001, 1.273, 26.922],
   [0.022, -1.128, -0.645], [0, 3.83, 61.72], [0, -3.42, -23.28]]);
const northwest = roofed(rect(-7.21, -0.18, -2.40, 5.14),
  [[1.294, 0.031, 16.886], [-1.004, 0.010, 4.936],
   [-0.002, 1.185, 7.186], [-0.001, -1.316, 13.803], [0, -3.36, 24.16]]);

const narthexFront = 13.07;
const narthex = roofed([[10.43, -13.66], [13.059, -13.62], [13.078, 0.288],
  [11.136, 0.37], [11.123, 1.63], [10.33, 1.63]], [[-0.968, -0.004, 17.692]]);
const northHall = roofed([[-2.99, 5.00], [6.33, 5.00], [6.31, 9.84],
  [5.89, 10.322], [-2.984, 10.339]],
  [[0.003, -1.305, 20.442], [0.007, 1.215, 1.303],
   [-1.252, 0.031, 15.236], [1.270, 0.001, 10.814]]);
const northEntry = roofed(rect(7.10, 4.91, 11.016, 10.313),
  [[1.159, 0, -1.556], [-1.201, 0.011, 19.272],
   [-0.007, -1.233, 19.069], [0.004, 2.380, -3.702]]);
const westEntry = roofed(rect(-6.692, 4.80, -3.79, 8.67),
  [[1.450, -0.041, 15.401], [-1.171, 0.005, 1.463]]);
const towerLink = roofed(rect(6.10, -0.15, 10.63, 5.13), [[0.003, -0.18, 10.32]]);
const northEntryLink = prism(rect(5.96, 4.92, 7.30, 9.87), base, nap(6.17));

// De gemetselde zaal en het lagere glazen tussenlid zijn deel van hetzelfde BAG-pand.
const annex = prism([[-17.243, -6.275], [-14.115, -6.275], [-15.326, -3.191],
  [-10.432, -1.776], [-10.471, 9.888], [-11.009, 10.172], [-17.234, 8.647]],
  base, nap(9.16));
const link = roofed([[-15.46, -6.275], [-9.952, -6.274], [-9.95, -2.695],
  [-9.319, -2.695], [-9.259, -8.948], [-7.10, -8.928], [-7.05, 0.34],
  [-6.65, 1.55], [-6.30, 3.65], [-6.06, 4.82], [-6.05, 8.65],
  [-6.692, 8.645], [-6.691, 11.229], [-11.019, 10.171], [-10.48, 9.89],
  [-10.46, -1.68], [-15.37, -3.14]], [[-0.010, -0.006, 6.227]]);
const skylight = roofed(rect(-9.24, -2.20, -8.27, 8.05), [[-0.010, -0.006, 6.46]], nap(6.0));

const details = [skylight];
const square = ([x, y], r) => rect(x - r, y - r, x + r, y + r);
const tower = [8.89, 2.65];
const towerFoot = rect(6.65, 0.36, 11.132, 4.94);
const belfry = square(tower, 1.53);
details.push(prism(towerFoot, base, nap(19.15)),
  taper(towerFoot, rect(6.56, 0.27, 11.22, 5.03), 18.95, 19.24),
  prism(belfry, nap(18.9), nap(23.95)));
for (const dx of [-1.62, 1.62]) {
  for (const dy of [-1.63, 1.63]) {
    details.push(prism(square([tower[0] + dx, tower[1] + dy], 0.56), nap(18.85), nap(21.28)));
  }
}

const spire = r => circle(tower, r, 12, Math.PI / 12);
details.push(
  prism(square(tower, 1.08), nap(23.82), nap(24.61)),
  taper(spire(0.88), spire(0.82), 24.51, 25.52),
  taper(spire(0.818), spire(0.65), 25.50, 26.61),
  taper(spire(0.648), spire(0.38), 26.59, 27.64),
  taper(spire(0.378), spire(0.17), 27.62, 28.25),
);

for (const [x, y] of [[-7.11, -13.72], [-2.46, -13.69], [6.24, -13.59], [10.48, -13.55],
  [10.48, -8.75], [-7.12, -8.73], [-7.08, 0.07]]) {
  details.push(prism(rect(x - 0.31, y - 0.25, x + 0.31, y + 0.25), base, nap(10.49)));
}
for (const x of [-0.70, 2.48, 5.30]) {
  details.push(prism(rect(x - 0.19, 9.99, x + 0.19, 10.43), base, nap(6.79)));
}

function recess([x, y], [nx, ny], width, foot, head, depth, crown = 0) {
  const r = width / 2;
  const outline = [[-r, foot], [r, foot]];
  if (crown === 0) {
    outline.push([r, head], [-r, head]);
  } else {
    for (let i = 0; i <= 8; i++) {
      const t = Math.PI * i / 8;
      outline.push([r * Math.cos(t), head - crown + crown * Math.sin(t)]);
    }
  }
  const rim = (distance, drop) => outline.map(([side, z]) => [
    x + nx * distance - ny * side, y + ny * distance + nx * side,
    nap(z - (z > foot ? drop : 0)),
  ]);
  return hull([...rim(0.68, -0.87), ...rim(-depth, 1.28 * depth)]);
}

const windows = [];
// Aan de straatzijde blijven de afzonderlijke bogen van de arcade herkenbaar.
for (const y of [-7.31, -6.02, -4.73, -3.44, -2.15, -0.86]) {
  windows.push(recess([narthexFront, y], [1, 0], 1.02, 3.72, 4.85, 0.38, 0.52));
}
for (const y of [-7.60, -6.79, -5.98, -3.02, -2.21, -1.40]) {
  windows.push(recess([10.56, y], [1, 0], 0.66, 7.71, 9.67, 0.35, 0.34));
}
windows.push(recess([narthexFront, -11.58], [1, 0], 0.78, 3.96, 4.81, 0.26),
  recess([11.016, 7.77], [1, 0], 2.17, 2.90, 5.85, 0.48, 1.01),
  recess([-5.25, 8.66], [0, 1], 1.30, 2.88, 5.63, 0.40, 0.62),
  recess([-5.25, 8.66], [0, 1], 0.50, 6.13, 6.73, 0.22, 0.28));

for (const [x, head] of [[-0.84, 11.05], [0.51, 12.57], [1.86, 13.98], [3.21, 12.52], [4.56, 11.00]]) {
  windows.push(recess([x, -13.73], [0, -1], 0.97, 8.61, head, 0.39, 0.50));
}
for (const x of [0.38, 1.86, 3.34]) {
  windows.push(recess([x, -13.74], [0, -1], 1.15, 4.35, 6.43, 0.36, 0.58));
}
for (const [x, head] of [[0.51, 12.58], [1.86, 13.95], [3.21, 12.57]]) {
  windows.push(recess([x, 5.12], [0, 1], 1.06, 9.86, head, 0.37, 0.55));
}
for (const xc of [-1.30, 1.45, 4.20]) {
  for (const d of [-0.37, 0.37]) {
    windows.push(recess([xc + d, 10.34], [0, 1], 0.66, 4.04, 6.57, 0.34, 0.36));
  }
}
for (const x of [8.12, 9.57]) {
  windows.push(recess([x, 10.313], [0, 1], 0.94, 3.48, 5.32, 0.37, 0.49));
}
for (const [x, y] of [[-5.67, -13.81], [-4.7, -13.80], [8.00, -13.67], [8.96, -13.66]]) {
  windows.push(recess([x, y], [0, -1], 0.52, 6.11, 7.23, 0.29));
}
for (const [y, head] of [[-6.02, 7.59], [-4.41, 10.50], [-2.79, 7.59]]) {
  windows.push(recess([-7.205, y], [-1, 0], 1.10, 5.24, head, 0.36, 0.57));
}
windows.push(recess([-17.235, 1.54], [-1, 0], 8.88, 6.92, 8.42, 0.27),
  recess([-13.63, -6.275], [0, -1], 2.72, 6.98, 8.31, 0.30),
  recess([-13.85, -6.275], [0, -1], 4.54, 3.46, 5.11, 0.28),
  recess([-11.53, 10.02], [0, 1], 2.38, 6.97, 8.31, 0.25));

for (const [face, normal, louver] of [
  [[11.132, 2.65], [1, 0], [10.42, 2.65]],
  [[6.65, 2.65], [-1, 0], [7.36, 2.65]],
  [[8.89, 4.94], [0, 1], [8.89, 4.18]],
  [[8.89, 0.36], [0, -1], [8.89, 1.12]],
]) {
  for (const offset of [-0.43, 0, 0.43]) {
    windows.push(recess([face[0] - normal[1] * offset, face[1] + normal[0] * offset],
      normal, 0.23, 3.06, 17.60, 0.29));
  }
  windows.push(recess(louver, normal, 0.72, 19.52, 21.15, 0.24));
  const inside = face.map((v, i) => v - normal[i] * 0.16);
  const outside = face.map((v, i) => v + normal[i] * 0.40);
  details.push(hull([
    [inside[0], inside[1], nap(16.32)],
    [outside[0], outside[1], nap(17.16)],
    [outside[0] - normal[1] * 0.49, outside[1] + normal[0] * 0.49, nap(17.67)],
    [outside[0] + normal[1] * 0.49, outside[1] - normal[0] * 0.49, nap(17.67)],
    [inside[0] - normal[1] * 0.68, inside[1] + normal[0] * 0.68, nap(17.70)],
    [inside[0] + normal[1] * 0.68, inside[1] - normal[0] * 0.68, nap(17.70)],
  ]));
}

const church = union([eastWest, northSouth, southwest, southeast, northwest,
  narthex, northHall, northEntry, westEntry, northEntryLink, towerLink, annex, link, ...details])
  .subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume, gevonden ' + church.decompose().length +
    ' delen en genus ' + church.genus());
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk-en-spieghelhuis', church]],
  catalog: {
    name: 'Spieghelkerk (Bussum)',
    origin, xAxis, groundOffsetMetres: -0.15,
    groundSamplePoints: [[14,-12],[14,-1],[12,7],[8,11],[2,11],[-4,11.8],[-11,11.8],
      [-12,-7],[-10,-9.6],[-8,-13.7],[-2,-14.5],[4,-14.5],[10,-14.5]],
    replacesBuildings: ['NL.IMBAG.Pand.0381100000114118'],
    description: 'Expressionistische kruiskerk uit 1924–1925 met gelede toren en het in 2017 aangebouwde Spieghelhuis.',
    realWorld: {
      crossRidgeMetresAboveNap: 16.2, spireMetresAboveNap: 28.25, referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0381100000114118',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/513251',
      'https://www.spieghelkerk.nl/geschiedenis/',
      'https://www.vocus.nl/projecten/42/uitbreiding-spieghelkerk-bussum/',
    ],
  },
});
