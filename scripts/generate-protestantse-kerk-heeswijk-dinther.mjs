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

const groundHeight = 8.505;
const topNap = 24.48;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [8.305,10.044], [8.306,14.065], [-1.997,14.065], [-1.997,11.415],
  [3.241,11.469], [3.324,3.311], [19.928,3.487], [19.927,10.043],
];

const hall = [[3.23,3.27],[19.98,3.42],[19.98,10.1],[3.22,10.25]];
const nave = roofed(hall,z(14.73),rect(5.49,6.57,16.87,6.72),z(18.91));
const backLink = roofed(rect(2.85,9.82,8.35,14.12),z(13.45),rect(3.34,12.31,7.13,12.49),z(17.79));
const annex = roofed(rect(-2.04,11.38,6.58,14.13),z(14.02),rect(.36,13.55,5.81,13.7),z(19.2));
const stage = octagon(15.53,6.94,1.06,1.06,.36);
const lantern = octagon(15.53,6.94,.91,.92,.35);
const roofFoot = octagon(15.53,6.94,1.09,1.11,.39);
const dakruiter = union([
  prism(stage,z(16.55),z(19.17)),
  loft(stage,lantern,z(19.1),z(19.74)),
  prism(lantern,z(19.69),z(21.3)),
  loft(lantern,roofFoot,z(21.25),z(21.57)),
  loft(roofFoot,rect(15.07,6.48,15.99,7.4),z(21.57),z(topNap)),
]);
const cuts = [
  ...[7.8,13.4].flatMap(x=>[
    niche([x,3.39],0,1.32,z(10.55),z(14.04),.54),
    niche([x,10.04],180,1.32,z(10.55),z(13.97),.53),
  ]),
  niche([19.93,6.61],90,1.44,z(8.71),z(12.15),.53),
  ...[[14.62,6.94,-90],[16.44,6.94,90],[15.53,6.02,0],[15.53,7.86,180]].map(
    ([x,y,dir])=>niche([x,y],dir,.91,z(19.73),z(21.21),.34),
  ),
];
const church = onFootprint([nave,backLink,annex,dakruiter],cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "protestantse-kerk-heeswijk-dinther",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Protestantse Kerk",
    "origin": [
      161882.753125,
      406373.46975
    ],
    "xAxis": [
      0.9850317,
      -0.1723733
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1721100000006121"
    ],
    "description": "Protestantse zaalkerk in Dinther met schilddak, dakruiter met naaldspits en de aangebouwde verbinding aan de pastoriezijde.",
    "realWorld": {
      "ahnGroundNapM": 8.505,
      "ahnTopNapM": 21.16,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 15.975
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1721100000006121",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/21283",
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/21283",
      "https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk_Dinther",
      "https://www.bhic.nl/ontdekken/verhalen/monumenten"
    ]
  },
});
