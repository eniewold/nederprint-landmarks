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

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 0.601;
const topNap = 26.93;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [1.814, -0.648], [7.314, -0.629], [7.314, -2.577], [23.713, -2.577],
  [27.673, -1.592], [29.279, 1.964], [28.081, 5.402], [23.712, 6.852],
  [7.313, 6.852], [7.312, 5.083], [1.814, 5.083],
];

const nave = roofed(rect(6.83, -2.64, 24.79, 6.94), z(6.87), rect(7.0, 2.12, 24.6, 2.21), z(12.86));
const choirPlan = [[22.31, -2.64], [23.73, -2.64], [27.73, -1.65], [29.34, 1.96], [28.14, 5.46], [23.76, 6.92], [22.31, 6.92]];
const choir = roofed(choirPlan, z(7.01), rect(22.7, 2.11, 25.76, 2.2), z(12.66));

const tower = rect(1.78, -.69, 7.34, 5.15);
const bellStage = rect(1.93, -.53, 7.19, 4.99);
const towerMass = union([
  prism(tower, base, z(12.5)),
  loft(tower, bellStage, z(12.43), z(13.13)),
  prism(bellStage, z(13.05), z(20.89)),
  loft(bellStage, rect(4.01, 1.88, 4.91, 2.78), z(20.8), z(topNap)),
]);
const cuts = [
  niche([1.81, 2.12], -90, 1.63, z(1.09), z(4.46), .64),
  niche([1.81, 2.12], -90, 1.21, z(7.85), z(10.04)),
  ...[[1.93,2.25,-90], [7.19,2.25,90], [4.57,-.53,0], [4.57,4.99,180]].map(
    ([x,y,dir]) => niche([x,y], dir, 1.38, z(16.5), z(20.04), .62),
  ),
  ...[10.41, 14.51, 18.73, 22.43].flatMap(x => [
    niche([x, -2.58], 0, 1.44, z(2.42), z(6.41), .58),
    niche([x, 6.85], 180, 1.44, z(2.42), z(6.41), .58),
  ]),
  niche([29.03, 1.96], 90, 1.28, z(3.21), z(6.57), .65),
];
const church = onFootprint([towerMass, nave, choir], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "stefanuskerk-groningen",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Stefanuskerk",
    "origin": [
      237803.39125,
      584891.047
    ],
    "xAxis": [
      0.9417943,
      0.3361896
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0014100010958192"
    ],
    "description": "Stefanuskerk in Noorddijk met eenbeukig schip, lager veelhoekig koor en een vierkante westtoren met piramidedak.",
    "realWorld": {
      "ahnGroundNapM": 0.601,
      "ahnTopNapM": 26.66,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 26.329
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010958192",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/18760",
      "https://damsterboord.nl/wp-content/uploads/2024/04/Infobrochure-Stefanuskerk.pdf",
      "https://commons.wikimedia.org/wiki/Category:Stephanuskerk_(Noorddijk)",
      "https://www.kerkvaan.nl/groningen/911-noorddijk.html"
    ]
  },
});
