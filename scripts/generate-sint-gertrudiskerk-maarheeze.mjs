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

const groundHeight = 28.467;
const topNap = 59.28;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-26.702,3.466], [-20.68,3.467], [-20.659,2.997], [-19.952,3.028],
  [-19.971,3.466], [-14.608,3.467], [-14.609,2.524], [-0.43,2.524],
  [-0.433,7.55], [-0.379,8.329], [-0.074,8.34], [1.373,10.575],
  [1.414,12.841], [0.099,14.776], [-0.457,14.77], [-0.467,15.813],
  [1.262,15.827], [1.245,17.615], [-0.378,17.6], [-0.401,20.188],
  [-6.691,20.13], [-6.7,21], [-7.463,20.993], [-7.477,22.603],
  [-11.778,22.566], [-11.755,20.218], [-14.829,20.191], [-14.823,19.571],
  [-20.041,19.524], [-20.046,20.006], [-20.897,19.998], [-20.892,19.6],
  [-26.591,19.589], [-26.592,18.995], [-30.569,18.994], [-30.566,14.827],
  [-30.392,14.826], [-30.391,8.221], [-30.624,8.221], [-30.623,4.018],
  [-26.701,4.018],
];

const nave = roofed(rect(-30.45,7.56,-8.93,17.41),z(40.44),rect(-30.43,11.48,-9.0,11.64),z(44.83));
const aisles = [
  roofed(rect(-26.79,2.94,-14.58,8.01),z(34.28),rect(-26.68,7.53,-14.67,7.68),z(37.09)),
  roofed(rect(-26.8,15.37,-14.56,20.22),z(34.29),rect(-26.69,15.67,-14.64,15.82),z(37.07)),
];
const transept = roofed(rect(-14.76,2.47,-5.69,20.28),z(39.58),rect(-10.72,2.47,-10.56,20.28),z(44.85));
const choirPlan = [[-11.14,6.48],[-2.42,7.72],[-.04,8.31],[1.49,10.58],[1.49,13.02],[.2,14.79],[-2.44,15.48],[-11.14,17.42]];
const choir = roofed(choirPlan,z(38.07),rect(-11.09,11.43,-2.16,11.58),z(44.79));
const annexes = [
  roofed(rect(-7.03,2.47,-.37,8.43),z(32.88),rect(-6.93,5.13,-1.2,5.28),z(35.71)),
  roofed(rect(-7.04,15.09,-.35,20.26),z(32.96),rect(-6.86,16.19,-.52,16.34),z(37.49)),
  prism(rect(-14.8,20.08,-6.66,22.64),base,z(33.62)),
  prism(rect(-.66,15.78,1.33,17.69),base,z(31.11)),
];
const towers = [[5.92,58.83],[16.98,topNap]].map(([y,peak])=>{
  const plan=rect(-30.68,y-2.13,-26.44,y+2.14);
  const upper=rect(-30.57,y-2.03,-26.55,y+2.04);
  const helm=octagon(-28.5,y,1.51,1.52,.46);
  return union([
    prism(plan,base,z(43.19)),
    loft(plan,upper,z(43.11),z(43.93)),
    prism(upper,z(43.85),z(50.77)),
    loft(upper,helm,z(50.7),z(54.05)),
    loft(helm,rect(-28.96,y-.46,-28.04,y+.46),z(53.97),z(peak)),
    loft(upper,rect(-30.55,y-.06,-26.57,y+.06),z(50.68),z(53.45)),
    loft(upper,rect(-28.6,y-2.0,-28.45,y+2.0),z(50.68),z(53.45)),
  ]);
});
const abutments = [-24.38,-20.71,-17.35].flatMap(x=>[
  hull([...ring3(rect(x-.48,3.04,x+.48,7.92),base),...ring3(rect(x-.48,3.04,x+.48,7.92),z(35.04)),
    ...ring3(rect(x-.45,7.22,x+.45,7.83),z(41.8))]),
  hull([...ring3(rect(x-.48,15.33,x+.48,19.65),base),...ring3(rect(x-.48,15.33,x+.48,19.65),z(35.04)),
    ...ring3(rect(x-.45,15.38,x+.45,16.08),z(41.8))]),
]);
const cuts = [
  niche([-30.38,11.5],-90,2.25,z(28.78),z(34.24),.68),
  niche([-30.39,11.5],-90,1.67,z(37.17),z(39.23),.63),
  ...[5.92,16.98].flatMap(y=>[
    niche([-30.57,y],-90,1.29,z(46.43),z(50.34),.6),
    niche([-26.55,y],90,1.29,z(46.43),z(50.34),.58),
    niche([-28.5,y-2.03],0,1.12,z(46.41),z(50.25),.53),
    niche([-28.5,y+2.04],180,1.12,z(46.41),z(50.25),.53),
  ]),
  ...[-22.58,-19.09,-15.99].flatMap(x=>[
    niche([x,3.46],0,1.26,z(29.71),z(34.28),.63),
    niche([x,19.58],180,1.26,z(29.71),z(34.28),.63),
  ]),
  niche([-10.67,2.52],0,2.26,z(31.28),z(39.42),.63),
  niche([-10.67,20.22],180,2.26,z(32.91),z(39.42),.67),
  niche([1.41,11.72],90,1.33,z(33.15),z(40.45),.61),
  niche([.67,9.29],55,1.06,z(33.15),z(39.07),.57),
  niche([.70,13.97],125,1.06,z(33.15),z(39.07),.57),
];
const church = onFootprint([nave,...aisles,transept,choir,...annexes,...towers,...abutments],cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-gertrudiskerk-maarheeze",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Gertrudiskerk",
    "origin": [
      170297.58675,
      368774.3055
    ],
    "xAxis": [
      0.128712,
      -0.991682
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1706100000064953"
    ],
    "description": "Neoromaanse Sint-Gertrudiskerk in Maarheeze met twee westtorens onder helmdaken, luchtbogen, breed transept en een veelhoekig koor.",
    "realWorld": {
      "ahnGroundNapM": 28.467,
      "ahnTopNapM": 58.74,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 30.813
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1706100000064953",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/518891",
      "https://www.visitbrabant.com/nl/locaties/3196374909/kerk-h-gertrudis-maarheeze",
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/518891",
      "https://bewoningsgeschiedenis-cranendonck.nl/Maarheeze/Kerkstraat/Kerkstraat_22"
    ]
  },
});
