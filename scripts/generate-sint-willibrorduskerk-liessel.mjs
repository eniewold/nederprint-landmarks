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

const groundHeight = 27.768;
const topNap = 83.7;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [16.461,22.458], [14.746,20.423], [14.74,22.564], [10.59,22.548],
  [10.587,23.548], [5.497,23.529], [5.553,16.493], [5.193,16.494],
  [5.592,15.494], [3.469,13.32], [2.555,13.676], [2.35,13.186],
  [3.27,12.787], [3.269,9.756], [2.349,9.356], [2.558,8.852],
  [3.45,9.255], [5.618,7.093], [5.306,6.374], [4.827,6.375],
  [4.852,-0.865], [10.637,-0.818], [10.634,0.06], [14.349,0.062],
  [16.303,0.489], [16.574,0.322], [16.174,-0.573], [16.68,-0.787],
  [17.074,0.098], [20.181,0.115], [20.568,-0.774], [20.845,-0.68],
  [21.047,-1.179], [27.519,-1.142], [27.496,2.613], [31.355,2.6],
  [31.352,1.829], [31.902,1.826], [31.905,2.596], [35.716,2.583],
  [35.714,1.811], [36.264,1.809], [36.266,2.58], [40.108,2.565],
  [40.105,1.796], [40.655,1.793], [40.659,2.564], [44.881,2.548],
  [44.878,1.667], [46.031,1.653], [46.478,1.705], [46.915,1.812],
  [47.333,1.976], [47.729,2.191], [48.093,2.452], [48.422,2.76],
  [48.708,3.107], [48.949,3.486], [49.139,3.894], [49.277,4.322],
  [49.358,4.763], [49.384,5.213], [49.352,5.66], [49.263,6.102],
  [48.651,7.572], [51.358,7.583], [51.357,8.121], [51.922,8.122],
  [51.918,9.097], [51.678,9.095], [51.658,13.815], [51.922,13.816],
  [51.916,14.816], [51.361,14.815], [51.36,15.318], [47.485,15.301],
  [47.48,16.248], [46.343,16.243], [46.325,20.321], [45.542,20.315],
  [45.536,21.143], [44.996,21.139], [45.002,20.311], [40.772,20.268],
  [40.766,21.038], [40.226,21.034], [40.232,20.264], [36.391,20.233],
  [36.385,21.004], [35.845,21], [35.851,20.229], [32.011,20.199],
  [32.005,20.97], [31.455,20.966], [31.461,20.195], [27.641,20.165],
  [27.634,20.935], [27.095,20.93], [27.102,20.16], [23.952,20.137],
  [23.835,20.462], [22.84,20.106], [20.874,22.436], [21.144,23.378],
  [20.617,23.587], [20.345,22.646], [20.341,23.41], [16.943,23.398],
  [16.949,22.66], [16.576,23.572], [16.09,23.365],
];

const nave = roofed(rect(17.88,5.19,46.84,16.63),z(41.5),rect(17.98,11.35,46.76,11.51),z(48.62));
const aisles = [
  roofed(rect(20.24,1.72,47.55,7.09),z(34.66),rect(20.34,6.64,47.39,6.79),z(37.89)),
  roofed(rect(20.27,15.6,46.44,21.19),z(34.6),rect(20.42,15.99,46.33,16.14),z(37.88)),
];
const transepts = [
  roofed([[13.15,11.9],[23.43,11.9],[23.44,2.61],[20.41,.03],[16.4,.02],[13.93,2.47]],
    z(41.13),rect(18.65,2.87,18.79,11.85),z(48.28)),
  roofed([[13.96,10.97],[23.8,10.97],[23.77,19.65],[20.71,23.61],[16.16,23.63],[14.08,19.7]],
    z(41.14),rect(18.57,10.99,18.73,20.19),z(48.31)),
];
const choir = roofed([[3.16,9.3],[5.51,6.85],[8.49,5.82],[19.25,5.82],[19.25,16.56],[8.68,16.59],[5.6,15.62],[3.17,13.39]],
  z(41.45),rect(7.5,11.2,19.13,11.38),z(48.22));
const annexes = [
  roofed(rect(4.79,-.91,11.23,6.89),z(32.17),rect(7.67,-.81,7.83,6.76),z(36.07)),
  roofed(rect(5.18,15.58,11.19,23.6),z(32.24),rect(7.87,15.74,8.03,23.45),z(35.85)),
  prism(rect(21.05,-1.23,27.56,2.77),base,z(30.65)),
  roofed(rect(10.47,-.02,16.53,2.96),z(31.83),rect(10.58,1.96,16.44,2.12),z(34.4)),
  roofed(rect(10.47,19.79,14.79,22.64),z(31.9),rect(10.58,20.32,14.75,20.48),z(34.35)),
  roofed(octagon(46.43,4.62,3.02,3.08,1.13),z(32.66),rect(46.43,4.37,47.58,4.53),z(36.42)),
];
const towerBase = rect(44.06,7.52,51.94,15.32);
const shaft = rect(44.45,7.76,51.72,15.13);
const belfry = rect(44.63,7.88,51.62,15.05);
const roofFoot = octagon(48.12,11.38,3.28,3.3,1.07);
const shoulder = octagon(48.0,11.38,1.49,1.48,.46);
const tower = union([
  prism(towerBase,base,z(44.95)),
  loft(towerBase,shaft,z(44.87),z(46.05)),
  prism(shaft,z(45.96),z(50.03)),
  loft(shaft,belfry,z(49.96),z(50.79)),
  prism(belfry,z(50.7),z(55.53)),
  loft(belfry,roofFoot,z(55.45),z(56.22)),
  loft(roofFoot,shoulder,z(56.14),z(66.01)),
  loft(shoulder,rect(47.51,10.88,48.43,11.80),z(65.93),z(topNap)),
]);
const cornerPinnacles = [[45.45,8.7],[45.44,14.22],[50.77,8.7],[50.77,14.22]].map(([x,y])=>{
  const shaftPlan = octagon(x,y,.72,.72,.24);
  return union([
    prism(shaftPlan,z(50.91),z(57.11)),
    loft(shaftPlan,rect(x-.46,y-.46,x+.46,y+.46),z(57.04),z(63.48)),
  ]);
});
const lantern = octagon(18.66,11.41,1.14,1.14,.41);
const thin = octagon(18.66,11.41,.94,.94,.34);
const dakruiter = union([
  prism(lantern,z(45.24),z(50.72)),
  loft(lantern,thin,z(50.64),z(51.43)),
  prism(thin,z(51.34),z(53.01)),
  loft(thin,rect(18.2,10.95,19.12,11.87),z(52.93),z(57.81)),
]);
const cuts = [
  niche([51.66,11.42],90,2.03,z(28.25),z(34.4),.67),
  niche([51.67,11.42],90,2.21,z(37.9),z(45.46),.68),
  ...[9.95,12.86].flatMap(y=>[
    niche([51.61,y],90,1.31,z(51.23),z(55.15),.53),
    niche([44.63,y],-90,1.31,z(51.23),z(55.15),.53),
  ]),
  ...[46.73,49.34].flatMap(x=>[
    niche([x,7.89],0,1.21,z(51.26),z(55.19),.54),
    niche([x,15.04],180,1.21,z(51.26),z(55.19),.54),
  ]),
  ...[24.69,29.68,33.75,38.15,42.71].flatMap(x=>[
    ...(x > 27.5 ? [niche([x,2.61],0,1.38,z(29.44),z(34.63),.65)] : []),
    niche([x,20.27],180,1.38,z(29.44),z(34.63),.59),
    niche([x,5.19],0,1.13,z(39.14),z(41.43),.52),
    niche([x,16.63],180,1.13,z(39.14),z(41.43),.51),
  ]),
  niche([24.69,-1.15],0,1.1,z(28.75),z(30.42),.55),
  niche([18.33,0.06],0,2.34,z(33.49),z(42.32),.58),
  niche([18.57,23.41],180,2.38,z(33.39),z(42.27),.58),
  niche([3.24,11.2],-90,1.44,z(34.72),z(42.04),.6),
  niche([18.66,10.47],0,.91,z(51.46),z(52.91),.34),
  niche([18.66,12.35],180,.91,z(51.46),z(52.91),.34),
];
const church = onFootprint([nave,...aisles,...transepts,choir,...annexes,tower,...cornerPinnacles,dakruiter],cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-willibrorduskerk-liessel",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Willibrorduskerk",
    "origin": [
      185135.518125,
      380642.1645
    ],
    "xAxis": [
      0.9844851,
      0.1754684
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0762100000015164"
    ],
    "description": "Neogotische Sint-Willibrorduskerk in Liessel, met hoge oosttoren, vier flankeerspitsjes en een driezijdig gesloten transept en koor.",
    "realWorld": {
      "ahnGroundNapM": 27.768,
      "ahnTopNapM": 83.12,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 55.932
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0762100000015164",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/517785",
      "https://www.heiligewillibrorddeurne.nl/parochie/locaties/",
      "https://www.staedte-fotos.de/1200/liessel-neugotische-st-willibrord-kirche-61345.jpg",
      "https://www.online-begraafplaatsen.nl/begraafplaats/3873/Kerkhof-Sint-Willibrorduskerk-Liessel"
    ]
  },
});
