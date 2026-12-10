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

const groundHeight = 47.604;
const topNap = 87.05;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [55.466, -4.779], [52.342, 2.018], [53.332, 1.587], [53.606, 2.245],
  [52.587, 2.756], [52.635, 5.146], [53.674, 5.522], [53.427, 6.199],
  [53.371, 6.178], [52.209, 14.112], [46.835, 14.137], [46.835, 14.207],
  [46.097, 14.158], [46.091, 13.058], [42.529, 13.172], [42.526, 13.671],
  [43.325, 14.5], [42.806, 14.999], [42.011, 14.173], [35.161, 14.151],
  [34.405, 15.017], [33.895, 14.497], [34.707, 13.699], [34.704, 13.123],
  [31.223, 13.144], [31.228, 13.934], [30.547, 13.938], [30.541, 13.147],
  [26.967, 13.168], [26.971, 13.958], [26.29, 13.962], [26.287, 13.172],
  [22.737, 13.193], [22.742, 13.983], [22.061, 13.987], [22.058, 13.197],
  [18.545, 13.217], [18.55, 14.008], [17.869, 14.011], [17.864, 13.221],
  [13.749, 13.246], [13.753, 14.035], [13.034, 14.04], [13.028, 13.249],
  [9.768, 13.27], [9.774, 14], [9.038, 14.003], [9.034, 13.224],
  [8.192, 13.217], [8.195, 12.498], [8.974, 12.501], [8.993, 8.116],
  [8.933, 8.116], [8.964, 0.446], [9.022, 0.446], [9.042, -4.103],
  [8.262, -4.107], [8.264, -4.817], [9.009, -4.813], [9.009, -5.584],
  [9.73, -5.585], [9.73, -4.804], [13.028, -4.805], [13.027, -5.585],
  [13.749, -5.585], [13.749, -4.805], [17.862, -4.806], [17.862, -5.586],
  [18.541, -5.587], [18.542, -4.806], [22.191, -4.808], [22.192, -5.588],
  [22.86, -5.589], [22.861, -4.808], [26.419, -4.81], [26.42, -5.589],
  [27.1, -5.59], [27.099, -4.81], [30.504, -4.811], [30.502, -5.591],
  [31.182, -5.591], [31.184, -4.813], [34.633, -4.815], [34.635, -5.316],
  [33.798, -6.093], [34.276, -6.604], [35.11, -5.828], [41.929, -5.828],
  [42.764, -6.604], [43.241, -6.092], [42.406, -5.315], [42.403, -4.815],
  [45.911, -4.906], [45.882, -6.006], [46.582, -6.022], [46.609, -4.923],
  [47.766, -4.91], [47.766, -4.852],
];

const nave = roofed(rect(11.63, -.69, 50.98, 9.6), z(57.96), rect(12.49, 4.13, 50.56, 4.22), z(64.61));
const southAisle = roofed(rect(8.14, -5.69, 35.18, 1.27), z(55.29), rect(8.28, .28, 34.89, .37), z(58.78));
const northAisle = roofed(rect(8.12, 7.94, 35.21, 14.11), z(55.16), rect(8.31, 8.18, 34.89, 8.27), z(58.51));
const transept = roofed(rect(34.08, -6.68, 43.36, 15.07), z(58.54), rect(38.51, -6.19, 38.6, 14.68), z(64.64));
const choirPlan = [[41.81, -.12], [50.12, -.17], [52.72, 1.97], [53.02, 5.94], [51.83, 8.61], [50.39, 9.09], [41.83, 9.72]];
const choir = roofed(choirPlan, z(58.38), rect(42.3, 4.09, 50.37, 4.18), z(64.6));
const annexes = [
  prism(rect(46.57, -5.03, 55.55, 1.97), base, z(51.82)),
  prism(rect(46.5, 5.15, 53.75, 14.19), base, z(51.72)),
  roofed(rect(42.26, -6.11, 48.51, .44), z(55.06), rect(43.33, -.03, 46.75, .06), z(58.36)),
  roofed(rect(42.31, 8.53, 47.76, 14.36), z(55.08), rect(43.05, 9.19, 47.48, 9.28), z(58.0)),
];
const tower = rect(8.91, .39, 16.53, 8.55);
const bellStage = rect(9.26, .79, 16.17, 8.21);
const roofFoot = octagon(12.5, 4.45, 3.17, 3.41, 1.04);
const shoulder = octagon(12.48, 4.45, 1.83, 2.03, .57);
const towerMass = union([
  prism(tower, base, z(60.05)),
  loft(tower, bellStage, z(59.96), z(60.83)),
  prism(bellStage, z(60.73), z(67.72)),
  loft(bellStage, roofFoot, z(67.62), z(68.08)),
  loft(roofFoot, shoulder, z(68.0), z(72.0)),
  loft(shoulder, rect(11.7, 4.21, 12.6, 5.11), z(71.93), z(topNap)),
]);
const cuts = [
  niche([8.96, 4.35], -90, 1.94, z(48.04), z(52.98), .73),
  niche([8.95, 4.35], -90, 1.46, z(55.32), z(59.83), .62),
  ...[[9.26,4.46,-90], [12.5,.79,0], [12.5,8.21,180]].flatMap(
    ([x,y,dir]) => [-1.17,1.17].map(o => niche([x+(dir%180===0?o:0), y+(dir%180===0?0:o)], dir, 1.26, z(62.14), z(66.96), .63)),
  ),
  ...[11.43, 15.83, 20.11, 24.64, 28.74, 32.92].flatMap(x => [
    niche([x, -4.81], 0, 1.45, z(49.73), z(54.95), .64),
    niche([x, 13.2], 180, 1.45, z(49.73), z(54.95), .64),
  ]),
  niche([38.54, -5.83], 0, 2.42, z(50.56), z(58.14), .67),
  niche([38.58, 14.15], 180, 2.46, z(50.56), z(58.14), .67),
  niche([52.62, 3.95], 90, 1.66, z(51.32), z(58.05), .64),
];
const church = onFootprint([towerMass, nave, southAisle, northAisle, transept, choir, ...annexes], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-martinuskerk-stein",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Martinuskerk",
    "origin": [
      181158.38,
      331402.39125
    ],
    "xAxis": [
      0.8499713,
      0.526829
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0971100000031060"
    ],
    "description": "Driebeukige kruiskerk in Oud-Stein met ingebouwde mergelstenen westtoren, lange zijbeuken, dwarsschip en polygonale koorsluiting.",
    "realWorld": {
      "ahnGroundNapM": 47.604,
      "ahnTopNapM": 85.95,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 39.446
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0971100000031060",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/34834",
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/34834",
      "https://rkkerkenstein.nl/stein/?page_id=2444",
      "https://www.kerkgebouwen-in-limburg.nl/view.jsp?content=957"
    ]
  },
});
