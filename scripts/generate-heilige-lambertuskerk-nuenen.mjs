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

const groundHeight = 15.09;
const topNap = 52.54;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-24.587,17.854], [-29.979,17.794], [-30.008,10.694], [-31.168,10.582],
  [-31.974,8.649], [-32.099,5.886], [-30.917,4.171], [-30.047,3.928],
  [-30.048,0.078], [-17.747,0.077], [-17.748,2.34], [-4.377,2.339],
  [-4.376,4.956], [0.013,4.957], [0.013,9.966], [-4.426,9.967],
  [-4.426,12.659], [-9.418,12.654], [-9.468,18.25], [-15.846,18.244],
  [-15.847,18.964], [-18.92,18.96], [-18.919,17.486], [-22.935,17.483],
  [-22.933,14.673], [-24.584,14.672],
];

const nave=roofed(rect(-24.6,2.29,-3.0,12.72),z(24.07),rect(-24.48,7.27,-3.09,7.42),z(29.74));
const transeptPlan=rect(-25.58,-.02,-17.45,15.46);
const transeptRoof=rect(-21.51,-.015,-21.36,15.46);
const transept=hull([...ring3(transeptPlan,base),...ring3(transeptPlan,z(24.25)),...ring3(transeptRoof,z(29.76))]);
const choirPlan=[[-24.4,2.38],[-29.99,3.8],[-31.22,4.14],[-32.15,5.92],[-32.09,8.7],[-31.21,10.64],[-29.91,10.78],[-24.33,12.47]];
const choir=roofed(choirPlan,z(24.41),rect(-28.82,7.51,-24.39,7.66),z(29.22));
const annexes=[
  roofed(rect(-30.11,10.78,-24.48,17.92),z(19.15),rect(-27.24,11.07,-27.09,17.8),z(22.13)),
  roofed(rect(-30.12,-.01,-25.1,4.42),z(19.02),rect(-29.88,3.84,-25.23,3.98),z(21.16)),
  prism(rect(-23.04,12.56,-9.37,19.02),base,z(18.34)),
];
const plan=rect(-4.75,4.87,.06,10.04);
const shaft=rect(-4.59,4.98,.03,9.95);
const bell=rect(-4.49,5.07,-.04,9.91);
const foot=octagon(-2.39,7.51,2.05,2.22,.66);
const shoulder=octagon(-2.51,7.65,1.05,1.09,.38);
const tower=union([
  prism(plan,base,z(26.63)),
  loft(plan,shaft,z(26.57),z(27.5)),
  prism(shaft,z(27.42),z(31.62)),
  loft(shaft,bell,z(31.54),z(32.45)),
  prism(bell,z(32.36),z(36.57)),
  loft(bell,foot,z(36.48),z(37.17)),
  loft(foot,shoulder,z(37.12),z(42.32)),
  loft(shoulder,rect(-3.07,7.33,-2.15,8.25),z(42.26),z(topNap)),
  loft(bell,rect(-4.42,7.43,-.11,7.58),z(36.45),z(39.39)),
  loft(bell,rect(-2.51,5.19,-2.36,9.78),z(36.45),z(39.39)),
]);
const pinnacles=[3.09,12.1].map(y=>{
  const abutment=rect(-5.57,y-.52,-4.41,y+.52);
  return union([prism(abutment,base,z(26.19)),
    loft(abutment,rect(-5.38,y-.46,-4.46,y+.46),z(26.11),z(31.67))]);
});
const cuts=[
  niche([.01,7.47],90,1.35,z(15.32),z(19.89),.55),
  niche([.01,7.47],90,1.17,z(21.35),z(24.86),.51),
  ...[6.22,8.66].flatMap(y=>[
    niche([-.04,y],90,.96,z(33.05),z(36.34),.49),
    niche([.03,y],90,.94,z(28.44),z(31.18),.45),
    niche([-4.49,y],-90,.96,z(33.05),z(36.34),.49),
  ]),
  ...[-6.83,-11.68,-16.06].map(x=>niche([x,2.34],0,1.27,z(17.88),z(23.82),.54)),
  ...[-7.03,-12.1,-15.99].map(x=>niche([x,12.63],180,1.19,z(19.32),z(23.85),.56)),
  niche([-21.39,.08],0,1.91,z(17.49),z(25.57),.67),
  niche([-21.4,15.43],180,1.8,z(19.09),z(25.56),.62),
  niche([-31.97,7.46],-90,1.18,z(17.91),z(23.85),.56),
  niche([-12.44,18.3],180,1.0,z(15.7),z(17.75),.59),
];
const church=onFootprint([nave,transept,choir,...annexes,tower,...pinnacles],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "heilige-lambertuskerk-nuenen",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Heilige Lambertuskerk",
    "origin": [
      164267.468375,
      389209.116
    ],
    "xAxis": [
      0.0025953,
      -0.9999966
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0820100000004020"
    ],
    "description": "Heilige Lambertuskerk in Nederwetten, met een zuidelijke vierledige toren, eenbeukig schip, dwarsschip, driezijdige apsis en lage oostelijke aanbouw.",
    "realWorld": {
      "ahnGroundNapM": 15.09,
      "ahnTopNapM": 51.88,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 37.45
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0820100000004020",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/512455",
      "https://beta.bhic.nl/verhalen/de-h-lambertuskerk-in-nederwetten",
      "https://zoek.officielebekendmakingen.nl/gmb-2024-427976.pdf#page=7"
    ]
  },
});
