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

const groundHeight = 22.47;
const topNap = 70.02;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [31.679, 18.004], [12.389, 18.003], [12.389, 11.836], [3.498, 11.835],
  [3.499, 2.961], [12.388, 2.959], [12.389, -3.662], [39.786, -3.662],
  [41.814, -1.632], [41.814, 1.145], [40.405, 2.554], [45.311, 2.554],
  [47.957, 5.201], [47.957, 8.905], [45.336, 11.527], [40.472, 11.528],
  [41.757, 12.813], [41.758, 15.826], [40.555, 17.027], [40.814, 21.515],
  [39.565, 22.472], [31.747, 22.484],
];

const navePlan = [[10.9, 2.45], [45.34, 2.45], [48.02, 5.12], [48.02, 8.95], [45.36, 11.6], [10.9, 11.6]];
const nave = roofed(navePlan, z(35.3), rect(11.9, 6.98, 45.39, 7.07), z(41.8));
const southPlan = [[12.2, -3.73], [39.78, -3.73], [41.89, -1.65], [41.89, 1.16], [40.3, 2.73], [12.2, 2.86]];
const southAisle = roofed(southPlan, z(35.33), rect(12.3, -.28, 39.97, -.19), z(41.05));
const northPlan = [[12.2, 11.03], [40.38, 11.32], [41.83, 12.77], [41.83, 15.91], [39.78, 18.05], [12.2, 18.08]];
const northAisle = roofed(northPlan, z(34.95), rect(12.31, 14.37, 39.84, 14.46), z(41.08));
const sacristy = roofed(rect(31.55, 17.45, 40.9, 22.56), z(25.44), rect(32, 18.49, 40.65, 18.64), z(25.86));
const tower = rect(3.47, 2.94, 12.46, 11.87);
const bellStage = rect(3.65, 3.12, 12.28, 11.69);
const roofFoot = octagon(7.96, 7.42, 4.23, 4.18, 1.14);
const shoulder = octagon(7.79, 7.46, 2.57, 2.56, .71);
const towerMass = union([
  prism(tower, base, z(43.2)),
  loft(tower, bellStage, z(43.12), z(44.23)),
  prism(bellStage, z(44.17), z(54.95)),
  loft(bellStage, roofFoot, z(54.85), z(55.2)),
  loft(roofFoot, shoulder, z(55.13), z(59.3)),
  loft(shoulder, rect(7.01, 7.01, 7.91, 7.91), z(59.22), z(topNap)),
]);
const cuts = [
  niche([3.5, 7.4], -90, 2.48, z(23), z(28.52), .77),
  niche([3.5, 7.4], -90, 1.87, z(31.1), z(36.8), .65),
  ...[[3.65,7.4,-90], [12.28,7.4,90], [7.95,3.12,0], [7.95,11.69,180]].flatMap(
    ([x,y,d]) => [-1.4, 1.4].map(shift => niche([x + (d % 180 === 0 ? shift : 0), y + (d % 180 === 0 ? 0 : shift)], d, 1.33, z(47.3), z(52.4), .61)),
  ),
  ...[16.2, 22.1, 28.1, 34.1, 38.05].flatMap(x => [
    niche([x, -3.66], 0, 1.9, z(25.9), z(34), .72),
    niche([x, 18], 180, 1.9, z(25.9), z(34), .65),
  ]),
  niche([47.96, 7.05], 90, 1.94, z(26.9), z(35.0), .65),
];
const church = onFootprint([towerMass, nave, northAisle, southAisle, sacristy], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-oswalduskerk-zeddam",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Oswalduskerk",
    "origin": [
      214763.2095,
      435360.483
    ],
    "xAxis": [
      0.9589828,
      0.2834644
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1955100000009847"
    ],
    "description": "Neogotische driebeukige hallenkerk met drie evenwijdige kappen, polygonale koorsluitingen en een forse middeleeuwse westtoren.",
    "realWorld": {
      "ahnGroundNapM": 22.47,
      "ahnTopNapM": 69.79,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 47.55
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1955100000009847",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/9289",
      "https://www.berghapedia.nl/index.php/Sint_Oswalduskerk",
      "https://achterhoek.nl/Sint-Oswalduskerk-Zeddam"
    ]
  },
});
