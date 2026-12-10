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

const groundHeight = 16.84;
const topNap = 34.38;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [19.976,8.4], [17.308,8.393], [17.304,9.443], [16.554,9.441],
  [16.555,8.821], [1.735,8.849], [1.707,-0.335], [16.58,-0.268],
  [16.581,-0.936], [17.36,-0.935], [17.359,0.085], [20.008,0.092],
  [20.011,-0.959], [20.801,-0.955], [20.798,0.114], [21.329,0.115],
  [21.326,0.925], [21.156,0.925], [21.138,7.614], [21.31,7.613],
  [21.307,8.394], [20.747,8.393], [20.745,9.443], [19.975,9.441],
];

const nave = roof(rect(1.69,-.38,21.34,8.94),22.12,rect(1.72,4.07,21.31,4.21),27.66);
const buttresses = [16.97,20.36].flatMap(x => [
  taper(rect(x-.48,-.98,x+.48,.74),rect(x-.39,-.27,x+.39,.74),base,22.17),
  taper(rect(x-.48,7.99,x+.48,9.48),rect(x-.39,7.99,x+.39,8.81),base,22.13),
]);
const turret = rect(1.96,2.93,4.38,5.25);
const belfry = rect(2.12,3.04,4.23,5.14);
const tower = [
  prism(turret,z(25.59),z(29.35)),
  taper(turret,belfry,z(29.26),29.80),
  prism(belfry,z(29.68),z(31.03)),
  taper(belfry,rect(2.94,3.82,3.65,4.53),z(30.87),topNap),
];
const cuts = [
  niche([1.73,4.13],-90,1.35,z(17.68),z(20.64),.47),
  niche([21.15,4.24],90,2.17,z(20.10),z(24.23),.46),
  ...[5.62,10.48,14.54].flatMap(x => [
    niche([x,-.33],0,.88,z(19.45),z(21.57),.48),
    niche([x,8.85],180,.88,z(19.47),z(21.59),.48),
  ]),
  niche([2.12,4.10],-90,1.02,z(29.87),z(30.86),.43),
];
const church = onFootprint([nave,...buttresses,...tower],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "mariakerk-oirschot",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Mariakerk",
    "origin": [
      149536.76075,
      390426.1135
    ],
    "xAxis": [
      0.9813224,
      0.1923706
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0823100000002360"
    ],
    "description": "Mariakerk (Boterkerkje) in Oirschot met lang romaans schip, bakstenen koorsluiting, steunberen en houten kloktorentje boven de westgevel.",
    "realWorld": {
      "ahnGroundNapM": 16.84,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 17.54
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0823100000002360",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/31337",
      "https://www.brabantorgel.nl/oirschot-boterkerkje/",
      "https://www.tripadvisor.com/Attraction_Review-g652286-d5567101-Reviews-Mariakerk-Oirschot_North_Brabant_Province.html"
    ]
  },
});
