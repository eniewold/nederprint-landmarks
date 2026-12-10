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

const groundHeight = 18.084;
const topNap = 79;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [67.245,21.875], [67.124,22.447], [66.136,22.171], [65.061,23.615],
  [65.67,32.157], [51.033,34.381], [51.281,34.614], [50.948,34.971],
  [50.534,34.581], [46.625,34.542], [46.601,35.329], [47.477,36.235],
  [46.924,36.798], [46.043,35.947], [35.652,35.936], [34.772,36.806],
  [34.189,36.265], [35.102,35.378], [35.128,34.071], [33.778,34.053],
  [33.773,34.523], [32.963,35.319], [31.064,35.26], [30.292,34.479],
  [30.226,33.983], [28.888,34.016], [28.185,34.727], [27.703,34.248],
  [28.306,33.638], [15.81,33.647], [15.801,30.397], [15.35,30.378],
  [15.131,30.62], [14.675,32.196], [13.236,33.182], [11.558,33.186],
  [10.214,32.208], [3.929,32.258], [2.522,31.025], [2.498,30.407],
  [2.366,30.407], [2.371,29.39], [2.253,29.392], [2.258,29.282],
  [1.237,29.289], [1.234,28.508], [2.254,28.505], [2.263,23.73],
  [1.742,23.74], [1.756,22.149], [1.632,22.161], [1.646,22.033],
  [0.076,22.03], [0.083,21.125], [1.647,21.127], [1.677,15.591],
  [0.102,15.602], [0.109,14.685], [1.595,14.68], [1.791,14.613],
  [1.772,13.078], [2.272,13.073], [2.291,8.243], [1.274,8.249],
  [1.278,7.457], [2.39,7.375], [2.443,6.331], [2.554,6.337],
  [2.47,5.654], [4.008,4.542], [8.027,4.613], [9.109,5.633],
  [9.11,5.925], [10.377,5.921], [10.363,4.32], [11.456,3.291],
  [12.984,3.286], [14.031,4.352], [14.037,5.935], [15.331,5.931],
  [15.332,6.272], [15.872,6.27], [15.875,7.26], [21.737,7.231],
  [21.734,6.274], [22.338,6.272], [22.341,7.297], [28.214,7.276],
  [28.2,3.11], [27.559,2.39], [27.979,1.97], [28.669,2.707],
  [30.044,2.702], [30.042,2.229], [30.982,1.361], [32.633,1.356],
  [33.527,2.258], [33.528,2.637], [34.876,2.632], [34.872,1.322],
  [34.098,0.446], [34.671,-0.12], [35.499,0.704], [45.902,0.669],
  [46.774,-0.12], [47.274,0.456], [46.753,0.982], [49.229,0.973],
  [49.231,0.476], [49.677,0.475], [49.679,1.025], [52.09,1.016],
  [52.088,0.53], [52.536,0.529], [52.539,1.015], [55.425,1.09],
  [55.803,0.677], [56.135,0.981], [55.676,1.483], [55.725,6.514],
  [56.084,6.512], [57.351,7.432], [57.313,7.857], [61.774,9.328],
  [62.284,8.571], [62.861,8.991], [62.364,9.787], [66.007,14.34],
  [66.037,14.533], [67.098,14.339], [67.316,14.999], [68.909,16.608],
  [68.921,20.162],
];

const nave = roofed(rect(7.7,12.74,45.55,24.57),z(37.85),rect(7.84,18.3,45.44,18.46),z(45.29));
const aisles = [
  roofed(rect(1.71,6.21,34.81,13.2),z(28.39),rect(1.85,13.09,34.74,13.23),z(32.3)),
  roofed(rect(1.69,23.08,34.78,30.28),z(28.43),rect(1.84,23.22,34.62,23.37),z(32.28)),
];
const southTransept = roofed(rect(34.01,-.19,47.51,19.02),z(37.63),rect(40.76,-.19,40.93,18.99),z(45.27));
const northTransept = roofed(rect(34.14,17.92,47.52,36.89),z(37.82),rect(40.76,18.02,40.93,36.89),z(45.38));
const choirPlan = [[41.67,12.74],[55.83,12.74],[59.07,14.14],[61.49,17.12],[61.49,19.94],[59.12,23.05],[55.71,24.18],[41.67,24.22]];
const choir = roofed(choirPlan,z(37.68),rect(41.8,18.31,57.48,18.46),z(45.24));
const ambulatoryPlan = [[45.9,6.81],[55.62,6.78],[61.66,9.12],[66.23,14.27],[68.98,16.46],[68.98,20.36],
  [65.19,23.58],[65.71,28.28],[51.8,31.0],[45.9,29.52]];
const ambulatory = roofed(ambulatoryPlan,z(28.29),[[46.34,13.28],[57.66,14.3],[65.64,17.17],
  [65.72,19.97],[57.66,23.73],[46.49,24.34]],z(31.62));
const annexes = [
  roofed(rect(1.19,4.52,15.95,7.53),z(21.57),rect(1.42,5.91,15.74,6.05),z(22.79)),
  roofed(octagon(12.12,5.32,2.1,2.06,.79),z(20.92),rect(12.05,5.26,12.19,5.4),z(23.81)),
  roofed(rect(1.16,28.58,15.86,33.69),z(21.61),rect(1.37,30.91,15.76,31.06),z(22.79)),
  roofed(octagon(12.46,31.01,2.28,2.21,.81),z(21.76),rect(12.36,30.98,12.5,31.12),z(24.52)),
  roofed(rect(14.55,29.93,27.88,33.73),z(21.46),rect(14.62,31.82,27.76,31.97),z(22.9)),
  roofed(octagon(31.77,3.98,2.82,2.66,.94),z(21.91),rect(31.67,3.9,31.81,4.04),z(23.9)),
  roofed(octagon(32.03,33.34,2.07,2.07,.72),z(21.67),rect(31.96,33.27,32.1,33.42),z(22.62)),
  roofed(rect(46.66,-.02,55.78,7.31),z(22.2),rect(46.82,4.08,55.59,4.23),z(26.42)),
  roofed(rect(46.93,29.37,56.04,34.95),z(22.68),rect(47.12,32.67,55.87,32.82),z(25.98)),
  prism(rect(51.03,27.18,65.72,34.67),base,z(22.75)),
];
const towerFoot = rect(.07,14.61,10.03,22.17);
const shaft = rect(.59,14.93,9.78,22.07);
const bell = octagon(5.41,18.42,3.43,3.21,1.05);
const cap = octagon(5.75,18.3,2.69,2.68,.78);
const shoulder = octagon(5.93,18.17,1.42,1.37,.43);
const westTower = union([
  prism(towerFoot,base,z(35.58)),
  loft(towerFoot,shaft,z(35.5),z(37.24)),
  prism(shaft,z(37.17),z(47.88)),
  loft(shaft,bell,z(47.8),z(50.44)),
  prism(bell,z(50.36),z(57.16)),
  loft(bell,cap,z(57.07),z(58.75)),
  loft(cap,shoulder,z(58.68),z(66.68)),
  loft(shoulder,rect(5.52,17.66,6.44,18.58),z(66.6),z(topNap)),
]);
const crossing = octagon(40.94,18.36,1.46,1.42,.51);
const thin = octagon(40.94,18.36,1.05,1.05,.34);
const dakruiter = union([
  prism(crossing,z(41.27),z(46.78)),
  loft(crossing,thin,z(46.7),z(47.52)),
  prism(thin,z(47.44),z(49.58)),
  loft(thin,rect(40.48,17.9,41.4,18.82),z(49.5),z(53.4)),
]);
const cuts = [
  niche([1.66,18.49],-90,2.98,z(18.35),z(26.31),.83),
  niche([1.64,18.47],-90,2.12,z(27.5),z(35.47),.74),
  niche([1.12,18.47],-90,1.78,z(39.19),z(46.12),.76),
  ...[[1.99,18.44,-90],[8.84,18.44,90],[5.41,15.21,0],[5.41,21.63,180]].map(
    ([x,y,dir])=>niche([x,y],dir,1.34,z(50.63),z(56.82),.57),
  ),
  ...[17.48,20.28,26.67,31.45].flatMap(x=>[
    ...(x < 30 ? [niche([x,7.25],0,1.57,z(22.82),z(28.2),.62)] : []),
    niche([x,30.2],180,1.57,z(22.82),z(28.2),.62),
    niche([x,12.75],0,1.39,z(33.58),z(37.47),.52),
    niche([x,24.56],180,1.39,z(33.58),z(37.47),.52),
  ]),
  niche([40.8,.7],0,2.61,z(28.34),z(40.18),.89),
  niche([40.84,35.94],180,2.61,z(28.34),z(40.18),.88),
  niche([68.88,18.39],90,1.34,z(23.05),z(28.05),.59),
  niche([68.86,18.39],90,1.14,z(18.31),z(21.22),.55),
  niche([64.85,13.01],45,1.27,z(22.99),z(28.34),.65),
  niche([61.49,18.41],90,1.41,z(34.27),z(40.66),.57),
  niche([59.98,15.3],47,1.36,z(34.29),z(39.8),.64),
  niche([60.23,21.54],136,1.36,z(34.29),z(39.77),.64),
];
const church = onFootprint([nave,...aisles,southTransept,northTransept,choir,ambulatory,...annexes,westTower,dakruiter],cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-lambertuskerk-helmond",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Lambertuskerk",
    "origin": [
      173672.82875,
      387734.82925
    ],
    "xAxis": [
      0.999994,
      0.0034702
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0794100000387000"
    ],
    "description": "Sint-Lambertuskerk in Helmond met laatgotische westtoren, neogotische kruisbasiliek en trapsgewijs aflopende kooromgang.",
    "realWorld": {
      "ahnGroundNapM": 18.084,
      "ahnTopNapM": 78.36,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 60.916
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0794100000387000",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/21448",
      "https://www.openmonumentendag.nl/monument/h-lambertuskerk-5/",
      "https://www.visithelmond.nl/nl/locaties-overzicht/2795312411/lambertuskerk",
      "https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/toren-van-de-sint-lambertuskerk-6/",
      "https://www.heiligelambertus.nl/p/kerken.html"
    ]
  },
});
