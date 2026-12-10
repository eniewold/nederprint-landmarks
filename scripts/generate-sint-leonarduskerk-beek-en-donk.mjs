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

const groundHeight = 14.227;
const topNap = 71.45;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-36.626, 31.887], [-36.638, 31.428], [-37.42, 31.437], [-37.432, 30.767],
  [-36.781, 30.755], [-36.884, 25.833], [-38.124, 25.861], [-38.248, 26.3],
  [-38.855, 26.037], [-38.681, 25.625], [-39.548, 24.75], [-39.916, 24.952],
  [-40.175, 24.358], [-39.756, 24.162], [-39.759, 23.01], [-40.181, 22.825],
  [-39.94, 22.208], [-39.446, 22.407], [-38.709, 21.56], [-38.702, 20.396],
  [-41.639, 20.393], [-41.576, 21.06], [-42.468, 21.067], [-42.492, 20.528],
  [-43.034, 20.521], [-43.029, 19.629], [-42.82, 19.626], [-42.821, 15.027],
  [-43.052, 15.021], [-43.049, 14.129], [-42.478, 14.113], [-42.513, 13.574],
  [-41.689, 13.613], [-41.707, 14.265], [-39.006, 14.204], [-39.036, 12.782],
  [-39.559, 12.294], [-39.958, 12.46], [-40.228, 11.846], [-39.81, 11.659],
  [-39.822, 10.498], [-40.245, 10.314], [-39.983, 9.696], [-39.513, 9.847],
  [-38.753, 9.048], [-38.92, 8.636], [-38.326, 8.348], [-38.136, 8.827],
  [-36.838, 8.734], [-36.915, 3.911], [-37.548, 3.89], [-37.569, 3.221],
  [-36.799, 3.201], [-36.795, 2.339], [-36.173, 2.34], [-36.148, 3.039],
  [-9.473, 3.137], [-9.489, 7.382], [-8.252, 8.603], [-6.659, 8.604],
  [-5.092, 10.123], [-5.165, 12.214], [-5.852, 12.887], [-1.657, 12.959],
  [0.987, 15.524], [0.995, 19.246], [-1.659, 21.867], [-2.209, 21.871],
  [-2.19, 25.897], [0.09, 25.884], [0.082, 31.664], [-10.619, 31.485],
  [-11.486, 30.727], [-11.488, 30.602], [-14.131, 30.577], [-14.131, 31.887],
];

const nave = roofed(rect(-37.93, 11.56, -12.64, 23.61), z(26.12), rect(-37.84, 17.49, -12.72, 17.58), z(35.47));
const innerAisles = [
  roofed(rect(-38.75, 8.47, -13.27, 12.82), z(21.54), rect(-38.48, 12.28, -13.32, 12.37), z(24.41)),
  roofed(rect(-38.8, 22.22, -13.15, 26.53), z(21.54), rect(-38.46, 22.43, -13.24, 22.52), z(24.45)),
];
const outerAisles = [
  roofed(rect(-37.67, 2.28, -13.33, 9.14), z(19.65), rect(-36.88, 6.17, -13.7, 6.26), z(25.39)),
  roofed(rect(-37.51, 25.78, -13.41, 31.99), z(20.66), rect(-36.94, 28.69, -13.6, 28.78), z(25.42)),
];
const transept = roofed(rect(-17.79, 5.52, -8.51, 29.67), z(26.07), rect(-12.99, 5.69, -12.9, 29.28), z(35.9));
const choirPlan = [[-13.13, 12.74], [-1.52, 12.88], [1.07, 15.46], [1.07, 19.33], [-1.52, 21.94], [-13.13, 23.18]];
const choir = roofed(choirPlan, z(27.95), rect(-12.74, 17.42, -3.38, 17.51), z(35.49));
const annexes = [
  roofed(rect(-9.65, 25.82, .18, 31.74), z(19.98), rect(-9.27, 28.83, -.04, 28.92), z(23.77)),
  roofed(rect(-8.98, 8.52, -4.97, 13.36), z(20.33), rect(-8.51, 11.05, -5.22, 11.14), z(24.56)),
  roofed(rect(-9.05, 21.59, -4.91, 26.59), z(20.22), rect(-8.53, 23.54, -5.03, 23.63), z(24.3)),
  prism(rect(-14.35, 3.07, -9.39, 6.69), base, z(17.08)),
  prism(rect(-6, 21.6, -2.13, 26), base, z(17.82)),
];
const sidePorches = [
  roofed(rect(-40.3, 8.27, -35.95, 13.39), z(19.67), rect(-38.72, 11.38, -36.33, 11.47), z(24.34)),
  roofed(rect(-40.26, 21.47, -36, 26.41), z(19.64), rect(-38.78, 23.63, -36.37, 23.72), z(24.28)),
];
const tower = rect(-42.92, 14.19, -36.53, 20.63);
const middleStage = rect(-42.75, 14.36, -36.7, 20.45);
const bellStage = rect(-42.53, 14.55, -36.95, 20.23);
const spireFoot = [[-42.37,15.87],[-39.7,14.61],[-37.04,15.87],[-37.04,18.93],[-39.7,20.18],[-42.37,18.93]];
const spireShoulder = [[-41.38,16.58],[-39.69,15.81],[-38.03,16.58],[-38.03,18.23],[-39.69,19.01],[-41.38,18.23]];
const cornerTurrets = [[-41.79,15.36],[-41.79,19.36],[-37.76,15.36],[-37.76,19.36]].map(([x,y]) => {
  const shaft=rect(x-.61,y-.61,x+.61,y+.61);
  return union([
    prism(shaft,z(39.7),z(45.67)),
    loft(shaft,rect(x-.45,y-.45,x+.45,y+.45),z(45.59),z(50.36)),
  ]);
});
const towerMass = union([
  prism(tower, base, z(27.22)),
  loft(tower, middleStage, z(27.13), z(28.31)),
  prism(middleStage, z(28.21), z(37.62)),
  loft(middleStage, bellStage, z(37.53), z(38.39)),
  prism(bellStage, z(38.31), z(44.89)),
  loft(bellStage, spireFoot, z(44.79), z(45.32)),
  loft(spireFoot, spireShoulder, z(45.22), z(52.62)),
  loft(spireShoulder, rect(-40.02, 17.04, -39.12, 17.94), z(52.52), z(topNap)),
  ...cornerTurrets,
]);
const cuts = [
  niche([-42.82, 17.39], -90, 1.99, z(14.71), z(20.16), .69),
  niche([-42.74, 17.38], -90, 1.98, z(28.89), z(35.72), .68),
  ...[[-42.53,17.4,-90], [-36.95,17.4,90], [-39.7,14.55,0], [-39.7,20.23,180]].map(
    ([x,y,dir]) => niche([x,y], dir, 1.69, z(39.2), z(44.25), .61),
  ),
  ...[-33.35, -28.42, -22.87, -17.3].flatMap(x => [
    niche([x, 3.14], 0, 1.59, z(15.96), z(20.48), .59),
    niche([x, 31.89], 180, 1.59, z(15.96), z(20.48), .6),
  ]),
  niche([-12.94, 5.8], 0, 1.93, z(18.31), z(25.72), .66),
  niche([-12.93, 29.45], 180, 1.93, z(18.31), z(25.72), .66),
  niche([.98, 17.44], 90, 1.61, z(19.23), z(27.07), .64),
];
const church = onFootprint([towerMass, nave, choir, transept, ...innerAisles, ...outerAisles, ...annexes, ...sidePorches], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-leonarduskerk-beek-en-donk",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Leonarduskerk",
    "origin": [
      171569.304375,
      394572.147
    ],
    "xAxis": [
      0.0634355,
      -0.9979859
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1659100000010415"
    ],
    "description": "Vijfbeukige neogotische Leonarduskerk met noordtoren met flankerspitsjes, dwarsbeuk en driezijdig koor.",
    "realWorld": {
      "ahnGroundNapM": 14.227,
      "ahnTopNapM": 70.77,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 57.223
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1659100000010415",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/520151",
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/520151",
      "https://eustachiusparochie.nl/kerken/beek-en-donk/"
    ]
  },
});
