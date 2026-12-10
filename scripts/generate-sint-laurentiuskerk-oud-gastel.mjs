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

const groundHeight = 2.968;
const topNap = 60.32;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [29.608,28.031], [22.838,28.045], [22.839,27.185], [10.949,27.207],
  [8.57,29.35], [6.849,29.316], [5.608,28.147], [5.662,26.517],
  [6.982,25.335], [7.511,25.33], [7.482,21.259], [10.502,21.23],
  [10.476,18.54], [3.138,18.601], [1.543,20.176], [0.179,18.828],
  [1.794,17.204], [1.756,11.084], [0.161,9.49], [1.558,8.106],
  [4.129,8.341], [4.936,9.945], [10.514,9.82], [10.537,7.02],
  [7.507,6.999], [7.538,2.809], [10.568,2.83], [10.578,0.65],
  [16.518,0.637], [16.516,-0.157], [17.566,-0.159], [17.568,0.783],
  [22.758,0.773], [22.758,0.039], [29.649,0.03], [29.649,0.848],
  [35.029,0.842], [35.029,0.121], [35.617,0.12], [35.619,0.993],
  [40.748,0.984], [40.748,0.036], [53.925,0.022], [53.926,1.002],
  [59.596,0.996], [59.595,0.333], [60.03,0.331], [60.033,1.56],
  [61.91,1.555], [62.128,1.188], [62.518,1.424], [62.234,2.09],
  [63.68,3.456], [64.176,3.318], [64.337,3.866], [63.945,3.962],
  [64.04,5.934], [64.523,5.948], [64.419,6.628], [63.717,6.47],
  [63.044,7.537], [63.546,7.655], [63.5,8.519], [65.359,9.816],
  [65.7,9.386], [66.156,9.753], [65.712,10.202], [67.277,11.987],
  [68.071,11.95], [68.142,12.643], [67.323,12.68], [67.235,15.351],
  [67.887,15.481], [67.781,16.16], [67.075,16.051], [66.063,18.164],
  [66.489,18.556], [66.266,19.709], [66.269,20.344], [72.358,20.329],
  [72.373,27.189], [70.843,27.192], [70.849,29.343], [66.954,29.35],
  [66.949,27.237], [60.071,27.25], [60.072,27.784], [59.456,27.784],
  [59.456,27.287], [54.134,27.29], [54.136,28.197], [40.74,28.209],
  [40.739,27.288], [35.599,27.29], [35.599,27.96], [35.049,27.96],
  [35.047,27.264], [29.607,27.272],
];

const nave = roof(rect(9.86,6.58,47.55,21.64),23.48,rect(9.94,14.06,47.54,14.24),34.72);
const aisles = [
  roof(rect(10.12,-.20,41.72,7.77),13.11,rect(10.30,7.29,41.28,7.45),17.55),
  roof(rect(10.11,20.23,41.61,28.10),13.24,rect(10.19,20.62,41.32,20.81),17.62),
  roof(rect(53.42,.27,60.87,6.72),13.22,rect(54.64,5.75,60.51,5.91),16.43),
  roof(rect(53.68,20.63,60.76,27.88),13.46,rect(54.59,21.03,60.57,21.22),17.42),
];
const transept = [
  roof(rect(40.60,-.04,54.64,14.8),23.75,rect(47.39,.14,47.57,14.75),34.95),
  roof(rect(40.57,13.50,54.66,27.10),23.82,rect(47.40,13.61,47.58,26.99),34.87),
  prism(rect(40.59,25.89,54.45,28.25),base,z(8.09)),
];
const chancel = [
  roof(rect(48.59,5.94,60.78,21.04),23.07,rect(48.66,14.10,60.54,14.28),34.68),
  roof([[59.63,6.99],[63.2,7.78],[66.19,9.49],[68.18,12.16],[67.91,16.0],[66.23,19.37],[63.14,20.71],[59.57,20.96]],
    20.48,rect(59.78,14.11,63.14,14.28),31.24),
];
const annexes = [
  roof(octagon(7.98,27.29,2.52,2.28,1.05),9.16,rect(7.60,26.8,8.52,27.69),12.09),
  roof(rect(7.44,21.21,10.76,26.31),6.64,rect(8.63,21.38,8.79,25.71),10.48),
  roof(rect(7.44,2.75,10.66,7.13),7.04,rect(8.92,2.82,9.10,7.05),10.37),
  roof([[59.86,1.15],[62.53,1.15],[64.64,3.54],[64.73,6.84],[63.11,8.32],[59.8,8.07]],11.36,
    rect(60.66,5.0,61.64,5.14),15.94),
  roof([[59.82,19.03],[65.4,18.33],[72.45,20.12],[72.45,27.6],[70.96,29.4],[59.82,29.41]],7.08,
    rect(60.49,23.66,72.31,23.83),13.55),
  roof(rect(60.03,18.77,66.45,23.92),12.39,rect(61.27,20.58,65.29,20.75),15.99),
];
const lowerTower = rect(1.65,8.40,11.0,19.72);
const shaft = rect(2.07,9.54,10.15,18.55);
const belfry = rect(2.23,9.77,9.79,18.25);
const shoulder = rect(2.53,10.18,9.45,17.90);
const spire = octagon(5.96,14.02,2.68,2.70,.79);
const tower = [
  prism(lowerTower,base,z(34.85)),
  taper(lowerTower,shaft,z(34.68),38.32),
  prism(shaft,z(38.18),z(45.31)),
  taper(shaft,belfry,z(45.20),46.14),
  prism(belfry,z(46.04),z(50.08)),
  taper(belfry,shoulder,z(49.98),51.40),
  prism(shoulder,z(51.30),z(51.65)),
  taper(spire,rect(5.53,13.63,6.42,14.53),z(51.52),topNap),
];
const diagonalButtresses = [[1.63,9.51],[1.61,18.80],[9.62,9.97],[9.55,18.59]].map(([x,y]) =>
  taper(octagon(x,y,1.61,1.61,.71),octagon(x+.37,y,.79,.78,.28),base,37.14));
const parapet = [[2.98,10.64],[8.93,10.71],[2.99,17.45],[8.93,17.42]].map(([x,y]) =>
  taper(rect(x-.46,y-.46,x+.46,y+.46),rect(x-.34,y-.34,x+.34,y+.34),z(50.68),53.16));
const stair = roof(octagon(3.43,10.06,1.8,1.7,.58),23.05,rect(3.2,9.83,3.68,10.31),26.23);
const ruiterShaft = octagon(47.23,14.13,.97,.99,.33);
const ruiter = [
  prism(ruiterShaft,z(30.3),z(39.75)),
  taper(ruiterShaft,rect(47.16,13.61,48.06,14.51),z(39.68),50.76),
];
const cuts = [
  niche([1.74,14.17],-90,2.22,z(3.81),z(10.10),.71),
  ...[12.86,15.25].map(y => niche([2.12,y],-90,1.20,z(41.8),z(48.92),.57)),
  ...[4.64,7.59].flatMap(x => [
    niche([x,9.79],0,1.15,z(41.83),z(49.01),.61),
    niche([x,18.26],180,1.15,z(41.83),z(49.01),.61),
  ]),
  ...[[14.45,.64,27.20],[20.31,.78,27.19],[26.44,.035,28.04],[32.11,.847,27.27],[38.02,.991,27.29]].flatMap(([x,south,north]) => [
    niche([x,south],0,1.49,z(7.51),z(12.57),.65),
    niche([x,north],180,1.49,z(7.52),z(12.58),.65),
    niche([x,6.61],0,1.56,z(18.47),z(22.46),.59),
    niche([x,21.61],180,1.56,z(18.53),z(22.46),.59),
  ]),
  niche([47.46,.03],0,2.35,z(11.04),z(24.68),.84),
  niche([47.47,27.02],180,2.32,z(11.07),z(24.65),.74),
  niche([67.29,13.83],90,1.36,z(13.45),z(19.74),.54),
];
const church = onFootprint([nave,...aisles,...transept,...chancel,...annexes,...tower,...diagonalButtresses,...parapet,stair,...ruiter],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-laurentiuskerk-oud-gastel",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Laurentiuskerk",
    "origin": [
      90744.2904375,
      400189.751
    ],
    "xAxis": [
      0.999955,
      0.009489
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1655100000489310"
    ],
    "description": "Sint-Laurentiuskerk in Oud Gastel met een middeleeuwse westtoren, een neogotisch driebeukig schip, dwarsschip, slanke vieringruiter en veelhoekig koor.",
    "realWorld": {
      "ahnGroundNapM": 2.968,
      "ahnTopNapM": 53.24,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 57.352
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1655100000489310",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/521551",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/31944",
      "https://kerk-en-orgel.nl/record.php?action=display&id=5620",
      "https://www.bhic.nl/ontdekken/verhalen/de-h-laurentiuskerk-in-oud-gastel"
    ]
  },
});
