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

const groundHeight = 14.087;
const topNap = 49.57;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [19.876,31.872], [19.006,32.736], [18.261,32.062], [19.219,31.268],
  [19.226,27.801], [18.286,27.764], [18.293,26.629], [18.548,26.682],
  [18.586,24.197], [19.104,24.166], [19.185,23.313], [15.809,23.317],
  [15.811,23.983], [15.084,23.887], [15.128,23.278], [11.622,23.239],
  [11.631,23.947], [11.063,23.868], [10.966,23.183], [7.437,23.204],
  [7.497,23.84], [6.72,23.797], [6.612,21.454], [6.032,20.699],
  [0.738,20.72], [-0.362,21.862], [-1.273,21.122], [-0.027,19.837],
  [-0.002,14.357], [-1.188,13.145], [-0.318,12.29], [0.869,13.503],
  [4.87,13.553], [4.875,12.619], [5.659,11.826], [19.455,11.818],
  [19.451,3.766], [18.738,3.088], [19.215,2.589], [19.929,3.256],
  [27.908,3.285], [28.594,2.585], [29.102,3.081], [28.417,3.773],
  [28.416,13.653], [36.469,13.537], [36.743,12.628], [37.458,12.834],
  [37.217,13.716], [39.353,15.746], [40.247,15.406], [40.555,16.105],
  [39.699,16.481], [39.681,19.219], [40.493,19.565], [40.2,20.261],
  [39.388,19.916], [37.455,21.861], [37.772,22.672], [36.826,23.038],
  [36.819,24.674], [38.465,24.672], [38.422,30.272], [33.425,30.231],
  [28.409,30.295], [28.34,31.238], [28.353,31.257], [28.343,31.654],
  [28.984,32.219], [28.515,32.736], [27.685,31.97],
];

const nave = roof(rect(5.5,11.68,37.18,23.72),22.56,rect(5.63,17.33,37.06,17.50),31.9);
const arms = [
  roof(rect(18.68,2.52,29.24,17.59),21.87,rect(23.74,2.78,23.91,17.52),29.92),
  roof(rect(18.22,18.48,29.25,32.73),21.69,rect(23.72,18.53,23.89,32.36),29.91),
];
const choir = roof([[35.39,13.57],[37.39,13.27],[39.64,15.68],[40.13,16.58],[40.05,19.34],[37.47,22.58],[35.42,23.10]],
  22.56,rect(35.58,17.32,37.53,17.51),31.90);
const rear = [
  prism(rect(28.36,22.36,37.03,30.36),base,z(17.68)),
  roof(rect(30.63,24.64,38.52,30.31),17.73,rect(31.85,27.33,38.21,27.49),20.31),
];
const shaft = rect(-.08,13.37,6.18,20.80);
const belfry = rect(.19,13.62,5.93,20.56);
const hipFoot = rect(.25,13.69,5.90,20.49);
const spire = octagon(3.12,17.41,1.49,1.56,.54);
const westTower = [
  prism(shaft,base,z(36.44)),
  taper(shaft,belfry,z(36.37),37.58),
  prism(belfry,z(37.49),z(40.39)),
  taper(hipFoot,spire,z(40.28),42.55),
  taper(spire,rect(2.84,16.96,3.75,17.87),z(42.47),topNap),
];
const northButtress = taper(octagon(-.33,21.02,1.04,1.13,.37),rect(-.19,20.35,.67,21.21),base,38.74);
const southButtress = taper(octagon(-.29,13.36,1.00,1.15,.37),rect(-.16,13.26,.70,14.12),base,38.73);
const stairTower = roof([[4.57,13.18],[4.77,12.44],[5.56,11.79],[7.54,11.78],[7.56,15.6],[5.04,15.93]],39.56,
  rect(5.61,13.24,6.52,14.16),41.55);
const cuts = [
  niche([-.02,17.12],-90,1.6,z(14.51),z(19.44),.60),
  niche([-.02,17.12],-90,1.20,z(22.06),z(26.36),.56),
  ...[15.83,18.55].map(y => niche([.16,y],-90,1.04,z(37.11),z(40.08),.55)),
  niche([3.33,13.60],0,1.10,z(37.10),z(40.09),.55),
  niche([3.30,20.59],180,1.11,z(37.10),z(40.09),.54),
  ...[9.45,13.41,17.18].flatMap(x => [
    niche([x,11.82],0,1.22,z(16.93),z(22.09),.56),
    niche([x,23.26],180,1.21,z(16.93),z(22.09),.60),
  ]),
  ...[21.45,23.91,26.35].flatMap((x,i) => [
    niche([x,3.27],0,i===1?1.27:.92,z(18.22),z(22.74),.54),
    niche([x,31.92],180,i===1?1.27:.92,z(18.22),z(22.74),.54),
  ]),
  niche([39.69,17.97],90,1.30,z(17.46),z(22.71),.58),
];
const church = onFootprint([nave,...arms,choir,...rear,...westTower,northButtress,southButtress,stairTower],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-genovevakerk-son-en-breugel",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Genovevakerk",
    "origin": [
      163213.434125,
      391598.21275
    ],
    "xAxis": [
      0.9959396,
      -0.0900237
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0848100000005260"
    ],
    "description": "Sint-Genovevakerk in Breugel met gotisch schip en dwarsschip, westtoren met lage spits, veelhoekig koor en sacristie.",
    "realWorld": {
      "ahnGroundNapM": 14.087,
      "ahnTopNapM": 48.94,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 35.483
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0848100000005260",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/34121",
      "https://www.sonenbreugel.nl/rooms-katholieke-sint-genovevakerk",
      "https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/sint-genovevakerk/",
      "https://commons.wikimedia.org/wiki/File:Breugel_RKK_St._Genovevakerk.jpg"
    ]
  },
});
