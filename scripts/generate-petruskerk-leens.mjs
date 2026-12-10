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

function buttress(x, outer, inner, width, height) {
  const edge = inner + (outer - inner) * 0.22;
  const foot = rect(x - width / 2, Math.min(outer, inner), x + width / 2, Math.max(outer, inner));
  const top = rect(x - width / 2, Math.min(edge, inner), x + width / 2, Math.max(edge, inner));
  return union([prism(foot, base, height - 1.24), loft(foot, top, height - 1.28, height)]);
}

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 4.654;
const topNap = 45.74;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [20.34, 18.432], [20.341, 13.476], [9.693, 13.477], [9.694, 12.464],
  [7.698, 12.464], [7.698, 10.889], [1.863, 10.888], [1.864, 4.899],
  [7.696, 4.897], [7.695, 3.083], [9.553, 3.084], [9.552, 2.271],
  [23.003, 2.272], [23.002, -3.936], [31.948, -3.936], [31.949, 2.268],
  [37.389, 2.267], [39.792, 3.453], [41.624, 6.007], [41.624, 9.827],
  [39.593, 12.377], [38.087, 13.459], [32.055, 13.459], [32.054, 19.535],
  [23.107, 19.537], [23.107, 18.432],
];

const nave = roofed(rect(7.45, 2.19, 36.92, 13.56), z(12.52), rect(7.68, 7.84, 36.67, 7.93), z(19.62));
const choirPlan = [[34.93, 2.19], [37.47, 2.19], [39.86, 3.38], [41.68, 5.96], [41.69, 9.87], [39.66, 12.42], [38.12, 13.52], [34.93, 13.53]];
const choir = roofed(choirPlan, z(12.44), rect(35.24, 7.84, 37.08, 7.93), z(19.61));
const transept = roofed(rect(22.9, -4.01, 32.12, 19.58), z(12.39), rect(27.29, -3.84, 27.38, 19.39), z(17.99));
const vestry = roofed(rect(20.26, 12.75, 23.18, 18.51), z(7.06), rect(21.27, 15.71, 22.36, 16.37), z(8.44));
const tower = rect(1.81, 4.84, 7.78, 10.94);
const roofFoot = octagon(4.8, 7.88, 2.83, 2.86, .83);
const shoulder = octagon(4.73, 7.69, 1.97, 1.99, .61);
const towerMass = union([
  prism(tower, base, z(24.68)),
  loft(tower, roofFoot, z(24.6), z(25.08)),
  loft(roofFoot, shoulder, z(25.01), z(28.67)),
  loft(shoulder, rect(3.95, 6.74, 4.85, 7.64), z(28.59), z(topNap)),
]);
const penants = [2.22, 7.34].flatMap(x => [
  buttress(x, 4.75, 5.73, 1.04, z(23.2)),
  buttress(x, 11.01, 10.01, 1.04, z(23.2)),
]);
const cuts = [
  niche([1.86, 7.87], -90, 1.6, z(5.1), z(8.1), .69),
  niche([1.86, 7.87], -90, 1.77, z(10.91), z(15.28), .57),
  ...[[1.86,7.88,-90], [7.78,7.88,90], [4.77,4.9,0], [4.77,10.89,180]].map(
    ([x,y,dir]) => niche([x,y], dir, 1.42, z(18.61), z(24.0), .65),
  ),
  ...[12.41, 16.45, 20.58].flatMap(x => [
    niche([x, 2.27], 0, 1.28, z(7.4), z(11.75), .55),
    niche([x, 13.48], 180, 1.28, z(7.4), z(11.75), .56),
  ]),
  niche([27.42, -3.94], 0, 1.77, z(7.16), z(13.11), .59),
  niche([27.42, 19.54], 180, 1.77, z(7.16), z(13.11), .59),
  niche([41.62, 7.94], 90, 1.46, z(7.61), z(11.95), .64),
];
const church = onFootprint([towerMass, nave, choir, transept, vestry, ...penants], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "petruskerk-leens",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Petruskerk",
    "origin": [
      220697.12125,
      597456.4185
    ],
    "xAxis": [
      0.9856717,
      0.1686753
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1663100000003037"
    ],
    "description": "Romaanse eenbeukige kruiskerk met lage dwarskappen, halfronde koorsluiting en een latere westtoren met hoekpenanten.",
    "realWorld": {
      "ahnGroundNapM": 4.654,
      "ahnTopNapM": 45.31,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 41.086
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1663100000003037",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/24000",
      "https://www.dbnl.org/tekst/sten009monu04_01/sten009monu04_01_0057.php",
      "https://commons.wikimedia.org/wiki/Category:Petruskerk,_Leens"
    ]
  },
});
