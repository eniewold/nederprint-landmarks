import { box, union, rect, circle, hull, ring3, prism, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const z = (nap) => nap - groundHeight;

function loft(lower, upper, low, high) {
  return hull([...ring3(lower, low), ...ring3(upper, high)]);
}

function niche([x, y], direction, width, lo, hi, depth = 0.46) {
  const half = width / 2;
  const section = [[-half, lo], [half, lo], [half, hi - 1.24 * half],
    [0, hi], [-half, hi - 1.24 * half]];
  return prism(section, -depth, 0.56)
    .rotate([90, 0, direction]).translate([x, y, 0]);
}

const slug = "menorah-apeldoorn";
const origin = [194195.101875,469966.6745];
const groundHeight = 16.842;
const footprint = [
  [-16.477,-35.381],
  [-16.867,-35.41],
  [-16.844,-36.071],
  [-16.466,-36.065],
  [-16.411,-40.012],
  [-16.756,-39.973],
  [-16.74,-40.83],
  [-16.003,-40.924],
  [-15.953,-40.709],
  [-5.208,-40.651],
  [-5.117,-40.379],
  [2.333,-40.22],
  [2.298,-38.339],
  [19.417,-38.389],
  [19.413,-38.796],
  [19.578,-38.844],
  [19.558,-39.545],
  [22.488,-39.599],
  [22.437,-38.885],
  [22.688,-38.87],
  [22.649,-38.403],
  [24.992,-38.393],
  [24.98,-38.817],
  [25.412,-38.747],
  [25.508,-38.387],
  [26.999,-38.298],
  [27.059,-39.713],
  [31.147,-39.809],
  [31.177,-38.152],
  [34.838,-38.215],
  [34.654,-27.732],
  [31.248,-27.793],
  [31.274,-27.423],
  [29.986,-27.458],
  [30.036,-26.256],
  [28.754,-26.245],
  [28.694,-27.507],
  [27.814,-27.528],
  [27.755,-27.016],
  [26.99,-26.966],
  [26.857,-27.571],
  [25.362,-27.426],
  [25.336,-27.132],
  [24.881,-27.106],
  [24.858,-27.536],
  [22.649,-27.436],
  [22.605,-26.993],
  [22.158,-27.008],
  [22.176,-25.839],
  [17.045,-25.897],
  [16.987,-27.559],
  [1.922,-27.626],
  [1.867,-25.544],
  [4.332,-25.567],
  [4.328,-24.12],
  [1.895,-24.115],
  [1.922,-21.65],
  [-3.099,-21.635],
  [-3.039,-23.148],
  [-6.479,-23.083],
  [-6.555,-20.139],
  [-16.221,-20.269],
  [-16.181,-25.231],
  [-16.877,-25.272],
  [-16.893,-25.955],
  [-16.606,-26.012],
  [-16.549,-30.047],
  [-16.963,-30.051],
  [-16.937,-30.581],
  [-16.543,-30.6],
];

const foreBuilding = box(-17.01, -41, base, -10.16, -24.59, z(27.22));
const foyer = box(-10.36, -40.71, base, -4.54, -24.39, z(28.44));
const projectionRoom = box(-5.09, -38.8, base, .79, -26.96, z(28.05));
const hall = box(-1.26, -39.18, base, 19.66, -25.83, z(26.76));
const stageTower = box(19.45, -38.93, base, 28.53, -25.8, z(29.56));
const sceneWorkroom = box(28.30, -38.85, base, 32.15, -26.23, z(26.49));
const rearAnnex = box(31.73, -38.25, base, 34.87, -27.69, z(20.68));
const house = box(-16.29, -27.03, base, 4.35, -20.1, z(23.99));
const lowAnnexes = [
  box(-1.46, -40.38, base, 2.45, -37.82, z(20.44)),
  box(19.54, -39.62, base, 22.75, -38.29, z(20.57)),
  box(26.99, -39.85, base, 31.2, -38.13, z(20.43)),
];
const risalit = box(-16.99, -36.24, base, -13.6, -29.48, z(28.09));
const front = [-39.85, -36.06, -29.72, -25.72].map((y) => union([
  box(-17.39, y - .5, base, -15.36, y + .5, z(26.74)),
  loft(rect(-17.31, y - .49, -15.78, y + .49),
    rect(-17.09, y - .76, -15.9, y + .76), z(26.55), z(27.6)),
  loft(rect(-17.09, y - .76, -15.9, y + .76),
    rect(-16.77, y - .35, -16.2, y + .35), z(27.6), z(28.88)),
]));
const rooflights = [[6.49,-33.1,2.0,1.77,27.18], [11.22,-32.84,2.38,1.84,27.14],
  [15.52,-32.89,2.97,1.95,27.06]].map(([x,y,a,b,roof]) =>
  loft(rect(x-a/2,y-b/2,x+a/2,y+b/2),rect(x-a*.44,y-b*.44,x+a*.44,y+b*.44),
    z(roof-.56),z(roof+.30)));
const vent = box(22.04, -35.17, z(29.33), 26.08, -30.62, z(30.90));

const cuts = [
  niche([-16.81,-32.91], -90, 4.47, 0.53, 5.52, 0.62),
  niche([-16.48,-38.12], -90, 1.47, 1.06, 3.92),
  niche([-16.57,-27.61], -90, 1.47, 1.06, 3.92),
  niche([-16.49,-38.12], -90, 1.39, 5.31, 8.53),
  niche([-16.57,-27.61], -90, 1.39, 5.31, 8.53),
  niche([-16.21,-22.67], -90, 1.74, 3.83, 6.29),
  niche([-16.21,-22.67], -90, 1.74, 1.0, 3.38),
  niche([11.14,-38.36], 0, 1.12, 0.69, 3.12, 0.43),
];
for (const y of [-34.47,-32.92,-31.37]) {
  const opening = circle([0,z(24.18)], .57, 14);
  cuts.push(hull([...ring3(opening, .5),
    ...ring3(opening.map(([u,v]) => [u,v-.89]), -.34)])
    .rotate([90,0,-90]).translate([-16.99,y,0]));
}
const exterior = union([
  union([prism(footprint,base,1.04), foreBuilding, foyer, projectionRoom, hall, stageTower,
    sceneWorkroom, rearAnnex, house, ...lowAnnexes])
    .intersect(prism(footprint,base,z(30.0))),
  risalit, ...front, ...rooflights, vent,
]);
const church = exterior.subtract(union(cuts)).simplify(0.0015);

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('De kerk moet één gesloten volume zonder tunnels zijn');
}

await writeLandmark({ slug, base, nodes: [["building:kerk", church]], catalog: {
  name: "Menorah Apeldoorn", origin, xAxis: [-0.625,0.781], groundHeight, groundOffsetMetres: 0,
  replacesBuildings: ["NL.IMBAG.Pand.0200100000301664"],
  description: "Voormalig Minerva-theater, nu kerk Menorah, met expressionistische entree, toortspilasters en afzonderlijke platte daken van foyer, filmzaal en toneeltoren.",
  realWorld: {"rijksmonument":514544},
  sources: [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/514544",
    "https://www.menorahapeldoorn.nl/paginas/overons.html",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0200100000301664",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
  ],
} });
