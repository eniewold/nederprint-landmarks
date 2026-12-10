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

const groundHeight = 5.468;
const topNap = 29.65;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [22.631, 10.526], [5.516, 10.445], [5.556, 6.555], [5.562, -2.735],
  [5.654, -2.986], [26.753, -2.901], [33.881, -2.986], [33.396, 6.703],
  [22.453, 6.394],
];

const hall = roofed(rect(5.5, -3.08, 31.7, 6.43), z(13.57), rect(5.58, 1.41, 28.88, 1.52), z(20.27));
const streetPlan = [[25.8, -3.03], [33.93, -3.07], [33.44, 6.76], [25.79, 6.51]];
const streetEnd = roofed(streetPlan, z(13.79), rect(29.27, .03, 30.17, 5.26), z(20.87));
const northWing = roofed(rect(5.48, 3.15, 22.68, 10.61), z(9.98), rect(5.62, 3.26, 22.64, 3.35), z(17.31));

const turret = rect(8.68, -.1, 11.89, 2.86);
const cap = octagon(10.285, 1.38, 1.57, 1.44, .49);
const shoulder = octagon(10.32, 1.38, .90, .87, .27);
const roofTurret = union([
  prism(turret, z(16.32), z(23.1)),
  loft(turret, cap, z(23.02), z(23.35)),
  loft(cap, shoulder, z(23.27), z(25.24)),
  loft(shoulder, rect(9.86, .93, 10.76, 1.83), z(25.16), z(topNap)),
]);
const dormers = [8.14, 27.1].map(x =>
  roofed(rect(x - .69, -2.40, x + .69, -.91), z(15.3), rect(x - .045, -2.32, x + .045, -.93), z(16.35))
);
const cuts = [
  ...[8.11, 13.48, 19.65, 26.78].map(x => niche([x, -2.97], 0, 1.62, z(7.5), z(12.74), .64)),
  ...[22.17, 23.88].map(x => niche([x, -2.92], 0, .92, z(7.35), z(12.35), .41)),
  ...[8.74, 13.66, 18.59].map(x => niche([x, 10.48], 180, 1.19, z(7.05), z(9.6))),
  niche([33.63, 1.84], 90, 1.5, z(6.03), z(9.71), .61),
  niche([10.29, -.1], 0, 1.4, z(20.22), z(21.83), .38),
  niche([10.29, -.1], 0, .92, z(22.02), z(22.93), .33),
  niche([10.29, 2.86], 180, 1.4, z(20.22), z(21.83), .38),
  niche([11.89, 1.38], 90, .98, z(21.68), z(22.88), .44),
];
const church = onFootprint([hall, streetEnd, northWing, roofTurret, ...dormers], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "pelstergasthuiskerk-groningen",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Pelstergasthuiskerk",
    "origin": [
      233788.38625,
      581641.304
    ],
    "xAxis": [
      0.884258,
      0.4669987
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0014100010948912"
    ],
    "description": "Middeleeuwse gasthuiskapel met lang pannendak, een ingesnoerde klokspits en lagere bouwdelen aan het binnenhof en de Pelsterstraat.",
    "realWorld": {
      "ahnGroundNapM": 5.468,
      "ahnTopNapM": 24.24,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 24.182
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010948912",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/18653",
      "https://www.monumentenportaal.nl/locatieverhuur/pelstergasthuis",
      "https://staatingroningen.nl/collectie/pelstergasthuis"
    ]
  },
});
