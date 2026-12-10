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

function roundRecess([x, y], direction, radius, centre, depth) {
  const section = [[-radius, centre], [-.72*radius, centre-.63*radius],
    [0, centre-.92*radius], [.72*radius, centre-.63*radius],
    [radius, centre], [0, centre+1.12*radius]];
  return prism(section, -depth, .73).rotate([90, 0, direction]).translate([x, y, 0]);
}

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 6.245;
const topNap = 43.27;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [43.929,0.17], [44.075,13.964], [47.374,13.965], [47.374,21.693],
  [44.952,21.691], [44.982,30.814], [44.111,30.824], [44.118,34.855],
  [44.557,34.835], [44.57,35.394], [44.131,35.385], [44.126,35.616],
  [43.905,35.61], [43.906,36.05], [43.356,36.033], [43.346,35.605],
  [40.334,35.627], [40.343,36.386], [32.531,36.413], [32.524,35.653],
  [29.493,35.666], [29.513,36.095], [28.954,36.108], [28.953,35.669],
  [28.733,35.663], [28.728,35.454], [28.298,35.445], [28.303,34.893],
  [28.743,34.863], [28.717,30.873], [27.847,30.873], [27.829,21.741],
  [24.688,21.736], [24.684,21.167], [24.464,21.151], [24.463,20.282],
  [23.592,20.273], [23.571,15.591], [24.441,15.57], [24.649,14.705],
  [24.665,14.136], [25.047,14.135], [25.031,12.676], [15.24,12.751],
  [15.294,15.03], [0.358,14.968], [0.407,3.396], [7.126,3.425],
  [7.135,1.615], [9.654,1.625], [9.651,2.326], [17.752,2.363],
  [17.741,4.614], [30.918,4.373], [30.961,1.162], [31.96,1.175],
  [32.114,-0.769],
];

const nave = roof(rect(31.79,8.94,40.86,36.16),19.33,rect(36.34,9.17,36.51,36.13),24.27);
const aisles = [
  roof(rect(27.80,21.43,32.96,36.09),11.94,rect(32.44,21.61,32.61,36.07),15.86),
  roof(rect(40.13,21.51,44.55,36.10),12.30,rect(40.34,21.61,40.52,36.08),15.72),
];
const transept = [
  roof(rect(27.42,13.50,36.65,22.09),19.55,rect(27.54,17.90,36.64,18.07),24.29),
  roof(rect(36.21,13.69,44.35,22.00),19.73,rect(36.42,17.89,44.30,18.06),24.48),
  roof(rect(44.11,13.89,47.41,21.75),10.18,rect(46.43,14.31,46.94,21.42),12.55),
];
const choir = roof([[31.87,12.41],[31.86,6.69],[34.13,4.16],[38.49,3.54],[41.58,5.99],[41.47,12.48]],
  17.12,rect(36.30,7.00,36.47,12.4),23.62);
const rear = [
  roof(rect(28.32,9.01,33.08,14.45),12.40,rect(30.58,9.31,30.75,14.41),16.02),
  roof(rect(40.13,8.97,44.32,14.36),12.46,rect(42.06,9.27,42.23,14.25),15.66),
  prism([[30.90,4.86],[30.96,1.11],[32.01,1.11],[32.10,-.82],[43.99,.11],[44.04,9.47],[31.02,9.49]],base,z(9.96)),
  roof([[16.88,3.20],[33.46,4.34],[33.44,10.14],[17.22,10.17]],9.65,rect(17.31,9.10,33.36,9.26),13.28),
  roof([[15.23,8.23],[30.04,8.69],[30.85,13.96],[15.24,15.10]],8.89,rect(15.47,11.02,29.89,11.19),12.70),
  prism([[7.09,1.57],[9.67,1.58],[9.69,2.30],[17.81,2.31],[17.83,8.92],[6.88,8.91]],base,z(10.52)),
];
const rectory = [
  roof([[.34,3.35],[13.46,3.34],[15.32,4.14],[15.32,15.16],[.31,15.04]],14.32,
    rect(2.51,9.18,13.29,9.36),17.68),
  roof(rect(11.09,11.72,15.52,15.15),14.45,rect(12.86,11.96,13.03,15.09),17.74),
];
const towerFoot = rect(23.51,14.00,30.17,21.83);
const towerShaft = rect(23.73,14.26,30.12,21.58);
const belfry = rect(23.92,14.45,29.87,21.36);
const spire = octagon(27.02,18.04,1.83,2.01,.60);
const tower = [
  prism(towerFoot,base,z(25.21)),
  taper(towerFoot,towerShaft,z(25.11),26.35),
  prism(towerShaft,z(26.25),z(29.42)),
  taper(towerShaft,belfry,z(29.37),30.16),
  prism(belfry,z(30.07),z(30.85)),
  taper(spire,rect(26.93,17.87,27.84,18.78),z(30.74),topNap),
];
const pinnacles = [[24.68,15.20],[24.68,20.54],[29.24,15.20],[29.24,20.54]].map(([x,y]) =>
  taper(rect(x-.47,y-.47,x+.47,y+.47),rect(x-.34,y-.34,x+.34,y+.34),z(29.69),33.08));
const cuts = [
  niche([36.48,36.28],180,2.00,z(6.84),z(12.52),.60),
  roundRecess([36.46,36.33],180,1.23,z(16.23),.76),
  niche([36.46,36.26],180,.87,z(19.50),z(21.33),.52),
  ...[30.07,42.63].map(x => niche([x,35.63],180,1.0,z(6.83),z(11.57),.48)),
  ...[16.48,19.36].map(y => niche([23.79,y],-90,.98,z(26.71),z(29.27),.56)),
  ...[25.73,28.27].flatMap(x => [
    niche([x,14.24],0,1.02,z(26.70),z(29.31),.56),
    niche([x,21.58],180,1.02,z(26.70),z(29.31),.56),
  ]),
  ...[24.11,27.20,31.0,33.58].flatMap(y => [
    niche([27.82,y],-90,1.04,z(8.93),z(11.58),.48),
    niche([44.18,y],90,1.04,z(8.93),z(11.58),.48),
  ]),
  ...[4.06,7.66,11.26].map(x => niche([x,14.99],180,1.01,z(9.39),z(12.92),.51)),
];
const church = onFootprint([nave,...aisles,...transept,choir,...rear,...rectory,...tower,...pinnacles],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "heilige-annakerk-rosmalen",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Heilige Annakerk",
    "origin": [
      151683.3025,
      412335.25875
    ],
    "xAxis": [
      0.9997134,
      0.0239383
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0796100000273863"
    ],
    "description": "Heilige Annakerk in Hintham bij Rosmalen met neogotische kruisbasiliek, zijdelingse toren, roosvenster, veelhoekig koor en de in de BAG opgenomen pastorieverbinding.",
    "realWorld": {
      "ahnGroundNapM": 6.245,
      "ahnTopNapM": 42.34,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 37.025
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0796100000273863",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/522463",
      "https://www.monumenten.nl/monument/522463",
      "https://zoek.officielebekendmakingen.nl/gmb-2026-30714/terinzagelegging",
      "https://kennis.cultureelerfgoed.nl/images/rce/3/31/RCE_advies_1758401_Hintham_43%2C_5246AC_Rosmalen_522463.pdf"
    ]
  },
});
