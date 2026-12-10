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

const groundHeight = 18.417;
const topNap = 53.23;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [4.532, 26.621], [4.488, 20.686], [-2.521, 20.684], [-2.573, 13.633],
  [-1.886, 13.633], [-0.254, 7.889], [4.761, 7.909], [21.329, 7.91],
  [21.327, 7.784], [26.628, 7.785], [26.613, 5.779], [30.62, 5.779],
  [30.598, 12.402], [34.951, 12.402], [37.859, 15.445], [37.886, 19.213],
  [34.798, 22.164], [34.776, 28.476], [21.527, 28.476], [21.513, 26.621],
];

const nave = roofed(rect(3.99, 10.1, 35.17, 24.13), z(27.1), rect(4.05, 17.4, 35.05, 17.49), z(36.3));
const choirPlan = [[28.7, 12.35], [35, 12.35], [37.94, 15.43], [37.94, 19.25], [34.89, 22.21], [28.7, 22.21]];
const choir = roofed(choirPlan, z(29.42), rect(31.1, 17.38, 34.9, 17.47), z(36.22));
const southAisle = roofed(rect(-.37, 7.76, 26.65, 11.06), z(25.35), rect(4.37, 10.44, 26.55, 10.53), z(28.05));
const northAisle = roofed(rect(4.37, 22.99, 22.22, 26.72), z(25.69), rect(4.58, 23.45, 22.2, 23.54), z(28.65));
const southTransept = roofed(rect(21.28, 7.72, 30.72, 13.42), z(25.55), rect(25.23, 7.79, 25.32, 13.37), z(30.76));
const northTransept = roofed(rect(21.42, 21.32, 34.86, 28.56), z(25.66), rect(24.23, 21.42, 24.32, 28.4), z(31.27));
const porch = roofed(rect(26.52, 5.69, 30.71, 11.55), z(21.8), rect(28.53, 6.47, 28.62, 10.65), z(25.14));
const westPassage = roofed(rect(-.35, 7.8, 5.47, 14.44), z(22.18), rect(1.71, 10.4, 4.78, 11.07), z(28.46));
const tower = rect(-2.58, 13.6, 4.6, 20.73);
const bellStage = rect(-2.41, 13.78, 4.45, 20.57);
const roofFoot = octagon(1.03, 17.18, 3.3, 3.29, .93);
const shoulder = octagon(1.18, 17.28, 2.09, 2.06, .63);
const towerMass = union([
  prism(tower, base, z(33.58)),
  loft(tower, bellStage, z(33.51), z(34.29)),
  prism(bellStage, z(34.23), z(40.39)),
  loft(bellStage, roofFoot, z(40.34), z(40.68)),
  loft(roofFoot, shoulder, z(40.6), z(45.33)),
  loft(shoulder, rect(1.15, 17.1, 2.05, 18), z(45.24), z(topNap)),
]);
const cuts = [
  niche([-2.55, 17.19], -90, 1.8, z(18.9), z(22.25), .67),
  niche([-2.55, 17.19], -90, 1.94, z(25.61), z(30.58), .62),
  ...[-1.16, 1.16].flatMap(offset => [
    niche([-2.41, 17.18 + offset], -90, 1.07, z(35.25), z(38.85)),
    niche([4.45, 17.18 + offset], 90, 1.07, z(35.4), z(38.85)),
    niche([1.02 + offset, 13.78], 0, 1.07, z(35.4), z(38.85)),
    niche([1.02 + offset, 20.57], 180, 1.07, z(35.4), z(38.85)),
  ]),
  ...[8.3, 13.5, 18.7].flatMap(x => [
    niche([x, 7.91], 0, 1.66, z(20.3), z(25), .55),
    niche([x, 26.62], 180, 1.66, z(20.3), z(25), .54),
  ]),
  niche([24.11, 28.48], 180, 1.91, z(21.1), z(27.18), .68),
  niche([37.87, 17.36], 90, 1.85, z(22.3), z(28.2), .58),
];
const church = onFootprint([towerMass, nave, northAisle, southAisle, choir, northTransept, southTransept, porch, westPassage], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "lambertikerk-zelhem",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Lambertikerk",
    "origin": [
      221111.92,
      446890.805
    ],
    "xAxis": [
      0.9826536,
      -0.1854505
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1876100000018742"
    ],
    "description": "Laatgotische dorpskerk met pseudobasilicaal schip, driezijdig koor, dwarskappen en een vierkante klokkentoren.",
    "realWorld": {
      "ahnGroundNapM": 18.417,
      "ahnTopNapM": 52.66,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 34.813
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1876100000018742",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://oudzelhem.eu/index.php/begraafplaatsen/39-lambertikerk",
      "https://totslotinbronckhorst.nl/lambertikerk-zelhem"
    ]
  },
});
