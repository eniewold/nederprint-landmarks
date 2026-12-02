// Sint-Jan de Evangelist, Breezand. Kerk en pastorie zijn één BAG-pand.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'st-jan-breezand';
const origin = [116016, 545224];
const angle = Math.atan2(0.258, 1);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.26;
const base = 0;
const nap = z => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 41);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, nap(low)), ...ring3(upper, nap(high))]);
}

// Vier elkaar kruisende dakvlakken, twee lagere ingangsvolumes en een koorkap.
const nave = roofed(rect(-18.21, -9.333, 16.77, 6.222),
  [[-0.002, 1.106, 17.351], [-0.001, -1.102, 13.763]]);
const crossing = roofed([[-3.879, -14.039], [5.70, -14.106], [11.407, -14.106],
  [11.575, 10.780], [-3.870, 10.886]],
  [[1.112, 0.002, 11.150], [-1.111, -0.003, 19.942]]);
const choir = roofed([[16.42, -7.839], [16.726, -5.747], [18.215, -5.747],
  [20.580, -3.423], [20.579, -0.054], [18.189, 2.380], [16.665, 2.380],
  [16.665, 6.175], [15.98, 6.175]],
  [[0, 1.103, 15.494], [0, -1.092, 11.908], [-1.454, 0, 38.291],
  [-0.855, -0.699, 26.82], [-0.974, 0.561, 30.85]]);
const northVestibule = roofed(rect(-21.690, 0.96, -17.93, 6.223), [[0.00355, -1.1297, 12.0109]]);
const southVestibule = roofed(rect(-21.685, -9.333, -17.94, -4.13), [[-0.00097, 1.136, 15.7497]]);
const northSideChapel = roofed(rect(-13.502, 5.92, -8.233, 7.651), [[0, -1.102, 12.46]]);
const southSideChapel = roofed(rect(-13.543, -10.767, -8.171, -9.08), [[0.00334, 1.1169, 14.6349]]);
const northTranseptPorch = roofed(rect(1.981, 10.66, 5.527, 13.081),
  [[1.108, -0.0354, 1.6144], [-1.0825, -0.0412, 10.3061]]);
const southTranseptPorch = roofed(rect(2.088, -16.343, 5.699, -13.91),
  [[1.112, 0.0373, 1.6753], [-1.1164, 0.0529, 10.8473]]);

const towerX = -20.43;
const towerY = -1.40;
const west = -23.525;
const east = -17.95;
const south = -4.396;
const north = 1.262;
const towerFoot = rect(west, south, east, north);
const belfry = prism(towerFoot, base, nap(22.54));
const spireRing = r => circle([towerX, towerY], r, 8, Math.PI / 8);
const spire = union([
  taper(spireRing(2.30), spireRing(2.18), 22.35, 23.00),
  taper(spireRing(2.18), spireRing(0.28), 23.00, 38.18),
  taper(spireRing(0.28), spireRing(0.18), 38.18, 39.30),
]);
const towerCorners = [[west + 0.39, south + 0.39], [east - 0.39, south + 0.39],
  [east - 0.39, north - 0.39], [west + 0.39, north - 0.39]].map(([x, y]) =>
  prism(rect(x - 0.382, y - 0.382, x + 0.382, y + 0.382), nap(21.86), nap(23.13)));
const jambs = [
  prism(rect(-23.69, -3.85, -23.26, -3.27), base, nap(9.30)),
  prism(rect(-23.69, 0.06, -23.26, 0.65), base, nap(9.30)),
];
const portalHood = union([
  taper(rect(-23.49, -3.09, -23.23, -0.07), rect(-24.06, -3.09, -23.23, -0.07), 3.05, 3.66),
  prism(rect(-24.06, -3.09, -23.23, -0.07), nap(3.66), nap(3.84)),
]);
const steps = taper(rect(-24.57, -3.05, -23.30, 0.07),
  rect(-23.66, -2.95, -23.29, -0.03), groundNap, 0.90);

function pier(x, y, side, top) {
  const shape = extension => {
    const [y0, y1] = [y - 0.22 * side, y + extension * side].sort((a, b) => a - b);
    return rect(x - 0.33, y0, x + 0.33, y1);
  };
  return union([
    taper(shape(0.48), shape(0.48), groundNap, top - 1.15),
    taper(shape(0.48), shape(0.16), top - 1.15, top),
  ]);
}
const supports = [-17.19, -13.44, -8.21, -4.25].flatMap(x => [
  pier(x, 6.22, 1, 6.57), pier(x, -9.333, -1, 6.58),
]);

// Pastorie met schuine nok, eigen dwarskap en twee verbindende bouwdelen.
const sacristyConnector = roofed([[11.23, -8.99], [16.727, -7.840], [18.740, -7.841],
  [18.743, -21.829], [14.10, -23.448], [11.407, -20.706]],
  [[1.1038, 0.0112, -7.6364], [-1.1108, -0.0002, 25.6096]]);
const passage = roofed([[11.407, -20.696], [15.17, -19.86], [18.743, -21.829],
  [9.353, -31.047], [8.98, -30.62], [7.859, -29.568], [8.30, -29.11], [14.098, -23.448]],
  [[0.21345, -0.27534, -5.42163], [-0.73825, 0.7426, 33.59935]]);
const passageJoin = roofed(rect(8.10, -31.16, 9.45, -29.71), [[0.04, -0.02, 3.40]]);
const presbyteryRoof = [[0.78184, 0.7674, 32.9851], [-0.77954, -0.76495, -9.1930]];
const presbytery = roofed([[-0.531, -29.695], [1.888, -29.694], [2.574, -30.392],
  [5.676, -27.343], [9.354, -31.047], [9.766, -31.469], [10.024, -31.215],
  [12.839, -34.083], [16.197, -38.101], [10.141, -44.045], [-0.402, -33.306],
  [0.115, -32.799], [-0.530, -32.141]], presbyteryRoof);
const houseCross = roofed([[13.12, -34.34], [12.839, -34.083], [15.731, -31.246],
  [19.729, -35.319], [16.538, -38.451], [16.197, -38.101], [15.38, -37.30]],
  [[0.7621, -0.7800, -31.2348], [-0.6686, 0.5563, 37.8045]]);
const roofGable = roofed([[8.36, -31.894], [8.48, -35.77], [11.58, -32.58], [9.37, -31.13]],
  [[0.78, 0.7674, 32.988], [-0.749, 0.7535, 44.73], [-0.7795, -0.765, -5.31]]);
const houseFrontBay = roofed(rect(-0.54, -32.12, 1.88, -29.68),
  [[0.517, 0.0518, 5.4577], [-0.1197, -0.5479, -12.5274]]);

function niche([x, y], [nx, ny], width, foot, head, depth, crown = 0.8) {
  const half = width / 2;
  const outline = [[-half, foot], [half, foot], [half, head - crown],
    [half * 0.64, head - crown * 0.40], [0, head],
    [-half * 0.64, head - crown * 0.40], [-half, head - crown]];
  const rim = (distance, drop) => outline.map(([side, z]) => [
    x - ny * side + nx * distance, y + nx * side + ny * distance,
    nap(z - (z > foot ? drop : 0)),
  ]);
  return hull([...rim(0.36, -0.38), ...rim(-depth, 1.19 * depth)]);
}

const windows = [
  niche([-23.77, -1.58], [-1, 0], 2.12, 0.83, 4.33, 0.79, 1.51),
  ...[-2.63, -0.60].map(y => niche([west, y], [-1, 0], 1.20, 6.95, 13.05, 0.47, 1.12)),
  niche([-20.35, -9.333], [0, -1], 1.19, 0.55, 2.95, 0.45, 0.24),
  niche([-20.35, 6.222], [0, 1], 1.19, 0.55, 2.95, 0.43, 0.24),
  niche([3.95, 13.08], [0, 1], 1.39, 0.52, 3.30, 0.41, 0.34),
  niche([3.95, -16.343], [0, -1], 1.39, 0.52, 3.30, 0.41, 0.34),
];

for (const [y, side] of [[6.222, 1], [-9.333, -1]]) {
  for (const x of [-15.30, -10.78, -6.43]) {
    const bottom = x === -10.78 ? 4.65 : 2.51;
    for (const [delta, width, top] of [[-1.10, 0.66, 5.40], [0, 0.78, 6.15], [1.10, 0.66, 5.40]]) {
      windows.push(niche([x + delta, y], [0, side], width, bottom, top, 0.36, 0.75));
    }
  }
}

for (const [y, side] of [[10.84, 1], [-14.04, -1]]) {
  for (const [x, head] of [[-0.88, 8.86], [0.34, 10.29], [1.58, 11.55], [2.80, 12.73],
    [4.03, 14.05], [5.26, 12.72], [6.48, 11.54], [7.71, 10.25], [8.94, 8.76]]) {
    windows.push(niche([x, y], [0, side], 0.77, x > 2.45 && x < 5.60 ? 6.10 : 2.46, head, 0.38, 0.96));
  }
}

for (const [p, normal] of [[[west, -1.57], [-1, 0]], [[east, -1.57], [1, 0]],
  [[towerX, south], [0, -1]], [[towerX, north], [0, 1]]]) {
  const [nx, ny] = normal;
  for (const offset of [-1.00, 1.00]) {
    windows.push(niche([p[0] - ny * offset, p[1] + nx * offset], normal, 1.52, 15.46, 18.59, 0.52, 1.28));
  }
  const rings = [0.30, -0.27].flatMap((d, index) =>
    circle([0, 20.48], index ? 1.00 : 1.06, 14, Math.PI / 14).map(([v, z]) =>
      [p[0] + nx * d - ny * v, p[1] + ny * d + nx * v, nap(z + (index ? -0.42 : 0.24))]));
  windows.push(hull(rings));
}

for (const y of [-2.57, -0.40, 4.90]) {
  const face = y > 2.38 ? 16.665 : 20.579;
  windows.push(niche([face, y], [1, 0], 0.89, 4.23, 8.28, 0.34, 0.76));
}
const houseFace = [-0.403, -33.306];
const houseTangent = [0.7005, -0.7136];
const houseNormal = [-0.7136, -0.7005];
for (const offset of [2.82, 6.17, 9.55, 12.66]) {
  const p = houseFace.map((coordinate, i) => coordinate + houseTangent[i] * offset);
  windows.push(niche(p, houseNormal, 1.21, 1.35, 3.41, 0.30, 0.22));
  windows.push(niche(p, houseNormal, 1.12, 4.56, 6.57, 0.28, 0.18));
}

const dormers = [3.13, 6.56, 9.99].map(along => {
  const inland = houseNormal.map(v => -v);
  const footprint = [[-0.64, 2.45], [0.64, 2.45], [0.64, 3.68], [-0.64, 3.68]].map(([u, v]) =>
    houseFace.map((coordinate, i) => coordinate + houseTangent[i] * (along + u) + inland[i] * v));
  const centre = houseFace.map((coordinate, i) => coordinate + houseTangent[i] * along);
  const gable = [-0.85, 0.85].map(pitch => {
    const [a, b] = houseTangent.map((v, i) => pitch * v + 0.49 * inland[i]);
    return [a, b, 10.02 - a * centre[0] - b * centre[1]];
  });
  return roofed(footprint, gable, nap(8.72));
});

const church = union([nave, crossing, choir, northVestibule, southVestibule, northSideChapel,
  southSideChapel, northTranseptPorch, southTranseptPorch, belfry, spire, ...towerCorners,
  ...jambs, steps, ...supports, sacristyConnector, passage, passageJoin, presbytery, houseCross, roofGable,
  houseFrontBay, ...dormers, portalHood]).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk-en-pastorie', church]],
  catalog: {
    name: 'St. Jan (Breezand)',
    origin, xAxis, groundOffsetMetres: -0.03,
    groundSamplePoints: [[-26, -1], [-24, 5], [-24, -8], [-18, 8], [-10, 9], [-5, -16],
      [-5, 12], [0, -18], [0, 14], [7, 15], [13, 8], [21, 0], [22, -3], [21, -9],
      [21, -20], [19, -28], [21, -34], [16, -42], [11, -46], [2, -39], [-2, -36],
      [-2, -29], [-2, -25], [4, -22], [10, -17]],
    replacesBuildings: ['NL.IMBAG.Pand.0366100000009466'],
    description: 'Sint-Jan de Evangelistkerk uit 1931 met kruisende zadeldaken, gemetselde westspits en de aangebouwde pastorie.',
    realWorld: {
      naveRidgeMetresAboveNap: 15.61, towerCrownMetresAboveNap: 22.54,
      estimatedSpireMetresAboveNap: 39.30, referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0366100000009466',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.hollandskroon.nl/wp-content/uploads/2023/07/Kerkenvisie-Hollands-Kroon_maart-2022.pdf#page=66',
      'https://commons.wikimedia.org/wiki/File:Sint_Johannes_Evangelistkerk_-_Breezand_-_20396593_-_RCE.jpg',
      'https://visitkopvanholland.nl/locaties/sint-jan-kerk/',
    ],
  },
});
