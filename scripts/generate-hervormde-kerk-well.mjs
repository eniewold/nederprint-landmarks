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

const groundHeight = 4.227;
const spireTop = 29.62;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [2.835,16.234], [2.819,11.5], [2.942,-0.514], [23.349,-0.497],
  [23.344,3.618], [30.915,3.624], [33.387,6.104], [33.384,9.693],
  [31.02,12.05], [23.068,12.045], [23.064,17.823], [17.698,17.819],
  [17.699,16.246],
];

const nave = roofed(rect(2.73, 2.4, 23.46, 12.3), z(12.4), rect(2.82, 7.72, 23.42, 7.81), z(20.16));
const southAisle = roofed(rect(2.73, -.57, 23.46, 3.72), z(10.05), rect(2.81, 3.14, 23.31, 3.23), z(12.6));
const northAisle = roofed(rect(2.69, 10.64, 20.53, 16.31), z(9.65), rect(2.71, 10.98, 20.4, 11.07), z(14.51));
const northAnnex = roofed(rect(17.6, 11.22, 23.45, 17.9), z(9.75), rect(19.99, 12.55, 20.1, 17.59), z(13.12));
const choirPlan = [[22.69, 3.53], [31.02, 3.53], [33.47, 6.04], [33.47, 9.77], [31.14, 12.13], [22.69, 12.13]];
const choir = roofed(choirPlan, z(12.52), rect(23.1, 7.72, 29.77, 7.8), z(18.88));

const tower = rect(2.8, 4.46, 9.16, 11.14);
const cap = octagon(5.85, 7.78, 3.06, 3.2, 1.07);
const shoulder = octagon(5.78, 7.78, 1.73, 1.79, .58);
const towerMass = union([
  prism(tower, base, z(20.11)),
  loft(tower, cap, z(20.05), z(20.68)),
  loft(cap, shoulder, z(20.63), z(23.46)),
  loft(shoulder, rect(4.94, 7.41, 5.84, 8.31), z(23.4), z(spireTop)),
]);
const cuts = [
  niche([2.8, 7.77], -90, 1.43, z(4.79), z(7.8), .67),
  niche([2.8, 7.77], -90, .97, z(11.9), z(14.35)),
  ...[[2.8, 7.81, -90], [5.82, 4.46, 0], [5.82, 11.14, 180]].map(
    ([x, y, direction]) => niche([x, y], direction, 1.4, z(16.89), z(19.7)),
  ),
  ...[6.1, 12.9, 19.3].map(x => niche([x, -.5], 0, 1.55, z(5.8), z(9.68))),
  ...[6.1, 11.5, 15.95].map(x => niche([x, 16.23], 180, 1.56, z(5.6), z(9.25))),
  niche([33.38, 7.83], 90, 1.52, z(6.7), z(12.08)),
];
const church = onFootprint([nave, southAisle, northAisle, northAnnex, choir, towerMass], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "hervormde-kerk-well",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Hervormde Kerk Well",
    "origin": [
      142318.2875,
      417296.57675
    ],
    "xAxis": [
      0.9850941,
      0.1720164
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0263100000010322"
    ],
    "description": "Laatgotische pseudobasiliek met driebeukig schip, herbouwd driezijdig koor en ingebouwde tufstenen en bakstenen toren.",
    "realWorld": {
      "ahnGroundNapM": 4.227,
      "ahnTopNapM": 29.33,
      "estimatedSpireNapM": spireTop,
      "modelHeightM": 25.393
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0263100000010322",
      "https://www.ahn.nl/ahn-viewer",
      "https://www.pdok.nl/introductie/-/article/luchtfoto-pdok",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/8109",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/8110",
      "https://www.kerkwell.nl/go/informatie/adres-en-geschiedenis-kerk-well/"
    ]
  },
});
