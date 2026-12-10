import { hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const z = (nap) => nap - groundHeight;

function loft(lower, upper, low, high) {
  return hull([...ring3(lower, low), ...ring3(upper, high)]);
}

function roof(plan, eaves, crown, ridge) {
  return hull([...ring3(plan, base), ...ring3(plan, z(eaves)), ...ring3(crown, z(ridge))]);
}

function taper(lower, upper, low, highNap) {
  return loft(lower, upper, low, z(highNap));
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

const groundHeight = 13.002;
const topNap = 44.22;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-32.815,27.623], [-32.614,27.099], [-31.988,27.284], [-27.746,22.426],
  [-28.087,21.843], [-27.567,21.565], [-27.249,22.155], [-16.659,21.127],
  [-17.315,20.611], [-16.71,19.937], [-15.801,20.75], [-14.094,20.613],
  [-14.248,18.543], [-9.78,18.26], [-9.655,20.328], [-8.964,20.287],
  [-8.137,19.3], [-7.464,19.904], [-8,20.5], [13.337,19.056],
  [13.258,18.484], [13.686,18.381], [13.728,18.55], [13.985,18.26],
  [14.587,18.757], [13.899,19.518], [14.144,23.368], [14.695,22.775],
  [15.366,23.343], [14.545,24.274], [14.595,24.844], [17.478,24.576],
  [17.512,24.817], [17.744,24.789], [18.114,30.086], [17.884,30.101],
  [17.922,30.312], [15.745,30.346], [15.061,31.144], [15.98,31.822],
  [15.394,32.518], [14.797,32.045], [15.084,35.851], [15.804,36.481],
  [15.383,37.05], [16.043,46.71], [16.239,46.733], [17.181,60.228],
  [4.402,61.097], [3.218,43.25], [-3.822,43.542], [-4.058,37.865],
  [-6.613,37.971], [-6.071,38.638], [-6.937,39.341], [-7.585,38.542],
  [-9.108,38.522], [-9.072,39.547], [-12.856,39.681], [-12.883,38.944],
  [-14.544,39.002], [-14.391,43.326], [-19.099,43.491], [-19.259,38.957],
  [-26.162,39.201], [-26.263,39.785], [-26.959,39.574], [-26.847,38.917],
  [-31.495,34.917], [-31.903,35.34], [-32.556,34.911], [-31.975,34.309],
  [-32.223,27.96],
];

const nave = roof([[-12.22,23.72],[14.67,22.64],[15.21,33.18],[-11.75,34.54]],26.65,
  [[-12.14,29.38],[14.82,28.14],[14.83,28.31],[-12.13,29.55]],32.45);
const aisles = [
  roof([[-8.26,20.46],[14.1,18.80],[14.77,25.16],[-8.03,26.12]],20.28,
    [[-8.06,25.00],[14.58,23.49],[14.59,23.66],[-8.05,25.17]],23.65),
  roof([[-8.08,32.68],[15.00,31.72],[16.02,38.26],[-7.44,39.01]],20.49,
    [[-7.91,33.24],[15.14,31.99],[15.15,32.15],[-7.90,33.4]],23.68),
  prism(rect(-14.29,18.22,-9.60,22.26),base,z(17.08)),
];
const transept = [
  roof([[-16.84,20.02],[-7.53,19.13],[-6.84,30.42],[-16.16,31.12]],26.66,
    [[-12.41,20.17],[-12.24,20.15],[-11.47,30.98],[-11.64,31.00]],32.64),
  roof([[-16.42,29.31],[-6.52,28.71],[-6.05,39.41],[-16.03,39.46]],26.20,
    [[-12.02,29.30],[-11.85,29.30],[-11.22,39.36],[-11.39,39.36]],32.62),
];
const choir = [
  roof([[-27.90,26.44],[-24.81,24.94],[-13.50,24.45],[-12.37,35.43],[-24.64,35.86],[-27.83,34.49]],
    26.49,[[-25.51,30.12],[-12.77,29.46],[-12.77,29.64],[-25.50,30.30]],32.51),
  roof([[-32.89,27.50],[-27.38,21.44],[-20.80,21.42],[-19.47,38.96],[-26.65,39.80],[-32.57,34.65]],
    18.20,rect(-27.48,28.62,-22.90,32.68),20.77),
  roof(rect(-20.58,21.3,-15.11,26.10),20.27,rect(-19.33,23.83,-16.85,24.01),23.62),
  roof(rect(-20.27,33.62,-15.12,39.02),20.39,rect(-18.67,36.16,-16,36.34),23.53),
  prism(rect(-19.15,38.46,-14.33,43.55),base,z(15.92)),
];
const front = [
  roof(rect(12.81,22.68,15.77,33.71),
    20.60,[[13.36,27.98],[15.45,27.87],[15.47,28.05],[13.38,28.16]],35.44),
  roof([[13.95,24.82],[17.78,24.55],[18.19,30.37],[14.27,30.61]],
    14.14,[[14.28,27.46],[17.98,27.20],[18.00,27.38],[14.30,27.64]],20.98),
];
const rectory = [
  prism([[-4.12,37.08],[7.77,36.91],[7.73,44.1],[-3.76,43.57]],base,z(16.38)),
  prism([[7.07,36.41],[15.89,36.18],[16.15,42.37],[7.15,42.38]],base,z(17.04)),
  roof([[3.16,41.88],[15.86,41.88],[16.28,47.42],[3.56,47.87]],18.78,
    [[3.76,45.12],[15.91,44.76],[15.92,44.94],[3.77,45.29]],19.99),
  roof([[3.40,46.36],[16.27,46.64],[17.24,60.27],[4.35,61.17]],22.31,
    [[8.81,50.55],[11.68,50.43],[12.05,56.94],[9.24,57.12]],25.87),
];
const turretBase = octagon(-11.82,29.50,1.53,1.45,.49);
const turretTop = octagon(-11.68,29.48,1.14,1.12,.35);
const ruiter = [
  prism(turretBase,z(27.27),z(35.8)),
  taper(turretBase,turretTop,z(35.70),36.44),
  prism(turretTop,z(36.36),z(38.08)),
  taper(turretTop,rect(-12.0,29.02,-11.09,29.93),z(37.99),topNap),
];
const cuts = [
  niche([17.94,27.43],86,1.54,z(13.58),z(17.68),.58),
  niche([15.49,28.81],86,1.92,z(21.54),z(30.89),.66),
  niche([15.23,28.26],86,.86,z(32.12),z(34.08),.48),
  ...[-4.46,1.0,6.25,11.14].flatMap(x => [
    niche([x,20.32-.064*(x+8.0)],-4,1.09,z(16.03),z(20.13),.58),
    niche([x,34.54-.0505*(x+11.75)],177.1,1.07,z(23.99),z(26.02),.58),
  ]),
  niche([-12.0,20.19],-4,1.56,z(21.53),z(28.71),.58),
  niche([-10.96,39.45],176,1.57,z(21.53),z(28.70),.58),
  ...[7.06,10.82,14.45].map(x =>
    niche([x,61.02-.067*(x-4.35)],176,1.10,z(17.96),z(21.26),.55)),
];
const church = onFootprint([nave,...aisles,...transept,...choir,...front,...rectory,...ruiter],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "mariakerk-tilburg",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Mariakerk",
    "origin": [
      134466.587,
      399875.0525
    ],
    "xAxis": [
      0.6138853,
      -0.7893953
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0855100000366283"
    ],
    "description": "Mariakerk aan De Schans in Tilburg met neogotische voorgevel, kruisarmkappen, slanke vieringruiter en aangebouwde pastorie.",
    "realWorld": {
      "ahnGroundNapM": 13.002,
      "ahnTopNapM": 43.54,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 31.218
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0855100000366283",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/521101",
      "https://www.monumententilburg.nl/monumenten/mariakerk-en-mariabeeld-de-schans/",
      "https://www.abdijvanberne.nl/nieuws/150-jaar-mariakerk-tilburg/",
      "https://www.caparol.nl/referenties/monumenten/mariakerk-tilburg",
      "https://www.ridge.nl/project/tilburg/"
    ]
  },
});
