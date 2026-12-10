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

const groundHeight = 17.865;
const topNap = 59.32;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [57.452,-5.013], [57.362,-0.385], [60.463,3.908], [60.396,9.12],
  [57.268,13.404], [57.23,18.033], [50.614,18.014], [50.614,18.409],
  [45.722,18.437], [45.723,18.153], [35.014,18.141], [35.014,18.425],
  [30.185,18.402], [30.26,12.659], [9.981,12.686], [9.305,13.691],
  [8.539,13.147], [9.139,12.187], [9.11,10.485], [1.871,10.505],
  [1.844,2.537], [7.188,2.549], [7.184,1.899], [7.981,1.18],
  [9.2,1.175], [9.215,0.522], [8.802,-0.258], [9.648,-0.753],
  [10.29,0.281], [30.329,0.448], [30.341,-0.57], [28.937,-0.584],
  [28.982,-3.009], [30.379,-2.984], [30.392,-5.414], [35.237,-5.413],
  [35.276,-5.136], [45.961,-5.14], [45.964,-5.414], [50.811,-5.404],
  [50.811,-4.998],
];

const nave = roof(rect(8.69,.15,40.72,12.85),26.03,rect(8.90,6.49,40.71,6.66),38.42);
const crossing = [
  roof(rect(35.00,-5.22,45.83,7.40),30.24,rect(40.44,-5.14,40.61,7.37),38.64),
  roof(rect(34.94,5.15,45.84,18.26),30.09,rect(40.42,5.22,40.59,18.14),38.71),
  roof(rect(39.94,.98,53.80,13.37),29.02,rect(40.10,6.43,53.72,6.60),38.68),
];
const transeptChapels = [
  roof(rect(30.21,-5.49,35.70,2.05),30.23,rect(32.74,-5.32,32.91,2.00),37.61),
  roof(rect(30.13,11.89,35.64,18.48),30.29,rect(32.64,11.99,32.81,18.36),37.73),
  roof(rect(45.46,-5.50,51.25,2.05),30.31,rect(48.28,-5.33,48.45,2.00),37.50),
  roof(rect(45.40,11.93,51.02,18.51),30.37,rect(48.19,12.06,48.36,18.38),37.49),
];
const choirPlan = [[50.44,-.43],[57.42,-.45],[60.52,3.84],[60.46,9.20],[57.33,13.44],[50.39,13.48]];
const choir = roof(choirPlan,27.76,rect(50.51,6.37,55.66,6.55),38.12);
const lowAnnexes = [
  prism(rect(50.36,-5.13,57.56,1.85),base,z(21.42)),
  prism(rect(50.36,11.17,57.44,18.18),base,z(21.43)),
  prism(rect(27.98,-3.11,31.21,.56),base,z(23.43)),
  roof(rect(7.23,1.14,9.92,3.19),28.96,rect(8.43,1.89,8.59,2.68),31.64),
];
const masonry = rect(1.81,2.50,9.31,10.58);
const bell = rect(2.07,2.76,9.14,10.46);
const upper = rect(2.28,2.97,8.96,10.21);
const spire = octagon(5.63,6.58,2.92,3.13,.91);
const tower = [
  prism(masonry,base,z(37.09)),
  taper(masonry,bell,z(36.98),38.25),
  prism(bell,z(38.13),z(43.55)),
  taper(bell,upper,z(43.41),44.43),
  prism(upper,z(44.32),z(45.11)),
  taper(spire,rect(5.27,6.09,6.18,7.00),z(44.99),topNap),
];
const ruiter = octagon(40.39,6.65,1.0,.95,.32);
const ridgeTurret = [
  prism(ruiter,z(34.85),z(41.47)),
  taper(ruiter,rect(39.96,6.23,40.87,7.14),z(41.39),48.29),
];
const cuts = [
  niche([1.85,6.60],-90,1.68,z(18.43),z(24.98),.59),
  ...[4.07,6.58,9.12].flatMap(y => [
    niche([1.86,y],-90,1.08,z(27.27),z(36.43),.49),
    niche([1.85,y],-90,.97,z(21.54),z(26.72),.44),
  ]),
  ...[4.07,6.58,9.12].map(y => niche([2.10,y],-90,1.12,z(38.36),z(43.19),.54)),
  ...[3.85,6.16,8.01].flatMap(x => [
    niche([x,2.80],0,.94,z(38.43),z(43.20),.55),
    niche([x,10.38],180,.94,z(38.43),z(43.20),.55),
  ]),
  ...[12.44,17.48,22.54,27.31].flatMap(x => [
    niche([x,.45],0,1.41,z(22.41),z(28.85),.66),
    niche([x,12.68],180,1.41,z(22.41),z(28.85),.68),
  ]),
  niche([40.53,-5.11],0,2.13,z(25.93),z(34.98),.66),
  niche([40.53,18.12],180,2.13,z(25.93),z(34.98),.66),
  ...[32.77,48.28].flatMap(x => [
    niche([x,-5.40],0,1.37,z(25.70),z(31.86),.65),
    niche([x,18.38],180,1.37,z(25.71),z(31.83),.65),
  ]),
  niche([60.41,6.48],90,1.58,z(23.89),z(31.46),.63),
];
const church = onFootprint([nave,...crossing,...transeptChapels,choir,...lowAnnexes,...tower,...ridgeTurret],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "heilige-antonius-abtkerk-sint-anthonis",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Heilige Antonius Abtkerk",
    "origin": [
      189292.674625,
      404304.9735
    ],
    "xAxis": [
      0.9845017,
      0.175375
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1702100000002385"
    ],
    "description": "Heilige Antonius Abtkerk aan de Brink in Sint Anthonis met middeleeuwse westtoren, lang schip, samengestelde transeptkappen, vieringruiter en veelhoekige koorsluiting.",
    "realWorld": {
      "ahnGroundNapM": 17.865,
      "ahnTopNapM": 45.37,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 41.455
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1702100000002385",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/31774",
      "https://nl.wikipedia.org/wiki/Kerk_van_Antonius_Abt_(Sint_Anthonis)",
      "https://heemkundesinttunnis.nl/wp-content/uploads/2023/04/Deel-30-VVV-en-Facetten-van-van-een-Brbantse-Gemeente.pdf"
    ]
  },
});
