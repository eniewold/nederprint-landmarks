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

const groundHeight = 6.195;
const topNap = 62.42;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [18.273,23.986], [18.273,24.573], [18.659,24.731], [18.418,25.256],
  [19.411,26.26], [19.923,26.056], [20.097,26.464], [19.608,26.663],
  [19.578,28.108], [20.078,28.317], [19.894,28.735], [19.416,28.522],
  [19.366,28.9], [19.978,29.488], [20.041,30.309], [21.548,30.239],
  [21.569,30.035], [21.789,30.043], [21.797,29.494], [22.454,29.497],
  [22.444,29.944], [22.904,29.972], [22.903,30.613], [22.342,30.602],
  [22.289,36.56], [22.832,36.56], [22.829,37.215], [22.383,37.192],
  [22.379,37.647], [21.726,37.632], [21.695,37.114], [21.436,37.123],
  [21.434,36.923], [18.574,36.87], [18.299,37.532], [19.321,38.538],
  [19.823,38.357], [19.984,38.748], [19.472,38.965], [19.463,40.369],
  [19.974,40.595], [19.786,40.991], [19.295,40.761], [18.306,41.82],
  [18.494,42.33], [18.101,42.492], [17.871,41.977], [15.896,42.077],
  [15.878,43.059], [15.346,43.052], [15.346,42.196], [-5.481,42.057],
  [-5.477,43.84], [-4.942,44.426], [-5.303,44.841], [-5.852,44.304],
  [-13.876,44.182], [-14.452,44.698], [-14.827,44.305], [-14.264,43.774],
  [-14.246,43.055], [-14.81,42.254], [-15.619,42.495], [-15.672,43.316],
  [-16.226,43.298], [-16.201,42.524], [-17.904,41.698], [-18.433,42.192],
  [-18.798,41.778], [-18.246,41.281], [-18.847,39.525], [-19.623,39.514],
  [-19.564,38.965], [-18.804,38.938], [-18.123,37.574], [-20.417,37.539],
  [-20.42,38.374], [-20.897,38.473], [-20.945,37.49], [-22.938,36.825],
  [-23.468,37.531], [-23.903,37.209], [-23.394,36.493], [-24.615,34.795],
  [-25.432,35.079], [-25.609,34.549], [-24.764,34.255], [-24.762,32.151],
  [-25.593,31.856], [-25.389,31.346], [-24.558,31.643], [-23.334,29.951],
  [-23.837,29.228], [-23.396,28.917], [-22.86,29.651], [-20.916,28.998],
  [-20.846,23.492], [-22.754,23.466], [-22.711,17.365], [-13.736,17.422],
  [-13.75,19.411], [-11.534,19.427], [-11.549,21.751], [-12.464,21.745],
  [-12.468,22.548], [-9.667,22.573], [-9.921,19.918], [-8.925,19.228],
  [-5.71,19.256], [-5.801,22.433], [-5.359,21.855], [-4.76,22.311],
  [-5.537,23.3], [-5.549,24.933], [-1.912,24.956], [-1.904,23.914],
  [-1.181,23.919], [-1.188,24.984], [2.385,25.008], [2.393,23.99],
  [3.062,23.993], [3.056,24.886], [6.586,24.911], [6.593,23.856],
  [7.185,23.86], [7.179,24.925], [10.711,24.95], [10.717,23.997],
  [11.482,24.003], [11.476,24.906], [15.307,24.933], [15.313,23.988],
];

const nave = roofed(rect(-13.97,27.36,18.75,39.25),z(19.45),rect(-13.9,33.34,18.69,33.49),z(27.29));
const aisles = [
  roofed(rect(-5.95,22.58,18.89,30.36),z(12.81),rect(-5.83,29.88,18.8,30.03),z(17.24)),
  roofed(rect(-5.8,37.64,17.42,42.38),z(13.78),rect(-5.68,37.97,17.32,38.12),z(16.69)),
];
const southTransept = roofed(rect(-15.53,22.49,-4.75,34.04),z(20.24),rect(-9.96,22.49,-9.81,34.04),z(27.29));
const northTransept = roofed(rect(-14.86,32.9,-4.9,44.86),z(20.51),rect(-9.99,32.9,-9.84,44.86),z(27.24));
const choirPlan = [[-13.96,28.95],[-20.9,28.95],[-23.41,29.66],[-24.83,31.63],[-24.83,34.81],[-23.29,36.73],[-20.85,37.67],[-13.96,37.8]];
const choir = roofed(choirPlan,z(20.23),rect(-21.69,33.15,-14.03,33.31),z(26.97));
const sacristies = [
  roofed(rect(-22.8,17.28,-13.68,23.91),z(11.9),rect(-22.68,20.36,-13.76,20.51),z(15.91)),
  roofed(rect(-12.52,19.37,-5.66,23.82),z(10.47),rect(-12.42,21.98,-5.72,22.13),z(11.34)),
  roofed(rect(-20.96,23.45,-14.19,28.53),z(10.17),rect(-18.78,26.01,-14.27,26.16),z(17.55)),
  roofed(octagon(-16.9,39.72,2.77,3.54,.8),z(12.68),rect(-16.02,38.68,-15.88,38.82),z(18.14)),
  roofed(octagon(17.86,39.82,2.07,2.9,.94),z(12.17),rect(17.87,39.03,18.02,39.19),z(15.8)),
  roofed(octagon(17.79,26.28,2.42,2.04,.8),z(12.14),rect(17.74,26.13,17.88,26.27),z(14.55)),
  prism(rect(15.23,23.97,18.63,25.32),base,z(9.89)),
];
const towerFoot = rect(15.2,29.96,22.91,37.11);
const towerShaft = rect(15.56,30.39,22.4,36.93);
const belfry = rect(15.78,30.62,22.26,36.86);
const cap = octagon(18.88,33.46,2.93,2.75,.95);
const shoulder = octagon(18.87,33.45,1.48,1.44,.45);
const tower = union([
  prism(towerFoot,base,z(23.01)),
  loft(towerFoot,towerShaft,z(22.93),z(24.67)),
  prism(towerShaft,z(24.59),z(30.36)),
  loft(towerShaft,belfry,z(30.27),z(31.17)),
  prism(belfry,z(31.09),z(35.91)),
  loft(belfry,cap,z(35.82),z(36.75)),
  loft(cap,shoulder,z(36.67),z(45.03)),
  loft(shoulder,rect(18.39,32.98,19.31,33.9),z(44.95),z(topNap)),
  loft(belfry,rect(15.91,33.63,22.12,33.77),z(35.65),z(39.58)),
  loft(belfry,rect(18.89,30.76,19.04,36.72),z(35.65),z(39.58)),
]);
const stairPlan = octagon(21.3,30.24,1.12,1.15,.42);
const stairTower=union([
  prism(stairPlan,base,z(27.68)),
  loft(stairPlan,rect(20.84,29.78,21.76,30.7),z(27.6),z(33.54)),
]);
const lantern = octagon(-9.37,33.6,1.16,1.17,.41);
const thin = octagon(-9.37,33.6,.91,.93,.35);
const dakruiter = union([
  prism(lantern,z(24.47),z(29.36)),
  loft(lantern,thin,z(29.27),z(30.09)),
  prism(thin,z(30.01),z(32.78)),
  loft(thin,rect(-9.83,33.14,-8.91,34.06),z(32.70),z(40.37)),
]);
const cuts = [
  niche([22.3,33.54],90,1.91,z(6.52),z(12.71),.61),
  niche([22.37,33.54],90,1.92,z(15.11),z(21.3),.65),
  ...[32.03,33.68,35.18].flatMap(y=>[
    niche([22.25,y],90,1.01,z(31.47),z(35.75),.51),
    niche([15.79,y],-90,1.01,z(31.47),z(35.75),.51),
  ]),
  ...[17.11,18.91,20.4].flatMap(x=>[
    niche([x,30.62],0,1.01,z(31.47),z(35.75),.49),
    niche([x,36.86],180,1.01,z(31.47),z(35.75),.49),
  ]),
  ...[-3.61,.64,4.76,8.85,13.07].flatMap(x=>[
    niche([x,24.94],0,1.3,z(8.69),z(12.62),.57),
    niche([x,42.08],180,1.29,z(8.69),z(13.42),.59),
    niche([x,27.37],0,.99,z(17.33),z(19.86),.51),
    niche([x,39.24],180,.99,z(17.33),z(19.86),.51),
  ]),
  niche([-10.04,22.64],0,2.03,z(12.21),z(22.32),.58),
  niche([-9.91,44.3],180,2.03,z(12.21),z(22.32),.58),
  niche([-24.75,33.24],-90,1.4,z(12.43),z(21.12),.59),
  niche([-9.37,32.67],0,.91,z(30.36),z(32.61),.38),
];
const church = onFootprint([nave,...aisles,southTransept,northTransept,choir,...sacristies,tower,stairTower,dakruiter],cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-lambertuskerk-lith",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Lambertuskerk",
    "origin": [
      158543.735125,
      424208.41275
    ],
    "xAxis": [
      0.6073976,
      -0.794398
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0828100001498473"
    ],
    "description": "Sint-Lambertuskerk in Lith met vierdelige westtoren, polygonale Piëtakapel, transept met dakruiter en vijfzijdige koorsluiting.",
    "realWorld": {
      "ahnGroundNapM": 6.195,
      "ahnTopNapM": 61.74,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 56.225
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0828100001498473",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/516542",
      "https://www.rkparochie-lith.nl/",
      "https://www.bhic.nl/ontdekken/verhalen/rk-kerken-in-lith",
      "https://www.openmonumentendag.nl/monument/sint-lambertuskerk-6/"
    ]
  },
});
