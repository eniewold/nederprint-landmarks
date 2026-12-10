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

const groundHeight = 2.256;
const topNap = 17.42;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [6.565,11.924], [3.609,11.668], [3.863,8.733], [-1.046,8.441],
  [-0.765,3.694], [4.515,4.008], [4.515,3.511], [9.516,3.511],
  [17.255,4.288], [22.244,4.606], [21.794,11.805], [11.22,11.151],
  [11.348,10.021], [8.493,9.769], [8.345,11.799], [8.136,11.787],
];

const hallPlan = [[10.86,3.59],[22.29,4.55],[21.83,11.86],[10.78,11.24]];
const hall = roof(hallPlan,9.18,[[14.0,7.51],[18.79,7.79],[18.80,7.96],[14.01,7.68]],13.42);
const lower = [
  prism([[-1.09,3.63],[8.65,4.19],[8.55,11.96],[3.57,11.96],[3.65,8.85],[-1.09,8.49]],base,z(6.07)),
  roof(rect(4.05,3.49,11.39,9.38),6.08,rect(4.11,6.24,11.35,6.37),8.25),
];
const tower = rect(15.84,7.06,17.71,8.9);
const lantern = octagon(16.78,7.98,.82,.82,.24);
const turret = [
  prism(tower,z(10.6),z(14.84)),
  taper(tower,lantern,z(14.76),15.15),
  prism(lantern,z(15.06),z(15.74)),
  taper(lantern,rect(16.47,7.66,17.10,8.29),z(15.67),topNap),
];
const cuts = [
  niche([22.01,8.30],94,1.68,z(2.74),z(5.96),.51),
  niche([22.16,5.98],94,1.13,z(4.44),z(7.76),.56),
  niche([21.88,10.43],94,1.13,z(4.44),z(7.76),.56),
  niche([22.01,8.30],94,.86,z(6.44),z(7.76),.50),
  ...[13.1,16.4,19.7].flatMap((x,i) => [
    niche([x,3.91+.23*i],4,.89,z(4.99),z(8.32),.52),
    niche([x,11.27+.21*i],184,.89,z(4.99),z(8.32),.52),
  ]),
  niche([17.56,7.97],90,.63,z(15.22),z(15.67),.39),
];
const church = onFootprint([hall,...lower,...turret],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "nederlands-hervormde-kerk-oud-gastel",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Nederlands Hervormde Kerk",
    "origin": [
      90673.1354375,
      400364.29
    ],
    "xAxis": [
      0.9792276,
      -0.2027643
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1655100000506155"
    ],
    "description": "Nederlands Hervormde Kerk aan Dorpsstraat 13 in Oud Gastel met rechthoekige kerkzaal, schilddak, dakruiter en lage zijaanbouw.",
    "realWorld": {
      "ahnGroundNapM": 2.256,
      "ahnTopNapM": 16.38,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 15.164
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1655100000506155",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/31941",
      "https://commons.wikimedia.org/wiki/File:Oud_Gastel_-_Dorpsstraat_13_-_Nederlands_Hervormde_kerk.JPG",
      "https://zoek.officielebekendmakingen.nl/gmb-2024-416442.pdf"
    ]
  },
});
