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

const groundHeight = 11.581;
const topNap = 67.75;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [50.769,-15.526], [50.805,-12.122], [49.993,-11.24], [47.32,-11.192],
  [51.205,-7.849], [51.324,-2.345], [51.102,-2.053], [50.886,1.727],
  [51.206,2.03], [51.263,4.996], [50.013,6.265], [43.405,6.282],
  [42.545,5.496], [42.587,4.191], [42.222,4.432], [41.263,3.65],
  [39.334,3.635], [39.078,4.072], [38.135,3.712], [36.579,5.859],
  [36.953,6.419], [36.589,6.711], [35.962,6.087], [33.759,6.086],
  [32.99,6.845], [32.623,6.437], [33.068,5.765], [31.506,3.832],
  [30.77,4.165], [30.457,3.854], [26.831,3.965], [26.842,4.815],
  [26.145,4.846], [26.081,3.998], [22.005,4.105], [21.99,4.88],
  [21.291,4.912], [21.255,4.111], [17.153,4.193], [17.162,4.994],
  [16.612,4.993], [16.553,4.22], [11.401,4.349], [11.445,5.229],
  [10.713,5.252], [10.718,4.353], [9.825,4.404], [9.785,0.419],
  [9.182,0.424], [8.59,-0.219], [8.562,-0.993], [5.177,-0.896],
  [5.201,-0.02], [4.599,-0.006], [4.586,-0.607], [3.878,-0.592],
  [3.867,-1.501], [4.662,-1.579], [4.515,-6.619], [3.772,-6.626],
  [3.685,-7.516], [4.383,-7.529], [4.4,-8.178], [5.25,-8.229],
  [5.336,-7.385], [10.3,-7.446], [10.319,-13.708], [11.199,-13.733],
  [11.187,-14.072], [10.609,-14.344], [10.788,-14.87], [11.658,-14.622],
  [12.237,-15.485], [11.959,-16.123], [12.467,-16.341], [12.75,-15.735],
  [13.961,-15.754], [14.212,-16.377], [14.741,-16.161], [14.5,-15.533],
  [15.356,-14.712], [15.944,-15.004], [16.185,-14.474], [15.592,-14.196],
  [15.569,-13.739], [16.136,-13.717], [16.111,-12.983], [30.31,-13.138],
  [32.324,-15.226], [31.968,-16.045], [32.58,-16.291], [32.884,-15.529],
  [35.746,-15.551], [36.084,-16.377], [36.718,-16.145], [36.401,-15.319],
  [38.457,-13.333], [41.789,-13.904], [42.26,-15.32], [43.131,-16.209],
  [49.887,-16.338],
];

const nave = roofed(rect(10.03,-9.21,38.08,1.31),z(24.69),rect(10.17,-4.56,37.98,-4.42),z(32.4));
const aisles = [
  roofed(rect(9.74,-13.71,31.28,-8.22),z(18.86),rect(9.89,-8.53,31.14,-8.37),z(22.03)),
  roofed(rect(9.76,.05,30.77,5.27),z(18.76),rect(9.88,.36,30.63,.52),z(21.83)),
];
const southTransept = roofed(
  [[29.9,-4.24],[39.35,-4.24],[39.43,-12.58],[36.6,-16.43],[32.76,-16.43],[30.01,-13.03]],
  z(25.02),rect(34.56,-13.18,34.71,-4.25),z(32.47),
);
const northTransept = roofed(
  [[29.34,-5.19],[39.47,-5.19],[39.46,3.98],[36.82,6.91],[33.05,6.91],[30.07,3.94]],
  z(25.04),rect(34.63,-5.14,34.79,4.59),z(32.46),
);
const choir = roofed(
  [[36.55,-10.51],[45.84,-9.19],[49.75,-6.43],[50.20,-4.02],[48.52,-.96],[44.92,1.69],[36.55,1.69]],
  z(24.53),rect(36.77,-4.88,46.76,-4.72),z(32.33),
);
const choirAisle = roofed(
  [[38.06,-10.7],[45.51,-11.27],[50.21,-10.23],[51.38,-7.68],[51.38,4.83],[49.92,6.33],[43.42,6.34],[38.08,3.68]],
  z(16.29),rect(38.26,-5.39,48.76,-5.24),z(21.57),
);
const annexes = [
  roofed([[41.72,-13.33],[42.91,-16.39],[50.76,-16.39],[50.88,-11.65],[41.72,-10.75]],
    z(16.35),rect(43.11,-13.87,49.19,-13.71),z(19.45)),
  roofed([[42.55,2.13],[51.29,1.85],[51.3,5.13],[49.93,6.32],[43.43,6.32],[42.56,5.38]],
    z(16.41),rect(43.88,4.5,49.42,4.66),z(19.48)),
  roofed(octagon(13.22,-13.41,2.95,2.99,1.39),z(18.12),rect(13.14,-13.47,13.3,-13.31),z(22.48)),
];
const towerBase = rect(4.39,-7.51,12.77,-.32);
const towerShaft = rect(4.62,-7.26,12.63,-.52);
const belfry = rect(4.68,-7.2,12.54,-.58);
const roofFoot = octagon(8.13,-3.93,3.37,3.11,1.03);
const shoulder = octagon(8.12,-3.69,1.54,1.45,.49);
const roofTop = rect(7.57,-4.02,8.49,-3.10);
const mainTower = union([
  prism(towerBase,base,z(30.95)),
  loft(towerBase,towerShaft,z(30.86),z(32.16)),
  prism(towerShaft,z(32.08),z(34.82)),
  loft(towerShaft,belfry,z(34.74),z(35.52)),
  prism(belfry,z(35.44),z(40.97)),
  loft(belfry,roofFoot,z(40.87),z(41.55)),
  loft(roofFoot,shoulder,z(41.47),z(51.41)),
  loft(shoulder,roofTop,z(51.33),z(topNap)),
]);
const cornerPinnacles = [[5.47,-6.38],[5.49,-1.62],[11.62,-6.38],[11.59,-1.56]].map(([x,y])=>{
  const shaft = octagon(x,y,.76,.76,.25);
  return union([
    prism(shaft,z(36.1),z(42.73)),
    loft(shaft,rect(x-.46,y-.46,x+.46,y+.46),z(42.66),z(49.54)),
  ]);
});
const crossing = octagon(34.65,-4.6,1.18,1.18,.4);
const lantern = octagon(34.65,-4.6,.96,.96,.35);
const dakruiter = union([
  prism(crossing,z(29.72),z(34.23)),
  loft(crossing,lantern,z(34.15),z(35.02)),
  prism(lantern,z(34.94),z(36.47)),
  loft(lantern,rect(34.19,-5.06,35.11,-4.14),z(36.39),z(45.75)),
]);
const cuts = [
  niche([4.59,-4.04],-90,1.95,z(11.9),z(17.91),.67),
  niche([4.36,-4.04],-90,2.06,z(21.04),z(28.76),.67),
  ...[-5.46,-2.61].flatMap(y=>[
    niche([4.68,y],-90,1.31,z(35.71),z(40.29),.56),
    niche([12.53,y],90,1.31,z(35.71),z(40.29),.52),
  ]),
  ...[7.06,10.22].flatMap(x=>[
    niche([x,-7.2],0,1.24,z(35.71),z(40.29),.56),
    niche([x,-.58],180,1.24,z(35.71),z(40.29),.54),
  ]),
  ...[14.17,19.36,24.09,28.75].flatMap(x=>[
    niche([x,4.14],180,1.29,z(13.19),z(18.56),.62),
    ...(x > 16.3 ? [niche([x,-13.08],0,1.28,z(13.19),z(18.61),.65)] : []),
    niche([x,-9.2],0,1.04,z(22.63),z(24.56),.44),
    niche([x,1.3],180,1.04,z(22.58),z(24.56),.45),
  ]),
  niche([13.37,-15.76],0,1.1,z(13.25),z(17.91),.54),
  niche([34.84,-15.58],0,2.02,z(17.62),z(26.9),.67),
  niche([34.55,6.14],180,2.02,z(17.62),z(26.9),.67),
  ...[44.14,46.4,48.55].map(x=>niche([x,6.26],180,.98,z(13.11),z(16.25),.57)),
  niche([34.65,-5.56],0,.91,z(34.99),z(36.2),.36),
  niche([34.65,-3.64],180,.91,z(34.99),z(36.2),.36),
];
const church = onFootprint([nave,...aisles,southTransept,northTransept,choir,choirAisle,
  ...annexes,mainTower,...cornerPinnacles,dakruiter],cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-nicolaaskerk-haps",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Nicolaaskerk",
    "origin": [
      187862.01775,
      411296.1065
    ],
    "xAxis": [
      0.4402324,
      0.8978839
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1684100000015559"
    ],
    "description": "Neogotische Sint-Nicolaaskerk in Haps met zuidtoren, vier flankeerspitsjes, kruisbasiliek, doopkapel en dakruiter.",
    "realWorld": {
      "ahnGroundNapM": 11.581,
      "ahnTopNapM": 67.25,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 56.169
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1684100000015559",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/517531",
      "https://www.openmonumentendag.nl/monument/h-nicolaaskerk-2/",
      "https://www.parochiedegoedeherder-mill.nl/",
      "https://commons.wikimedia.org/wiki/Category:Sint-Nicolaaskerk,_Haps"
    ]
  },
});
