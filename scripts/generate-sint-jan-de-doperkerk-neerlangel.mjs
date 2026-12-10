import { box, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-jan-de-doperkerk-neerlangel";
const origin = [172801.28175, 424382.91375];
const groundHeight = 7.707;
const base = -0.3;
const z = (nap) => nap - groundHeight;

function roofed(outline, planes) {
  return planes.reduce((solid, [a, b, d]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(d) / length);
  }, prism(outline, base, z(26)));
}

const mainRoof = [
  [0.0192, 1.2402, 13.1667], [-0.0267, -1.2419, 25.6783],
  [-0.9013, -0.7754, 39.5427], [-1.1905, 0.2483, 40.0128], [-1.32, 0, 43.76],
];
const nave = roofed([
  [3.61, 0.89], [14.53, 0.69], [14.57, 2.48], [18.75, 2.4],
  [18.94, 7.61], [14.449, 7.839], [14.523, 9.562], [3.322, 9.989],
], mainRoof);
const choir = roofed([
  [14.4, 2.48], [19.319, 1.849], [19.829, 2.03], [21.1, 3.29], [21.329, 3.79],
  [21.37, 5.55], [21.179, 6.05], [19.939, 7.37], [19.449, 7.589], [14.4, 7.84],
], mainRoof);
const porch = roofed([
  [7.78, 0.02], [10.549, 0], [10.55, 1.43], [7.79, 1.48],
], [[1.14, 0, 3.35], [-1.14, 0, 24.22]]);

const towerPlan = [[0, 3.089], [4.23, 2.96], [4.41, 8.23], [0.183, 8.386]];
const towerCrown = [[0.06, 3.155], [4.16, 3.03], [4.35, 8.16], [0.245, 8.31]];
const towerTop = 22.94;
const spireTop = 28.5;
const tower = union([
  prism(towerPlan, base, z(22.84)),
  hull([...ring3(towerPlan, z(22.82)), ...ring3(towerCrown, z(towerTop + 0.03))]),
  hull([...ring3(towerCrown, z(towerTop)), [2.16, 5.59, z(spireTop)]]),
]);

function buttress(x, y, angle, height) {
  return hull([
    ...ring3(rect(-0.49, -0.49, 0.49, 0.31), base),
    ...ring3(rect(-0.48, -0.55, 0.48, 0.3), z(height - 0.8)),
    ...ring3(rect(-0.4, -0.03, 0.4, 0.21), z(height)),
  ]).rotate([0, 0, angle]).translate([x, y, 0]);
}

function niche(x, y, angle, width, lo, hi, depth) {
  const half = width / 2;
  const contour = [[-half, z(lo)], [half, z(lo)], [half, z(hi) - 1.25 * half],
    [0, z(hi)], [-half, z(hi) - 1.25 * half]];
  return prism(contour, -depth, 0.52).rotate([90, 0, angle]).translate([x, y, 0]);
}

const piers = [
  buttress(4.05, 0.97, 0, 13.2), buttress(7.5, 0.91, 0, 13.1),
  buttress(10.85, 0.86, 0, 13.1), buttress(14.1, 0.76, 0, 13.0),
  buttress(16.14, 2.45, 0, 14.15), buttress(17.76, 2.41, 0, 14.1),
  buttress(4.05, 9.94, 180, 13.05), buttress(7.52, 9.8, 180, 13.0),
  buttress(10.9, 9.68, 180, 13.0), buttress(14.15, 9.55, 180, 13.0),
];
const cuts = [
  niche(9.13, 0.01, 0, 1.45, 8.14, 11.57, 0.44),
  niche(5.89, 0.85, 0, 1.14, 9.95, 13.32, 0.42),
  niche(12.32, 0.73, 0, 1.14, 9.95, 13.32, 0.42),
  niche(5.85, 9.88, 180, 1.14, 9.95, 13.32, 0.42),
  niche(9.11, 9.76, 180, 1.14, 9.95, 13.32, 0.42),
  niche(12.32, 9.65, 180, 1.14, 9.95, 13.32, 0.42),
  niche(19.45, 2.02, 33, 1.12, 10.83, 14.75, 0.44),
  niche(21.33, 4.65, 90, 1.16, 10.83, 14.75, 0.44),
  niche(20.58, 6.68, 138, 1.12, 10.83, 14.75, 0.44),
  niche(0.06, 5.57, -90, 0.94, 10.65, 12.02, 0.27),
];
for (const [x, y, angle] of [[0.093, 5.72, -90], [4.314, 5.57, 90],
  [2.13, 3.02, 0], [2.27, 8.3, 180]]) {
  const radians = angle * Math.PI / 180;
  for (const offset of [-0.85, 0.85]) {
    const dx = offset * Math.cos(radians);
    const dy = offset * Math.sin(radians);
    cuts.push(niche(x + dx, y + dy, angle, 0.93, 19.55, 21.45, 0.41));
    if (angle !== 90) cuts.push(niche(x + dx, y + dy, angle, 0.93, 16.25, 17.45, 0.25));
  }
}

const church = union([nave, choir, porch, tower, ...piers])
  .subtract(union(cuts)).simplify(0.001);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error("De kerk moet één gesloten volume zonder tunnels zijn");
}

await writeLandmark({
  slug, base, nodes: [["building:kerk", church]],
  catalog: {
    name: "Sint-Jan de Doperkerk Neerlangel",
    origin, xAxis: [1, 0], groundHeight, groundOffsetMetres: 0,
    groundSamplePoints: [[-0.8, 5.3], [6.8, -0.8], [11.1, 10.4], [22.1, 4.6]],
    replacesBuildings: ["NL.IMBAG.Pand.0828100001484072"],
    description: "Neogotisch schip met driezijdig koor, zuidportaal en romaanse westtoren met een steile vierkante spits. De assen volgen RD.",
    realWorld: { groundNapM: groundHeight, naveRidgeNapM: 19.4, towerEavesNapM: towerTop,
      spireTopNapMEstimated: spireTop, highestDsmSampleNapM: 28.32, rijksmonument: 32399 },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/32399",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0828100001484072",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://commons.wikimedia.org/wiki/File:Neerlangel,_de_kerk_van_Sint-Jan_de_Doper_foto7_2016-04-20_11.35.jpg",
    ],
  },
});
