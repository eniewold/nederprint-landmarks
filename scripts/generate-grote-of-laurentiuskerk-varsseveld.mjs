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
    [x-rx+cut, y-ry], [x+rx-cut, y-ry], [x+rx, y-ry+cut], [x+rx, y+ry-cut],
    [x+rx-cut, y+ry], [x-rx+cut, y+ry], [x-rx, y+ry-cut], [x-rx, y-ry+cut],
  ];
}

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(spireTop) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}


function buttress(x, outer, inner, width, height) {
  const edge = inner + (outer - inner) * 0.24;
  const foot = rect(x - width / 2, Math.min(outer, inner), x + width / 2, Math.max(outer, inner));
  const top = rect(x - width / 2, Math.min(edge, inner), x + width / 2, Math.max(edge, inner));
  return union([prism(foot, base, height - 1.25), loft(foot, top, height - 1.28, height)]);
}

const groundHeight = 19.839;
const spireTop = 57.3;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-1.53,10.227], [-0.869,9.585], [0.164,10.306], [7.153,10.333],
  [7.178,5.494], [6.597,4.839], [6.904,4.467], [7.741,5.082],
  [12.043,5.127], [12.051,4.154], [12.755,4.16], [12.746,5.09],
  [17.043,5.128], [17.052,4.151], [17.619,4.157], [17.611,5.072],
  [21.861,5.11], [21.868,4.196], [22.616,4.202], [22.608,5.088],
  [27.012,5.143], [27.605,4.615], [28.015,5.005], [27.872,5.224],
  [31.297,5.312], [31.866,4.769], [32.185,5.002], [31.924,5.662],
  [33.366,6.398], [33.999,6.249], [34.212,6.626], [33.433,7.027],
  [33.46,9.322], [36.584,9.27], [36.941,8.368], [37.472,8.636],
  [36.98,9.482], [39.608,12.303], [40.535,11.815], [40.813,12.433],
  [39.638,13.001], [39.74,16.228], [40.572,16.641], [40.181,17.273],
  [39.366,16.94], [36.995,19.309], [37.448,20.303], [36.896,20.559],
  [36.396,19.524], [32.503,19.473], [32.493,20.618], [32.167,20.616],
  [32.144,23.093], [33.06,23.949], [32.571,24.326], [31.87,23.623],
  [27.432,23.62], [27.422,24.629], [26.728,24.623], [26.737,23.614],
  [22.462,23.575], [22.455,24.585], [21.851,24.58], [21.861,23.57],
  [17.717,23.534], [17.706,24.642], [17.082,24.636], [17.093,23.597],
  [12.873,23.559], [12.864,24.64], [12.214,24.633], [12.224,23.554],
  [7.537,23.53], [6.916,24.175], [6.472,23.659], [6.947,23.069],
  [6.983,18.975], [5.992,18.967], [5.997,18.311], [-0.079,18.227],
  [-0.892,19.581], [-1.504,19.036], [-0.412,17.71], [-0.367,11.222],
];

const nave = roofed(rect(5.45, 10.1, 34.25, 19.14), z(31.15), rect(5.5, 14.62, 34.25, 14.71), z(38.73));
const southAisle = roofed(rect(6.37, 4.03, 28.1, 11.95), z(25.9), rect(7.1, 11.54, 27.1, 11.65), z(31.55));
const northAisle = roofed(rect(6.35, 17.9, 33.2, 24.79), z(26.15), rect(7, 18.18, 32.6, 18.28), z(31.1));
const choirPlan = [[29.3, 9.12], [36.77, 9.12], [40.82, 12.22], [40.82, 16.65], [36.77, 19.57], [29.3, 19.57]];
const choir = roofed(choirPlan, z(30.9), rect(29.55, 14.51, 35.88, 14.6), z(38.7));
const porch = roofed(rect(27, 4.13, 34.3, 10.6), z(22.7), rect(28, 7.36, 32.4, 7.45), z(26.32));
const tower = rect(-.42, 10.31, 7.21, 18.27);
const cap = octagon(3.42, 14.24, 3.78, 3.93, 1.52);
const shoulder = octagon(3.38, 14.24, 2.45, 2.5, .86);
const towerMass = union([
  prism(tower, base, z(42.4)),
  loft(tower, cap, z(42.3), z(43.55)),
  loft(cap, shoulder, z(43.47), z(47.65)),
  loft(shoulder, rect(2.89, 13.79, 3.79, 14.69), z(47.55), z(spireTop)),
]);
const buttresses = [
  ...[12.4, 17.35, 22.27].map(x => buttress(x, 4.05, 5.68, 1.06, 5.4)),
  ...[12.55, 17.36, 22.15, 27.1].map(x => buttress(x, 24.74, 22.87, 1.07, 5.8)),
  buttress(37.0, 20.62, 18.59, 1.47, 7.5),
];

const cuts = [
  niche([-.42, 14.25], -90, 2.25, z(20.36), z(25.7), .75),
  niche([-.42, 14.25], -90, 1.56, z(29.2), z(33.5)),
  ...[[-.42, 14.25, -90], [3.65, 10.31, 0], [3.65, 18.27, 180], [7.21, 14.25, 90]].map(
    ([x, y, direction]) => niche([x, y], direction, 2.04, z(36.8), z(41.55), .66),
  ),
  ...[10, 14.8, 19.65, 24.75].map(x => niche([x, 5.12], 0, 1.7, z(21.3), z(25.45))),
  ...[10, 14.9, 19.8, 24.75, 29.62].map(x => niche([x, 23.55], 180, 1.7, z(21.3), z(25.7))),
  niche([39.65, 14.61], 90, 1.7, z(23), z(30.05)),
  niche([30.05, 5.25], 0, 1.16, z(20.35), z(23.95)),
];
const church = onFootprint([towerMass, nave, southAisle, northAisle, choir, porch, ...buttresses], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "grote-of-laurentiuskerk-varsseveld",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Grote- of Laurentiuskerk",
    "origin": [
      228970.1115,
      439992.16725
    ],
    "xAxis": [
      0.9889876,
      -0.1479982
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1509100000192606"
    ],
    "description": "Laatgotische pseudobasiliek met zware westtoren, lagere zijbeuken, zuidportaal en driezijdig gesloten koor.",
    "realWorld": {
      "ahnGroundNapM": 19.839,
      "ahnTopNapM": 57.02,
      "estimatedSpireNapM": spireTop,
      "modelHeightM": 37.461
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1509100000192606",
      "https://www.ahn.nl/ahn-viewer",
      "https://www.pdok.nl/introductie/-/article/luchtfoto-pdok",
      "https://pgvarsseveld.nl/grote-of-laurentiuskerk/",
      "https://adwhistorie.nl/rijksmonumenten-in-varsseveld/"
    ]
  },
});
