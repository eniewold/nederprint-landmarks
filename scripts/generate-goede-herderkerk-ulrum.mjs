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

const groundHeight = 0.787;
const topNap = 25.89;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [4.032, 25.023], [1.412, 24.987], [1.398, 20.883], [0.38, 20.869],
  [0.374, 18.98], [-0.146, 18.972], [-0.17, 12.218], [0.481, 12.227],
  [0.471, 9.834], [1.621, 9.85], [1.803, 1.615], [7.108, 1.698],
  [7.143, 0.099], [10.917, 0.155], [10.883, 1.655], [15.491, 1.722],
  [15.52, 9.659], [25.787, 9.806], [25.509, 22.005], [15.178, 21.855],
  [15.136, 23.638], [16.733, 23.66], [16.701, 25.023],
];

const mainHall = roofed(rect(1.52, 1.54, 15.55, 24.21), z(7.06), rect(8.71, 2.77, 8.80, 23.15), z(14.37));
const transept = roofed(rect(8.64, 9.59, 25.87, 22.07), z(7.74), rect(8.91, 15.79, 25.67, 15.9), z(13.87));
const westEntry = roofed(rect(-.23, 12.16, 5.32, 20.95), z(6.77), rect(.23, 15.24, 5.09, 15.34), z(12.15));
const rearAnnex = roofed(rect(1.36, 20.8, 16.8, 25.09), z(6.42), rect(4.48, 22.73, 15.37, 23.07), z(9.6));
const southPorches = [
  roofed(rect(1.73, 1.56, 7.55, 3.75), z(5.37), rect(2.68, 2.64, 7.19, 2.73), z(6.92)),
  roofed(rect(10.72, 1.56, 15.52, 3.75), z(5.37), rect(11.34, 2.64, 14.88, 2.73), z(6.92)),
];
const tower = rect(7.09, .04, 10.95, 4.31);
const stage = rect(7.18, .16, 10.84, 4.2);
const roofFoot = octagon(9.01, 2.17, 1.77, 1.94, .64);
const shoulder = octagon(9.02, 1.92, 1.28, 1.27, .41);
const towerMass = union([
  prism(tower, base, z(11.82)),
  loft(tower, stage, z(11.75), z(12.2)),
  prism(stage, z(12.13), z(16.71)),
  loft(stage, roofFoot, z(16.63), z(17.18)),
  loft(roofFoot, shoulder, z(17.09), z(20.24)),
  loft(shoulder, rect(8.59, 1.1, 9.49, 2), z(20.15), z(topNap)),
]);
const eastGable = roofed(rect(24.51, 10.34, 25.82, 21.51), z(7.43), rect(24.62, 15.8, 25.76, 15.91), z(14.26));
const cuts = [
  niche([9.01, .13], 0, 1.67, z(1.14), z(4.6), .64),
  niche([9.01, .16], 0, 1.64, z(6.38), z(10.41), .66),
  ...[[9.01,.16,0], [7.18,2.09,-90], [10.84,2.09,90]].map(
    ([x,y,dir]) => niche([x,y], dir, 1.17, z(13.33), z(16.15), .63),
  ),
  ...[5.43, 8.04].flatMap(y => [niche([1.66, y], -90, 1.28, z(2.58), z(6.63), .61),
    niche([15.49, y], 90, 1.28, z(2.58), z(6.63), .61)]),
  ...[17.45, 20.36, 23.22].flatMap(x => [
    niche([x, 9.72], 0, 1.49, z(2.58), z(7.22), .66),
    niche([x, 21.96], 180, 1.49, z(2.58), z(7.22), .66),
  ]),
  niche([25.64, 15.81], 90, 2.18, z(2.98), z(8.72), .65),
  niche([25.63, 15.81], 90, .92, z(10.24), z(12.03), .47),
];
const church = onFootprint([mainHall, transept, westEntry, rearAnnex, eastGable, towerMass, ...southPorches], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "goede-herderkerk-ulrum",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Goede Herderkerk",
    "origin": [
      218064.69325,
      597438.3305
    ],
    "xAxis": [
      0.9999035,
      -0.0138919
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1663100000006492"
    ],
    "description": "Gereformeerde kerk van L. Reitsma met samengesteld zadel-wolfsdak, dwarsschip met tuitgevel, uitgebouwde zuidtoren en latere aanbouwen.",
    "realWorld": {
      "ahnGroundNapM": 0.787,
      "ahnTopNapM": 25.38,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 25.103
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1663100000006492",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/509489",
      "https://www.monumenten.nl/monument/509489",
      "https://reliwiki.nl/index.php/Ulrum,_Leensterweg_1_-_Goede_Herderkerk"
    ]
  },
});
