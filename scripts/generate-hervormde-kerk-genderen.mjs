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

const groundHeight = 2.015;
const topNap = 28.55;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-19.817,30.468], [-23.875,30.522], [-25.685,27.497], [-26.714,27.532],
  [-27.022,9.365], [-25.131,9.316], [-25.09,4.552], [-20.083,4.589],
  [-19.131,4.574], [-19.085,7.645], [-17.313,7.617], [-17.181,16.53],
  [-12.796,16.466], [-12.806,15.863], [2.836,15.63], [2.836,33.332],
  [-5.838,33.454], [-12.677,33.711], [-12.772,32.049], [-13.678,32.077],
  [-14.798,31.857], [-15.656,31.415], [-16.704,30.602], [-17.378,29.496],
  [-17.705,28.513], [-17.934,27.465], [-18.272,27.469],
];

const navePlan = [[-27.08,9.21],[-17.18,7.53],[-17.08,27.56],[-26.76,27.62]];
const nave = roofed(navePlan,z(9.78),rect(-22.32,8.73,-22.19,27.63),z(15.21));
const apsePlan = [[-25.97,26.91],[-17.85,26.91],[-19.65,30.62],[-24.12,30.62]];
const apse = roofed(apsePlan,z(8.67),rect(-22.52,27.03,-21.42,28.27),z(12.45));
const flatAnnex = prism([[-13.0,15.77],[2.91,15.55],[2.91,33.38],[-12.75,33.77]],base,z(6.43));
const hallWithGable = [[-13.62,15.77],[-5.47,15.67],[-5.49,26.97],[-13.62,27.02]];
const hall = roofed(hallWithGable,z(7.23),rect(-9.53,15.7,-9.39,26.99),z(11.22));
const connector = [
  prism(rect(-17.48,16.33,-12.47,22.72),base,z(6.01)),
  roofed(rect(-17.48,22.57,-13.02,26.01),z(6.33),rect(-17.42,24.38,-13.13,24.53),z(7.17)),
  prism([[-18.17,26.48],[-12.61,26.5],[-12.61,32.13],[-15.46,31.61],[-17.87,29.13]],base,z(6.42)),
];
const towerBase = rect(-25.22,4.49,-19.05,9.95);
const midTower = rect(-25.12,4.59,-19.17,9.87);
const belfry = rect(-25.08,4.63,-19.20,9.84);
const roofFoot = rect(-25.10,4.61,-19.18,9.86);
const collar = octagon(-22.13,7.06,1.81,1.74,.35);
const tower = union([
  prism(towerBase,base,z(7.26)),
  loft(towerBase,midTower,z(7.20),z(8.02)),
  prism(midTower,z(7.94),z(16.74)),
  loft(midTower,belfry,z(16.66),z(17.16)),
  prism(belfry,z(17.09),z(21.86)),
  loft(belfry,roofFoot,z(21.8),z(22.07)),
  loft(roofFoot,collar,z(22.07),z(23.59)),
  loft(collar,rect(-22.59,6.6,-21.67,7.52),z(23.52),z(topNap)),
]);
const stairPlan = [[-20.19,4.55],[-19.08,4.56],[-19.01,7.61],[-17.26,7.57],[-17.23,9.63],[-20.22,9.74]];
const stair = roofed(stairPlan,z(8.18),rect(-18.38,8.63,-18.22,8.78),z(9.95));
const cuts = [
  niche([-22.27,4.56],0,1.32,z(2.42),z(6.32),.58),
  niche([-18.74,7.57],0,.98,z(2.42),z(5.4),.58),
  ...[[-25.07,7.16,-90],[-19.2,7.16,90],[-22.15,4.63,0],[-22.15,9.84,180]].map(
    ([x,y,dir])=>niche([x,y],dir,1.25,z(18.06),z(21.72),.53),
  ),
  niche([-22.13,5.08],0,.95,z(22.11),z(23.05),.59),
  ...[12.71,16.56,20.56,24.57].flatMap(y=>[
    niche([-26.94,y],-90,1.2,z(4.62),z(9.15),.62),
    niche([-17.22,y],90,1.2,z(4.72),z(9.08),.53),
  ]),
  niche([-21.83,30.51],180,1.15,z(4.57),z(8.03),.52),
  niche([-9.47,15.82],0,1.01,z(7.14),z(8.72),.47),
  niche([-12.04,15.86],0,1.16,z(3.21),z(5.84),.58),
];
const church = onFootprint([nave,apse,flatAnnex,hall,...connector,tower,stair],cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "hervormde-kerk-genderen",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Hervormde Kerk",
    "origin": [
      134404.870125,
      416355.23975
    ],
    "xAxis": [
      0.1785076,
      -0.9839385
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0738100000008423"
    ],
    "description": "Hervormde Kerk in Genderen met tufstenen torenonderbouw, het in 1953 herbouwde schip en de aangesloten zaal De Regenboog.",
    "realWorld": {
      "ahnGroundNapM": 2.015,
      "ahnTopNapM": 27.66,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 26.535
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0738100000008423",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/6817",
      "https://open.gemeentealtena.nl/fileadmin/Altena_bestanden/woo/Actief_openbare_informatie/Onderzoeken/Altena_KerkenPaspoort_klein.pdf#page=26",
      "https://breda-en-omgeving.nl/fotos-genderen.htm",
      "https://www.hervormdgenderen.nl/wie-zijn-wij/geschiedenis-van-onze-gemeente/"
    ]
  },
});
