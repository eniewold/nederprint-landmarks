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

const groundHeight = 0.765;
const topNap = 48.94;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [25.047,37.66], [-5.404,37.66], [-5.408,12.848], [16.95,12.841],
  [16.95,17.406], [36.697,17.4], [41.44,17.444], [41.39,22.305],
  [43.637,22.329], [43.631,23.118], [45.429,23.127], [45.443,22.166],
  [46.209,22.174], [46.199,23.385], [47.646,23.399], [47.597,28.282],
  [46.388,28.271], [46.374,29.697], [45.369,29.687], [45.38,28.705],
  [43.672,28.69], [43.663,29.771], [41.513,29.746], [41.48,33.746],
  [25.047,33.716],
];

const nave=roofed(rect(11.04,20.23,41.55,30.77),z(12.81),rect(11.14,25.79,41.46,25.95),z(19.25));
const aisles=[
  roofed(rect(16.88,17.35,41.53,22.03),z(8.06),rect(16.99,21.69,41.39,21.84),z(10.73)),
  roofed(rect(18.65,29.89,41.57,34.55),z(8.05),rect(18.77,30.16,41.46,30.32),z(10.72)),
];
const transept=roofed(rect(7.56,12.79,17.34,37.73),z(12.72),rect(12.86,12.81,13.01,37.7),z(19.31));
const choirPlan=[[-5.47,23.91],[-3.72,21.48],[-.88,20.62],[12.78,20.62],[12.78,30.98],[-1.16,30.82],[-4.15,29.63],[-5.46,27.56]];
const choir=roofed(choirPlan,z(12.5),rect(-1.54,25.65,12.62,25.82),z(19.24));
const annexes=[
  roofed(rect(-5.46,12.8,.51,22.81),z(5.5),rect(-2.19,13.08,-2.03,20.23),z(8.93)),
  roofed(rect(.29,12.8,8.93,22.47),z(6.52),rect(2.69,13.03,2.83,20.29),z(11.16)),
  roofed(rect(-5.47,29.47,.67,37.74),z(5.59),rect(-2.15,30.43,-2.0,37.64),z(8.98)),
  roofed(rect(.19,29.69,8.93,37.73),z(6.75),rect(2.73,30.76,2.88,37.62),z(11.15)),
  prism(rect(17.21,33.66,25.09,37.72),base,z(3.66)),
];
const towerFoot=rect(40.61,22.08,47.72,29.8);
const shaft=rect(41.07,22.23,47.51,29.52);
const belfry=rect(41.29,22.52,46.94,29.16);
const cap=octagon(44.11,25.92,2.68,2.94,.86);
const shoulder=octagon(44.16,26.06,1.22,1.29,.43);
const tower=union([
  prism(towerFoot,base,z(17.67)),
  loft(towerFoot,shaft,z(17.59),z(19.14)),
  prism(shaft,z(19.06),z(24.89)),
  loft(shaft,belfry,z(24.8),z(25.85)),
  prism(belfry,z(25.77),z(31.47)),
  loft(belfry,cap,z(31.38),z(32.36)),
  loft(cap,shoulder,z(32.28),z(36.95)),
  loft(shoulder,rect(43.7,25.88,44.62,26.8),z(36.86),z(topNap)),
]);
const lantern=octagon(13.45,25.86,1.21,1.18,.43);
const dakruiter=union([
  prism(lantern,z(16.37),z(22.94)),
  loft(lantern,rect(12.99,25.4,13.91,26.32),z(22.86),z(26.73)),
]);
const cuts=[
  niche([47.61,25.93],90,2.04,z(1.02),z(6.55),.71),
  niche([47.62,25.93],90,1.96,z(8.17),z(16.61),.65),
  ...[24.69,27.26].flatMap(y=>[
    niche([46.94,y],90,1.02,z(26.17),z(31.11),.51),
    niche([41.3,y],-90,1.02,z(26.17),z(31.11),.52),
  ]),
  ...[22.09,26.35,30.8,35.22,38.85].flatMap(x=>[
    niche([x,17.4],0,1.22,z(2.56),z(7.92),.56),
    niche([x,20.23],0,1.12,z(10.58),z(12.62),.56),
    niche([x,30.76],180,1.1,z(10.55),z(12.6),.54),
    ...(x > 25.1 ? [niche([x,33.74],180,1.24,z(2.56),z(7.81),.59)] : []),
  ]),
  niche([12.93,12.85],0,2.1,z(6.27),z(13.89),.61),
  niche([12.91,37.65],180,2.07,z(6.23),z(13.91),.62),
  niche([-5.34,25.52],-90,1.29,z(5.84),z(12.2),.53),
];
const church=onFootprint([nave,...aisles,transept,choir,...annexes,tower,dakruiter],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "johannes-de-doperkerk-nieuw-vossemeer",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Johannes De Doperkerk",
    "origin": [
      73840.3285625,
      400451.11025
    ],
    "xAxis": [
      0.9216737,
      -0.387966
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0851100000013410"
    ],
    "description": "Johannes de Doperkerk in Nieuw-Vossemeer met hoge oostelijke toren, breed dwarsschip, veelhoekig koor en de lagere ruimten aan de koorzijde.",
    "realWorld": {
      "ahnGroundNapM": 0.765,
      "ahnTopNapM": 48.3,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 48.175
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0851100000013410",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/519481",
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/519481",
      "https://livingprojects.nl/nieuws/kerk-verlichten-7-tips/",
      "https://www.kijkopsteenbergen.nl/nieuws/algemeen/35088/joannes-de-doperkerk-viert-150-jarig-bestaan"
    ]
  },
});
