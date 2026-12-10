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

const groundHeight = 25.423;
const topNap = 45.8;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [0.174,3.98], [-0.229,8.555], [-7.354,8.453], [-8.564,7.815],
  [-10.557,9.758], [-10.778,10.463], [-11.472,10.682], [-11.815,10.329],
  [-15.564,10.284], [-15.58,10.255], [-15.721,10.656], [-16.639,10.584],
  [-16.706,10.321], [-20.912,10.32], [-21.274,10.682], [-21.83,10.354],
  [-21.59,9.888], [-23.578,7.513], [-23.95,7.537], [-23.918,6.989],
  [-23.574,6.78], [-23.578,4.646], [-23.984,4.283], [-23.967,3.547],
  [-23.455,3.655], [-21.395,1.77], [-21.024,1.203], [-20.673,0.901],
  [-20.041,1.264], [-16.406,1.278], [-16.223,0.973], [-15.429,1.03],
  [-15.376,1.195], [-15.155,1.265], [-11.38,1.296], [-11.135,0.955],
  [-10.611,0.995], [-10.33,1.91], [-8.606,3.678], [-7.538,3.342],
];

const hall = [[-24.03,4.24],[-21.08,.86],[-10.86,.86],[-8.3,3.82],[-8.32,7.72],[-10.88,10.72],[-21.4,10.72],[-24.03,7.09]];
const nave = roofed(hall,z(32.76),rect(-20.69,5.51,-10.55,5.65),z(38.65));
const annex = roofed([[-8.85,3.37],[-2.08,3.35],[.24,3.93],[.24,8.6],[-8.85,8.6]],
  z(29.6),rect(-8.14,5.98,-1.55,6.1),z(32.78));
const turretBase = octagon(-15.27,5.64,1.22,1.19,.47);
const turret = octagon(-15.27,5.64,1.02,1.03,.39);
const cap = octagon(-15.27,5.64,1.14,1.14,.42);
const dakruiter = union([
  prism(turretBase,z(36.8),z(39.15)),
  loft(turretBase,turret,z(39.09),z(39.87)),
  prism(turret,z(39.82),z(42.15)),
  loft(turret,cap,z(42.03),z(42.35)),
  loft(cap,rect(-15.73,5.18,-14.81,6.1),z(42.35),z(topNap)),
]);
const cuts = [
  ...[-18.64,-13.6].flatMap(x=>[
    niche([x,1.19],0,1.24,z(26.89),z(32.62)),
    niche([x,10.33],180,1.24,z(26.89),z(32.62)),
  ]),
  niche([-22.46,2.74],-45,1.22,z(27.03),z(32.4),.61),
  niche([-22.46,8.68],-135,1.22,z(27.03),z(32.4),.61),
  niche([-23.58,5.65],-90,1.29,z(25.71),z(29.87)),
  niche([-23.59,5.65],-90,1.06,z(30.76),z(32.37)),
  ...[[ -16.28,5.64,-90],[-14.25,5.64,90],[-15.27,4.62,0],[-15.27,6.67,180]].map(
    ([x,y,dir]) => niche([x,y],dir,.91,z(40.0),z(41.8),.37),
  ),
];
const church = onFootprint([nave,annex,dakruiter],cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "waterstaatskerkje-deurne",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Waterstaatskerkje",
    "origin": [
      183207.749625,
      386135.773
    ],
    "xAxis": [
      0.0435612,
      -0.9990508
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0762100000006515"
    ],
    "description": "Waterstaatskerkje in Deurne met twee afgeschuinde zaaluiteinden, een slanke dakruiter en lichte geblokte steunberen.",
    "realWorld": {
      "ahnGroundNapM": 25.423,
      "ahnTopNapM": 45.34,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 20.377
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0762100000006515",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/12369",
      "https://kennis.cultureelerfgoed.nl/index.php/Bestand:Deurne,_protestantse_kerk.jpg",
      "https://commons.wikimedia.org/wiki/Category:Helmondseweg,_Deurne",
      "https://www.dwalendoorbrabant.nl/kies-een-levenspad/jules-de-corte/in-de-voetsporen-van-jules-de-corte/protestantse-kerk-deurne/"
    ]
  },
});
