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

const groundHeight = 5.756;
const topNap = 54.21;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [1.88, 2.561], [10.295, 2.07], [10.297, -1.465], [41.622, -1.378],
  [41.69, 3.359], [50.883, 3.365], [50.876, 13.264], [34.614, 13.256],
  [34.624, 18.304], [10.484, 18.304], [10.529, 14.359], [2.043, 14.355],
];

const nave = roofed(rect(9.92, -1.54, 35.19, 18.38), z(11.84), rect(10.02, 8.65, 35.1, 8.74), z(23.62));
const choirPlan = [[33.81, 3.27], [50.94, 3.27], [50.94, 13.34], [33.81, 13.34]];
const choir = roofed(choirPlan, z(16.56), rect(34.13, 8.53, 50.84, 8.62), z(25.28));
const southExtension = roofed(rect(33.07, -1.53, 41.76, 4.14), z(11.92), rect(35.63, 2.82, 40.89, 2.92), z(17.46));

const tower = [[1.87, 2.53], [10.39, 2.04], [10.57, 14.39], [2.01, 14.38]];
const stage = [[2.08, 2.78], [10.12, 2.36], [10.29, 14.1], [2.21, 14.11]];
const bellStage = rect(2.35, 3.19, 10.12, 13.55);
const roofFoot = octagon(6.11, 8.38, 3.67, 4.93, 1.56);
const shoulder = octagon(5.94, 8.24, 2.32, 2.81, .78);
const towerMass = union([
  prism(tower, base, z(19.6)),
  loft(tower, stage, z(19.53), z(20.38)),
  prism(stage, z(20.32), z(31.2)),
  loft(stage, bellStage, z(31.1), z(31.92)),
  prism(bellStage, z(31.85), z(41.5)),
  loft(bellStage, roofFoot, z(41.4), z(42.15)),
  loft(roofFoot, shoulder, z(42.07), z(47.4)),
  loft(shoulder, rect(5.1, 7.71, 6, 8.61), z(47.31), z(topNap)),
]);
const cuts = [
  niche([1.99, 8.48], -90, 1.72, z(6.15), z(9.69), .71),
  ...[5.13, 8.46, 11.82].map(y => niche([2.15, y], -90, 1.38, z(21.6), z(29.3), .61)),
  ...[5.51, 8.35, 11.17].map(y => niche([2.35, y], -90, 1.42, z(33.15), z(39.2), .62)),
  ...[4.66, 7.69].flatMap(x => [
    niche([x, 3.19], 0, 1.5, z(33.15), z(39.35)),
    niche([x, 13.55], 180, 1.5, z(33.15), z(39.35)),
  ]),
  ...[14.1, 19.03, 23.88, 28.81, 33.25].flatMap(x => [
    niche([x, -1.45], 0, 1.64, z(7.19), z(11.3), .62),
    niche([x, 18.3], 180, 1.64, z(7.19), z(11.3), .62),
  ]),
  ...[39.1, 44, 48.21].map(x => niche([x, 13.26], 180, 1.45, z(8.35), z(15.89))),
  niche([50.88, 8.53], 90, 1.64, z(8.45), z(15.67), .6),
];
const church = onFootprint([towerMass, nave, choir, southExtension], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "stefanuskerk-zoelen",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Stefanuskerk",
    "origin": [
      156203.90625,
      435350.8895
    ],
    "xAxis": [
      0.9900256,
      0.1408878
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0214100000000256"
    ],
    "description": "Kerkzaal met brede kap, versmald oostelijk bouwdeel en een laatgotische westtoren met drie geledingen en achtzijdige spits.",
    "realWorld": {
      "ahnGroundNapM": 5.756,
      "ahnTopNapM": 53.92,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 48.454
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0214100000000256",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/11431",
      "https://www.openmonumentendag.nl/monument/stefanuskerk-zoelen/",
      "https://www.dbnl.org/tekst/beau018betu01_01/beau018betu01_01_0020.php"
    ]
  },
});
