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

const groundHeight = 194.752;
const topNap = 253.46;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [18.138, 15.144], [17.1, 15.144], [17.097, 14.167], [12.346, 14.171],
  [12.347, 15.148], [11.305, 15.149], [11.304, 14.173], [11.108, 14.165],
  [11.101, 13.971], [10.115, 13.948], [10.116, 12.911], [11.096, 12.916],
  [11.112, 12.184], [11.229, 12.187], [11.242, 10.099], [11.126, 10.103],
  [11.114, 9.773], [5.244, 9.763], [3.908, 11.068], [3.018, 10.164],
  [4.348, 8.812], [4.369, 7.164], [4.727, 6.799], [5.141, 7.209],
  [5.622, 6.72], [5.637, 4.825], [4.775, 4.853], [4.403, 4.504],
  [4.426, 2.733], [3.072, 1.479], [3.948, 0.572], [5.292, 1.893],
  [6.782, 1.936], [6.808, -0.32], [9.841, -0.3], [9.825, 2.079],
  [11.415, 2.089], [11.419, 1.468], [11.609, 1.469], [11.62, -0.289],
  [11.431, -0.292], [11.433, -0.481], [11.302, -0.483], [11.305, -1.192],
  [10.151, -1.157], [10.137, -2.177], [11.151, -2.194], [11.157, -2.397],
  [11.358, -2.388], [11.392, -3.383], [12.373, -3.396], [12.378, -3.165],
  [12.705, -3.162], [12.708, -3.047], [14.381, -3.021], [14.38, -3.117],
  [14.822, -3.122], [14.834, -2.38], [17.159, -2.382], [17.159, -3.387],
  [18.176, -3.393], [18.173, -2.404], [22.677, -2.386], [22.675, -3.386],
  [23.697, -3.387], [23.699, -2.387], [28.212, -2.391], [28.211, -3.391],
  [29.22, -3.391], [29.221, -2.391], [33.932, -2.396], [33.93, -3.396],
  [34.95, -3.396], [34.949, -2.397], [35.928, -2.397], [35.959, -2.048],
  [39.059, -2.117], [39.973, -1.997], [40.147, -1.946], [40.754, -2.61],
  [41.304, -2.07], [40.703, -1.463], [40.749, -1.318], [41.962, -1.334],
  [42.216, -1.068], [42.088, -0.954], [42.845, -0.098], [42.932, -0.188],
  [43.17, 0.04], [43.084, 1.673], [43.203, 1.744], [43.594, 0.823],
  [44.521, 1.212], [44.459, 1.322], [44.125, 2.152], [45.759, 3.804],
  [46.656, 3.448], [47.022, 4.412], [46.123, 4.767], [46.118, 7.077],
  [47.025, 7.507], [46.633, 8.395], [45.708, 8.036], [44.09, 9.695],
  [44.431, 10.614], [43.502, 11.021], [43.091, 10.134], [40.745, 10.075],
  [40.727, 11.061], [40.614, 11.068], [40.605, 11.365], [40.478, 11.483],
  [40.484, 12.842], [40.606, 12.828], [40.63, 13.26], [41.216, 13.858],
  [40.677, 14.425], [40.067, 13.821], [35.867, 13.838], [35.862, 14.152],
  [34.868, 14.152], [34.868, 15.129], [33.851, 15.13], [33.849, 14.153],
  [29.17, 14.158], [29.17, 15.133], [28.157, 15.134], [28.156, 14.158],
  [23.621, 14.16], [23.623, 15.139], [22.607, 15.139], [22.606, 14.166],
  [18.135, 14.166],
];

const nave = roofed(rect(10.21, -.67, 43.56, 12.41), z(205.92), rect(10.63, 5.86, 43.43, 5.95), z(215.71));
const southAisle = roofed(rect(10.91, -3.48, 38.64, 1.92), z(202.07), rect(11.16, .64, 37.84, .73), z(210.25));
const northAisle = roofed(rect(10.01, 10.0, 39.78, 15.23), z(202.95), rect(10.28, 10.67, 39.69, 10.76), z(209.81));
const choirPlan = [[36.81, .02], [43.12, .02], [45.81, 3.77], [46.23, 4.63], [46.24, 7.17], [44.14, 9.78], [42.94, 10.2], [36.83, 10.16]];
const choir = roofed(choirPlan, z(209.47), rect(37.1, 5.87, 43.78, 5.97), z(215.69));
const annexes = [
  roofed(rect(35.77, -2.63, 43.22, 2.15), z(202.1), rect(37.18, 1.08, 40.13, 1.17), z(210.35)),
  roofed(rect(35.76, 10.02, 41.32, 14.57), z(202.69), rect(36.07, 10.4, 40.46, 10.49), z(209.72)),
  roofed(rect(40.49, -1.43, 43.26, 2.2), z(198.48), rect(41.04, .63, 42.07, .72), z(201.95)),
];

const tower = rect(4.29, 1.84, 11.93, 9.84);
const middleStage = rect(4.51, 2.05, 11.7, 9.61);
const bellStage = rect(4.75, 2.3, 11.44, 9.36);
const roofFoot = octagon(8.13, 5.89, 3.23, 3.38, .98);
const shoulder = octagon(8.37, 5.81, 1.97, 2.02, .62);
const towerMass = union([
  prism(tower, base, z(206.33)),
  loft(tower, middleStage, z(206.25), z(207.14)),
  prism(middleStage, z(207.05), z(216.87)),
  loft(middleStage, bellStage, z(216.78), z(217.62)),
  prism(bellStage, z(217.54), z(230.95)),
  loft(bellStage, roofFoot, z(230.87), z(231.31)),
  loft(roofFoot, shoulder, z(231.23), z(236.19)),
  loft(shoulder, rect(8.12, 5.13, 9.02, 6.03), z(236.11), z(topNap)),
]);
const cuts = [
  niche([5.61, 5.79], -90, 1.97, z(195.76), z(201.17), .74),
  niche([4.52, 5.79], -90, 2.10, z(207.81), z(215.87), .66),
  ...[[4.75,5.83,-90], [11.44,5.83,90], [8.14,2.3,0], [8.14,9.36,180]].map(
    ([x,y,dir]) => niche([x,y], dir, 2.2, z(219.65), z(228.21), .71),
  ),
  ...[14.64, 20.33, 25.93, 31.52].flatMap(x => [
    niche([x, -2.39], 0, 1.68, z(197.49), z(202.01), .63),
    niche([x, 14.16], 180, 1.68, z(197.49), z(202.01), .63),
  ]),
  niche([46.15, 5.86], 90, 1.76, z(198.05), z(209.1), .69),
];
const church = onFootprint([towerMass, nave, southAisle, northAisle, choir, ...annexes], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-martinuskerk-vijlen",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Martinuskerk",
    "origin": [
      195593.124875,
      311019.9665
    ],
    "xAxis": [
      0.958638,
      0.2846282
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0981100000017501"
    ],
    "description": "Neogotische driebeukige kerk op de Vijlenberg, met een vijfzijdig koor, monumentale westtoren met drie geledingen en hoge ingesnoerde spits.",
    "realWorld": {
      "ahnGroundNapM": 194.752,
      "ahnTopNapM": 250.09,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 58.708
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0981100000017501",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/36716",
      "https://www.toerismevaals.nl/te-doen-in-zuid-limburg/attracties-bezienswaardigheden/detail/sint-martinuskerk/59350/",
      "https://heerlen.nieuws.nl/nieuws/vanaf-pasen-vanuit-de-kerktoren-van-vijlen-het-heuvelland-bewonderen",
      "https://www.ensie.nl/monumenten-in-limburg/de-rk-st-martinuskerk-in-vijlen"
    ]
  },
});
