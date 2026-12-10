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


function octagon(x, y, rx, ry, cut) {
  return [
    [x-rx+cut, y-ry], [x+rx-cut, y-ry], [x+rx, y-ry+cut], [x+rx, y+ry-cut],
    [x+rx-cut, y+ry], [x-rx+cut, y+ry], [x-rx, y+ry-cut], [x-rx, y-ry+cut],
  ];
}

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(spireTop) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}


function buttress(x, outer, inner, width, height) {
  const edge = inner + (outer - inner) * 0.24;
  const foot = rect(x - width / 2, Math.min(outer, inner), x + width / 2, Math.max(outer, inner));
  const top = rect(x - width / 2, Math.min(edge, inner), x + width / 2, Math.max(edge, inner));
  return union([prism(foot, base, height - 1.25), loft(foot, top, height - 1.28, height)]);
}

const groundHeight = 7.267;
const spireTop = 36.5;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [12.927,17.358], [12.926,18.35], [15.542,18.338], [16.245,21.661],
  [14.331,21.97], [12.4,22.1], [10.462,22.047], [8.893,21.861],
  [7.343,21.551], [5.823,21.119], [4.34,20.568], [5.21,18.426],
  [11.482,18.372], [11.464,17.358], [3.696,17.357], [3.696,15.444],
  [0.371,15.444], [0.313,10.753], [3.596,10.754], [3.597,8.759],
  [19.862,8.762], [19.862,8.307], [18.087,8.306], [18.087,7.435],
  [19.608,7.435], [19.609,5.877], [19.911,5.876], [19.912,-0.478],
  [20.498,-0.477], [20.5,-0.123], [25.121,-0.123], [25.122,-0.517],
  [25.884,-0.517], [25.885,-0.18], [30.554,-0.18], [30.555,-0.541],
  [31.238,-0.543], [31.239,5.813], [31.412,5.814], [31.411,7.306],
  [35.565,7.306], [36.104,5.996], [36.987,6.36], [36.455,7.651],
  [38.904,10.191], [40.349,9.596], [40.739,10.541], [39.348,11.114],
  [39.347,14.945], [40.555,15.443], [40.154,16.415], [38.956,15.922],
  [36.281,18.5], [36.795,19.747], [35.891,20.119], [35.26,18.586],
  [31.25,18.585], [31.251,20.107], [30.328,20.107], [30.329,18.558],
  [26.039,18.558], [26.039,20.113], [25.165,20.113], [25.166,18.52],
  [20.446,18.52], [20.445,20.108], [19.541,20.109], [19.541,18.522],
  [18.108,18.523], [18.108,17.681], [19.401,17.68], [19.4,17.358],
];

const nave = roofed(rect(3.48, 8.72, 20.28, 17.41), z(13.28), rect(3.77, 13.06, 20.18, 13.14), z(18.73));
const choirPlan = [[18, 7.3], [35.68, 7.3], [39.57, 11.0], [39.57, 15.01], [36.31, 18.5], [18, 18.64]];
const choir = roofed(choirPlan, z(16.99), rect(18.37, 12.97, 35.81, 13.06), z(28.39));
const extension = union([
  roofed(rect(19.59, -.60, 25.65, 8.72), z(15.1), rect(22.58, 1.42, 22.67, 6.82), z(18.98)),
  roofed(rect(25.58, -.61, 31.46, 8.72), z(15.14), rect(28.5, 1.4, 28.59, 6.82), z(18.97)),
]);
const northAnnex = prism(footprint, base, z(10.52)).intersect(box(4.1, 17.15, base, 16.45, 22.2, z(10.53)));

const tower = rect(.31, 10.73, 4.81, 15.47);
const cap = octagon(2.55, 13.09, 2.08, 2.21, .71);
const shoulder = octagon(2.54, 13.08, 1.43, 1.42, .48);
const towerMass = union([
  prism(tower, base, z(23.75)),
  loft(tower, cap, z(23.69), z(24.68)),
  loft(cap, shoulder, z(24.6), z(27.31)),
  loft(shoulder, rect(2.02, 12.54, 2.92, 13.44), z(27.25), z(spireTop)),
]);
const buttresses = [
  ...[20.0, 25.60, 30.76].map(x => buttress(x, 20.23, 18.0, 1.13, 7.75)),
  buttress(36.28, 20.21, 17.77, 1.36, 8.0),
];

const cuts = [
  niche([.34, 13.07], -90, 1.47, z(7.8), z(10.82), .62),
  ...[[.34, 13.07, -90], [2.77, 10.75, 0], [2.78, 15.44, 180], [4.81, 13.08, 90]].map(
    ([x, y, direction]) => niche([x, y], direction, 1.4, z(20.15), z(23.15)),
  ),
  ...[6.38, 10.55, 14.71, 17.55].flatMap(x => [
    niche([x, 8.76], 0, .8, z(10.8), z(12.7), .32),
    niche([x, 17.36], 180, .8, z(10.8), z(12.7), .32),
  ]),
  ...[22.7, 28.18, 33.1].map(x => niche([x, 18.54], 180, 1.58, z(10.2), z(16.6))),
  niche([39.35, 13.0], 90, 1.63, z(10.2), z(16.65)),
];
const church = onFootprint([nave, choir, extension, northAnnex, towerMass, ...buttresses], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "dorpskerk-wilp",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Dorpskerk Wilp",
    "origin": [
      207301.0895,
      470412.19825
    ],
    "xAxis": [
      0.999712,
      0.0240003
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0285100000100835"
    ],
    "description": "Romaanse zaalkerk met hoog gotisch koor met vijfachtste sluiting, westtoren met ingesnoerde spits en een zuidelijke aanbouw met twee schilddaken.",
    "realWorld": {
      "ahnGroundNapM": 7.267,
      "ahnTopNapM": 36.23,
      "estimatedSpireNapM": spireTop,
      "modelHeightM": 29.233
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0285100000100835",
      "https://www.ahn.nl/ahn-viewer",
      "https://www.pdok.nl/introductie/-/article/luchtfoto-pdok",
      "https://www.voorst.nl/cultureel-erfgoed/kerken-in-de-gemeente-voorst/kerkenpaspoorten/dorpskerk-wilp",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/38099",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/38100"
    ]
  },
});
