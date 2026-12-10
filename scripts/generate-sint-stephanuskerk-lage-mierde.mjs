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

const groundHeight = 26.097;
const topNap = 69.15;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [9.477,-2.651], [10.002,-2.186], [14.337,-2.203], [14.331,-2.855],
  [15.079,-2.857], [15.081,-2.214], [19.073,-2.24], [19.076,-2.896],
  [19.811,-2.903], [19.812,-2.229], [24.279,-2.263], [24.272,-3.508],
  [23.735,-3.503], [23.736,-4.053], [24.285,-4.061], [24.275,-4.578],
  [24.936,-4.586], [24.945,-4.039], [25.838,-3.78], [27.339,-4.055],
  [27.331,-4.601], [30.214,-4.619], [30.211,-4.068], [32.624,-4.089],
  [32.617,-4.638], [35.166,-4.654], [35.162,-5.08], [41.027,-5.12],
  [40.979,0.573], [40.055,0.571], [39.899,0.98], [41.501,2.588],
  [41.999,2.396], [42.177,2.886], [41.682,3.086], [41.66,5.274],
  [42.153,5.479], [41.944,5.952], [41.462,5.754], [39.824,7.323],
  [40.013,7.739], [40.893,7.744], [40.892,13.025], [24.37,13.025],
  [24.359,10.683], [19.435,10.719], [19.436,11.343], [14.145,11.361],
  [14.121,10.724], [9.616,10.686], [9.147,11.126], [8.747,10.731],
  [9.185,10.295], [9.176,9.302], [8.82,9.289], [8.877,9.01],
  [8.136,8.959], [7.517,8.458], [7.449,7.696], [3.688,7.647],
  [2.902,8.397], [2.138,7.645], [2.313,0.838], [3.104,0.067],
  [3.851,0.843], [9.043,1.009], [9.112,-0.69], [9.459,-0.674],
  [9.627,-1.634], [9.027,-1.996],
];

const nave = roofed(rect(9.12,.66,30.33,8.06),z(35.81),rect(9.39,4.2,30.28,4.35),z(41.47));
const aisles = [
  roofed(rect(9.02,-2.99,24.71,1.52),z(31.95),rect(9.19,.67,24.62,.82),z(34.56)),
  roofed(rect(9.05,7.44,24.7,11.43),z(31.84),rect(9.13,7.75,24.56,7.91),z(34.53)),
];
const transept = roofed(rect(23.62,-4.71,33.92,13.09),z(33.83),rect(28.8,-4.71,28.96,13.09),z(42.4));
const choirPlan = [[28.7,-.11],[38.71,.56],[41.81,2.67],[41.81,5.63],[39.9,7.53],[28.7,8.71]];
const choir = roofed(choirPlan,z(34.48),rect(28.74,4.14,38.94,4.3),z(41.64));
const sacristies = [
  roofed(rect(32.55,-4.71,36.73,.41),z(29.48),rect(35.65,-4.44,35.8,-.01),z(34.21)),
  roofed(rect(35.1,-5.19,41.08,.64),z(29.67),rect(36.68,-2.29,40.31,-2.12),z(33.81)),
  roofed(rect(33.21,7.35,40.95,13.08),z(29.67),rect(35.13,9.91,39.83,10.06),z(33.9)),
];
const towerBase = rect(2.07,.6,9.22,7.78);
const towerMid = rect(2.39,.76,9.03,7.71);
const belfry = rect(2.62,.91,8.77,7.53);
const roofFoot = octagon(5.83,4.23,2.88,3.14,.91);
const shoulder = octagon(6.39,4.19,1.39,1.47,.52);
const westTower = union([
  prism(towerBase,base,z(36.12)),
  loft(towerBase,towerMid,z(36.04),z(37.19)),
  prism(towerMid,z(37.12),z(43.82)),
  loft(towerMid,belfry,z(43.74),z(44.83)),
  prism(belfry,z(44.76),z(49.57)),
  loft(belfry,roofFoot,z(49.51),z(50.09)),
  loft(roofFoot,shoulder,z(50.01),z(56.3)),
  loft(shoulder,rect(6.12,3.66,7.04,4.58),z(56.21),z(topNap)),
]);
const lantern = octagon(36.53,4.21,1.18,1.18,.44);
const cap = octagon(36.53,4.21,1.29,1.29,.49);
const dakruiter = union([
  prism(lantern,z(39.2),z(45.4)),
  loft(lantern,cap,z(45.32),z(45.66)),
  loft(cap,rect(36.07,3.75,36.99,4.67),z(45.66),z(51.24)),
]);
const cuts = [
  niche([2.24,4.24],-90,1.73,z(26.52),z(31.74),.66),
  niche([2.28,4.24],-90,1.81,z(33.51),z(38.91),.69),
  ...[3.32,5.3].flatMap(y=>[
    niche([2.64,y],-90,1.07,z(45.27),z(49.13),.51),
    niche([8.75,y],90,1.07,z(45.27),z(49.13),.52),
  ]),
  ...[4.66,6.65].flatMap(x=>[
    niche([x,.92],0,1.02,z(45.31),z(49.13),.55),
    niche([x,7.5],180,1.02,z(45.31),z(49.13),.55),
  ]),
  ...[12.64,17.1,21.94].flatMap(x=>[
    niche([x,-2.23],0,1.38,z(28.01),z(32.03),.65),
    niche([x,10.75],180,1.38,z(28.01),z(32.03),.65),
  ]),
  ...[27.19,29.03,30.82].map((x,i)=>niche([x,-4.17],0,1.12,z(27.79),z(i===1?35.75:34.17),.79)),
  niche([28.97,13.0],180,2.02,z(29.67),z(36.02),.62),
  ...[36.88,39.13].map(x=>niche([x,-5.08],0,.95,z(26.63),z(29.6),.54)),
  niche([41.64,4.3],90,1.3,z(29.02),z(34.28),.49),
  niche([36.53,3.03],0,.91,z(43.37),z(45.11),.33),
];
const church = onFootprint([nave,...aisles,transept,choir,...sacristies,westTower,dakruiter],cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-stephanuskerk-lage-mierde",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Stephanuskerk",
    "origin": [
      138433.02075,
      379681.5095
    ],
    "xAxis": [
      0.9630438,
      0.2693448
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1667100000000604"
    ],
    "description": "Sint-Stephanuskerk in Lage Mierde met middeleeuwse westtoren, markant dwarsschip, koordakruiter en aangebouwde sacristie.",
    "realWorld": {
      "ahnGroundNapM": 26.097,
      "ahnTopNapM": 68.59,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 43.053
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1667100000000604",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/22236",
      "https://www.verhalenuitdekempen.nl/nl/al-350-handtekeningen-als-steun-voor-koor",
      "https://hkgdemierden.nl/2021/04/06/parochiekerk-lage-mierde/",
      "https://www.visitreuseldemierden.nl/nl/locaties-overzicht/3421803851/heilige-stephanuskerk"
    ]
  },
});
