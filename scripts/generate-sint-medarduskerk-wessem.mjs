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

const groundHeight = 24.205;
const topNap = 58.92;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [5.672, 29.947], [5.672, 30.817], [4.753, 30.817], [4.752, 29.946],
  [1.612, 29.946], [1.613, 30.816], [0.703, 30.815], [0.703, 29.945],
  [-2.498, 29.943], [-2.498, 30.803], [-3.418, 30.803], [-3.418, 30.016],
  [-4.184, 30.021], [-4.163, 29.187], [-3.419, 29.128], [-3.374, 25.647],
  [-6.322, 25.667], [-6.308, 18.002], [-3.416, 18.055], [-3.369, 14.623],
  [-4.135, 14.618], [-4.161, 13.817], [-3.379, 13.782], [-3.387, 12.971],
  [-2.478, 12.948], [-2.456, 13.747], [0.732, 13.664], [0.712, 12.865],
  [1.611, 12.84], [1.632, 13.64], [4.891, 13.556], [4.871, 12.766],
  [5.789, 12.742], [5.81, 13.522], [8.978, 13.438], [8.959, 12.659],
  [9.989, 12.633], [10.01, 13.422], [13.808, 13.323], [13.788, 12.534],
  [14.712, 12.509], [14.74, 12.608], [14.757, 13.299], [17.876, 13.217],
  [17.856, 12.456], [18.836, 12.432], [18.857, 13.221], [21.575, 13.15],
  [21.555, 12.37], [22.575, 12.343], [22.596, 13.124], [26.354, 13.026],
  [26.333, 12.236], [26.693, 12.228], [26.667, 11.247], [31.777, 11.134],
  [31.926, 16.872], [31.987, 16.871], [32.009, 17.72], [33.537, 17.681],
  [34.188, 17.814], [33.978, 18.833], [35.726, 18.337], [36.236, 18.654],
  [35.688, 19.538], [37.364, 20.128], [37.583, 20.796], [36.595, 21.119],
  [37.666, 22.502], [37.481, 23.086], [36.491, 22.77], [36.497, 24.667],
  [35.977, 25.045], [35.366, 24.202], [34.39, 25.715], [33.79, 25.826],
  [33.606, 24.843], [32.176, 24.847], [32.173, 28.298], [32.853, 28.299],
  [32.853, 28.908], [32.152, 28.908], [32.151, 33.116], [27.222, 33.116],
  [27.223, 30.965], [26.772, 30.965], [26.773, 30.015], [23.022, 30.014],
  [23.023, 30.964], [21.983, 30.964], [21.983, 29.995], [19.012, 29.992],
  [19.012, 30.913], [17.983, 30.911], [17.982, 29.972], [14.823, 29.971],
  [14.823, 30.87], [13.763, 30.871], [13.763, 29.98], [10.063, 29.979],
  [10.062, 30.809], [9.122, 30.809], [9.122, 29.948],
];

const nave = roofed(rect(-.11, 16.13, 28.36, 27.56), z(33.88), rect(.15, 21.64, 28.31, 21.73), z(40.63));
const southAisle = roofed(rect(-4.22, 12.21, 28.09, 17.86), z(30.58), rect(-3.92, 16.32, 27.84, 16.41), z(32.33));
const northAisle = roofed(rect(-4.25, 26.33, 28.1, 31.03), z(29.59), rect(-4.03, 27.08, 27.95, 27.18), z(32.34));
const choirPlan = [[26.52, 17.24], [33.15, 17.24], [35.93, 18.89], [37.17, 21.32], [37.24, 23.27], [35.59, 24.7], [33.77, 25.11], [26.52, 25.92]];
const choir = roofed(choirPlan, z(32.06), rect(26.77, 21.57, 34.18, 21.66), z(38.1));
const chapels = [
  roofed(rect(26.51, 11.06, 34.24, 18.88), z(27.84), rect(26.88, 16.97, 33.61, 17.06), z(32.5)),
  roofed(rect(26.97, 24.77, 32.92, 33.2), z(28.11), rect(27.16, 25.22, 32.78, 25.31), z(32.65)),
];
const tower = rect(-6.37, 17.95, 1.87, 25.78);
const bellStage = rect(-6.17, 18.12, 1.64, 25.61);
const roofFoot = octagon(-2.27, 21.85, 3.74, 3.53, 1.14);
const shoulder = octagon(-2.24, 21.77, 1.94, 1.95, .65);
const towerMass = union([
  prism(tower, base, z(36.85)),
  loft(tower, bellStage, z(36.77), z(37.56)),
  prism(bellStage, z(37.47), z(45.46)),
  loft(bellStage, roofFoot, z(45.37), z(45.93)),
  loft(roofFoot, shoulder, z(45.84), z(49.34)),
  loft(shoulder, rect(-2.69, 21.32, -1.79, 22.22), z(49.24), z(topNap)),
]);
const cuts = [
  niche([-6.31, 21.84], -90, 1.24, z(32.11), z(35.34), .61),
  ...[[-6.17,21.86,-90], [1.64,21.86,90], [-2.27,18.12,0], [-2.27,25.61,180]].map(
    ([x,y,dir]) => niche([x,y], dir, 2.12, z(39.53), z(44.03), .7),
  ),
  ...[-.3, 3.27, 7.33, 11.93, 16.25, 20.25, 24.59].flatMap(x => [
    niche([x, 13.42], 0, 1.49, z(25.5), z(31.48), .59),
    niche([x, 29.97], 180, 1.49, z(25.5), z(31.62), .59),
  ]),
  niche([36.64, 21.89], 90, 1.35, z(26.01), z(31.82), .62),
];
const church = onFootprint([towerMass, nave, southAisle, northAisle, choir, ...chapels], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-medarduskerk-wessem",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Medarduskerk",
    "origin": [
      189410.457625,
      352160.558
    ],
    "xAxis": [
      0.9437444,
      -0.3306757
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1641100001084135"
    ],
    "description": "Driebeukige Sint-Medarduskerk met westtoren uit de wederopbouw, lagere zijbeuken en een vijfzijdig koor met aangrenzende kapellen.",
    "realWorld": {
      "ahnGroundNapM": 24.205,
      "ahnTopNapM": 48.23,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 34.715
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1641100001084135",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/38678",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/wessem/medardus",
      "https://www.openmonumentendag.nl/monument/rk-kerk-h-medardus/",
      "https://commons.wikimedia.org/wiki/Category:Medarduskerk,_Wessem"
    ]
  },
});
