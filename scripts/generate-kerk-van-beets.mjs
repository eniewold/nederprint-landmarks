// Kerk van Beets, Beets 51. Noordelijke kapvlakken uit AHN6; zuidgoten uit foto en BAG.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'kerk-van-beets';
const origin = [127326, 511348];
const angle = Math.atan2(-0.039, 1);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -0.30;
const base = 0;
const nap = z => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 24);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, nap(low)), ...ring3(upper, nap(high))]);
}

// Het bredere schip volgt zijn eigen licht scheve nok tot aan de kruising.
const naveRoof = [[0.033, 0.919, 11.55], [-0.047, -1.152, 15.43]];
const nave = roofed([
  [-18.50, -5.39], [-16.74, -5.37], [-16.74, -5.69], [-4.90, -5.69],
  [-4.89, -5.33], [-1.03, -5.23], [2.41, -4.92], [2.62, 5.67],
  [-1.66, 7.32], [-16.75, 7.32], [-16.75, 6.62], [-18.68, 6.59],
], naveRoof);

// Beide korte dwarsarmen met zelfstandige geveltoppen en kruisende dakvlakken.
const northPitch = [[1.78, 0.003, 9.18], [-1.506, -0.069, 16.50]];
const southPitch = [[1.79, -0.057, 8.90], [-1.515, -0.040, 16.78]];
const northArm = roofed(rect(-1.69, -1.10, 5.19, 8.10), northPitch);
const southArm = roofed(rect(-1.09, -7.22, 5.47, 2.66), southPitch);
const northGable = roofed(rect(-1.70, 7.82, 5.19, 8.13),
  [[1.76, 0, 9.68], [-1.46, 0, 16.64]]);
const southGable = roofed(rect(-1.09, -7.26, 5.48, -6.94),
  [[1.77, 0, 9.67], [-1.51, 0, 17.50]]);
const gableHeads = [
  prism(rect(1.81, 7.83, 2.29, 8.13), nap(12.54), nap(13.71)),
  prism(rect(2.18, -7.26, 2.69, -6.95), nap(13.04), nap(14.20)),
];

// Driezijdig koor met afzonderlijke schilden op de hoeken.
const choir = roofed([
  [3.66, -4.03], [14.37, -4.03], [18.03, -1.215], [18.03, 2.935],
  [17.40, 3.75], [14.12, 5.336], [3.66, 5.335],
], [
  [-0.016, 0.929, 11.12], [0.022, -1.460, 16.15],
  [-1.454, 0, 33.85], [-0.718, -1.165, 25.90], [-0.737, 1.09, 21.02],
]);

const porch = roofed([
  [-4.897, -7.291], [-2.57, -7.291], [-2.57, -5.21], [-1.08, -5.21],
  [-1.08, -4.92], [-4.897, -5.18],
], [[-0.007, 0.028, 3.18]]);

const towerX = -12.32;
const towerY = 2.60;
const towerFoot = rect(-14.35, 0.79, -10.32, 4.49);
const upperTower = rect(-14.25, 0.91, -10.39, 4.43);
const eaves = rect(-14.42, 0.73, -10.23, 4.59);
const octagonal = radius => circle([towerX, towerY], radius, 8, Math.PI / 8);
const flaredSpire = union([
  taper(towerFoot, upperTower, 7.70, 14.85),
  taper(upperTower, eaves, 14.63, 15.05),
  taper(eaves, octagonal(1.39), 15.05, 16.83),
  taper(octagonal(1.39), octagonal(0.30), 16.83, 21.31),
  taper(octagonal(0.30), octagonal(0.20), 21.31, 22.15),
]);
const squaredRoofChimney = union([
  prism(rect(6.11, 1.66, 7.02, 2.57), nap(11.10), nap(13.73)),
  taper(rect(6.11, 1.66, 7.02, 2.57), rect(6.02, 1.57, 7.11, 2.66), 13.72, 13.91),
  prism(rect(6.02, 1.57, 7.11, 2.66), nap(13.91), nap(14.16)),
]);

function pier([x, y], [nx, ny], width, out, high) {
  const shape = (depth) => [[-0.26, -width / 2], [depth, -width / 2],
    [depth, width / 2], [-0.26, width / 2]].map(([u, v]) => [x + nx * u - ny * v, y + ny * u + nx * v]);
  return union([
    taper(shape(out), shape(out), groundNap, high - 1.25),
    taper(shape(out), shape(out * 0.26), high - 1.25, high),
  ]);
}

const buttresses = [
  ...[-16.12, -12.85, -8.48, -4.69].map(x => pier([x, 7.32], [0, 1], 0.55, 0.36, 6.61)),
  ...[-15.72, -11.64, -7.54].map(x => pier([x, -5.69], [0, -1], 0.55, 0.33, 5.74)),
  ...[7.93, 10.77, 13.61].flatMap(x => [
    pier([x, 5.335], [0, 1], 0.52, 0.39, 7.34),
    pier([x, -4.03], [0, -1], 0.53, 0.39, 7.43),
  ]),
  pier([16.81, 4.03], [0.43, 0.90], 0.57, 0.47, 7.72),
  pier([16.28, -2.57], [0.62, -0.78], 0.55, 0.43, 7.32),
  pier([-18.62, 5.20], [-1, 0], 0.83, 0.38, 6.93),
];

function niche([x, y], [nx, ny], width, foot, head, depth, crown = 0.73) {
  const half = width / 2;
  const outline = [[-half, foot], [half, foot], [half, head - crown],
    [half * 0.68, head - 0.34 * crown], [0, head],
    [-half * 0.68, head - 0.34 * crown], [-half, head - crown]];
  const rim = (distance, drop) => outline.map(([side, z]) => [
    x - ny * side + nx * distance, y + nx * side + ny * distance,
    nap(z - (z > foot ? drop : 0)),
  ]);
  return hull([...rim(0.29, -0.37), ...rim(-depth, 1.18 * depth)]);
}

const windows = [
  ...[-14.45, -10.70, -6.48].map(x => niche([x, 7.32], [0, 1], 1.61, 2.28, 6.66, 0.37, 0.91)),
  ...[-13.73, -9.74, -6.02].map(x => niche([x, -5.69], [0, -1], 1.55, 1.31, 5.22, 0.36, 0.81)),
  ...[[6.70, 1], [9.35, 1], [12.15, 1], [6.71, -1], [9.33, -1], [12.18, -1]].flatMap(([x, side]) => {
    const y = side === 1 ? 5.336 : -4.03;
    return [
      niche([x, y], [0, side], 1.35, 3.23, 6.73, 0.25, 0.87),
      niche([x, y], [0, side], 1.00, 0.88, 2.76, 0.28, 0.21),
    ];
  }),
  niche([17.983, 0.68], [1, 0], 1.28, 0.93, 2.73, 0.32, 0.30),
  niche([18.033, 0.68], [1, 0], 1.29, 3.38, 6.51, 0.37, 1.19),
  niche([-18.60, 1.24], [-1, 0], 1.54, 0.05, 3.11, 0.46, 0.78),
  niche([-18.60, 1.24], [-1, 0], 0.91, 4.79, 6.63, 0.28),
  niche([-3.73, -7.291], [0, -1], 1.35, -0.27, 2.53, 0.36, 0.19),
];

// Twee gekoppelde spitsboogvelden per transeptvenster houden de middenstijl leesbaar.
for (const [x, y, side] of [[1.92, 8.13, 1], [2.26, -7.26, -1]]) {
  for (const dx of [-0.67, 0.67]) {
    windows.push(niche([x + dx, y], [0, side], 1.16, 2.54, 10.43, 0.39, 1.40));
  }
}

for (const [y, side] of [[0.87, -1], [4.45, 1]]) {
  for (const x of [-12.95, -11.67]) {
    windows.push(niche([x, y], [0, side], 0.96, 13.04, 14.55, 0.48, 0.44));
  }
}
for (const [x, side] of [[-14.29, -1], [-10.36, 1]]) {
  for (const y of [2.10, 3.21]) {
    windows.push(niche([x, y], [side, 0], 0.83, 13.13, 14.59, 0.42, 0.46));
  }
}
windows.push(niche([towerX, 0.85], [0, -1], 1.36, 11.72, 12.94, 0.28, 0.20));

const church = union([nave, choir, northArm, southArm, northGable, southGable,
  ...gableHeads, porch, flaredSpire, squaredRoofChimney, ...buttresses]).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Kerk van Beets (Beets)',
    origin, xAxis, groundOffsetMetres: -0.12,
    groundSamplePoints: [[-14, -7], [-11, -7], [-6, -7], [-5, 9], [-14, 9],
      [-2, -8], [3, -8], [6, -6], [10, -6], [14, -6], [19, -2], [19, 1], [18, 4], [6, 9]],
    replacesBuildings: ['NL.IMBAG.Pand.0478100000004054'],
    description: 'Laatgotische kruiskerk aan Beets 51 met ondiep transept, driezijdig gesloten koor en westelijke houten dakruiter.',
    realWorld: {
      naveRidgeMetresAboveNap: 13.22, choirRidgeMetresAboveNap: 13.15,
      estimatedSpireMetresAboveNap: 22.15, referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0478100000004054',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/40325',
      'https://www.monumenten.nl/monument/40326',
      'https://kerkbeets.nl/over-de-kerk-van-beets/',
      'https://commons.wikimedia.org/wiki/File:Beets_51,_Beets_(Noord-Holland).JPG',
      'https://commons.wikimedia.org/wiki/File:Toren_hervormde_kerk,_Beets.JPG',
    ],
  },
});
