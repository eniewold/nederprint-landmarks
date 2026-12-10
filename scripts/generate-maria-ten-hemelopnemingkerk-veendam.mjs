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

const groundHeight = 1.874;
const topNap = 28.72;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [30.448, 40.82], [7.771, 40.818], [7.771, 42.093], [5.264, 42.094],
  [5.264, 40.91], [0.267, 40.911], [0.268, 37.08], [-3.826, 37.081],
  [-3.825, 38.953], [-6.372, 38.953], [-6.373, 37.021], [-7.936, 37.02],
  [-7.935, 23.637], [-0.075, 23.636], [-0.074, 23.355], [0.848, 23.355],
  [0.849, 23.1], [5.7, 23.101], [5.7, 23.741], [7.57, 23.741],
  [7.571, 24.679], [20.38, 24.679], [20.379, 20.24], [23.743, 20.239],
  [23.745, 14.647], [25.283, 14.647], [25.283, 10.883], [32.42, 10.883],
  [32.42, 20.398], [30.449, 20.397],
];

const hall = roofed(rect(-.16, 24.39, 30.53, 41.98), z(10.47), rect(-.08, 32.8, 30.48, 32.91), z(19.09));
const rearBlock = roofed(rect(-8.02, 28.60, .46, 37.17), z(13.71), rect(-7.93, 32.78, .43, 32.9), z(18.34));
const rearService = roofed(rect(-8.02, 23.55, .28, 29.15), z(7.43), rect(-7.09, 26.09, -.16, 26.18), z(10.34));
const serviceRoom = prism(rect(20.27, 14.56, 30.51, 24.98), base, z(5.96));
const sideHall = roofed(rect(23.67, 10.77, 32.49, 20.48), z(8.35), rect(28.68, 11.08, 28.77, 20.39), z(11.53));
const rearVestibule = roofed(rect(-6.48, 36.48, .46, 41.03), z(5.31), rect(-3.75, 38.05, -.13, 38.16), z(10.42));

const facadeProfile = [
  [-8.28, base], [8, base], [8, z(11.23)], [5.66, z(11.68)], [4.1, z(13.03)],
  [3.27, z(15.39)], [3.18, z(19.42)], [0, z(20.28)], [-3.18, z(19.42)],
  [-3.27, z(15.39)], [-4.1, z(13.03)], [-5.71, z(11.68)], [-8.28, z(11.23)],
];
const facade = prism(facadeProfile, -.73, .22).rotate([90, 0, 90]).translate([30.34, 32.87, 0]);
const turret = rect(1.11, 31.7, 3.7, 34.18);
const cap = octagon(2.4, 32.94, 1.21, 1.17, .41);
const shoulder = octagon(2.38, 32.83, .77, .77, .24);
const roofTurret = union([
  prism(turret, z(16.45), z(22.7)),
  loft(turret, cap, z(22.63), z(23.05)),
  loft(cap, shoulder, z(22.97), z(24.68)),
  loft(shoulder, rect(1.91, 32.32, 2.81, 33.22), z(24.60), z(topNap)),
]);
const cuts = [
  niche([30.45, 32.88], 90, 2.14, z(2.3), z(6.54), .76),
  ...[-1.28, 1.28].map(y => niche([30.45, 32.88 + y], 90, 1.4, z(8.8), z(16.39), .58)),
  ...[-5.48, 5.48].map(y => niche([30.45, 32.88 + y], 90, 1.84, z(4.48), z(11.25), .59)),
  ...[3.29, 8.15, 13.04, 17.82, 22.68, 27.1].flatMap(x => [
    niche([x, 24.67], 0, 1.59, z(4.4), z(10.12), .56),
    niche([x, 40.82], 180, 1.59, z(4.4), z(10.12), .56),
  ]),
  niche([2.4, 31.7], 0, 1.08, z(20.14), z(22.41), .42),
  niche([2.4, 34.18], 180, 1.08, z(20.14), z(22.41), .42),
  niche([3.7, 32.94], 90, 1.08, z(20.14), z(22.41), .42),
];
const church = onFootprint([hall, rearBlock, rearService, serviceRoom, sideHall, rearVestibule, facade, roofTurret], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "maria-ten-hemelopnemingkerk-veendam",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Maria ten Hemelopnemingkerk",
    "origin": [
      254553.585,
      568922.939
    ],
    "xAxis": [
      0.9480085,
      -0.318245
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0047100000265410"
    ],
    "description": "Waterstaatskerk met brede zaalkap, klassieke voorgevel met middenfronton, een slanke dakruiter en lagere aanbouwen.",
    "realWorld": {
      "ahnGroundNapM": 1.874,
      "ahnTopNapM": 27.82,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 26.846
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0047100000265410",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/36877",
      "https://www.heiligenorbertusparochie.nl/veendam/historie/",
      "https://www.heiligenorbertusparochie.nl/veendam/"
    ]
  },
});
