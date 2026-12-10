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

const groundHeight = 4.986;
const topNap = 21.03;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [12.675,7.293], [3.773,7.083], [3.807,5.916], [0.665,5.851],
  [0.741,2.324], [0.014,1.649], [0.649,0.994], [1.345,1.688],
  [3.635,1.718], [3.63,-0.032], [12.8,-0.032], [13.341,0.214],
  [13.042,0.325], [13.057,0.705], [16.118,0.719], [16.115,0.339],
  [16.583,0.315], [16.608,0.744], [18.919,2.024], [19.326,1.801],
  [19.551,2.2], [19.172,2.453], [19.064,4.873], [19.456,5.09],
  [19.229,5.501], [18.818,5.275], [16.579,6.556], [16.561,6.956],
  [16.092,6.95], [16.099,6.549], [12.988,6.607], [13,6.776],
  [12.711,6.798],
];

const nave = roofed(rect(3.57,-.07,16.7,7.36),z(8.9),rect(3.66,3.55,16.73,3.68),z(12.58));
const choirPlan = [[15.78,.67],[16.65,.67],[19.17,2.1],[19.15,5.04],[16.58,6.6],[15.78,6.64]];
const choir = roofed(choirPlan,z(9.11),rect(15.8,3.53,17.35,3.65),z(12.25));
const towerPlan = rect(.64,1.66,4.38,5.96);
const highTower = rect(.72,1.73,4.29,5.88);
const tower = union([
  prism(towerPlan,base,z(11.57)),
  loft(towerPlan,highTower,z(11.46),z(12.42)),
  prism(highTower,z(12.34),z(17.91)),
  loft(highTower,rect(1.95,2.98,2.88,3.91),z(17.87),z(topNap)),
  roofed([[.01,1.65],[.65,.96],[1.42,1.68],[.74,2.39]],z(11.06),rect(.61,1.61,.71,1.71),z(12.11)),
]);
const cuts = [
  niche([.70,3.56],-90,1.11,z(5.14),z(8.36),.46),
  niche([.70,3.55],-90,1.41,z(9.39),z(14.03),.44),
  niche([.73,3.54],-90,.97,z(15.77),z(17.24),.4),
  niche([2.35,1.72],0,.96,z(15.8),z(17.22),.4),
  niche([2.39,5.86],180,.96,z(15.8),z(17.22),.4),
  niche([2.27,1.71],0,1.08,z(10.03),z(11.73),.41),
  ...[7.06,10.27].flatMap(x=>[
    niche([x,.0],0,.97,z(6.23),z(8.04),.41),
    niche([x,7.22],180,.97,z(6.23),z(8.08),.53),
  ]),
  niche([17.82,1.51],-45,.98,z(6.62),z(9.14),.56),
  niche([17.74,5.86],135,.98,z(6.62),z(9.14),.56),
];
const church = onFootprint([nave,choir,tower],cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-jacobskapel-galder",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Jacobskapel",
    "origin": [
      112393.8811875,
      392466.301
    ],
    "xAxis": [
      0.9999619,
      0.0087238
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1723100000009674"
    ],
    "description": "Sint-Jacobskapel in Galder met middeleeuwse westtoren, laag zadeldak en een driezijdig gesloten koor.",
    "realWorld": {
      "ahnGroundNapM": 4.986,
      "ahnTopNapM": 20.55,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 16.044
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1723100000009674",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/30500",
      "https://galder-strijbeek.nl/Galder-Strijbeek/Bezienswaardigheden",
      "https://deoranjeboom.nl/wp-content/uploads/2015/02/Jb-26-1973-04.pdf#page=19",
      "https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/sint-jacobskapel/"
    ]
  },
});
