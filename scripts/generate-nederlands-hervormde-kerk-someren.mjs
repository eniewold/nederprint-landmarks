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

function roundRecess([x, y], direction, radius, centre, depth) {
  const section = [[-radius, centre], [-.72*radius, centre-.63*radius],
    [0, centre-.92*radius], [.72*radius, centre-.63*radius],
    [radius, centre], [0, centre+1.12*radius]];
  return prism(section, -depth, .73).rotate([90, 0, direction]).translate([x, y, 0]);
}

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 25.472;
const topNap = 39.22;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-11.274,3.937], [-8.417,2.237], [1.256,4.724], [0.441,7.642],
  [2.002,8.042], [1.471,10.118], [-0.087,9.719], [-0.756,12.586],
  [-10.435,10.092], [-14.86,12.586], [-16.447,9.847], [-12.139,7.211],
];

const mainPlan = [[-11.31,3.88],[-8.41,2.18],[1.29,4.67],[-.72,12.65],[-10.53,10.12],[-12.25,7.15]];
const hall = roof(mainPlan,31.70,[[-9.46,6.17],[.36,8.65],[.42,8.81],[-9.41,6.33]],35.87);
const front = roof([[-.81,7.26],[2.04,8.02],[1.53,10.16],[-1.40,9.43]],
  29.71,[[.20,8.58],[1.78,8.98],[1.74,9.15],[.16,8.75]],31.60);
const vestry = roof([[-16.52,9.84],[-12.01,7.15],[-10.13,10.17],[-14.89,12.65]],
  28.50,[[-14.49,9.78],[-11.46,9.35],[-11.43,9.51],[-14.46,9.94]],30.13);
const ruiter = [[-.94,7.18],[1.09,7.69],[.61,9.55],[-1.42,9.04]];
const cap = octagon(-.16,8.37,.89,.84,.29);
const turret = [
  prism(ruiter,z(29.42),z(36.98)),
  taper(ruiter,cap,z(36.90),37.45),
  prism(cap,z(37.45),z(38.19)),
  taper(cap,rect(-.69,7.65,.22,8.56),z(38.10),topNap),
];
const cuts = [
  niche([1.73,9.07],103,1.07,z(25.92),z(28.53),.53),
  niche([.62,8.65],103,1.68,z(29.30),z(33.43),.62),
  roundRecess([-11.85,6.12],-75,.58,z(30.42),.50),
  ...[-7.66,-5.37,-3.04,-.73].flatMap(x => [
    niche([x,2.24+.257*(x+8.417)],14.5,.87,z(28.08),z(31.67),.51),
    niche([x,10.10+.257*(x+10.435)],194.5,.87,z(28.08),z(31.67),.51),
  ]),
  niche([-.16,7.54],0,.63,z(37.48),z(38.08),.34),
  niche([-1.01,8.4],-90,.61,z(37.48),z(38.08),.34),
];
const church = onFootprint([hall,front,vestry,...turret],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "nederlands-hervormde-kerk-someren",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Nederlands Hervormde Kerk",
    "origin": [
      177165.625,
      377773.8605
    ],
    "xAxis": [
      0.2568903,
      -0.9664406
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0847100000002381"
    ],
    "description": "Nederlands Hervormde Kerk aan het Speelheuvelplein in Someren met tuitgevel, klokkentorentje, driezijdige sluiting en lage consistoriekamer.",
    "realWorld": {
      "ahnGroundNapM": 25.472,
      "ahnTopNapM": 38.4,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 13.748
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0847100000002381",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/512376",
      "https://www.landvandepeel.nl/nl/activiteiten/attracties/1915208099/nederlands-hervormde-kerk",
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/512376"
    ]
  },
});
