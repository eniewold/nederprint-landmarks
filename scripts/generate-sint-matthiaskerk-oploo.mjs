import { hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const z = (nap) => nap - groundHeight;

function loft(lower, upper, low, high) {
  return hull([...ring3(lower, low), ...ring3(upper, high)]);
}

function roof(plan, eaves, crown, ridge) {
  return hull([...ring3(plan, base), ...ring3(plan, z(eaves)), ...ring3(crown, z(ridge))]);
}

function taper(lower, upper, low, highNap) {
  return loft(lower, upper, low, z(highNap));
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

const groundHeight = 18.436;
const topNap = 59.52;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [8.621,13.315], [8.043,13.307], [6.811,12.839], [6.063,11.752],
  [6.088,10.419], [6.904,9.345], [6.994,9.097], [4.396,9.117],
  [3.954,9.56], [3.334,8.928], [3.801,8.465], [3.824,4.582],
  [3.364,4.124], [4.004,3.49], [4.469,3.967], [6.31,4.005],
  [6.181,3.167], [6.613,2.434], [7.41,2.142], [8.214,2.419],
  [8.256,-0.074], [8.866,-0.065], [8.852,0.612], [11.812,0.648],
  [11.836,-0.716], [11.171,-0.724], [11.214,-1.296], [12.039,-1.23],
  [13.801,-4.001], [13.399,-4.736], [13.887,-5.004], [14.293,-4.259],
  [17.51,-4.221], [19.664,-7.342], [23.218,-7.368], [25.155,-4.099],
  [28.422,-4.037], [28.868,-4.759], [29.353,-4.46], [28.92,-3.765],
  [35.442,-3.766], [35.435,-2.066], [40.303,-2.068], [40.3,2.927],
  [41.042,2.949], [41.042,10.793], [40.34,10.794], [40.339,15.788],
  [35.483,15.788], [35.352,18.962], [32.809,18.881], [28.545,18.88],
  [28.5,20.224], [24.163,20.074], [24.225,18.318], [23.967,18.554],
  [22.774,21.341], [19.221,21.088], [17.234,17.742], [13.981,17.718],
  [13.663,18.382], [13.147,18.147], [13.509,17.372], [11.853,14.648],
  [10.973,14.636], [10.966,14.073], [11.636,14.068], [11.652,12.653],
  [8.637,12.615],
];

const nave = roof(rect(7.84,2.17,35.63,12.76),25.18,rect(8.13,6.52,35.44,6.71),31.88);
const arms = [
  roof(octagon(15.45,6.78,4.28,11.67,2.49),25.3,rect(15.38,-2.88,15.55,16.42),31.88),
  roof(octagon(26.65,7.02,4.06,11.65,2.61),25.35,rect(26.57,-2.84,26.74,16.52),31.98),
];
const choir = roof([[33.1,2.36],[36.02,2.36],[38.93,4.26],[38.93,9.62],[36.01,11.51],[33.1,11.51]],
  25.32,rect(33.25,6.56,36.86,6.72),31.88);
const annexes = [
  prism(rect(27.84,-3.84,41.08,19.1),base,z(22.32)),
  roof(octagon(21.57,-3.25,4.04,4.19,1.4),21.84,rect(20.3,-4.65,22.51,-4.50),24.38),
  roof(octagon(21.14,16.94,4.18,4.49,1.44),21.91,rect(20.1,18.05,22.23,18.2),24.50),
  roof(rect(8.2,-.12,12.83,6.3),23.17,rect(9.23,2.64,12.77,2.8),25.89),
];
const towerFoot = rect(3.30,3.47,9.11,9.60);
const shaft = rect(3.85,4.03,8.85,9.12);
const spire = octagon(6.34,6.56,2.26,2.25,.68);
const shoulder = octagon(6.31,6.59,1.12,1.13,.37);
const tower = [
  prism(towerFoot,base,z(35.64)),
  taper(towerFoot,shaft,z(35.52),38.05),
  prism(shaft,z(37.93),z(43.19)),
  taper(shaft,spire,z(43.02),43.85),
  taper(spire,shoulder,z(43.80),49.8),
  taper(shoulder,rect(6.0,6.26,6.62,6.88),z(49.72),topNap),
];
const stairTowers = [[7.35,3.43,1.23,30.05,32.20],[7.89,11.19,1.95,30.50,34.80]]
  .map(([x,y,radius,eaves,ridge]) => roof(octagon(x,y,radius,radius,.31*radius),eaves,
    rect(x-.22,y-.22,x+.22,y+.22),ridge));
const cuts = [
  niche([3.81,6.57],-90,1.65,z(19.02),z(24.67),.60),
  niche([3.85,6.57],-90,1.32,z(28.26),z(33.57),.58),
  ...[5.43,7.71].map(y => niche([3.87,y],-90,.9,z(38.18),z(42.89),.55)),
  ...[5.11,7.31].flatMap(x => [
    niche([x,4.03],0,.83,z(38.18),z(42.89),.49),
    niche([x,9.10],180,.83,z(38.18),z(42.89),.49),
  ]),
  ...[15.47,26.62].flatMap(x => [
    niche([x,-4.14],0,1.28,z(21.03),z(28.13),.60),
    niche([x,17.81],180,1.28,z(21.03),z(28.13),.60),
  ]),
];
const church = onFootprint([nave,...arms,choir,...annexes,...tower,...stairTowers],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-matthiaskerk-oploo",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Matthiaskerk",
    "origin": [
      188761.65325,
      402335.01275
    ],
    "xAxis": [
      0.9368259,
      0.3497959
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1702100000004500"
    ],
    "description": "Sint-Matthiaskerk in Oploo met een westtoren, twee transepten, traptorens en lage kapellen naast het koor.",
    "realWorld": {
      "ahnGroundNapM": 18.436,
      "ahnTopNapM": 58.92,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 41.084
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1702100000004500",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/519226",
      "https://www.ww2cemeteries.com/oploo-st-anthonis-roman-catholic-churchyard.html",
      "https://bhic.nl/ontdekken/verhalen/matthias-patroon-van-oploo"
    ]
  },
});
