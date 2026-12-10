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

const groundHeight = 3.22;
const topNap = 29.9;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [26.41,2.421], [26.858,15.181], [26.631,15.194], [26.613,15.909],
  [26.072,15.894], [26.08,15.181], [22.751,15.121], [22.748,15.842],
  [22.188,15.833], [22.205,15.118], [18.907,15.055], [18.895,15.779],
  [18.345,15.766], [18.356,15.042], [15.032,14.989], [15.028,15.711],
  [14.469,15.704], [14.473,14.982], [11.155,14.895], [11.151,15.616],
  [10.601,15.603], [10.608,14.891], [7.345,14.834], [7.329,15.551],
  [6.769,15.542], [6.831,14.775], [6.417,14.801], [6.184,10.848],
  [6.235,2.367], [6.738,2.355], [6.745,1.299], [7.677,0.668],
  [7.755,0.631], [7.78,-1.222], [7.708,-1.224], [6.797,-1.887],
  [6.807,-2.951], [26.351,-2.951], [26.263,2.39],
];

const hall = [[6.1,2.26],[26.5,2.31],[26.94,15.95],[6.68,15.95],[6.12,10.84]];
const nave = roofed(hall,z(10.27),rect(6.11,8.48,26.86,8.7),z(19.09));
const lowBuilding = prism(rect(12.65,-2.99,26.49,2.62),base,z(6.73));
const rearAnnex = roofed(rect(6.65,-3.0,12.76,2.62),z(6.3),rect(6.74,-.62,12.81,-.49),z(7.59));
const square = rect(14.72,6.77,18.44,10.51);
const neck = octagon(16.59,8.63,1.04,1.04,.34);
const hood = octagon(16.59,8.63,1.27,1.27,.45);
const dome = octagon(16.59,8.63,.88,.88,.31);
const dakruiter = union([
  prism(square,z(16.35),z(22.14)),
  loft(square,neck,z(22.09),z(23.65)),
  prism(neck,z(23.57),z(26.57)),
  loft(neck,hood,z(26.48),z(26.79)),
  loft(hood,dome,z(26.79),z(27.81)),
  loft(dome,rect(16.13,8.17,17.05,9.09),z(27.75),z(topNap)),
]);
const cuts = [
  ...[8.94,12.82,16.69,20.54,24.38].map(x => niche([x,15.15],180,1.47,z(x === 20.54 ? 6.96 : 5.07),z(10.0),.61)),
  niche([20.54,15.10],180,1.27,z(3.55),z(6.76),.63),
  ...[5.46,11.67].map(y => niche([26.66,y],90,1.24,z(5.91),z(11.45),.69)),
  niche([26.66,8.6],90,.99,z(13.39),z(14.61)),
  ...[[14.72,8.64,-90],[18.44,8.64,90],[16.58,6.77,0],[16.58,10.51,180]].map(
    ([x,y,dir]) => niche([x,y],dir,1.32,z(19.02),z(21.86),.47),
  ),
  ...[[15.55,8.63,-90],[17.63,8.63,90],[16.59,7.59,0],[16.59,9.67,180]].map(
    ([x,y,dir]) => niche([x,y],dir,.91,z(24.29),z(26.37),.37),
  ),
];
const church = onFootprint([nave,lowBuilding,rearAnnex,dakruiter],cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "trouwkerkje-etten-leur",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Trouwkerkje",
    "origin": [
      104257.460875,
      399919.7345
    ],
    "xAxis": [
      0.9174909,
      0.3977568
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0777100000129778"
    ],
    "description": "Trouwkerkje aan het Van Bergenplein in Leur met rechte tuitgevels, het lage bijgebouw en de vierkante dakruiter met achthoekige lantaarn.",
    "realWorld": {
      "ahnGroundNapM": 3.22,
      "ahnTopNapM": 28.58,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 26.68
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0777100000129778",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/15430",
      "https://www.openmonumentendag.nl/monument/180404/",
      "https://www.etten-leurcityapp.nl/locaties/trouwkerkje-5787410b2a5ab0ce37d41342",
      "https://dwalendoorbrabant.nl/fileadmin/user_upload/persoon/sybrand_heerma_van_voss/locaties/trouwkerkje.jpg"
    ]
  },
});
