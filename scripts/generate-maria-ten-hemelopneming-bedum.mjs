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

const groundHeight = 0.117;
const topNap = 40.67;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [39.273, 7.409], [34.86, 7.554], [36.477, 8.92], [37.031, 8.318],
  [37.471, 8.819], [36.626, 9.387], [36.796, 10.65], [37.27, 11.041],
  [37.074, 11.614], [36.348, 11.286], [35.246, 12.2], [35.479, 12.707],
  [34.733, 13.259], [34.23, 12.511], [28.345, 12.707], [27.795, 13.473],
  [27.184, 13.045], [27.845, 12.125], [27.772, 9.532], [26.941, 9.559],
  [26.921, 8.822], [23.554, 8.934], [23.575, 9.792], [22.602, 9.823],
  [22.58, 8.98], [18.686, 9.111], [18.705, 9.881], [17.879, 9.91],
  [17.857, 9.031], [13.795, 9.169], [13.815, 9.992], [12.879, 10.021],
  [12.858, 9.151], [9.049, 9.283], [9.069, 10.079], [8.247, 10.11],
  [8.226, 9.237], [7.37, 9.267], [7.312, 6.815], [2.702, 6.981],
  [2.096, 7.835], [1.438, 7.37], [2.222, 6.263], [2.126, 2.589],
  [1.501, 2.147], [2.009, 1.429], [3.177, 2.254], [4.758, 2.195],
  [4.722, 0.877], [5.967, -0.224], [7.971, -0.293], [7.951, -1.076],
  [8.779, -1.106], [8.799, -0.256], [12.746, -0.396], [12.726, -1.185],
  [13.672, -1.143], [13.755, -0.402], [17.551, -0.529], [17.533, -1.275],
  [18.424, -1.304], [18.442, -0.587], [22.294, -0.711], [22.276, -1.421],
  [23.259, -1.452], [23.279, -0.675], [26.731, -0.784], [26.71, -1.472],
  [27.522, -1.497], [27.444, -4.387], [26.986, -4.645], [27.574, -5.379],
  [28.598, -4.551], [34.001, -4.712], [33.983, -5.288], [35.282, -5.326],
  [35.297, -4.841], [38.945, -4.95], [39.268, -5.379], [40.171, -4.87],
  [39.568, -3.927], [39.676, -0.437], [40.711, 0.154], [40.418, 0.764],
  [41.611, 2.62], [42.117, 2.389], [42.565, 3.121], [41.984, 3.543],
  [42.004, 5.499], [42.584, 5.745], [42.433, 6.929], [41.682, 6.759],
  [40.532, 7.528], [40.58, 8.165], [39.489, 8.15],
];

const nave = roofed(rect(5.99, .33, 32.87, 8.37), z(13.45), rect(6.36, 4.31, 32.71, 4.4), z(22.85));
const northAisle = roofed(rect(7.19, 6.83, 27.01, 10.18), z(9.65), rect(7.45, 6.95, 26.95, 7.04), z(16.9));
const southAisle = roofed(rect(6.13, -1.6, 27.89, 2.48), z(9.55), rect(6.5, 2.23, 27.85, 2.33), z(16.35));
const northWing = roofed(rect(27.05, 4.57, 35.03, 13.58), z(10.1), rect(30.32, 4.88, 30.41, 12.95), z(17.35));
const southWing = roofed(rect(26.95, -5.5, 34.52, 4.57), z(10.29), rect(30.06, -4.92, 30.15, 4.17), z(17.4));
const choirPlan = [[31.13, -.4], [39.7, -.52], [42.07, 3.18], [42.07, 5.73], [39.86, 8.0], [31.13, 8.15]];
const choir = roofed(choirPlan, z(10.74), rect(31.4, 3.68, 38.97, 3.77), z(17.92));
const sacristies = [
  roofed(rect(33.81, -5.47, 40.27, .45), z(4.78), rect(34.41, -2.52, 38.23, -2.44), z(8.44)),
  roofed(rect(33.91, 7.72, 37.61, 13.39), z(6.55), rect(35.43, 9.16, 35.52, 12.04), z(8.54)),
  prism(rect(35.97, 5.37, 39.49, 8.21), base, z(7.7)),
];
const tower = rect(2.07, 2.18, 7.45, 6.99);
const bellStage = rect(2.34, 2.38, 7.23, 6.77);
const roofFoot = octagon(4.8, 4.58, 2.35, 2.11, .71);
const shoulder = octagon(4.84, 4.53, 1.53, 1.28, .49);
const stairTowerPlan = [[4.62, 2.54], [4.67, .92], [5.94, -.26], [7.33, -.29], [8.14, 1.01], [7.56, 2.81]];
const towerMass = union([
  prism(tower, base, z(18.8)),
  loft(tower, bellStage, z(18.72), z(19.69)),
  prism(bellStage, z(19.61), z(25.91)),
  loft(bellStage, roofFoot, z(25.81), z(26.22)),
  loft(roofFoot, shoulder, z(26.14), z(29.45)),
  loft(shoulder, rect(4.4, 4.03, 5.3, 4.93), z(29.37), z(topNap)),
  roofed(stairTowerPlan, z(13.3), rect(5.68, .99, 6.61, 1.92), z(17.89)),
]);
const buttresses = [
  ...[8.59, 13.24, 18.0, 22.74, 27.1].map(x => buttress(x, -1.6, .08, 1.11, 7.0)),
  ...[8.67, 13.29, 18.25, 23.09].map(x => buttress(x, 10.22, 8.59, 1.1, 7.0)),
];
const cuts = [
  niche([2.19, 4.56], -90, 1.71, z(.64), z(4.15), .64),
  niche([2.16, 4.56], -90, 1.15, z(6), z(11.2), .59),
  ...[[2.34,4.58,-90], [4.76,2.38,0], [7.23,4.58,90], [4.76,6.77,180]].map(
    ([x,y,dir]) => niche([x,y], dir, 1.45, z(21.12), z(25.1), .57),
  ),
  ...[10.86, 15.72, 20.38, 25.05].flatMap(x => [
    niche([x, -.42], 0, 1.6, z(2.13), z(9.14), .68),
    niche([x, 9.16], 180, 1.54, z(2.13), z(9.14), .61),
  ]),
  niche([30.25, -4.56], 0, 1.81, z(3.46), z(10.02), .64),
  niche([30.19, 12.7], 180, 1.8, z(3.32), z(9.74), .64),
  niche([41.98, 4.57], 90, 1.46, z(3.12), z(10.22), .67),
];
const church = onFootprint([towerMass, nave, northAisle, southAisle, northWing, southWing, choir, ...sacristies, ...buttresses], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "maria-ten-hemelopneming-bedum",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Maria ten Hemelopneming",
    "origin": [
      236149.848375,
      591254.426
    ],
    "xAxis": [
      0.9814973,
      0.1914762
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0005100000001253"
    ],
    "description": "Neogotische Tepekerk met pseudobasilicaal schip, topgevels van het transept, vijfzijdig koor, westtoren en een aangebouwd traptorentje.",
    "realWorld": {
      "ahnGroundNapM": 0.117,
      "ahnTopNapM": 40.38,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 40.553
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0005100000001253",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/510651",
      "https://www.monumenten.nl/monument/510651"
    ]
  },
});
