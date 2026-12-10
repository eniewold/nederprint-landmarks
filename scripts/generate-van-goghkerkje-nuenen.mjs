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

const groundHeight = 16.391;
const topNap = 31.3;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [0.491,14.756], [-6.487,14.681], [-9.338,12.487], [-9.261,8.974],
  [-6.516,7.051], [0.272,7.051], [3.128,9.103], [3.117,8.545],
  [8.173,8.435], [8.185,13.541], [3.141,13.581], [3.114,13.022],
];

const navePlan=[[-9.403,8.91],[-6.52,6.99],[.33,6.99],[3.23,9.12],[3.23,13.03],[.53,14.82],[-6.53,14.74],[-9.403,12.5]];
const nave = roofed(navePlan,z(22.85),rect(-6.66,10.72,.92,10.86),z(27.29));
const vestry=roofed(rect(2.92,8.39,8.23,13.64),z(20.48),rect(3.0,10.8,6.28,10.94),z(22.62));
const link=roofed(rect(1.37,8.48,4.18,12.85),z(21.86),rect(1.43,10.92,4.12,11.06),z(25.46));
const plinth=octagon(-2.87,10.75,1,1,.34);
const neck=octagon(-2.87,10.75,.95,.95,.31);
const lantern=union([
  prism(plinth,z(25.6),z(27.66)),
  loft(plinth,neck,z(27.58),z(28.14)),
  prism(neck,z(28.06),z(29.35)),
  loft(neck,rect(-3.33,10.29,-2.41,11.21),z(29.28),z(topNap)),
]);
const cuts=[
  niche([-9.27,10.78],-90,1.45,z(16.58),z(19.91),.54),
  ...[-5.47,-1.34].flatMap(x=>[
    niche([x,7.05],0,1.03,z(18.47),z(22.22),.47),
    niche([x,14.72],180,1.03,z(18.47),z(22.22),.47),
  ]),
  niche([5.93,8.48],0,1.05,z(17.16),z(19.57),.47),
  niche([8.18,11.43],90,1.03,z(17.32),z(19.51),.48),
  niche([-2.87,9.8],0,.91,z(28.08),z(29.28),.34),
  niche([-2.87,11.7],180,.91,z(28.08),z(29.28),.34),
];
const church = onFootprint([nave,vestry,link,lantern],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "van-goghkerkje-nuenen",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Van Goghkerkje",
    "origin": [
      166524.0665,
      387636.28475
    ],
    "xAxis": [
      0.6958973,
      -0.7181413
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0820100000003606"
    ],
    "description": "Van Goghkerkje in Nuenen met een lage zaalkerk, twee driezijdige sluitingen, een kleine dakruiter en de consistorie uit 1928.",
    "realWorld": {
      "ahnGroundNapM": 16.391,
      "ahnTopNapM": 29.77,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 14.909
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0820100000003606",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/30821",
      "https://www.vangoghkerkje.nl/over-ons/historie/architectuur/",
      "https://www.visitbrabant.com/en/locations/2618265820/van-gogh-church-nuenen",
      "https://www.nuenen.nl/_flysystem/media/structuurvisie-wereld-van-van-gogh-definitief-maart-2020-webversie.pdf#page=51"
    ]
  },
});
