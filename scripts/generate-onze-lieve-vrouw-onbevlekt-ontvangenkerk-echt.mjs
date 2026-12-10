import { hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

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

const groundHeight = 30.624;
const topNap = 78.27;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-4.239, 19.661], [-1.947, 18.424], [-1.942, 15.469], [-1.461, 14.974],
  [1.53, 14.967], [1.554, 13.82], [16.662, 13.689], [16.657, 13.342],
  [16.328, 13.032], [18.095, 11.229], [18.856, 11.366], [18.872, 7.042],
  [25.756, 7.067], [25.765, 6.582], [30.333, 6.54], [30.332, 7.656],
  [31.97, 7.678], [33.677, 10.076], [32.878, 11.495], [34.08, 13.067],
  [34.675, 13.091], [37.552, 14.909], [37.48, 19.471], [38.52, 19.064],
  [43.508, 19.369], [43.479, 25.398], [38.752, 25.393], [38.709, 27.735],
  [36.118, 27.693], [36.107, 28.827], [34.362, 31.225], [33.895, 31.219],
  [32.729, 32.873], [33.638, 34.265], [31.956, 36.685], [30.238, 36.72],
  [30.237, 37.832], [25.568, 37.832], [25.561, 36.74], [18.85, 36.769],
  [18.808, 33.101], [18.194, 33.131], [18.032, 33.294], [16.246, 31.526],
  [16.546, 31.202], [16.528, 29.607], [15.248, 29.651], [15.328, 30.855],
  [1.428, 30.895], [1.426, 29.79], [-1.532, 29.83], [-1.97, 29.317],
  [-1.993, 25.349], [-4.232, 25.337],
];

const nave = roofed(rect(1.29, 17.9, 31.94, 26.83), z(42.28), rect(1.39, 22.33, 31.8, 22.42), z(47.05));
const southAisle = roofed(rect(-2.01, 13.56, 19.22, 19.9), z(37.56), rect(-1.91, 18.87, 19.09, 18.97), z(40.44));
const northAisle = roofed(rect(-2.03, 24.58, 18.52, 31.01), z(37.63), rect(-1.93, 25.97, 18.32, 26.07), z(40.31));
const transept = roofed(rect(17.94, 14.57, 26.35, 30.58), z(42.19), rect(22.15, 14.73, 22.24, 30.35), z(47.22));
const choirPlan = [[25.9, 17.48], [32.08, 17.48], [35.34, 19.77], [36.02, 22.22], [35.25, 25.82], [32.06, 27.28], [25.9, 27.28]];
const choir = roofed(choirPlan, z(41.55), rect(26.29, 22.27, 32.32, 22.37), z(47.22));
const chapelRanges = [
  [18.06, 6.98, 22.22, 17.91], [22.08, 6.98, 26.22, 17.91], [25.49, 6.47, 33.79, 17.92],
  [17.91, 26.49, 22.15, 36.88], [22.0, 26.49, 26.31, 36.86], [25.44, 26.41, 33.75, 37.92],
];
const chapels = chapelRanges.map(([x0, y0, x1, y1]) => {
  const x = (x0 + x1) / 2;
  const south = y0 < 10;
  return roofed(rect(x0, y0, x1, y1), z(35.62), rect(x - .06, y0 + (south ? 1.55 : .8), x + .06, y1 - (south ? .76 : 1.47)), z(38.42));
});
const annexes = [
  roofed(rect(31.87, 12.97, 37.63, 20.78), z(34.56), rect(34.07, 15.18, 35.22, 18.76), z(35.14)),
  roofed(rect(32.55, 24.87, 38.83, 31.26), z(34.59), rect(35.06, 26.05, 35.18, 30.12), z(37.95)),
  roofed(rect(36.23, 19, 43.58, 25.47), z(35.24), rect(40.49, 22.29, 42.89, 22.39), z(39.56)),
];
const crossingFoot = octagon(22.16, 22.43, 1.23, 1.18, .37);
const crossingCap = octagon(22.19, 22.43, .9, .88, .29);
const crossingTurret = union([
  prism(crossingFoot, z(45.65), z(50.08)),
  loft(crossingFoot, crossingCap, z(50.01), z(50.94)),
  loft(crossingCap, rect(21.76, 21.98, 22.66, 22.88), z(50.84), z(53.75)),
]);

const tower = rect(-4.3, 19.57, 2.19, 25.46);
const middleStage = rect(-4.13, 19.76, 2.02, 25.27);
const bellStage = rect(-3.94, 19.95, 1.83, 25.08);
const cap = octagon(-1.1, 22.52, 2.78, 2.46, .74);
const shoulder = octagon(-1.34, 22.38, 1.73, 1.61, .57);
const corners = [[-3.17, 20.75], [-3.17, 24.25], [.9, 20.75], [.9, 24.25]].map(([x, y]) => {
  const shaft = rect(x - .73, y - .73, x + .73, y + .73);
  return union([
    prism(shaft, z(57.25), z(60.23)),
    loft(shaft, rect(x - .45, y - .45, x + .45, y + .45), z(60.14), z(64.23)),
  ]);
});
const towerMass = union([
  prism(tower, base, z(42.92)),
  loft(tower, middleStage, z(42.84), z(43.48)),
  prism(middleStage, z(43.40), z(49.65)),
  loft(middleStage, bellStage, z(49.55), z(50.22)),
  prism(bellStage, z(50.14), z(58.71)),
  loft(bellStage, cap, z(58.63), z(59.18)),
  loft(cap, shoulder, z(59.09), z(64.32)),
  loft(shoulder, rect(-1.87, 21.86, -.97, 22.76), z(64.23), z(topNap)),
  ...corners,
]);
const cuts = [
  niche([-4.24, 22.46], -90, 2.18, z(31.16), z(37.53), .76),
  niche([-4.13, 22.48], -90, 1.83, z(43.78), z(48.88), .66),
  ...[[-3.94,22.52,-90], [1.83,22.52,90], [-1.03,19.95,0], [-1.03,25.08,180]].map(
    ([x,y,dir]) => niche([x,y], dir, 1.83, z(51.5), z(57.73), .64),
  ),
  ...[4.45, 8.84, 13.38].flatMap(x => [
    niche([x, 13.76], 0, 1.53, z(32.47), z(37.31), .61),
    niche([x, 30.88], 180, 1.53, z(32.47), z(37.29), .61),
  ]),
  ...[20.69, 24.78, 28.78].flatMap(x => [
    niche([x, 7.07], 0, 1.55, z(32.27), z(35.51), .58),
    niche([x, x > 26 ? 37.82 : 36.77], 180, 1.55, z(32.27), z(35.51), .58),
  ]),
  niche([43.47, 22.32], 90, 1.47, z(31.28), z(35.01), .62),
];
const church = onFootprint([towerMass, crossingTurret, nave, southAisle, northAisle, transept, choir, ...chapels, ...annexes], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "onze-lieve-vrouw-onbevlekt-ontvangenkerk-echt",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Onze-Lieve-Vrouw Onbevlekt Ontvangenkerk",
    "origin": [
      190005.4305,
      345452.63925
    ],
    "xAxis": [
      0.9775384,
      -0.2107576
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1711100000009581"
    ],
    "description": "Neogotische kruisbasiliek van Cuypers in Pey met drie beuken, zijkapellen, een vieringtorentje en een westtoren met vier hoektorentjes.",
    "realWorld": {
      "ahnGroundNapM": 30.624,
      "ahnTopNapM": 76.59,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 47.646
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1711100000009581",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/14264",
      "https://kerkfotografie.nl/onze-lieve-vrouwe-onbevlekt-ontvangen-pey/",
      "https://archimon.nl/limburg/peyolv.html"
    ]
  },
});
