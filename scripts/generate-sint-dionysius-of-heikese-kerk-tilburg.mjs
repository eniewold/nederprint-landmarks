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

function radialBands(x, y, levels, sides) {
  function circle(radius) {
    return Array.from({ length: sides }, (_, i) => {
      const angle = 2 * Math.PI * i / sides;
      return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
    });
  }

  return levels.slice(1).map(([high, topRadius], i) => {
    const [low, baseRadius] = levels[i];
    return taper(circle(baseRadius), circle(topRadius), z(low), high);
  });
}

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 15.091;
const topNap = 72.43;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [71.998,13.531], [68.674,16.837], [68.719,24.127], [60.095,24.151],
  [60.034,25.342], [59.041,25.349], [59.037,24.155], [53.721,24.168],
  [53.64,25.35], [52.646,25.359], [52.654,24.171], [47.301,24.186],
  [47.309,25.442], [46.309,25.432], [46.304,24.188], [40.953,24.202],
  [40.89,25.386], [39.893,25.385], [39.889,24.204], [34.52,24.219],
  [34.519,25.397], [33.522,25.396], [33.518,24.222], [28.148,24.237],
  [28.146,25.409], [27.15,25.407], [27.144,24.238], [21.777,24.253],
  [21.781,25.409], [20.779,25.397], [20.782,24.255], [12.923,24.276],
  [12.114,25.102], [11.446,24.45], [9.939,24.409], [9.947,22.23],
  [7.919,20.556], [8.171,17.898], [9.918,16.057], [9.907,14.197],
  [9.684,14.23], [9.722,6.402], [9.937,6.405], [9.934,4.563],
  [8.129,2.794], [8.221,0.057], [9.907,-1.632], [9.919,-3.822],
  [11.408,-3.827], [12.153,-4.425], [12.898,-3.715], [20.761,-3.722],
  [20.76,-4.838], [21.752,-4.845], [21.758,-3.723], [27.073,-3.728],
  [27.068,-4.845], [28.066,-4.844], [28.066,-3.728], [33.436,-3.735],
  [33.43,-4.853], [34.437,-4.855], [34.442,-3.736], [39.807,-3.739],
  [39.807,-4.855], [40.813,-4.857], [40.814,-3.74], [46.227,-3.745],
  [46.222,-4.863], [47.219,-4.861], [47.22,-3.746], [52.567,-3.751],
  [52.567,-4.864], [53.561,-4.871], [53.564,-3.751], [58.952,-3.758],
  [58.951,-4.869], [59.958,-4.871], [59.959,-3.76], [68.635,-3.767],
  [68.612,3.519], [72.011,6.914],
];

const nave = roof(rect(18.95,3.97,66.94,17.23),29.92,rect(19.10,10.25,66.83,10.42),36.25);
const aisles = [
  roof(rect(11.98,-4.92,61.37,5.73),27.53,rect(12.15,1.96,61.28,2.14),34.16),
  roof(rect(11.87,14.56,61.24,25.50),27.63,rect(12.01,18.79,61.13,18.96),34.16),
];
const westChapels = [
  roof(octagon(11.22,1.40,3.24,5.83,1.83),24.98,rect(10.47,1.44,12.11,1.60),30.75),
  roof(octagon(11.25,19.36,3.31,5.93,1.84),25.18,rect(10.53,19.22,12.24,19.39),30.19),
  roof(rect(9.64,6.04,13.47,14.57),19.63,rect(9.72,10.36,13.37,10.53),24.74),
  roof(rect(9.87,-4.46,12.66,-1.71),19.74,rect(10.48,-3.16,10.65,-1.88),22.38),
  roof(rect(9.90,21.88,12.68,25.13),19.85,rect(10.67,22.01,10.84,24.76),22.39),
];
const chancel = [
  roof([[62.4,4.72],[66.94,4.70],[69.73,8.07],[69.71,12.84],[67.15,15.77],[62.35,15.89]],
    30.16,rect(62.52,10.39,66.41,10.57),35.56),
  roof([[67.18,3.01],[68.71,3.39],[72.07,6.88],[72.07,13.59],[68.69,16.91],[67.18,17.01]],
    19.42,rect(68.05,9.35,71.89,11.22),23.48),
  roof(rect(59.89,-3.82,68.79,5.03),19.29,rect(60.05,1.45,68.61,1.63),25.29),
  roof(rect(59.45,15.45,68.78,24.33),19.25,rect(59.62,16.08,68.58,16.26),27.68),
];
const buttresses = [21.26,27.62,33.96,40.31,46.75,53.08,59.45].flatMap(x => [
  taper(rect(x-.52,-4.91,x+.52,-3.05),rect(x-.47,-3.66,x+.47,-3.05),base,26.50),
  taper(rect(x-.52,23.69,x+.52,25.49),rect(x-.47,23.69,x+.47,24.29),base,26.50),
]);
const bottomTower = rect(9.62,5.73,21.01,14.89);
const shaft = rect(10.79,5.76,20.78,14.77);
const belfry = rect(11.83,5.80,20.46,14.45);
const seat = octagon(16.10,10.20,3.71,3.64,1.00);
const shoulder = octagon(16.16,10.17,2.18,2.22,.63);
const neck = octagon(16.25,10.16,1.51,1.53,.47);
const lantern = octagon(16.26,10.17,1.81,1.82,.56);
const tower = [
  prism(bottomTower,base,z(31.89)),
  taper(bottomTower,shaft,z(31.80),33.01),
  prism(shaft,z(32.92),z(39.94)),
  taper(shaft,belfry,z(39.86),40.80),
  prism(belfry,z(40.72),z(46.39)),
  taper(belfry,seat,z(46.30),47.64),
  taper(seat,shoulder,z(47.55),55.62),
  taper(shoulder,neck,z(55.54),60.84),
  taper(neck,lantern,z(60.75),61.61),
  prism(lantern,z(61.61),z(66.11)),
  ...radialBands(16.29,10.16,[[65.90,1.51],[66.95,1.41],[68.13,1.08],[69.59,.66],[topNap,.47]],12),
];
const spireCorners = [[12.72,6.56],[19.65,6.56],[12.73,13.64],[19.64,13.68]].map(([x,y]) =>
  taper(rect(x-.48,y-.48,x+.48,y+.48),rect(x-.45,y-.45,x+.46,y+.46),z(45.03),48.77));
const stairTower = roof(octagon(10.94,14.88,1.13,1.36,.40),37.04,rect(10.46,14.50,11.37,15.41),40.13);
const cuts = [
  niche([9.72,10.45],-90,2.49,z(15.74),z(21.20),.77),
  ...[8.65,11.72].map(y => niche([10.80,y],-90,1.24,z(25.00),z(35.75),.61)),
  ...[8.47,11.91].map(y => niche([11.83,y],-90,1.35,z(41.04),z(45.74),.63)),
  ...[14.52,18.16].flatMap(x => [
    niche([x,5.80],0,1.15,z(41.05),z(45.73),.58),
    niche([x,14.45],180,1.15,z(41.05),z(45.73),.58),
  ]),
  niche([14.48,10.18],-90,1.07,z(62.03),z(65.79),.48),
  niche([16.26,8.35],0,1.06,z(62.03),z(65.78),.49),
  ...[24.03,30.50,36.86,43.24,49.70,56.05].flatMap(x => [
    niche([x,-3.73],0,1.56,z(19.10),z(26.75),.63),
    niche([x,24.19],180,1.58,z(19.10),z(26.75),.63),
  ]),
  niche([69.70,10.55],90,1.45,z(24.29),z(29.79),.57),
  niche([8.14,1.43],-90,1.38,z(19.61),z(24.73),.56),
  niche([8.05,19.38],-90,1.36,z(19.63),z(24.73),.56),
];
const church = onFootprint([nave,...aisles,...westChapels,...chancel,...buttresses,...tower,...spireCorners,stairTower],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-dionysius-of-heikese-kerk-tilburg",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Dionysius of Heikese Kerk",
    "origin": [
      134019.1615,
      396218.875
    ],
    "xAxis": [
      0.933144,
      0.3595027
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0855100000630824"
    ],
    "description": "Sint-Dionysius of Heikese Kerk in Tilburg met middeleeuwse westtoren, drie evenwijdige kappen, westkapellen en driezijdig gesloten koor.",
    "realWorld": {
      "ahnGroundNapM": 15.091,
      "ahnTopNapM": 71.61,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 57.339
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0855100000630824",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/34389",
      "https://www.monumententilburg.nl/monumenten/heikese-kerk/",
      "https://www.openmonumentendag.nl/monument/heikese-kerk/",
      "https://www.infointilburg.com/en/location/heikese-kerk",
      "https://rijksmonumenten.nl/monument/34389/sint-dionysiuskerk-of-heikese-kerk/tilburg/"
    ]
  },
});
