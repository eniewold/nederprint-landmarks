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

const groundHeight = 28.608;
const topNap = 63.93;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [34.077, 38.313], [33.277, 38.315], [33.274, 37.044], [29.791, 36.97],
  [29.793, 38.24], [28.993, 38.242], [28.992, 36.971], [25.182, 36.978],
  [25.18, 38.247], [24.369, 38.246], [24.371, 36.976], [19.846, 36.969],
  [19.83, 38.238], [18.914, 38.228], [18.937, 37.071], [15.157, 37.076],
  [15.158, 38.345], [14.36, 38.347], [14.357, 37.076], [10.547, 37.083],
  [10.546, 38.351], [9.735, 38.35], [9.738, 37.081], [5.211, 37.073],
  [5.196, 38.343], [4.278, 38.332], [4.303, 37.175], [3.121, 37.166],
  [3.125, 36.155], [4.257, 36.162], [4.287, 29.572], [3.138, 29.546],
  [3.237, 28.409], [2.748, 28.4], [2.764, 27.486], [3.254, 27.496],
  [3.273, 26.677], [3.505, 26.42], [3.484, 24.211], [3.252, 23.976],
  [3.268, 23.162], [2.717, 23.161], [2.721, 22.233], [3.241, 22.234],
  [3.271, 21.163], [4.401, 21.197], [4.356, 14.246], [3.208, 14.277],
  [3.185, 13.517], [4.327, 13.517], [4.328, 12.237], [5.139, 12.237],
  [5.138, 13.518], [9.687, 13.517], [9.688, 12.236], [10.499, 12.237],
  [10.498, 13.517], [14.298, 13.516], [14.298, 12.238], [15.109, 12.236],
  [15.107, 13.516], [18.887, 13.517], [18.888, 12.238], [19.697, 12.238],
  [19.698, 13.516], [23.537, 13.517], [23.537, 12.238], [24.348, 12.238],
  [24.348, 13.517], [28.178, 13.517], [28.179, 12.236], [28.988, 12.238],
  [28.987, 10.117], [25.988, 10.116], [25.989, -2.182], [45.243, -2.182],
  [45.241, 4.157], [38.277, 4.157], [38.278, 10.113], [33.277, 10.122],
  [33.29, 12.345], [34.054, 12.203], [34.072, 13.468], [35.329, 13.496],
  [35.335, 14.301], [34.067, 14.312], [34.076, 15.56], [40.879, 15.539],
  [40.91, 16.783], [41.62, 16.767], [41.62, 18.867], [39.8, 18.866],
  [39.8, 20.977], [40.272, 19.82], [41.076, 20.099], [40.557, 21.306],
  [42.458, 23.136], [43.59, 22.74], [43.891, 23.51], [42.726, 23.965],
  [42.726, 26.536], [43.916, 27.058], [43.58, 27.825], [42.442, 27.326],
  [40.566, 29.176], [41.076, 30.404], [40.307, 30.726], [39.783, 29.567],
  [37.532, 29.582], [37.498, 30.787], [36.684, 30.793], [36.678, 29.773],
  [34.145, 29.604], [34.085, 36.245], [35.346, 36.214], [35.365, 37.038],
  [34.085, 37.045],
];

const nave = roofed(rect(7.86, 20.48, 34.56, 30.21), z(40.03), rect(8.13, 25.24, 34.51, 25.33), z(46.49));
const choirPlan = [[32.85, 20.38], [39.78, 20.55], [42.85, 23.8], [42.86, 26.65], [39.88, 29.81], [32.84, 30.16]];
const choir = roofed(choirPlan, z(39.47), rect(33.07, 25.23, 39.9, 25.32), z(47.2));
const aisles = [
  prism(rect(3.1, 12.13, 35.41, 22.58), base, z(39.97)),
  prism(rect(3.1, 28.35, 35.45, 38.41), base, z(40.02)),
];
const travees = [[3.09, 8.28], [7.88, 12.91], [12.51, 17.59], [17.12, 22.14],
  [21.72, 26.81], [26.38, 31.52], [30.98, 35.44]];
const crossRoofs = travees.flatMap(([l, r]) => {
  const x = (l + r) / 2;
  return [
    roofed(rect(l, 13.4, r, 22), z(40.07), rect(x - .046, 13.62, x + .046, 21.67), z(44.01)),
    roofed(rect(l, 28.69, r, 37.14), z(40.12), rect(x - .047, 29.14, x + .047, 36.87), z(43.95)),
  ];
});
const annexes = [
  prism(rect(25.95, -2.25, 45.3, 13.75), base, z(32.87)),
  roofed(rect(33.78, 15.47, 41.7, 21.13), z(33.44), rect(34.15, 17.88, 39.85, 17.99), z(36.16)),
];
const tower = rect(2.71, 21.08, 10.15, 29.79);
const upperStage = rect(3.09, 21.54, 9.82, 29.34);
const caps = octagon(6.7, 25.39, 3.06, 3.63, 1.14);
const shoulder = octagon(6.72, 25.35, 1.69, 1.99, .66);
const towerMass = union([
  prism(tower, base, z(40.32)),
  loft(tower, upperStage, z(40.25), z(41.38)),
  prism(upperStage, z(41.3), z(52.15)),
  loft(upperStage, caps, z(52.08), z(52.64)),
  loft(caps, shoulder, z(52.55), z(56.48)),
  loft(shoulder, rect(6.25, 24.9, 7.15, 25.8), z(56.40), z(topNap)),
]);
const cuts = [
  niche([3.47, 25.31], -90, 2.26, z(29.04), z(34.51), .75),
  niche([3.28, 25.31], -90, 2.17, z(36.35), z(42.06), .65),
  ...[-1.28, 1.28].flatMap(d => [
    niche([3.24, 25.39+d], -90, 1.39, z(45), z(50.28), .69),
    niche([6.7+d, 21.54], 0, 1.39, z(45), z(50.28), .69),
    niche([6.7+d, 29.34], 180, 1.39, z(45), z(50.28), .69),
  ]),
  ...[7.1, 11.92, 16.65, 21.82, 26.7, 31.59].flatMap(x => [
    niche([x, x > 29 ? 12.32 : 13.52], 0, 1.72, z(30.76), z(38.56), .65),
    niche([x, 37.05], 180, 1.72, z(30.76), z(38.56), .65),
  ]),
  niche([42.73, 25.23], 90, 1.71, z(32.21), z(38.77), .65),
];
const church = onFootprint([towerMass, nave, choir, ...aisles, ...crossRoofs, ...annexes], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "heilige-nicolaas-heythuysen",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Heilige Nicolaas",
    "origin": [
      190802.567,
      362362.585
    ],
    "xAxis": [
      0.9964936,
      0.0836687
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1640100000009754"
    ],
    "description": "Driebeukige hallenkerk met een rij dwarskappen op beide zijbeuken, een vijfzijdig koor en een half ingebouwde westtoren met naaldspits.",
    "realWorld": {
      "ahnGroundNapM": 28.608,
      "ahnTopNapM": 53.27,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 35.322
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1640100000009754",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/22127",
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/22127",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/heythuysen/nicolaas",
      "https://www.sociaaldomein-limburgnoord.nl/contactgegevens-gemeente/Gemeente%20Leudal"
    ]
  },
});
