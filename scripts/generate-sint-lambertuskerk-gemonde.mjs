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

const groundHeight = 6.767;
const topNap = 44.95;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-10.827,34.45], [-10.772,32.718], [-10.882,32.715], [-10.84,26.716],
  [-10.731,26.716], [-10.686,19.937], [13.483,19.903], [13.481,13.262],
  [24.742,13.262], [24.742,18.91], [24.354,18.905], [24.32,21.294],
  [24.373,21.251], [24.72,21.664], [24.306,22.012], [24.245,24.183],
  [24.668,24.538], [24.334,24.977], [24.278,24.936], [24.257,25.187],
  [24.752,25.585], [24.254,26.244], [25.477,27.936], [26.244,27.715],
  [26.415,28.308], [25.697,28.649], [25.67,30.664], [26.454,30.93],
  [26.273,31.553], [25.483,31.266], [24.213,32.94], [24.693,33.641],
  [24.161,34.002], [24.143,34.291], [24.212,34.297], [24.585,34.702],
  [24.181,35.073], [23.842,37.081], [24.578,37.658], [24.275,38.051],
  [23.852,37.721], [21.577,38.239], [21.719,38.883], [22.224,39.572],
  [21.778,40.025], [21.075,39.388], [17.222,39.377], [17.22,40.293],
  [16.834,40.291], [16.834,40.609], [13.256,40.597], [13.219,39.988],
  [12.876,39.974], [12.905,39.41], [-10.817,39.448],
];

const nave = roofed(rect(-7.92,25.06,22.0,34.61),z(18.14),rect(-7.84,29.83,21.94,29.96),z(24.72));
const aisles = [
  roofed(rect(-10.74,19.87,24.45,26.67),z(12.91),rect(-10.64,25.67,23.98,25.8),z(17.07)),
  roofed(rect(-10.86,32.13,22.75,39.46),z(12.73),rect(-10.77,33.08,22.6,33.22),z(17.24)),
];
const choirPlan = [[16.62,25.11],[23.97,25.14],[25.77,28.22],[25.77,30.99],[23.97,34.53],[16.71,34.6]];
const choir = roofed(choirPlan,z(17.12),rect(16.7,29.83,23.63,29.94),z(24.08));
const vestry = roofed(rect(13.41,13.19,24.81,19.97),z(11.83),rect(15.45,16.27,22.86,16.4),z(15.14));
const chapels = [
  roofed(rect(21.92,19.74,24.72,25.26),z(12.65),rect(22.84,20.23,23.01,24.76),z(14.27)),
  roofed([[16.98,35],[24.57,34.57],[24.58,37.41],[21.98,40.13],[16.69,40.64],[16.69,37.96]],z(12.91),
    rect(17.39,37.45,22.29,37.58),z(15.01)),
];
const towerBase = rect(-10.92,26.62,-4.88,32.73);
const belfry = rect(-10.77,26.74,-4.99,32.65);
const roofFoot = octagon(-7.89,29.41,2.79,2.64,.83);
const shoulder = octagon(-7.89,29.41,1.91,1.95,.59);
const tower = union([
  prism(towerBase,base,z(27.58)),
  loft(towerBase,belfry,z(27.5),z(28.55)),
  prism(belfry,z(28.48),z(34.56)),
  loft(belfry,roofFoot,z(34.49),z(34.96)),
  loft(roofFoot,shoulder,z(34.9),z(38.16)),
  loft(shoulder,rect(-8.35,28.95,-7.43,29.87),z(38.09),z(topNap)),
]);
const cuts = [
  niche([-10.87,29.57],-90,1.66,z(6.94),z(12.18),.59),
  niche([-10.88,29.56],-90,1.61,z(13.49),z(20.21),.56),
  ...[28.27,30.73].flatMap(y=>[
    niche([-10.77,y],-90,.99,z(28.9),z(33.27),.53),
    niche([-4.99,y],90,.99,z(28.9),z(33.27),.53),
  ]),
  ...[-9.22,-6.61].flatMap(x=>[
    niche([x,26.74],0,1.0,z(28.9),z(33.27),.51),
    niche([x,32.65],180,1.0,z(28.9),z(33.27),.51),
  ]),
  ...[-5.37,-.81,3.8,8.43,12.94,17.52].flatMap(x=>[
    niche([x,19.92],0,1.21,z(8.09),z(12.68),.54),
    niche([x,39.43],180,1.21,z(8.09),z(12.68),.54),
    niche([x,25.08],0,.94,z(17.04),z(18.08),.46),
    niche([x,34.6],180,.94,z(17.04),z(18.08),.46),
  ]),
  niche([25.69,29.64],90,1.5,z(10.2),z(17.05),.51),
];
const church = onFootprint([nave,...aisles,choir,vestry,...chapels,tower],cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-lambertuskerk-gemonde",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Lambertuskerk",
    "origin": [
      152876.84375,
      403410.657
    ],
    "xAxis": [
      0.8813677,
      -0.4724309
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0845100000011856"
    ],
    "description": "Neogotische Sint-Lambertuskerk in Gemonde, met westtoren onder een ingesnoerde spits, driebeukig schip en veelhoekig koor.",
    "realWorld": {
      "ahnGroundNapM": 6.767,
      "ahnTopNapM": 44.47,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 38.183
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0845100000011856",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/519910",
      "https://kennis.cultureelerfgoed.nl/index.php/Complexen/519908",
      "https://www.brabantscentrum.nl/gemonde/gemonde/56240/eeuwfeest-sint-lambertuskerk-eindigt-met-viering-vol-roomse-l"
    ]
  },
});
