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

const groundHeight = 9.657;
const topNap = 43.72;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [11.769,1.248], [12.532,11.922], [19.134,11.45], [19.434,15.64],
  [31.107,14.657], [31.367,18.187], [38.681,17.663], [39.071,23.113],
  [37.563,23.222], [37.656,24.524], [37.912,24.507], [37.947,24.996],
  [40.153,25.565], [41.708,27.407], [42.048,29.636], [40.908,31.59],
  [38.899,32.818], [38.887,33.201], [38.537,33.225], [38.616,34.345],
  [38.949,34.32], [38.995,34.975], [40.54,34.866], [40.761,37.977],
  [39.007,38.103], [39.102,39.419], [32.735,39.881], [32.6,38.026],
  [27.717,38.374], [27.811,39.67], [24.012,39.941], [23.921,38.614],
  [14.802,39.268], [15.041,42.591], [9.974,42.959], [9.742,39.666],
  [5.658,39.956], [5.827,42.258], [0.18,42.665], [-0.223,37],
  [0.788,36.926], [0.009,25.994], [0.453,25.961], [0.204,22.435],
  [4.156,22.16], [4.18,22.493], [9.692,22.102], [9.386,17.786],
  [10.348,17.718], [10.285,16.716], [4.253,17.142], [3.944,12.865],
  [0.712,13.095], [0.269,6.936], [0.118,6.938], [-0.223,2.106],
];

const nave = roof([[.08,22.64],[33.55,24.26],[33.55,37.40],[.61,37.35]],18.55,
  [[.38,31.12],[33.13,29.12],[33.14,29.30],[.39,31.30]],25.42);
const aisles = [
  roof([[.08,21.96],[33.20,20.57],[33.71,28.71],[.31,28.75]],14.90,
    [[.24,26.77],[33.28,26.94],[33.29,27.11],[.24,26.94]],18.98),
  roof([[5.49,33.68],[33.17,32.77],[33.89,40.13],[5.49,40.13]],14.24,
    [[5.56,34.80],[33.01,34.97],[33.02,35.14],[5.56,34.98]],17.12),
];
const choir = [
  roof([[32.57,24.31],[38.74,24.22],[39.35,27.34],[39.35,31.09],[38.60,34.78],[32.75,34.66]],
    18.06,rect(32.8,28.94,38.50,29.12),23.47),
  roof([[37.54,24.87],[40.35,25.43],[41.89,27.26],[42.15,29.76],[40.94,31.75],[38.43,33.04],[37.65,32.20]],
    17.68,rect(38.65,28.83,39.66,29.10),21.12),
  roof(rect(31.29,17.62,39.16,24.55),14.03,rect(31.48,20.64,38.96,20.79),17.92),
  roof(rect(32.37,34.34,39.25,40.1),15.21,rect(32.62,36.89,39.11,37.06),17.80),
  roof(rect(38.88,34.74,40.88,38.16),13.87,rect(39.12,36.86,40.76,37.02),15.77),
  roof(rect(9.75,39.35,15.12,43.06),13.32,rect(12.43,39.59,12.60,42.71),15.12),
];
const westChapels = [
  roof([[.08,22.37],[4.30,22.10],[4.53,26.67],[.13,27.38]],14.90,
    [[1.75,22.37],[1.92,22.37],[2.06,27.11],[1.89,27.11]],18.66),
  roof([[9.74,39.12],[14.93,38.94],[15.11,42.68],[9.90,43.00]],13.32,
    rect(12.45,39.49,12.61,42.78),15.09),
];
const rectory = [
  roof([[.28,2.06],[11.87,1.16],[12.63,12.05],[.45,13.23]],16.19,
    [[2.27,5.38],[8.72,4.83],[8.74,5.00],[2.29,5.57]],20.52),
  roof([[3.80,11.50],[10.49,11.09],[10.51,17.83],[4.12,17.43]],16.02,rect(5.54,11.88,5.70,16.93),19.43),
  roof([[9.59,11.27],[19.25,10.98],[19.47,16.19],[9.64,16.21]],15.24,
    [[9.75,13.55],[19.27,13.44],[19.28,13.61],[9.76,13.72]],18.34),
  roof([[9.33,16.86],[20.27,15.85],[19.35,14.98],[31.24,14.56],[31.66,22.17],[9.22,22.29]],13.03,
    [[9.76,19.88],[31.30,17.98],[31.32,18.15],[9.77,20.06]],15.97),
  prism(rect(11.18,1.20,12.59,12.04),base,z(13.97)),
  prism(rect(.18,7.09,4.12,13.27),base,z(14.04)),
];
const towerFoot = [[-.25,36.97],[5.74,36.56],[5.97,42.26],[.15,42.76]];
const belfry = [[-.08,37.17],[5.67,36.79],[5.96,41.99],[.23,42.54]];
const top = [[.02,37.25],[5.60,36.89],[5.87,41.95],[.34,42.38]];
const tower = [
  prism(towerFoot,base,z(29.46)),
  taper(towerFoot,belfry,z(29.38),30.25),
  prism(belfry,z(30.17),z(34.54)),
  taper(belfry,top,z(34.47),35.08),
  taper(top,rect(2.35,38.98,3.26,39.89),z(34.99),topNap),
];
const cuts = [
  niche([.06,39.72],-94,1.43,z(10.32),z(16.48),.65),
  niche([.09,39.71],-94,1.35,z(28.70),z(30.72),.46),
  niche([.45,31.05],-94,1.99,z(10.13),z(14.89),.66),
  ...[28.76,31.05,33.34].map(y => niche([.16+.053*(y-22.64),y],-93,1.17,z(16.31),z(20.37),.58)),
  ...[38.35,39.91,41.39].map(y => niche([.04+(y-38)*.06,y],-94,.9,z(31.11),z(34.16),.52)),
  ...[1.32,2.85,4.42].map(x => niche([x,42.54-.09*x],176,.85,z(31.11),z(34.16),.51)),
  ...[7.94,17.68,22.54,27.42].map(x =>
    niche([x,39.99-.064*x],176,1.26,z(10.62),z(13.90),.55)),
  niche([41.98,29.65],86,1.13,z(12.89),z(17.17),.51),
  ...[3.08,6.08,9.12].map(x => niche([x,2.08-.076*x],-4,.96,z(11.53),z(14.66),.51)),
];
const church = onFootprint([nave,...aisles,...choir,...westChapels,...rectory,...tower],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "antonius-abtkerk-reek",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Antonius Abtkerk",
    "origin": [
      175420.003,
      417516.88625
    ],
    "xAxis": [
      0.9944262,
      -0.1054351
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1685100000136359"
    ],
    "description": "Antonius Abtkerk in Reek met asymmetrische hoektoren, breed schip, veelhoekig koor en de door een lage vleugel verbonden pastorie.",
    "realWorld": {
      "ahnGroundNapM": 9.657,
      "ahnTopNapM": 42.93,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 34.063
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1685100000136359",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/519141",
      "https://www.exploremaashorst.nl/locaties-overzicht/57375013/antonius-abtkerk-reek",
      "https://wierookwijwaterenworstenbrood.nl/ontdekken/verhalen/de-st-antonius-abt-kerk-in-reek"
    ]
  },
});
