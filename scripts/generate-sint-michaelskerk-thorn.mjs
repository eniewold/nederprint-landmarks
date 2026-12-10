import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const z = (nap) => nap - groundHeight;

function loft(lower, upper, low, high) {
  return hull([...ring3(lower, low), ...ring3(upper, high)]);
}

function roofed(plan, eaves, crown, ridge) {
  const roof = loft(plan, crown, eaves, ridge).intersect(prism(plan, base, ridge + 0.1));
  return union([prism(plan, base, eaves + 0.02), roof]);
}

function niche([x, y], direction, width, lo, hi, depth = 0.48) {
  const half = width / 2;
  const section = [[-half, lo], [half, lo], [half, hi - 1.24 * half],
    [0, hi], [-half, hi - 1.24 * half]];
  return prism(section, -depth, 0.62)
    .rotate([90, 0, direction]).translate([x, y, 0]);
}

function octagon(x, y, rx, ry, cut) {
  return [
    [x - rx + cut, y - ry], [x + rx - cut, y - ry],
    [x + rx, y - ry + cut], [x + rx, y + ry - cut],
    [x + rx - cut, y + ry], [x - rx + cut, y + ry],
    [x - rx, y + ry - cut], [x - rx, y - ry + cut],
  ];
}

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 29.398;
const topNap = 88.62;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [45.946, 24.648], [45.376, 22.973], [44.157, 22.967], [44.205, 26.699],
  [45.978, 26.689], [45.977, 27.554], [44.189, 27.542], [44.227, 31.436],
  [45.053, 31.43], [45.063, 32.296], [44.186, 32.303], [44.181, 33.189],
  [43.328, 33.179], [43.345, 32.287], [40.267, 32.257], [40.267, 33.661],
  [39.391, 33.658], [39.401, 32.256], [31.86, 32.155], [31.81, 33.55],
  [30.96, 33.523], [30.974, 33.233], [26.842, 33.255], [26.845, 34.466],
  [25.912, 34.442], [25.959, 33.233], [22.324, 33.236], [22.299, 34.391],
  [21.327, 34.37], [21.341, 33.213], [17.624, 33.173], [17.677, 34.354],
  [16.726, 34.377], [16.746, 33.192], [13.035, 33.172], [13.032, 34.374],
  [12.117, 34.374], [12.119, 33.172], [8.395, 33.172], [8.414, 34.306],
  [7.509, 34.307], [7.499, 33.176], [4.064, 33.2], [4.042, 34.346],
  [3.29, 34.335], [2.367, 33.185], [2.328, 27.666], [1.489, 27.696],
  [1.458, 26.836], [1.25, 26.806], [0.853, 26.695], [0.483, 26.517],
  [0.147, 26.277], [-0.14, 25.982], [-0.373, 25.641], [-0.542, 25.265],
  [-0.644, 24.867], [-0.675, 24.455], [-0.633, 24.046], [-0.523, 23.648],
  [-0.371, 23.326], [-2.457, 23.371], [-2.57, 13.62], [-0.557, 13.623],
  [-0.755, 13.197], [-0.858, 12.794], [-0.89, 12.379], [-0.849, 11.964],
  [-0.736, 11.563], [-0.555, 11.188], [-0.312, 10.85], [-0.015, 10.559],
  [0.328, 10.324], [0.708, 10.153], [1.112, 10.05], [1.526, 10.02],
  [1.939, 10.06], [2.34, 10.173], [2.716, 10.353], [3.053, 10.596],
  [3.344, 10.893], [3.578, 11.237], [3.751, 11.617], [3.854, 12.02],
  [3.886, 12.435], [3.843, 12.849], [3.732, 13.251], [3.587, 13.561],
  [6.768, 13.479], [6.801, 7.959], [7.915, 7.987], [7.844, 9.336],
  [11.783, 9.388], [11.761, 7.888], [12.618, 7.877], [12.665, 9.401],
  [16.381, 9.451], [16.305, 6.406], [15.578, 6.431], [15.556, 5.572],
  [16.272, 5.555], [16.275, 5.056], [17.142, 5.046], [17.148, 5.761],
  [21.125, 5.778], [21.108, 5.062], [21.966, 5.041], [21.996, 5.748],
  [25.796, 5.773], [25.802, 5.042], [26.718, 5.041], [26.695, 5.76],
  [27.43, 5.746], [27.422, 6.651], [26.701, 6.644], [26.716, 9.53],
  [30.794, 9.596], [30.765, 7.974], [31.602, 7.958], [31.638, 9.491],
  [39.053, 9.456], [39.053, 7.573], [39.948, 7.568], [39.94, 9.451],
  [41.753, 9.446], [41.757, 10.333], [39.958, 10.328], [39.949, 14.418],
  [42.929, 14.43], [42.866, 12.77], [43.776, 12.739], [43.84, 14.4],
  [45.115, 14.435], [45.507, 12.74], [46.375, 12.933], [45.983, 14.64],
  [47.305, 15.186], [48.586, 13.89], [49.219, 14.529], [47.968, 15.767],
  [48.816, 16.936], [50.509, 16.482], [50.743, 17.35], [49.049, 17.804],
  [49.16, 19.259], [50.869, 19.644], [50.674, 20.513], [48.964, 20.138],
  [48.208, 21.401], [49.544, 22.518], [48.975, 23.214], [47.629, 22.095],
  [46.28, 22.715], [46.818, 24.343],
];

const nave = roofed(rect(6.3, 13.79, 37.44, 23.41), z(45.47), rect(6.64, 18.57, 37.29, 18.66), z(53.08));
const southAisle = roofed(rect(5.83, 9.34, 30.99, 14.81), z(38.91), rect(6.28, 14.19, 30.83, 14.29), z(45.91));
const northAisle = prism(rect(2.28, 22.83, 30.9, 33.53), base, z(39.98));
const northChapelRoofs = [4.1, 8.99, 13.7, 18.3, 22.98, 26.98].map(x =>
  roofed(rect(x - 2.45, 22.93, x + 2.45, 33.41), z(40.07), rect(x - .045, 23.18, x + .045, 33.16), z(43.27))
);
const southChapels = [17.41, 21.51, 25.71].map(x =>
  roofed(rect(x - 2.4, 5, x + 2.47, 13.31), z(38.76), rect(x - .04, 5.85, x + .04, 12.99), z(42.47))
);
const transept = roofed(rect(30.36, 7.87, 40.64, 32.39), z(45.37), rect(35.43, 8.03, 35.53, 32.22), z(52.86));
const choirPlan = [[35.19, 12.63], [45.99, 14.33], [48.06, 15.58], [49.31, 17.8], [49.28, 19.98], [47.89, 22.09], [46.0, 23.47], [35.22, 23.58]];
const choir = roofed(choirPlan, z(43.99), rect(35.55, 18.61, 46.5, 18.71), z(53.12));
const northAnnex = roofed(rect(39.79, 22.73, 46.92, 33.74), z(38.08), rect(43.2, 23.05, 43.29, 32.94), z(42.34));
const southAnnex = roofed(rect(35.35, 7.47, 41.85, 10.37), z(33.64), rect(36.18, 9.59, 39.84, 9.7), z(38.12));

const stairTowers = [[1.50, 12.41], [1.73, 24.44]].map(([x, y]) => {
  const section = circle([x, y], 2.45, 24);
  return union([
    prism(section, base, z(43.87)),
    loft(section, rect(x - .45, y - .45, x + .45, y + .45), z(43.8), z(50.09)),
  ]);
});
const westwork = rect(-2.66, 13.51, 7.38, 23.67);
const tower = rect(-1.85, 14.24, 6.46, 22.95);
const bellStage = rect(-1.62, 14.50, 6.21, 22.65);
const roofFoot = octagon(2.23, 18.59, 3.64, 3.82, 1.05);
const shoulder = octagon(2.18, 18.63, 2.31, 2.38, .68);
const cornerTurrets = [[-.97,15.2],[-.97,21.98],[5.60,15.2],[5.60,21.98]].map(([x,y]) => {
  const shaft = octagon(x, y, .83, .83, .28);
  return union([
    hull([
      ...ring3(octagon(x + .42 * Math.sign(2.23 - x), y + .42 * Math.sign(18.6 - y), .83, .83, .28), z(62.86)),
      ...ring3(shaft, z(64.53)),
      ...ring3(shaft, z(68.65)),
    ]),
    loft(shaft, rect(x - .45, y - .45, x + .45, y + .45), z(68.54), z(73.01)),
  ]);
});
const towerMass = union([
  prism(westwork, base, z(48.28)),
  loft(westwork, tower, z(48.19), z(49.16)),
  prism(tower, z(49.07), z(59.04)),
  loft(tower, bellStage, z(58.93), z(59.83)),
  prism(bellStage, z(59.72), z(69.43)),
  loft(bellStage, roofFoot, z(69.34), z(69.82)),
  loft(roofFoot, shoulder, z(69.73), z(75.31)),
  loft(shoulder, rect(1.62, 18.22, 2.52, 19.12), z(75.2), z(topNap)),
  ...cornerTurrets,
]);
const cuts = [
  niche([-2.52, 18.54], -90, 1.8, z(31.3), z(36.2), .64),
  niche([-2.53, 18.55], -90, 1.7, z(39.03), z(44.53), .61),
  niche([-1.85, 18.57], -90, 2.38, z(51.34), z(57.99), .63),
  ...[[-1.62,18.57,-90], [6.21,18.57,90], [2.26,14.5,0], [2.26,22.65,180]].flatMap(
    ([x,y,dir]) => [-1.34,1.34].map(o => niche([x+(dir%180===0?o:0), y+(dir%180===0?0:o)], dir, 1.5, z(61), z(67.59), .61)),
  ),
  ...[6.22, 10.94, 15.65, 20.25, 24.76, 29.27].map(x => niche([x, 33.23], 180, 1.73, z(32.97), z(39.65), .62)),
  ...[10.23, 14.22, 29.16].map(x => niche([x, 9.42], 0, 1.72, z(32.97), z(38.58), .62)),
  ...[18.5, 22.09, 24.94].map(x => niche([x, 5.76], 0, 1.52, z(32.97), z(38.03), .62)),
  niche([35.48, 9.46], 0, 2.73, z(32.88), z(44.82), .71),
  niche([48.98, 18.62], 90, 1.69, z(32.77), z(43.45), .66),
];
const church = onFootprint([towerMass, ...stairTowers, nave, southAisle, northAisle, transept, choir, northAnnex, southAnnex, ...southChapels, ...northChapelRoofs], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-michaelskerk-thorn",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Michaëlskerk",
    "origin": [
      186787.252125,
      352432.285
    ],
    "xAxis": [
      0.9826595,
      -0.1854194
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1641100001084363"
    ],
    "description": "Abdijkerk met een zware romaanse westbouw, twee ronde traptorens, een neogotische middentoren met vier hoektorentjes, dwarskappen en een vijfzijdig koor.",
    "realWorld": {
      "ahnGroundNapM": 29.398,
      "ahnTopNapM": 87.67,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 59.222
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1641100001084363",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/35490",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/thorn/michael-abdijkerk",
      "https://commons.wikimedia.org/wiki/Category:Abdijkerk_Thorn",
      "https://www.hartvanlimburg.nl/nl/locatie/abdijkerk-thorn"
    ]
  },
});
