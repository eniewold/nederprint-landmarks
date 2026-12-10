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

const groundHeight = 85.56;
const topNap = 115.62;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [28.872, -0.925], [28.867, -2.323], [34.519, -2.323], [34.403, 1.305],
  [34.732, 1.432], [34.467, 2.174], [36.271, 3.918], [37.111, 3.574],
  [37.317, 4.122], [36.549, 4.435], [36.525, 7.178], [37.283, 7.499],
  [37.029, 8.01], [36.244, 7.697], [34.221, 9.234], [34.443, 10.043],
  [33.906, 10.198], [33.696, 9.314], [31.752, 9.271], [31.749, 10.166],
  [31.177, 10.16], [31.199, 9.265], [28.999, 9.21], [28.931, 12.09],
  [5.447, 11.635], [5.549, 7.69], [1.814, 7.653], [1.982, 2.474],
  [5.693, 2.52], [5.816, -1.379],
];

const nave = roofed([[5.41,-1.47],[29.02,-.99],[29.01,12.16],[5.36,11.69]], z(95.61), rect(5.58, 5.29, 28.95, 5.38), z(103.58));
const choirPlan = [[27.91, 1.2], [34.43, 1.2], [36.61, 4.26], [36.59, 7.36], [34.29, 9.36], [27.9, 9.3]];
const choir = roofed(choirPlan, z(92.71), rect(28.21, 5.57, 34.41, 5.67), z(99.96));
const sacristy = roofed(rect(28.77, -2.41, 34.77, 2.26), z(90.52), rect(30.51, 1.14, 33.91, 1.25), z(93.43));
const tower = rect(1.75, 2.41, 7.78, 7.77);
const bellStage = rect(1.98, 2.62, 7.55, 7.56);
const roofFoot = octagon(4.76, 5.07, 2.62, 2.35, .76);
const shoulder = octagon(4.64, 5.23, 1.52, 1.43, .47);
const towerMass = union([
  prism(tower, base, z(98.74)),
  loft(tower, bellStage, z(98.66), z(99.41)),
  prism(bellStage, z(99.32), z(105.23)),
  loft(bellStage, roofFoot, z(105.14), z(105.71)),
  loft(roofFoot, shoulder, z(105.62), z(109.16)),
  loft(shoulder, rect(3.78, 5.13, 4.68, 6.03), z(109.09), z(topNap)),
]);
const cuts = [
  niche([1.92, 5.06], -90, 1.69, z(86.05), z(89.97), .68),
  niche([1.98, 5.12], -90, 1.17, z(102.02), z(104.71), .53),
  niche([4.75, 2.62], 0, 1.14, z(102.02), z(104.71), .53),
  niche([4.75, 7.56], 180, 1.14, z(102.02), z(104.71), .53),
  ...[8.47, 13.42, 18.44, 23.44, 27.3].flatMap(x => [
    niche([x, -1.13], 0, 1.51, z(87.43), z(95.06), .65),
    niche([x, 11.85], 180, 1.51, z(87.43), z(95.06), .65),
  ]),
  niche([36.54, 5.86], 90, 1.52, z(87.76), z(92.46), .61),
];
const church = onFootprint([nave, choir, sacristy, towerMass], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-stefanuskerk-wijnandsrade",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Stefanuskerk",
    "origin": [
      189925.423625,
      323812.845
    ],
    "xAxis": [
      0.973026,
      0.2306956
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0951100000003488"
    ],
    "description": "Eenbeukige Sint-Stefanuskerk aan de kasteelgracht, met een westtoren met klokspits, een lager vijfzijdig koor en de aangebouwde herenloge.",
    "realWorld": {
      "ahnGroundNapM": 85.56,
      "ahnTopNapM": 114.99,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 30.06
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0951100000003488",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/30903",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/wijnandsrade/stefanus",
      "https://vriendenvanwijnandsrade.nl/kerk/"
    ]
  },
});
