// De Wijcker Swaen aan Koningstraat 119 en de ingebouwde woning op nummer 117.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'wijcker-swaen-beverwijk';
const origin = [105430, 499781];
const angle = Math.atan2(0.665, 0.745);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 3.00;
const base = 0;
const nap = z => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 18);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, nap(low)), ...ring3(upper, nap(high))]);
}

// De twee hoge kappen vormen het T-profiel van de kerkzaal.
const frontBay = roofed([
  [0.739, 7.243], [1.604, 1.003], [0.96, -0.75], [8.77, -1.33],
  [8.564, 1.868], [7.841, 8.127],
], [[-1.2841, -0.1589, 22.244], [1.3192, 0.1659, 8.973],
  [0.1609, -1.2564, 19.966]]);
const lateralHall = roofed([
  [-0.50, -6.61], [0.207, -6.476], [0.195, -6.407], [11.959, -4.961],
  [11.192, 2.209], [8.54, 1.862], [4.1, 0.62], [-0.53, -0.50],
], [[-0.1885, 1.5894, 21.334], [0.1894, -1.5368, 10.161]]);

const crossingLink = roofed([
  [-1.189, 0.690], [-1.754, -0.446], [-0.931, -0.78], [1.822, -0.79],
  [1.606, 1.004],
], [[0.008, 0.0069, 11.094]]);
const roofUpstand = roofed([[-0.41, -0.49], [-0.12, -0.66], [1.68, -0.41], [0.32, 0.50]],
  [[0.018, 0, 12.767]], nap(10.73));
const sideWallLink = roofed([[8.44, 0.31], [11.346, 0.77], [11.192, 2.209], [8.56, 1.87]],
  [[0.011, -0.009, 10.982]]);

// De registratie groepeert nummer 117 en de kerk onder hetzelfde BAG-pand.
const house = roofed([
  [-7.52, 7.844], [-7.057, -2.235], [-6.84, -2.204], [-6.84, -2.45],
  [-3.996, -1.484], [-1.32, -0.53], [-1.189, 0.690], [-3.618, 10.040],
], [[-1.1124, -0.2143, 6.7751], [1.115, 0.107, 16.155]]);
const rearHouse = roofed([
  [-7.095, -2.382], [-6.594, -7.742], [-0.47, -6.60],
  [-0.14, -4.55], [-0.79, -0.755], [-3.996, -1.484],
], [[0.942, 0.142, 12.093], [0.01, 0.008, 11.14]]);
const lowHouseService = roofed([
  [-11.096, -2.867], [-8.354, -7.908], [-6.597, -7.638], [-6.43, -2.292],
], [[0.364, -0.011, 10.004]]);
const internalJunction = roofed([[-4.22, -1.73], [-0.48, -2.54], [0.02, -0.59],
  [-1.22, -0.52], [-4.22, -1.20]], [[0.10, 0.02, 11.32]]);
const rearHouseLink = roofed([
  [-6.598, -7.744], [-2.820, -7.040], [0.207, -6.476], [-0.24, -4.48],
  [-4.91, -3.76], [-6.842, -2.286],
], [[-0.0149, 0.0217, 6.292]]);

const frontFace = [4.290, 7.685];
const frontNormal = [-0.12355, 0.99231];
const faceXY = ([x, y], [nx, ny], along, out) => [x + ny * along + nx * out, y - nx * along + ny * out];
const strips = (p, n, half, inside, outside) => [
  faceXY(p, n, -half, inside), faceXY(p, n, half, inside),
  faceXY(p, n, half, outside), faceXY(p, n, -half, outside),
];

// Gemetselde voorgevel met doorlopende lijst en stenen deurlijst.
const corniceBase = strips(frontFace, frontNormal, 3.41, -0.47, -0.075);
const corniceOuter = strips(frontFace, frontNormal, 3.57, -0.50, 0.27);
const crown = union([
  taper(corniceBase, corniceOuter, 10.48, 10.86),
  taper(corniceOuter, corniceOuter, 10.86, 11.07),
]);

const doorcaseFace = faceXY(frontFace, frontNormal, 0.10, 0);
const lowerDoorcase = strips(doorcaseFace, frontNormal, 1.00, -0.28, 0.23);
const upperDoorcase = strips(doorcaseFace, frontNormal, 1.16, -0.28, 0.34);
const doorcase = union([
  taper(lowerDoorcase, lowerDoorcase, groundNap, 6.15),
  taper(lowerDoorcase, upperDoorcase, 6.15, 6.42),
  taper(upperDoorcase, upperDoorcase, 6.42, 6.58),
  taper(upperDoorcase, strips(doorcaseFace, frontNormal, 0.60, -0.18, 0.09), 6.58, 6.87),
]);

const swanBase = rect(4.09, 3.39, 5.02, 4.77);
const swanBody = rect(4.12, 3.56, 4.99, 4.55);
const swanNeck = rect(4.27, 4.02, 4.86, 4.43);
// De houten zwaan blijft een compacte, dakvaste silhouetvorm op 1:1000.
const swan = union([
  taper(swanBase, swanBody, 14.38, 15.92),
  taper(swanBody, swanNeck, 15.87, 16.13),
  taper(swanNeck, rect(4.35, 3.98, 4.79, 4.32), 16.10, 16.31),
]);

function roundedArch(width, foot, head, rise = width / 2) {
  const half = width / 2;
  const shoulder = head - rise;
  return [
    [-half, foot], [half, foot], [half, shoulder],
    [0.866 * half, shoulder + 0.5 * rise], [0.5 * half, shoulder + 0.866 * rise], [0, head],
    [-0.5 * half, shoulder + 0.866 * rise], [-0.866 * half, shoulder + 0.5 * rise], [-half, shoulder],
  ];
}

function niche(point, normal, width, foot, head, depth, rise) {
  const profile = roundedArch(width, foot, head, rise);
  const rim = (distance, drop) => profile.map(([along, z], i) => [
    ...faceXY(point, normal, along, distance), nap(z - (i < 2 ? 0 : drop)),
  ]);
  return hull([...rim(0.38, -0.36), ...rim(-depth, 1.20 * depth)]);
}

const windows = [
  niche(faceXY(doorcaseFace, frontNormal, 0.00, 0.23), frontNormal, 1.36, 3.05, 6.15, 0.59, 0.18),
  niche(faceXY(frontFace, frontNormal, 0.10, 0.00), frontNormal, 1.50, 6.89, 10.12, 0.42, 0.73),
  niche(faceXY(frontFace, frontNormal, -2.44, 0.00), frontNormal, 0.85, 3.10, 6.24, 0.29, 0.40),
  niche([1.13, 4.40], [-0.991, -0.136], 1.20, 6.06, 9.84, 0.37, 0.62),
  ...[3.85, 8.15].map(x => niche([x, -6.431 + 0.123 * (x - 0.20)], [0.122, -0.992],
    1.49, 5.54, 9.30, 0.36, 0.73)),
  ...[-1.95, 0.12].map(y => niche([11.959 - 0.107 * (y + 4.961), y], [0.994, 0.106],
    1.29, 5.78, 9.38, 0.36, 0.62)),
];

const houseFront = [-5.569, 8.942];
const houseNormal = [-0.490, 0.872];
windows.push(
  niche(houseFront, houseNormal, 1.38, 6.12, 8.44, 0.34, 0.13),
  niche(faceXY(houseFront, houseNormal, -0.99, 0), houseNormal, 1.35, 3.64, 5.94, 0.36, 0.16),
  niche(faceXY(houseFront, houseNormal, 1.24, 0), houseNormal, 0.99, 3.01, 6.05, 0.32, 0.12),
  niche([-7.42, 5.77], [-0.9989, -0.046], 1.33, 3.70, 5.92, 0.34, 0.18),
);

const church = union([frontBay, lateralHall, crossingLink, roofUpstand, sideWallLink, house,
  rearHouse, lowHouseService, rearHouseLink, internalJunction, crown, doorcase, swan]).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk-en-woning', church]],
  catalog: {
    name: 'Wijcker Swaen (Beverwijk)',
    origin, xAxis, groundOffsetMetres: -0.04,
    groundSamplePoints: [[-9, 8], [-8, 9], [-7, 10], [-4, 11], [-3, 10], [-3, 8],
      [-2, 6], [-1, 4], [4, 9], [7, 9], [9, 8], [9, 5], [12, 4], [13, -4],
      [11, -6], [5, -7], [3, -7], [0, -8], [-10, -8], [-11, -5], [-12, -2], [-8, 3], [-8, 6]],
    replacesBuildings: ['NL.IMBAG.Pand.0375100000013312'],
    description: 'T-vormig Luthers kerkgebouw De Wijcker Swaen uit 1774, met schilddak, houten zwaan en de aangebouwde woning Koningstraat 117.',
    realWorld: {
      highestRidgeMetresAboveNap: 15.69, estimatedSwanMetresAboveNap: 16.31,
      referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0375100000013312',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/9452',
      'https://www.oudehollandsekerken.nl/kerken_beverwijk.html',
      'https://dewijckerswaen.nl/',
      'https://commons.wikimedia.org/wiki/File:Beverwijk_lutherse_kerk2.JPG',
      'https://catalogus.boekman.nl/pub/P14-0552.pdf#page=62',
    ],
  },
});
