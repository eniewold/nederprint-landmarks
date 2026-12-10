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

const groundHeight = 12.027;
const topNap = 27.35;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [22.805,-3.634], [22.767,6.464], [17.771,6.441], [9.427,6.492],
  [5.622,3.844], [5.616,3.579], [1.716,3.559], [1.738,-0.838],
  [5.607,-0.827], [5.647,-1.069], [9.54,-3.634],
];

const hall = [[5.56,-1.05],[9.41,-3.69],[22.84,-3.69],[22.84,6.52],[9.37,6.53],[5.56,3.88]];
const nave = roofed(hall, z(17.42), rect(9.54,1.42,22.84,1.54), z(22.91));
const annex = roofed(rect(1.69,-.88,6.2,3.66), z(15.10), rect(2.71,1.35,6.13,1.47), z(17.28));
const lantern = octagon(20.92,1.69,1.14,1.13,.34);
const neck = octagon(20.92,1.69,.86,.87,.28);
const spire = union([
  prism(octagon(20.92,1.69,1.06,1.04,.34), z(21.3), z(23.05)),
  loft(neck, lantern, z(23.00), z(23.48)),
  prism(lantern, z(23.48), z(24.88)),
  loft(lantern, rect(20.46,1.23,21.38,2.15), z(24.84), z(topNap)),
]);
const entry = loft(rect(21.96,.21,22.83,2.46), rect(21.96,1.25,22.83,1.43), z(15.95), z(17.17));
const cuts = [
  niche([22.8,1.39],90,1.36,z(12.32),z(15.8),.54),
  niche([22.8,-1.48],90,1.3,z(14.01),z(18.36)),
  niche([22.79,4.35],90,1.3,z(14.01),z(18.36)),
  niche([22.8,1.4],90,.96,z(19.2),z(20.27)),
  ...[10.68,14.61,18.55].flatMap(x => [
    niche([x,-3.63],0,1.34,z(13.45),z(17.28)),
    niche([x,6.47],180,1.34,z(13.45),z(17.28)),
  ]),
  ...[[21.98,1.69,90],[19.85,1.69,-90],[20.92,.59,0],[20.92,2.79,180]].map(
    ([x,y,dir]) => niche([x,y],dir,.91,z(23.49),z(24.78),.39),
  ),
];
const church = onFootprint([nave, annex, entry, spire], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "protestantse-kerk-cuijk",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Protestantse Kerk",
    "origin": [
      189219.162875,
      415444.6235
    ],
    "xAxis": [
      0.9007724,
      0.4342915
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1684100000004457"
    ],
    "description": "Bakstenen zaalkerk in Cuijk met driezijdige sluiting, lage aanbouw en een slanke dakruiter boven het ingangsportaal.",
    "realWorld": {
      "ahnGroundNapM": 12.027,
      "ahnTopNapM": 25.05,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 15.323
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1684100000004457",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/11620",
      "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Cuijk",
      "https://kennis.cultureelerfgoed.nl/index.php/Bestand:Cuijk,_Protestantse_Kerk.jpg"
    ]
  },
});
