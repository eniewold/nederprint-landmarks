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

const groundHeight = 6.281;
const topNap = 20.91;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [19.293,-4.748], [19.053,-4.752], [18.924,-1.407], [19.215,-1.172],
  [19.002,-0.751], [18.687,-0.927], [15.905,1.035], [16.01,1.388],
  [15.576,1.522], [15.462,1.219], [3.85,1.209], [3.805,1.506],
  [3.363,1.515], [3.362,-7.463], [3.812,-7.468], [3.811,-7.118],
  [7.302,-7.127], [7.305,-7.468], [7.863,-7.469], [7.874,-7.084],
  [11.344,-7.092], [11.358,-7.468], [11.905,-7.467], [11.9,-7.069],
  [15.388,-7.078], [15.489,-7.469], [16.116,-7.467], [15.948,-6.934],
  [18.662,-5.286], [18.972,-5.347],
];

const hall = [[3.31,-7.44],[15.84,-7.44],[18.79,-5.22],[19.31,-4.68],[19.17,-1.35],[15.80,1.30],[3.32,1.30]];
const roofline = roof(hall,11.85,rect(3.35,-3.05,16.78,-2.89),17.57);
const buttresses = [3.58,7.59,11.64,15.67].map(x =>
  taper(rect(x-.28,-7.49,x+.31,-6.96),rect(x-.25,-7.10,x+.27,-6.96),base,11.69));
const tower = octagon(9.88,-3.00,1.01,1.02,.32);
const roofTurret = [
  prism(tower,z(15.57),z(18.64)),
  taper(tower,rect(9.43,-3.45,10.34,-2.54),z(18.56),topNap),
];
const facadeTop = taper(rect(3.36,-3.61,4.3,-2.30),rect(3.40,-3.43,4.26,-2.49),z(16.24),18.04);
const cuts = [
  niche([3.36,-3.03],-90,1.36,z(6.61),z(9.88),.51),
  ...[-5.66,-.41].map(y => niche([3.36,y],-90,.83,z(9.65),z(12.59),.42)),
  ...[5.57,9.6,13.65].flatMap(x => [
    niche([x,-7.1],0,1.41,z(8.12),z(11.62),.57),
    niche([x,1.22],180,1.39,z(8.11),z(11.60),.57),
  ]),
  niche([19.11,-3.24],90,1.10,z(8.47),z(11.54),.53),
  niche([8.89,-3.00],-90,.76,z(17.67),z(18.52),.38),
  niche([9.88,-4.02],0,.74,z(17.67),z(18.52),.37),
];
const church = onFootprint([roofline,...buttresses,...roofTurret,facadeTop],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "protestantse-gemeente-sint-michielsgestel-schijndel",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Protestantse kerk",
    "origin": [
      152469.93475,
      405436.453
    ],
    "xAxis": [
      0.4107082,
      0.9117669
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0845100000002458"
    ],
    "description": "Protestantse kerk aan de Schijndelseweg in Sint-Michielsgestel met driezijdig gesloten zaal, spitsboogvensters en kleine dakruiter.",
    "realWorld": {
      "ahnGroundNapM": 6.281,
      "ahnTopNapM": 20.39,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 14.629
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0845100000002458",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/33636",
      "https://pgsintmichielsgestel.nl/kerkgebouw/",
      "https://www.openmonumentendag.nl/monument/ned-hervormde-kerk-2/",
      "https://www.henrifloor.nl/plaatjes/2013/03/19/foto01.jpg"
    ]
  },
});
