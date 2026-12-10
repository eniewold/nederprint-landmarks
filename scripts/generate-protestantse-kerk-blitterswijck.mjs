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

const groundHeight = 14.415;
const topNap = 24.48;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [3.601, 7.78], [3.576, 8.359], [3.454, 8.354], [3.537, 14.052],
  [3.66, 14.064], [3.663, 14.61], [3.123, 14.613], [3.123, 14.493],
  [-1.385, 14.508], [-1.384, 14.627], [-1.923, 14.63], [-1.924, 14.51],
  [-6.323, 14.49], [-6.356, 14.629], [-6.849, 14.63], [-6.85, 14.483],
  [-11.255, 14.469], [-11.268, 14.605], [-11.766, 14.612], [-11.768, 14.447],
  [-16.35, 14.358], [-16.356, 14.614], [-16.807, 14.624], [-16.822, 14.112],
  [-16.724, 14.108], [-16.822, 8.386], [-16.958, 8.389], [-16.971, 7.855],
  [-16.409, 7.836], [-16.412, 7.966], [-11.901, 7.903], [-11.894, 7.788],
  [-11.327, 7.787], [-11.326, 7.894], [-6.951, 7.815], [-6.954, 7.753],
  [-6.391, 7.74], [-6.39, 7.895], [-2.03, 7.862], [-2.034, 7.743],
  [-1.461, 7.753], [-1.463, 7.844], [3.045, 7.889], [3.045, 7.777],
];

const hall = roofed(rect(-17.03, 7.68, 3.72, 14.72), z(18.87), rect(-16.94, 11.12, 3.66, 11.21), z(22.04));
const front = roofed(rect(3.21, 7.76, 3.7, 14.67), z(19.12), rect(3.23, 11.13, 3.68, 11.22), z(22.16));
const turret = rect(-7.43, 10.27, -5.52, 12.16);
const roofTurret = union([
  prism(turret, z(21.05), z(23.44)),
  loft(turret, octagon(-6.47, 11.23, .86, .86, .24), z(23.36), z(23.61)),
  loft(octagon(-6.47, 11.23, .86, .86, .24), rect(-6.92, 10.78, -6.02, 11.68), z(23.54), z(topNap)),
]);
const cuts = [
  niche([3.56, 11.2], 90, 1.47, z(14.82), z(18.3), .61),
  ...[9.15, 13.28].map(y => niche([3.56, y], 90, 1.05, z(15.76), z(18.35), .53)),
  ...[-13.92, -9.05, -4.19, .74].flatMap(x => [
    niche([x, 7.9], 0, 1.31, z(15.87), z(18.58), .52),
    niche([x, 14.5], 180, 1.31, z(15.87), z(18.58), .54),
  ]),
  niche([-6.45, 10.27], 0, .9, z(22.15), z(23.28), .36),
  niche([-6.45, 12.16], 180, .9, z(22.15), z(23.28), .36),
];
const church = onFootprint([hall, front, roofTurret], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "protestantse-kerk-blitterswijck",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Protestantse Kerk",
    "origin": [
      205226.289625,
      394037.648
    ],
    "xAxis": [
      0.4200493,
      -0.9075013
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0984100001095011"
    ],
    "description": "Rechthoekige protestantse zaalkerk onder een zadeldak, met een klein dakruitertje, spitsboogvensters en een klassieke ingangsomlijsting.",
    "realWorld": {
      "ahnGroundNapM": 14.415,
      "ahnTopNapM": 23.52,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 10.065
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0984100001095011",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/28434",
      "https://www.pgmaasenpeel.nl/kb_introductie/",
      "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Blitterswijk",
      "https://www.venraybloeit.nl/ontdek-venray/dorpen-in-gemeente-venray/blitterswijck"
    ]
  },
});
