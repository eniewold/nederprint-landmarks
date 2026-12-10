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

const groundHeight = 0.275;
const topNap = 15.05;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [10.558,22.372], [0.88,22.283], [0.917,17.142], [-4.045,17.123],
  [-4.027,8.583], [18.297,8.583], [18.301,20.703], [10.6,20.659],
];

const churchAndRectory = roofed(rect(-4.09,8.52,18.36,17.29),z(6.7),rect(.03,12.78,18.35,12.94),z(11.34));
const rectoryWing = roofed(rect(10.24,17.12,18.35,20.78),z(4.86),rect(10.28,18.75,18.33,18.91),z(8.01));
const backExtension = prism(rect(.82,17.07,10.64,22.43),base,z(3.91));
const lantern = octagon(3.98,12.78,1.02,1.03,.37);
const cap = octagon(3.98,12.78,1.12,1.12,.39);
const dakruiter = union([
  prism(lantern,z(9.3),z(13.13)),
  loft(lantern,cap,z(13.05),z(13.58)),
  loft(cap,rect(3.52,12.32,4.44,13.24),z(13.58),z(topNap)),
]);
const cuts = [
  ...[10.55,12.89,15.2].map(y=>niche([-4.04,y],-90,1.17,z(3.01),z(6.07),.51)),
  niche([-4.03,12.9],-90,1.45,z(.53),z(2.53),.5),
  ...[-1.42,1.34,4.15,6.91].map(x=>niche([x,8.58],0,1.18,z(2.05),z(6.18),.53)),
  ...[10.16,12.48,15.38].map(x=>niche([x,8.58],0,.94,z(3.65),z(5.89),.51)),
  niche([17.22,8.58],0,1.06,z(.59),z(2.65),.47),
  niche([3.98,11.75],0,.91,z(11.49),z(13.09),.35),
  niche([3.98,13.81],180,.91,z(11.49),z(13.09),.35),
];
const church = onFootprint([churchAndRectory,rectoryWing,backExtension,dakruiter],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "nederlands-hervormde-kerk-moerdijk",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Nederlands Hervormde Kerk",
    "origin": [
      102202.7505,
      412909.385
    ],
    "xAxis": [
      0.9053287,
      -0.4247116
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1709100000026007"
    ],
    "description": "Hervormde kerk aan het Wilhelminaplein in Moerdijk met aangebouwde pastorie onder het gedeelde hoofddak, een dakruiter en lagere achtervolumes.",
    "realWorld": {
      "ahnGroundNapM": 0.275,
      "ahnTopNapM": 13.72,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 14.775
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1709100000026007",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/23678",
      "https://www.moerdijk.nl/en/bestuur-organisatie/monumenten-en-cultuurhistorie/monumenten/nederlands-hervormde-kerk/",
      "https://cultuurmoerdijk.nl/k-c-route-oud/protestantse-kerk-moerdijk-2015-2"
    ]
  },
});
