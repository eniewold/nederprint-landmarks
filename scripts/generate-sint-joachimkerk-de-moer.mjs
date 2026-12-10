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

const groundHeight = 6.244;
const topNap = 43.1;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [29.652,14.805], [29.238,13.572], [27.853,14.037], [27.388,12.623],
  [26.642,12.662], [26.704,11.902], [24.489,10.59], [24.129,10.711],
  [24.094,10.607], [23.943,10.658], [24.226,11.502], [21.241,12.505],
  [21.276,12.609], [20.963,12.715], [20.644,11.767], [20.435,11.837],
  [20.47,11.941], [20.149,12.049], [19.825,12.654], [19.318,12.401],
  [19.633,11.768], [19.553,11.531], [19.656,11.496], [19.478,10.967],
  [7.899,14.805], [6.558,10.784], [5.656,11.087], [5.901,11.817],
  [5.703,11.883], [5.489,12.281], [4.75,12.53], [4.082,12.143],
  [3.846,11.409], [4.21,10.708], [4.333,10.666], [3.275,7.456],
  [2.883,7.608], [2.68,6.971], [3.416,6.744], [3.355,6.531],
  [3.551,6.455], [3.303,5.717], [3.947,5.531], [4.183,6.328],
  [7.439,5.244], [7.196,4.524], [7.388,4.438], [7.311,4.178],
  [7.214,4.2], [7.027,3.674], [7.588,3.495], [6.954,1.387],
  [6.844,1.403], [6.553,0.477], [7.185,0.287], [7.341,0.814],
  [15.275,-1.79], [15.15,-2.318], [14.992,-2.285], [14.935,-2.55],
  [14.314,-2.859], [14.567,-3.334], [15.168,-3.019], [15.48,-3.124],
  [15.515,-3.02], [15.734,-3.093], [15.416,-4.041], [18.746,-5.15],
  [19.065,-4.202], [19.215,-4.253], [19.177,-4.367], [19.541,-4.478],
  [21.081,-7.086], [24.215,-8.118], [26.951,-6.917], [27.304,-7.026],
  [27.34,-6.921], [30.653,-7.982], [32.072,-7.183], [32.627,-5.564],
  [32.873,-5.647], [33.089,-5.035], [36.095,-4.822], [38.328,-2.227],
  [38.048,1.18], [35.742,3.137], [35.924,3.74], [35.702,3.835],
  [36.136,5.155], [36.679,5.237], [36.621,5.783], [36.084,5.754],
  [35.56,6.711], [35.923,7.127], [35.581,7.462], [35.85,8.196],
  [36.001,8.145], [37.365,12.233], [32.992,13.693], [33.027,13.797],
  [30.919,14.495], [30.884,14.391],
];

// Bouwvolumes liggen oost-west. Draai ze naar het catalogusassenstelsel.
const toLocal = -18.579;
const nave = roofed(rect(3.1,4.35,25.9,15.59),z(16.58),rect(3.28,10.05,25.79,10.17),z(23.85));
const aisles = [
  roofed(rect(2.6,3.02,16.3,6.12),z(12.23),rect(2.71,5.63,16.1,5.78),z(14.55)),
  roofed(rect(2.66,14.28,16.03,16.7),z(12.28),rect(2.81,14.47,15.85,14.61),z(14.67)),
];
const southArm = roofed([[19.37,2.1],[22.19,-.06],[25.57,-.06],[28.1,2.05],[28.07,10.65],[19.43,10.65]],
  z(17.39),rect(23.83,2.4,23.96,10.57),z(23.78));
const northArm = roofed([[19.24,9.82],[28.49,9.82],[28.47,17.69],[25.53,20.18],[22.18,20.18],[19.3,17.7]],
  z(16.91),rect(23.79,10.04,23.93,17.91),z(23.75));
const choir = roofed([[24.37,5.31],[32.76,5.31],[35.8,6.87],[37.1,10.09],[35.73,13.3],[32.74,14.61],[24.4,14.61]],
  z(17.22),rect(24.47,10.01,34.07,10.17),z(23.85));
const serviceRooms = [
  roofed(rect(14.81,1.05,20.1,5.17),z(13.2),rect(15.71,2.85,19.04,3.01),z(16.58)),
  roofed(rect(14.12,15.22,19.95,18.79),z(13.22),rect(15.25,17.1,18.78,17.24),z(16.93)),
  roofed(octagon(30.76,4.26,2.84,2.2,.65),z(13.48),rect(30.52,4.05,31,4.53),z(16.94)),
  roofed(octagon(30.76,16.32,2.7,2.14,.65),z(13.1),rect(30.52,16.1,31,16.57),z(16.46)),
  roofed(rect(23.34,18.29,31.59,23.64),z(12.78),rect(23.43,21.02,31.5,21.16),z(15.28)),
];
const tower = rect(.67,7.23,5.65,12.41);
const bell = rect(.78,7.38,5.54,12.25);
const shoulder = octagon(3.23,9.8,1.9,1.87,.63);
const needle = octagon(3.23,9.8,1.18,1.17,.39);
const westTower = union([
  prism(tower,base,z(21.3)),
  loft(tower,bell,z(21.23),z(22.15)),
  prism(bell,z(22.08),z(29.14)),
  loft(bell,shoulder,z(29.06),z(33.58)),
  loft(shoulder,needle,z(33.5),z(35.9)),
  loft(needle,rect(2.77,9.34,3.69,10.26),z(35.82),z(topNap)),
  roofed(rect(.63,7.96,1.46,11.44),z(11.41),rect(.68,9.64,1.43,9.76),z(13.65)),
]);
const stairPlan = octagon(1.05,12.15,1.14,1.26,.51);
const stairTower = union([
  prism(stairPlan,base,z(25.57)),
  loft(stairPlan,rect(.60,11.70,1.5,12.6),z(25.48),z(31.37)),
]);
const lantern = octagon(23.85,10.11,1.12,1.12,.52);
const flaredEdge = octagon(23.85,10.11,1.25,1.25,.51);
const dakruiter = union([
  prism(lantern,z(21.3),z(28.83)),
  loft(lantern,flaredEdge,z(28.77),z(29.25)),
  loft(flaredEdge,rect(23.39,9.65,24.31,10.57),z(29.25),z(38.45)),
]);
const cuts = [
  niche([.73,9.7],-90,1.5,z(6.53),z(11.28),.57),
  niche([.69,9.77],-90,1.8,z(13.37),z(19.51),.6),
  ...[8.75,10.81].flatMap(y=>[
    niche([.8,y],-90,.98,z(23.84),z(28.9),.48),
    niche([5.54,y],90,.98,z(24.1),z(28.82),.48),
  ]),
  ...[2.2,4.23].flatMap(x=>[
    niche([x,7.38],0,.98,z(24.0),z(28.75),.48),
    niche([x,12.25],180,.98,z(24.02),z(28.81),.48),
  ]),
  ...[8.62,11.39,14.11].flatMap(x=>[
    niche([x,3.16],0,1.15,z(8.86),z(12.05),.47),
    niche([x,16.58],180,1.15,z(8.86),z(12.02),.47),
  ]),
  niche([23.87,.04],0,1.68,z(9.27),z(18.47),.61),
  niche([36.94,10.1],90,1.68,z(9.78),z(17.48),.71),
  niche([23.86,8.99],0,.92,z(25.12),z(28.62),.44),
  niche([23.86,11.23],180,.92,z(25.12),z(28.62),.44),
];
const church = onFootprint(
  [nave, ...aisles, southArm, northArm, choir, ...serviceRooms, westTower, stairTower, dakruiter].map(part=>part.rotate([0,0,toLocal])),
  cuts.map(cut=>cut.rotate([0,0,toLocal])),
);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-joachimkerk-de-moer",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Joachimkerk",
    "origin": [
      129081.901125,
      403952.5045
    ],
    "xAxis": [
      0.947885,
      0.3186126
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0809100000007661"
    ],
    "description": "Neogotische Sint-Joachimkerk met westtoren, polygonaal traptorentje, vieringruiter en driezijdig gesloten transeptarmen en koor.",
    "realWorld": {
      "ahnGroundNapM": 6.244,
      "ahnTopNapM": 33.76,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 36.856
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0809100000007661",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/524407",
      "https://www.visitbrabant.com/nl/reisidee/wandelen-tussen-schotse-hooglanders-in-huis-ter-heide",
      "https://commons.wikimedia.org/wiki/Category:Sint_Joachimkerk_(De_Moer)"
    ]
  },
});
