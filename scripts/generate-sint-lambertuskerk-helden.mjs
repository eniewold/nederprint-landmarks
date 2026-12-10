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

const groundHeight = 34.222;
const topNap = 93.12;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [12.055, 23.475], [12.06, 24.161], [11.18, 24.183], [11.162, 23.472],
  [9.663, 23.508], [9.648, 24.146], [8.603, 24.14], [8.633, 19.968],
  [8.023, 19.964], [8.009, 20.384], [7.121, 21.22], [5.13, 21.228],
  [4.336, 20.33], [4.375, 17.563], [3.279, 17.548], [3.342, 8.608],
  [6.06, 8.645], [6.086, 5.927], [8.79, 5.943], [8.799, 2.157],
  [9.794, 2.14], [9.807, 2.829], [11.226, 2.852], [11.257, 2.204],
  [12.263, 2.165], [12.288, 2.855], [19.886, 2.973], [19.903, 2.261],
  [20.865, 2.296], [20.893, 3.036], [22.473, 3.04], [22.484, 2.366],
  [23.47, 2.323], [23.537, 3.841], [27.903, 3.931], [27.91, 2.934],
  [28.864, 2.88], [28.924, 3.959], [33.141, 4.045], [33.169, 2.944],
  [34.115, 2.959], [34.097, 4.02], [38.396, 4.058], [38.459, 3.03],
  [38.934, 3.025], [38.956, 0.231], [38.486, 0.246], [38.61, -7.214],
  [51.362, -6.997], [51.203, 7.17], [49.983, 7.156], [49.981, 7.327],
  [50.6, 7.334], [50.584, 8.733], [53.061, 8.75], [53.632, 7.494],
  [54.635, 7.966], [54.071, 9.29], [55.856, 11.352], [57.131, 10.871],
  [57.528, 11.905], [56.269, 12.389], [56.351, 15.011], [57.569, 15.639],
  [57.022, 16.703], [55.797, 16.032], [54.024, 18.209], [54.613, 19.445],
  [53.508, 19.971], [52.902, 18.656], [50.48, 18.624], [50.397, 20.018],
  [49.428, 19.945], [49.481, 19.237], [48.689, 19.242], [48.685, 18.581],
  [45.027, 18.592], [45.036, 22.322], [45.562, 23.101], [45.024, 23.666],
  [44.305, 22.971], [39.188, 22.95], [39.167, 23.926], [38.392, 23.927],
  [38.42, 22.879], [33.936, 22.914], [33.925, 23.911], [33.132, 23.92],
  [33.173, 22.802], [28.74, 22.785], [28.711, 23.824], [27.812, 23.847],
  [27.814, 22.782], [23.301, 22.887], [23.343, 24.307], [22.293, 24.308],
  [22.292, 23.547], [20.692, 23.547], [20.68, 24.315], [19.898, 24.292],
  [19.925, 23.524],
];

const nave = roofed(rect(15.21, 7.12, 54.69, 20.05), z(46.43), rect(15.51, 13.37, 54, 13.47), z(56.86));
const southAisle = roofed(rect(19.78, 2.15, 46.14, 8.66), z(43.83), rect(20.12, 8.14, 45.92, 8.24), z(48.2));
const northAisle = roofed(rect(19.84, 17.48, 45.65, 24.38), z(43.71), rect(20.11, 17.91, 45.52, 18.01), z(48.26));
const transept = roofed(rect(10.74, 2.09, 21.02, 24.37), z(49.15), rect(15.79, 3.11, 15.88, 23.8), z(57.58));
const choirPlan = [[44.71, 8.57], [53.35, 8.57], [56.76, 11.53], [56.86, 15.76], [53.29, 18.72], [44.71, 18.73]];
const choir = roofed(choirPlan, z(45.91), rect(45, 13.34, 53.55, 13.44), z(56.82));
const sacristy = roofed(rect(38.41, -7.3, 51.45, 8.76), z(38.66), rect(39.61, -3.58, 49.83, -3.45), z(44.01));
const westEntry = roofed(rect(4.28, 17.16, 8.77, 21.32), z(38.66), rect(5.35, 18.85, 7.49, 19.15), z(41.92));
const towerNorthAnnex = roofed(rect(8.49, 18.33, 15.99, 24.31), z(43.19), rect(10.56, 19.68, 13.45, 19.79), z(46.92));
const towerSouthAnnex = roofed(rect(5.98, 5.83, 12.14, 9.13), z(51.46), rect(8.14, 7.52, 11.67, 7.63), z(56.15));
const lantern = octagon(41.4, 13.47, 1.33, 1.18, .37);
const angelusTurret = union([
  prism(lantern, z(54.9), z(59.13)),
  loft(lantern, rect(40.95, 13.02, 41.85, 13.92), z(59.05), z(63.23)),
]);
const tower = rect(3.22, 8.56, 12.32, 17.62);
const bellStage = rect(3.66, 8.86, 11.95, 17.35);
const roofFoot = octagon(7.81, 13.12, 4.0, 4.09, 1.24);
const shoulder = octagon(7.81, 13.31, 2.62, 2.48, .83);
const towerMass = union([
  prism(tower, base, z(60.96)),
  loft(tower, bellStage, z(60.88), z(61.68)),
  prism(bellStage, z(61.6), z(73.77)),
  loft(bellStage, roofFoot, z(73.68), z(74.17)),
  loft(roofFoot, shoulder, z(74.09), z(80.07)),
  loft(shoulder, rect(7.31, 13.08, 8.21, 13.98), z(79.98), z(topNap)),
]);
const cuts = [
  niche([3.31, 13.08], -90, 2.25, z(35), z(40.15), .72),
  niche([3.3, 13.08], -90, 2.68, z(44.77), z(54.15), .72),
  ...[[3.66,13.07,-90], [11.95,13.07,90], [7.79,8.86,0], [7.79,17.35,180]].flatMap(
    ([x,y,dir]) => [-1.44,1.44].map(offset => niche([x + (dir % 180 === 0 ? offset : 0), y + (dir % 180 === 0 ? 0 : offset)], dir, 1.37, z(65.48), z(71.78), .69)),
  ),
  ...[25.69, 30.92, 36.06].flatMap(x => [
    niche([x, 3.97], 0, 1.72, z(36.6), z(43.49), .65),
    niche([x, 22.93], 180, 1.72, z(36.6), z(43.44), .62),
  ]),
  niche([41.9, 22.93], 180, 1.72, z(36.6), z(43.44), .62),
  niche([15.76, 2.85], 0, 2.21, z(38.2), z(48.72), .68),
  niche([15.76, 23.54], 180, 2.21, z(38.2), z(48.72), .68),
  niche([56.29, 13.65], 90, 1.72, z(39.14), z(45.45), .66),
];
const church = onFootprint([towerMass, nave, southAisle, northAisle, transept, choir, sacristy, westEntry, towerNorthAnnex, towerSouthAnnex, angelusTurret], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-lambertuskerk-helden",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Lambertuskerk",
    "origin": [
      197725.68975,
      370204.02625
    ],
    "xAxis": [
      0.982988,
      0.1836696
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1894100000283562"
    ],
    "description": "Driebeukige Sint-Lambertuskerk met westtoren uit de wederopbouw, dwarsschip, driezijdig koor en een klein angelustorentje.",
    "realWorld": {
      "ahnGroundNapM": 34.222,
      "ahnTopNapM": 92.2,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 58.898
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1894100000283562",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/21381",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/helden/lambertus?back=1",
      "https://www.omroeppenm.nl/nieuws/nieuw-dak-voor-heldense-kerk"
    ]
  },
});
