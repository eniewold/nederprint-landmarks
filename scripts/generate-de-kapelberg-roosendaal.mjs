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

const groundHeight = 3.651;
const topNap = 16.14;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [10.147,6.503], [9.293,6.5], [6.624,9.096], [2.829,9.059],
  [0.216,6.316], [0.216,2.513], [2.934,-0.1], [6.748,-0.115],
  [9.323,2.523], [10.213,2.529],
];

const hall = octagon(4.76,4.49,4.62,4.63,2.69);
const upperRoof = octagon(4.83,4.47,1.77,1.79,.57);
const floor = roof(hall,7.40,upperRoof,10.64);
const front = roof(rect(8.43,2.45,10.28,6.53),8.56,rect(8.49,4.46,10.26,4.62),9.98);
const drum = octagon(4.84,4.46,2.16,2.16,.65);
const baseRing = octagon(4.84,4.46,1.94,1.94,.61);
const tower = [
  prism(drum,z(7.84),z(11.57)),
  taper(drum,baseRing,z(11.50),12.43),
  taper(baseRing,rect(4.39,4.00,5.29,4.91),z(12.37),topNap),
];
const cuts = [
  niche([10.17,4.54],90,1.40,z(4.02),z(6.78),.54),
  niche([10.17,4.56],90,1.35,z(7.36),z(8.91),.47),
  ...[-1.42,0,1.42].flatMap(d => [
    niche([4.79+d,-.11],0,.56,z(5.36),z(7.05),.39),
    niche([4.79+d,9.08],180,.56,z(5.36),z(7.05),.39),
  ]),
  ...[[[.216,2.513],[2.934,-.1],-43.9],[[6.748,-.115],[9.323,2.523],45.7],
    [[9.293,6.50],[6.624,9.096],135.8],[[2.829,9.059],[.216,6.316],226.4]]
    .flatMap(([a,b,angle]) => [.33,.67].map(t => niche(
      [a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])],angle,.56,z(5.36),z(7.05),.37))),
  niche([.219,4.43],-90,.71,z(5.61),z(7.24),.4),
  niche([6.98,4.45],90,.58,z(10.27),z(11.29),.36),
  niche([4.84,2.3],0,.59,z(10.27),z(11.29),.36),
  niche([4.84,6.62],180,.59,z(10.27),z(11.29),.36),
];
const church = onFootprint([floor,front,...tower],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "de-kapelberg-roosendaal",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "De Kapelberg",
    "origin": [
      90921.5165,
      397256.75225
    ],
    "xAxis": [
      0.9994156,
      0.0341815
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1674100001007411"
    ],
    "description": "De Kapelberg in Roosendaal, een achthoekige Mariakapel met omlopend schilddak, achtkantige dakruiter en gemetseld toegangsportaal.",
    "realWorld": {
      "ahnGroundNapM": 3.651,
      "ahnTopNapM": 15.47,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 12.489
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1674100001007411",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/517268",
      "https://kapelberg.com/",
      "https://www.inroosendaal.nl/locaties/kapelberg-2",
      "https://bedevaart.meertens.knaw.nl/plaats/385"
    ]
  },
});
