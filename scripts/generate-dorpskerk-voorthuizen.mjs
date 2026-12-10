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
    [x-rx+cut, y-ry], [x+rx-cut, y-ry], [x+rx, y-ry+cut], [x+rx, y+ry-cut],
    [x+rx-cut, y+ry], [x-rx+cut, y+ry], [x-rx, y+ry-cut], [x-rx, y-ry+cut],
  ];
}

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(spireTop) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 14.409;
const spireTop = 54.05;
// BAG-contour in het lokale assenstelsel, in meters.
// De BAG-inspringing is onder de doorlopende toren vereenvoudigd.
const footprint = [
  [30.952,3.925], [30.942,2.728], [35.159,2.644], [36.425,3.81],
  [35.988,4.42], [36.006,9.199], [42.026,9.203], [42.019,15.268],
  [36.031,15.234], [36.05,20.562], [11.699,20.567], [11.744,18.312],
  [6.264,14.162], [-0.134,14.02], [-0.095,12.359], [-0.575,12.341],
  [-0.417,5.541], [6.666,5.717], [6.732,4.167],
];

const nave = roofed(rect(6.59, 3.78, 36.06, 20.59), z(21.88), rect(6.62, 12.25, 36.01, 12.32), z(28.56));
const westAnnex = roofed(rect(-.62, 5.43, 6.96, 14.26), z(18.9), rect(-.26, 9.29, 6.85, 9.39), z(22.44));
const eastAnnex = roofed(rect(34.85, 2.57, 42.07, 20.59), z(17.65), rect(35.95, 12.12, 41.55, 12.22), z(21.31));

const tower = rect(6.3, 11.08, 12.06, 17.97);
const spireFoot = octagon(9.2, 14.57, 2.78, 3.35, .9);
const shoulder = octagon(9.35, 14.7, 1.82, 1.95, .62);
const towerMass = union([
  prism(tower, base, z(33.38)),
  loft(tower, spireFoot, z(33.28), z(34.05)),
  loft(spireFoot, shoulder, z(33.97), z(40.0)),
  loft(shoulder, rect(9.25, 14.54, 10.15, 15.44), z(39.94), z(spireTop)),
]);
const cuts = [
  ...[15.42, 21.54, 27.62, 33.2].flatMap(x => [
    niche([x, 4.03], 0, 1.5, z(16.35), z(21.3), .77),
    niche([x, 20.57], 180, 1.5, z(16.35), z(21.3)),
  ]),
  ...[[6.3, 14.35, -90], [12.06, 14.35, 90], [9.18, 11.08, 0], [9.18, 17.97, 180]].map(
    ([x, y, direction]) => niche([x, y], direction, 1.5, z(29.7), z(32.8)),
  ),
  niche([-.24, 9.7], -90, 1.35, z(14.8), z(17.75), .62),
];
const church = onFootprint([nave, westAnnex, eastAnnex, towerMass], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "dorpskerk-voorthuizen",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Dorpskerk Voorthuizen",
    "origin": [
      169890.949625,
      466874.035
    ],
    "xAxis": [
      0.9971836,
      -0.0749988
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0203100000335684"
    ],
    "description": "Dorpskerk met breed zadeldak, lagere aanbouwen en een vierkante klokkentoren met hoge ingesnoerde naaldspits. De toren is een rijksmonument.",
    "realWorld": {
      "ahnGroundNapM": 14.409,
      "ahnTopNapM": 53.78,
      "estimatedSpireNapM": spireTop,
      "modelHeightM": 39.641
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0203100000335684",
      "https://www.ahn.nl/ahn-viewer",
      "https://www.pdok.nl/introductie/-/article/luchtfoto-pdok",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/8629",
      "https://www.rd.nl/a/dorpskerk-voorthuizen-gemeentelijk-monument-hervormde-kerk-zevenbergen-krijgt-bespeelbaar-carillon-en-ander-plaatselijk-kerknieuws"
    ]
  },
});
