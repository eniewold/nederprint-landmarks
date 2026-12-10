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

const groundHeight = 13.286;
const topNap = 40.76;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [40.803, -0.034], [40.805, 4.673], [35.646, 4.629], [35.59, 4.778],
  [20.849, 4.772], [20.836, 5.855], [22.498, 5.849], [22.515, 8.408],
  [20.731, 8.42], [20.734, 9.655], [20.941, 9.655], [20.951, 10.279],
  [12.722, 10.279], [12.724, 4.409], [7.523, 4.406], [7.524, 1.07],
  [5.469, -0.883], [5.494, -3.756], [7.749, -5.933], [7.75, -9.592],
  [12.483, -9.589], [12.485, -15.178], [20.773, -15.175], [20.771, -9.88],
  [30.617, -9.875], [30.619, -11.027], [34.927, -11.044], [34.93, -9.806],
  [40.781, -9.81], [40.707, -5.089], [43.671, -5.097], [43.694, -0.064],
];

const nave = roofed(rect(11.87, -9.93, 40.89, 4.84), z(19.94), rect(12.04, -2.62, 40.82, -2.52), z(27.16));
const choirPlan = [[5.39, -3.81], [7.77, -6.03], [13.3, -6.22], [13.66, 1.1], [7.57, 1.13], [5.39, -.78]];
const choir = roofed(choirPlan, z(21), rect(8.06, -2.57, 13.21, -2.48), z(24.6));
const transept = roofed(rect(12.39, -15.26, 20.98, 10.36), z(19.84), rect(16.87, -15.11, 16.96, 10.23), z(23.95));
const porchSouth = roofed(rect(30.56, -11.11, 34.99, -9.57), z(15.7), rect(30.69, -9.91, 34.85, -9.81), z(16.02));
const porchNorth = prism(rect(20.64, 5.2, 22.59, 8.53), base, z(15.99));
const vestries = [
  prism(rect(7.67, -9.67, 13.03, -5.76), base, z(17.06)),
  prism(rect(7.42, .94, 13.14, 4.48), base, z(17.08)),
];
const tower = rect(39.9, -5.12, 43.76, .07);
const bellStage = rect(40.01, -4.96, 43.58, -.1);
const cap = octagon(41.8, -2.52, 1.68, 2.26, .64);
const shoulder = octagon(41.82, -2.41, 1.05, 1.38, .39);
const towerMass = union([
  prism(tower, base, z(24.07)),
  loft(tower, bellStage, z(23.99), z(24.59)),
  prism(bellStage, z(24.51), z(31.56)),
  loft(bellStage, cap, z(31.47), z(31.9)),
  loft(cap, shoulder, z(31.81), z(34.84)),
  loft(shoulder, rect(41.37, -2.74, 42.27, -1.84), z(34.75), z(topNap)),
]);
const cuts = [
  niche([43.68, -2.54], 90, 1.51, z(14), z(17.94), .68),
  niche([43.67, -2.54], 90, 1.49, z(20.26), z(23.86), .61),
  ...[[43.58,-2.53,90], [41.83,-4.96,0], [41.83,-.1,180]].map(
    ([x,y,dir]) => niche([x,y], dir, 1.37, z(27.49), z(30.94), .63),
  ),
  ...[22.85, 27.33, 32.12, 37.08].flatMap(x => [
    niche([x, x>30.7 && x<34.9 ? -11.03 : -9.86], 0, 1.49, z(14.98), z(19.56), .66),
    niche([x, 4.77], 180, 1.49, z(14.98), z(19.56), .66),
  ]),
  niche([16.92, -15.17], 0, 1.95, z(15.63), z(19.69), .65),
  niche([16.92, 10.28], 180, 1.95, z(15.63), z(19.69), .65),
  niche([5.47, -2.35], -90, 1.52, z(15.96), z(20.51), .58),
];
const church = onFootprint([towerMass, nave, choir, transept, porchSouth, porchNorth, ...vestries], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-corneliuskerk-achtmaal",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Corneliuskerk",
    "origin": [
      99140.680875,
      385244.659
    ],
    "xAxis": [
      0.6284813,
      0.7778247
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0879100000012437"
    ],
    "description": "Driebeukige kruiskerk uit de Waterstaatsperiode met ingebouwde toren aan het straatfront, dwarsarmen en een polygonale koorsluiting.",
    "realWorld": {
      "ahnGroundNapM": 13.286,
      "ahnTopNapM": 40.11,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 27.474
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0879100000012437",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/519323",
      "https://religiana.com/heilige-cornelius",
      "https://kerkpagina.nl/kerk/h-cornelius2/"
    ]
  },
});
