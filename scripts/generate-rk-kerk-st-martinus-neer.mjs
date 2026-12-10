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

const groundHeight = 23.955;
const topNap = 70.12;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [2.66, 23.183], [2.566, 16.254], [4.023, 16.299], [4.072, 15.29],
  [4.689, 15.263], [4.758, 13.413], [4.277, 13.349], [4.267, 9.598],
  [4.704, 9.598], [4.72, 7.924], [3.98, 7.602], [3.606, 6.885],
  [3.77, 6.093], [4.397, 5.583], [5.205, 5.581], [5.177, 2.262],
  [10.053, 2.235], [10.06, 2.56], [12.908, 2.521], [12.971, 1.65],
  [13.767, 1.675], [13.77, 2.558], [16.659, 2.547], [16.666, 1.646],
  [17.431, 1.641], [17.495, 2.56], [20.001, 2.521], [20.032, -0.82],
  [20.105, -0.817], [20.117, -1.371], [20.919, -1.394], [20.914, -0.816],
  [23.946, -0.824], [23.923, -2.074], [24.142, -2.089], [24.151, -2.771],
  [25.053, -2.758], [25.049, -2.079], [32.436, -2.091], [32.439, -2.766],
  [33.349, -2.772], [33.354, -2.101], [33.565, -2.098], [33.574, -0.858],
  [36.64, -0.824], [36.616, -1.39], [37.408, -1.386], [37.416, -0.832],
  [37.635, -0.831], [37.597, 2.45], [43.475, 2.46], [43.535, 6.047],
  [43.709, 6.05], [43.709, 7.085], [45.505, 7.68], [46.134, 6.85],
  [46.768, 7.312], [46.154, 8.124], [47.318, 9.678], [48.28, 9.355],
  [48.528, 10.109], [47.554, 10.428], [47.547, 12.355], [48.535, 12.662],
  [48.282, 13.403], [47.308, 13.098], [46.189, 14.649], [46.801, 15.473],
  [46.162, 15.931], [45.524, 15.104], [43.753, 15.701], [43.767, 16.745],
  [43.535, 16.772], [43.553, 19.719], [46.487, 19.617], [46.495, 25.857],
  [37.028, 25.864], [37.028, 24.257], [36.737, 24.273], [36.733, 23.697],
  [33.712, 23.704], [33.723, 24.934], [33.496, 24.947], [33.524, 25.614],
  [32.604, 25.626], [32.589, 24.951], [30.018, 24.956], [29.45, 28.916],
  [33.456, 29.49], [32.347, 37.232], [30.833, 36.985], [30.776, 37.29],
  [28.167, 36.953], [28.211, 36.657], [26.781, 36.452], [26.739, 36.747],
  [22.147, 36.121], [22.192, 35.832], [20.792, 35.608], [20.747, 35.879],
  [18.135, 35.512], [18.182, 35.225], [16.744, 35.023], [16.705, 35.306],
  [11.396, 34.564], [11.796, 31.65], [11.481, 31.605], [11.904, 28.535],
  [12.295, 28.588], [12.696, 25.673], [18.025, 26.406], [17.91, 27.239],
  [20.456, 27.589], [20.911, 24.283], [20.233, 24.284], [20.216, 23.721],
  [20.12, 23.693], [20.123, 20.348], [17.553, 20.39], [17.524, 21.278],
  [16.754, 21.268], [16.739, 20.394], [13.813, 20.374], [13.818, 21.279],
  [13.032, 21.279], [13.027, 20.373], [9.598, 20.501], [9.582, 23.111],
];

const nave = roofed(rect(4.23, 5.85, 29.43, 16.92), z(39.96), rect(4.31, 11.36, 29.33, 11.45), z(47.52));
const southAisle = roofed(rect(4.19, 1.58, 24.54, 7.39), z(32.25), rect(4.61, 6.4, 24.38, 6.5), z(35.19));
const northAisle = roofed(rect(4.21, 15.32, 24.52, 21.35), z(32.33), rect(4.65, 16.68, 24.34, 16.79), z(35.18));
const transept = roofed(rect(23.86, -2.86, 33.65, 25.69), z(40.16), rect(28.71, -2.72, 28.8, 24.97), z(47.64));
const transeptAisles = [
  roofed(rect(19.98, -.89, 24.69, 24.37), z(32.59), rect(24.2, -.57, 24.29, 24.19), z(35.17)),
  roofed(rect(33.11, -.96, 37.7, 24.42), z(32.39), rect(33.62, -.71, 33.72, 24.1), z(35.25)),
];
const choirPlan = [[28.04, 6.08], [43.74, 6.08], [46.16, 8.01], [47.62, 10.33], [47.61, 12.63], [46.14, 14.81], [43.73, 16.81], [28.04, 16.9]];
const choir = roofed(choirPlan, z(39.54), rect(28.45, 11.22, 43.26, 11.32), z(47.44));
const southAnnex = prism(rect(37.39, 2.4, 43.75, 6.92), base, z(29.88));
const northAnnex = roofed(rect(36.47, 16.03, 46.57, 25.96), z(31.99), rect(37.19, 22.21, 46.13, 22.33), z(36.3));
const parishPlan = [[11.3, 34.66], [12.58, 25.54], [21.14, 24.18], [29.99, 24.89], [29.51, 28.88], [33.55, 29.43], [32.42, 37.36]];
const parish = roofed(parishPlan, z(28.67), rect(14.86, 30.97, 30.26, 31.15), z(31.33));
const parishEnd = roofed(rect(11.4, 25.52, 18.42, 35.62), z(31.23), rect(14.65, 26.17, 14.74, 34.81), z(34.52));

const stairFoot = octagon(4.69, 6.83, 1.15, 1.28, .36);
const stairs = union([
  prism(stairFoot, base, z(44.36)),
  loft(stairFoot, rect(4.28, 6.39, 5.18, 7.29), z(44.27), z(48.02)),
]);
const crossingFoot = octagon(28.77, 11.4, 1.15, 1.16, .43);
const crossing = union([
  prism(crossingFoot, z(44.91), z(51.37)),
  loft(crossingFoot, rect(28.32, 10.95, 29.22, 11.85), z(51.29), z(56.62)),
]);
const tower = rect(2.49, 16.2, 9.65, 23.22);
const bellStage = rect(2.73, 16.4, 9.43, 22.97);
const roofFoot = octagon(6.09, 19.7, 3.25, 3.15, 1.03);
const shoulder = octagon(6.24, 19.73, 1.86, 1.79, .61);
const towerMass = union([
  prism(tower, base, z(47.99)),
  loft(tower, bellStage, z(47.92), z(48.54)),
  prism(bellStage, z(48.46), z(53.42)),
  loft(bellStage, roofFoot, z(53.33), z(53.82)),
  loft(roofFoot, shoulder, z(53.73), z(58.71)),
  loft(shoulder, rect(6.05, 19.28, 6.95, 20.18), z(58.63), z(topNap)),
]);
const cuts = [
  niche([2.62, 19.68], -90, 2.08, z(24.54), z(29.4), .71),
  ...[[2.73,19.69,-90], [9.43,19.69,90], [6.11,16.4,0], [6.11,22.97,180]].flatMap(
    ([x,y,dir]) => [-1.17,1.17].map(o => niche([x+(dir%180===0?o:0), y+(dir%180===0?0:o)], dir, 1.26, z(48.93), z(52.88), .63)),
  ),
  ...[9.05, 11.4, 13.74].map(y => niche([4.32, y], -90, 1.39, z(36), z(42.32), .6)),
  ...[11.58, 15.2, 18.89].flatMap(x => [
    niche([x, 2.29], 0, 1.38, z(25.78), z(31.98), .61),
    niche([x, 20.38], 180, 1.38, z(25.78), z(31.98), .61),
  ]),
  niche([7.9, 2.29], 0, 1.38, z(25.78), z(31.98), .61),
  niche([28.74, -2.09], 0, 2.02, z(27.32), z(39.83), .68),
  niche([28.81, 25.69], 180, 2.03, z(34.15), z(39.83), .68),
  niche([47.56, 11.41], 90, 1.68, z(28.77), z(37.35), .68),
];
const church = onFootprint([towerMass, stairs, crossing, nave, southAisle, northAisle, transept, choir, northAnnex, southAnnex, parish, parishEnd, ...transeptAisles], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "rk-kerk-st-martinus-neer",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "R.K. Kerk St. Martinus",
    "origin": [
      196967.037,
      363579.41375
    ],
    "xAxis": [
      0.9934807,
      0.1140001
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1640100000029827"
    ],
    "description": "Driebeukige kruisbasiliek met toren naast de voorgevel, rond traptorentje, vieringruiter en driezijdig koor.",
    "realWorld": {
      "ahnGroundNapM": 23.955,
      "ahnTopNapM": 69.19,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 46.165
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1640100000029827",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/522200",
      "https://www.openmonumentendag.nl/monument/sint-martinuskerk-neer/",
      "https://www.oosnaer.nl/media/heemkundeblad/oos-naer-21",
      "https://www.monumenten.nl/monument/522200"
    ]
  },
});
