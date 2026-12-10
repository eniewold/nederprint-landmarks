import { box, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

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

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 12.71;
const topNap = 26.05;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [12.013, 0.372], [12.054, -0.916], [12.92, -0.889], [12.879, 0.399],
  [13.178, 0.409], [13.349, 7.361], [13.048, 7.352], [13.011, 8.582],
  [12.21, 8.556], [12.25, 7.278], [3.041, 7.401], [2.178, 8.388],
  [1.529, 7.781], [2.436, 6.808], [2.385, 1.047], [1.529, 0.23],
  [2.151, -0.423], [3.007, 0.396],
];

const chapel = roofed(rect(2.36, .34, 13.43, 7.47), z(17.06), rect(2.37, 4.12, 13.37, 4.21), z(22.51));
const front = roofed(rect(2.24, .38, 3.08, 7.39), z(17.67), rect(2.25, 4.13, 3.07, 4.22), z(23.26));
const cornerMasonry = [
  box(1.45, -.49, base, 3.1, 1.23, z(16.6)),
  box(1.46, 6.42, base, 3.14, 8.47, z(16.6)),
  box(11.99, -1.0, base, 13.1, .9, z(16.58)),
  box(12.12, 6.74, base, 13.2, 8.64, z(16.58)),
];
const turret = rect(2.52, 3.04, 4.93, 5.4);
const roofTurret = union([
  prism(turret, z(20.5), z(24.14)),
  loft(turret, rect(2.84, 3.49, 3.86, 4.86), z(24.08), z(25.24)),
  loft(rect(2.84, 3.49, 3.86, 4.86), rect(2.88, 3.74, 3.78, 4.64), z(25.16), z(topNap)),
]);
const cuts = [
  niche([2.29, 4.2], -90, 1.18, z(13.19), z(16.0), .63),
  niche([2.29, 4.2], -90, .92, z(18.01), z(19.04), .41),
  niche([2.52, 4.22], -90, 1.06, z(22.84), z(24.02), .42),
  ...[6.15, 9.64].flatMap(x => [
    niche([x, .38], 0, 1.05, z(14.55), z(17.03), .55),
    niche([x, 7.39], 180, 1.05, z(14.55), z(17.03), .55),
  ]),
];
const church = onFootprint([chapel, front, roofTurret, ...cornerMasonry], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-antonius-abtkapel-afferden-l",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Antonius Abtkapel",
    "origin": [
      199554.99375,
      403379.54325
    ],
    "xAxis": [
      0.9812372,
      0.1928045
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0893100000144921"
    ],
    "description": "Bakstenen Sint-Antonius Abtkapel in Heukelom met een steile doorgaande kap, hoeksteunberen en een klokkentorentje boven de entree.",
    "realWorld": {
      "ahnGroundNapM": 12.71,
      "ahnTopNapM": 25.45,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 13.34
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0893100000144921",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/9030",
      "https://www.kruisenenkapellenlimburg.nl/st-antonius-abt-kapel",
      "https://commons.wikimedia.org/wiki/Category:Sint-Antonius_Abtkapel,_Heukelom"
    ]
  },
});
