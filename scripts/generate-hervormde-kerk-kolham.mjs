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

function buttress(x, outer, inner, width, height) {
  const edge = inner + (outer - inner) * 0.22;
  const foot = rect(x - width / 2, Math.min(outer, inner), x + width / 2, Math.max(outer, inner));
  const top = rect(x - width / 2, Math.min(edge, inner), x + width / 2, Math.max(edge, inner));
  return hull([...ring3(foot, base), ...ring3(foot, height - 1.24), ...ring3(top, height)]);
}

function onFootprint(masses, cuts, buttresses) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip), ...buttresses]).subtract(union(cuts));
}

const groundHeight = 0.771;
const topNap = 20.15;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [0.576, 10.985], [0.559, -0.029], [18.714, -0.029], [19.372, 0.286],
  [22.168, 2.994], [22.414, 3.701], [22.417, 7.547], [22.121, 8.234],
  [19.423, 10.797], [18.718, 11.116],
];

const hallPlan = [[.48, -.10], [18.71, -.10], [19.42, .27], [22.47, 3.55], [22.48, 7.65], [19.49, 10.86], [18.76, 11.2], [.48, 11.08]];
const hall = roofed(hallPlan, z(6.89), rect(.56, 5.42, 18.96, 5.51), z(14.45));
const ruiterFoot = rect(2.42, 3.95, 5.37, 6.9);
const ruiter = union([
  prism(ruiterFoot, z(11.62), z(17.53)),
  loft(ruiterFoot, octagon(3.9, 5.43, 1.23, 1.23, .42), z(17.45), z(18.14)),
  loft(octagon(3.9, 5.43, 1.23, 1.23, .42), rect(3.45, 4.98, 4.35, 5.88), z(18.06), z(topNap)),
]);
function belfryOpening(direction) {
  const opening = [[-.55, z(14.97)], [.55, z(14.97)], [.55, z(16.65)],
    [0, z(17.35)], [-.55, z(16.65)]];
  return prism(opening, -1.57, 1.57).rotate([90, 0, direction]).translate([3.9, 5.43, 0]);
}
const buttresses = [7.02, 11.18, 15.33].flatMap(x => [
  buttress(x, -.68, .47, 1.12, 4.26),
  buttress(x, 11.62, 10.58, 1.12, 4.26),
]);
const cuts = [
  belfryOpening(0), belfryOpening(90),
  niche([.57, 5.42], -90, 1.87, z(1.2), z(4.3), .66),
  niche([.57, 5.42], -90, 1.22, z(6.79), z(9.18), .52),
  ...[4.88, 9.19, 13.37, 17.76].flatMap(x => [
    niche([x, -.03], 0, 1.79, z(2.28), z(6.05), .58),
    niche([x, 11.06], 180, 1.79, z(2.28), z(6.05), .58),
  ]),
  niche([22.42, 5.53], 90, 1.62, z(2.68), z(6.44), .62),
];
const church = onFootprint([hall, ruiter], cuts, buttresses);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 3) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "hervormde-kerk-kolham",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Hervormde Kerk",
    "origin": [
      245921.079875,
      577994.5895
    ],
    "xAxis": [
      0.99863,
      0.0523275
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0040100000009741"
    ],
    "description": "Witgepleisterde zaalkerk met steunberen, driezijdig koor en een open dakruiter met vier stijlen op de westelijke kap.",
    "realWorld": {
      "ahnGroundNapM": 0.771,
      "ahnTopNapM": 19.48,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 19.379
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0040100000009741",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/33811",
      "https://www.groningerkerken.nl/downloads/kolham_kerkbeschrijving_tz_def_2021_herz.pdf",
      "https://kerken.nl/news/zomerserie-rondje-groninger-kerken-kolham-asbest-op-dakruiter",
      "https://www.kerkkolham.nl/algemeen"
    ]
  },
});
