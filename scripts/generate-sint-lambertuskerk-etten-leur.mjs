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

const groundHeight = 8.997;
const topNap = 87.45;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [78.755,-5.349], [68.825,-6.375], [68.643,-4.499], [69.135,-4.451],
  [69.099,-4.082], [68.608,-4.13], [68.393,-1.934], [69.351,-1.841],
  [69.424,-0.652], [72.346,-0.749], [72.698,-1.29], [73.478,-0.823],
  [73.011,0.074], [75.059,2.071], [75.95,1.702], [76.257,2.53],
  [75.364,2.84], [75.392,5.517], [76.288,5.623], [76.06,6.638],
  [75.342,6.469], [72.979,8.643], [73.643,9.407], [72.815,10.014],
  [72.092,9.249], [69.704,9.104], [69.599,10.473], [68.824,10.423],
  [68.73,12.923], [69.388,13.212], [69.158,13.869], [68.32,13.642],
  [67.021,14.85], [67.443,15.32], [66.673,15.866], [66.072,15.279],
  [64.76,15.415], [64.764,21.885], [57.724,21.889], [57.724,20.734],
  [49.942,20.739], [49.943,21.748], [48.808,21.748], [48.808,20.747],
  [48.296,20.747], [48.294,20.43], [47.304,20.43], [47.302,19.27],
  [48.263,19.27], [48.261,15.512], [43.982,15.514], [43.983,16.351],
  [43.087,16.352], [43.088,15.462], [38.674,15.466], [38.675,16.304],
  [37.661,16.304], [37.66,15.444], [33.485,15.446], [33.485,16.402],
  [32.503,16.403], [32.503,15.544], [28.058,15.547], [28.06,16.414],
  [27.195,16.414], [27.195,15.615], [22.9,15.617], [22.901,16.393],
  [21.887,16.393], [21.888,15.599], [17.027,15.602], [17.027,16.413],
  [15.863,16.414], [15.863,16.299], [10.812,16.313], [10.81,15.589],
  [10.023,15.585], [10.035,11.629], [9.208,10.806], [8.335,10.796],
  [8.325,9.116], [6.174,9.118], [6.155,0.345], [8.306,0.342],
  [8.314,-1.365], [9.176,-1.372], [10.006,-2.191], [9.979,-6.132],
  [10.779,-6.147], [10.767,-6.924], [38.051,-6.946], [38.023,-12.089],
  [47.491,-12.102], [47.496,-11.319], [48.779,-11.337], [48.596,-12.657],
  [49.392,-12.695], [49.405,-11.55], [57.61,-11.582], [57.606,-12.829],
  [67.83,-12.829], [67.822,-12.491], [79.325,-11.302],
];

const nave = roofed(rect(16.5,-1.49,71.21,11.42),z(26.19),
  rect(16.63,4.55,71.12,4.7),z(37.46));
const southAisle = roofed(rect(10.0,-7.03,69.55,-.39),z(18.60),
  rect(10.16,-1.53,69.44,-1.39),z(22.23));
const northAisle = roofed(rect(10.0,9.41,69.4,15.66),z(18.72),
  rect(10.19,10.53,69.29,10.67),z(22.38));
const southTransept = roofed(rect(44.51,-12.86,60.27,5.21),z(27.5),
  rect(53.49,-12.83,53.65,5.16),z(37.48));
const northTransept = roofed(rect(45.03,3.95,60.07,21.89),z(28.11),
  rect(53.54,4.01,53.68,21.89),z(37.54));
const choirPlan = [[67.23,-.52],[72.7,-.64],[75.2,1.7],[75.62,2.92],[75.62,6.21],[72.64,9.37],[67.19,10.38]];
const choir = roofed(choirPlan,z(28.38),rect(67.28,4.58,72.59,4.73),z(37.28));
const additions = [
  roofed(rect(37.89,-12.1,48.88,-6.02),z(13.29),rect(38.13,-9.41,48.76,-9.26),z(16.0)),
  roofed([[58.72,-12.86],[67.82,-12.86],[79.44,-11.33],[78.83,-5.24],[58.73,-5.19]],
    z(14.19),rect(59.3,-9.93,79.18,-9.79),z(17.23)),
  roofed(rect(57.63,15.01,64.81,21.95),z(16.87),rect(58.03,18.66,64.76,18.78),z(20.37)),
];
const westBase = rect(6.13,-.09,17.79,9.57);
const shaft = rect(7.13,.14,17.56,9.39);
const bellStage = rect(7.61,.3,17.32,9.27);
const roofFoot = octagon(12.37,4.77,4.46,4.4,1.32);
const upperSpire = octagon(12.39,5.10,1.25,1.23,.43);
const westTower = union([
  prism(westBase,base,z(32.16)),
  loft(westBase,shaft,z(32.08),z(36.75)),
  prism(shaft,z(36.67),z(39.16)),
  loft(shaft,bellStage,z(39.08),z(40.0)),
  prism(bellStage,z(39.92),z(52.22)),
  loft(bellStage,roofFoot,z(52.14),z(54.95)),
  loft(roofFoot,upperSpire,z(54.87),z(78.8)),
  loft(upperSpire,rect(11.93,4.99,12.85,5.91),z(78.73),z(topNap)),
]);
const buttresses = [16.4,22.4,27.61,32.99,38.18,43.53].flatMap(x=>[
  union([prism(rect(x-.65,9.05,x+.64,16.45),base,z(19.2)),
    loft(rect(x-.65,9.05,x+.64,16.45),rect(x-.53,9.42,x+.53,10.7),z(19.2),z(28.63))]),
  union([prism(rect(x-.65,-7.03,x+.64,.18),base,z(18.6)),
    loft(rect(x-.65,-7.03,x+.64,.18),rect(x-.53,-.85,x+.53,.15),z(18.6),z(27.81))]),
]);
const dakruiter = union([
  prism(octagon(53.64,4.64,1.15,1.15,.42),z(33.8),z(41.38)),
  loft(octagon(53.64,4.64,1.15,1.15,.42),rect(53.18,4.18,54.1,5.1),z(41.30),z(44.71)),
]);
const cuts = [
  niche([6.17,4.72],-90,2.05,z(9.23),z(16.25),.68),
  niche([6.17,4.67],-90,3.05,z(19.48),z(31.98),.69),
  niche([7.21,4.73],-90,1.46,z(35.08),z(36.93),.67),
  ...[2.76,6.36].flatMap(y=>[
    niche([7.61,y],-90,1.38,z(42.15),z(50.52),.61),
    niche([17.32,y],90,1.38,z(42.12),z(50.43),.61),
  ]),
  ...[10.78,14.11].flatMap(x=>[
    niche([x,.3],0,1.38,z(42.1),z(50.61),.65),
    niche([x,9.27],180,1.38,z(42.07),z(50.6),.61),
  ]),
  ...[19.64,25.05,30.23,35.67,41.01].flatMap(x=>[
    niche([x,-6.93],0,1.43,z(12.04),z(18.31),.56),
    niche([x,15.59],180,1.43,z(12.02),z(18.3),.58),
    niche([x,-1.48],0,1.31,z(23.2),z(26.03),.45),
    niche([x,11.41],180,1.31,z(23.2),z(26.03),.45),
  ]),
  niche([53.15,20.74],180,3.21,z(19.6),z(31.82),.74),
  niche([53.21,-11.57],0,3.21,z(20.14),z(31.58),.74),
  niche([75.39,4.59],90,1.63,z(17.46),z(28.17),.61),
];
const church = onFootprint([nave,southAisle,northAisle,southTransept,northTransept,choir,
  ...additions,westTower,...buttresses,dakruiter],cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-lambertuskerk-etten-leur",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Lambertuskerk",
    "origin": [
      102888.780125,
      398330.9655
    ],
    "xAxis": [
      0.8410863,
      0.5409009
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0777100000151051"
    ],
    "description": "Driebeukige Sint-Lambertuskerk in Etten met een hoge westtoren, spitse galmgaten, kruisdaken, veelhoekig koor en luchtbogen.",
    "realWorld": {
      "ahnGroundNapM": 8.997,
      "ahnTopNapM": 86.89,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 78.453
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0777100000151051",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/15407",
      "https://www.vangoghbrabant.com/nl/home/locaties/2788221432/lambertuskerk-etten-leur",
      "https://m.stappen-shoppen.nl/locaties/lambertuskerk-56abb75ff6bf5072258b48bf",
      "https://hetwithof.nl/index.php/h-lambertuskerk/"
    ]
  },
});
