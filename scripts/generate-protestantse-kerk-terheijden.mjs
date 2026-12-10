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

const groundHeight = 1.577;
const topNap = 22.37;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [32.152,-1.966], [32.025,-3.141], [40.63,-3.284], [40.816,8.01],
  [33.24,8.136], [32.849,4.513], [30.542,4.837], [4.96,8.136],
  [3.62,-2.207], [23.109,-4.724], [23.548,-1.321], [29.65,-2.106],
  [29.701,-1.704],
];

const hall = [[3.55,-2.24],[23.15,-4.78],[24.57,5.62],[4.95,8.21]];
const roofline = roof(hall,8.82,[[4.21,2.90],[20.63,.93],[20.66,1.09],[4.24,3.06]],15.64);
const gardenRoom = prism([[31.92,-3.19],[40.70,-3.34],[40.89,8.07],[33.20,8.20]],base,z(6.68));
const addenda = [
  roof([[23.29,-2.14],[29.65,-2.16],[30.64,4.91],[24.24,5.71]],5.06,
    [[23.87,1.87],[30.3,1.62],[30.31,1.79],[23.89,2.04]],8.84),
  prism([[29.42,-2.11],[32.31,-2.1],[33.06,4.61],[30.45,4.94]],base,z(5.15)),
];
const lowerTower = [[3.88,1.16],[6.76,.81],[7.13,3.74],[4.26,4.11]];
const belfry = octagon(5.53,2.58,1.07,1.04,.29);
const tower = [
  prism(lowerTower,z(10.21),z(17.73)),
  taper(lowerTower,belfry,z(17.62),18.20),
  prism(belfry,z(18.14),z(20.25)),
  taper(belfry,rect(5.1,2.13,6.01,3.04),z(20.18),topNap),
];
const cuts = [
  niche([4.29,2.81],-97.4,1.91,z(2.15),z(5.70),.62),
  niche([4.32,2.89],-97.4,1.19,z(9.43),z(12.14),.54),
  ...[-.01,5.61].map(y => niche([3.62+.13*(y+2.207),y],-97.4,1.30,z(4.14),z(8.43),.58)),
  ...[8.17,12.61,17.15,21.19].flatMap(x => [
    niche([x,-2.207-.129*(x-3.62)],-7.4,1.37,z(4.29),z(8.12),.55),
    niche([x,8.136-.129*(x-4.96)],172.6,1.36,z(4.29),z(8.12),.55),
  ]),
  niche([4.46,2.57],-90,.81,z(18.42),z(19.99),.47),
  niche([5.53,3.62],180,.82,z(18.42),z(19.99),.47),
  niche([5.53,1.54],0,.82,z(18.42),z(19.99),.47),
  ...[34.66,37.14,39.63].map(x => niche([x,8.05],180,1.34,z(2.38),z(5.18),.45)),
];
const church = onFootprint([roofline,gardenRoom,...addenda,...tower],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "protestantse-kerk-terheijden",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Protestantse Kerk",
    "origin": [
      111128.64925,
      406174.3215
    ],
    "xAxis": [
      0.8538303,
      0.5205515
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1719100000002540"
    ],
    "description": "Protestantse Kerk in Terheijden, het Witte Kerkje, met classicistische kerkzaal, fronttorentje en de lage tuinzaal achter de kerk.",
    "realWorld": {
      "ahnGroundNapM": 1.577,
      "ahnTopNapM": 21.79,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 20.793
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1719100000002540",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/34993",
      "https://wittekerkjeterheijden.nl/over-ons/",
      "https://wittekerkjeterheijden.nl/mogelijkheden/",
      "https://www.bhic.nl/ontdekken/verhalen/het-witte-kerkje-van-terheijden-en-de-eeuwen-die-daaraan-vooraf-gingen"
    ]
  },
});
