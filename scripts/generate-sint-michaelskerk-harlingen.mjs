import {
  circle, hull, prism, rect, ring3, spire, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "sint-michaelskerk-harlingen";
const origin = [157057.400125, 576190.2555];
const axis = [0.166, 0.986];
const groundHeight = 1.501;
const base = -0.3;
const crossing = 49.62;
const towerCentre = [14.93, -9.04];

const footprint = [
  [57.64, 3.47], [47.85, 3.22], [45.83, 1.25], [24.41, 1.35], [24.42, 3.16],
  [18.92, 3.19], [18.89, 1.46], [18.62, 1.48], [18.56, 0.94], [18.25, 1.02],
  [18.2, 0.33], [17.56, 1.13], [17.82, 1.65], [17.22, 1.93], [16.95, 1.22],
  [15.08, 1.22], [14.85, 1.81], [14.15, 1.37], [14.5, 0.79],
  [12.92, -0.51], [12.3, -0.11], [11.98, -0.84], [12.48, -1.08],
  [12.35, -3.26], [11.8, -3.62], [12.4, -4.31], [12.68, -3.92], [14.37, -5.57],
  [12.3, -5.6], [12.29, -4.82], [11.23, -4.83], [11.24, -5.49], [10.8, -5.5],
  [10.82, -6.24], [11.33, -6.23], [11.43, -12.1], [10.83, -12.1],
  [10.84, -12.78], [11.43, -12.77], [11.44, -13.5], [12.4, -13.49], [12.39, -12.84],
  [15.52, -12.79], [15.51, -14.2], [16.42, -15.11], [17.91, -15.09], [18.51, -14.38],
  [18.65, -18.32], [17.86, -18.27], [17.93, -19.08], [14.39, -19.17], [14.03, -17.55],
  [11.51, -16.6], [8.88, -17.48], [8.29, -19.84], [7.03, -19.84], [4.86, -28.85],
  [35.79, -28.75], [35.55, -23.2], [29.33, -23.1], [29.3, -19.47],
  [45.77, -19.49], [45.91, -19.15], [47.84, -21.15], [51.7, -21.03],
  [54.39, -18.29], [57.72, -18.28], [57.74, -21.74], [64.12, -21.42],
  [64.03, -14.1], [62.97, -14.09], [59.14, -14.29], [59.09, -13.72],
  [61.06, -13.29], [62.53, -11.5], [63.14, -10.52], [63.05, -7.17],
  [61.42, -4.89], [59.02, -4.06], [59.07, -3.6], [61.19, -3.51],
  [64.31, -3.52], [64.35, 3.43],
];

function loft(lower, upper, low, high) {
  return hull([...ring3(lower, low), ...ring3(upper, high)]);
}

function mass(plan, eaves, crown, ridge) {
  return union([
    prism(plan, base, eaves + 0.02),
    loft(plan, crown, eaves, ridge),
  ]);
}

const nave = mass(rect(16.7, -14.18, 49.82, -3.57), 18.06,
  [[16.7, -8.91], [49.82, -8.91]], 25.24);
const choir = mass([
  [49.62, -14.35], [57.64, -14.18], [61.03, -13.27], [63.13, -10.52],
  [63.05, -7.17], [61.42, -4.89], [58.85, -3.62], [49.62, -3.49],
], 17.5, [[49.62, -8.91], [58.65, -8.91]], 25.19);
const transept = mass([
  [45.15, -18.72], [47.8, -21.12], [51.68, -21.05], [54.51, -18.18],
  [54.49, 0.75], [51.9, 3.29], [47.81, 3.22], [45.15, 0.87],
], 17.38, [[crossing, -18.1], [crossing, 0.95]], 25.22);
const westAisle = mass(rect(17.25, -4.27, 45.81, 3.24), 10,
  [[17.1, -3.59], [45.81, -3.59]], 13.72);
const eastAisle = mass(rect(14.55, -19.6, 45.95, -13.77), 10.02,
  [[14.8, -13.79], [45.95, -13.79]], 13.63);
const westChapel = mass(rect(56.9, -3.7, 64.35, 3.49), 5.47, [[60.9, -0.12]], 9.78);
const eastChapel = mass(rect(57.5, -21.65, 64.11, -14.02), 5.55, [[60.84, -17.76]], 9.82);
const parish = mass(rect(4.86, -29.0, 25.1, -18.88), 9.6,
  [[6.0, -24.21], [24.6, -24.21]], 17.35);
const eastAnnex = mass(rect(24.67, -28.91, 35.8, -21.16), 5.95,
  [[26.3, -25.14], [34.4, -25.14]], 9.53);
const mask = prism(footprint, base, 28);

const towerFoot = rect(11.29, -12.81, 18.7, -5.22);
const towerCornice = rect(11.12, -12.98, 18.87, -5.05);
const towerTop = circle(towerCentre, 4.01, 8, Math.PI / 8);
const roofKnee = circle(towerCentre, 2.16, 8, Math.PI / 8);
const tower = union([
  prism(towerFoot, base, 32.87),
  loft(towerFoot, towerCornice, 32.84, 33.53),
  loft(towerCornice, towerTop, 33.53, 35.31),
  loft(towerTop, roofKnee, 35.3, 43.02),
  spire(towerCentre, 2.16, 43.0, 56.67),
]);

const stair = [15.43, -2.13];
const stairOutline = circle(stair, 2.79, 8, Math.PI / 8);
const stairTower = union([
  prism(stairOutline, base, 10.72), spire(stair, 2.79, 10.7, 15.58),
]);

function opening([x, y], direction, width, lo, hi, depth) {
  const half = width / 2;
  const section = [[-half, lo], [half, lo], [half, hi - 1.23 * half],
    [0, hi], [-half, hi - 1.23 * half]];
  return prism(section, -depth, 0.56)
    .rotate([90, 0, direction]).translate([x, y, 0]);
}

const relief = [
  opening([11.36, -9.05], -90, 2.76, 0.61, 6.43, 0.6),
  opening([11.36, -9.05], -90, 1.8, 8.53, 14.5, 0.44),
  opening([49.85, -21.07], 0, 2.38, 6.75, 15.49, 0.53),
  opening([49.85, 3.25], 180, 2.38, 6.75, 15.49, 0.53),
  opening([63.12, -8.94], 90, 1.93, 9.41, 16.01, 0.53),
  opening([61.6, -12.7], 47, 1.42, 9.36, 15.96, 0.5),
  opening([61.55, -4.95], 140, 1.42, 9.36, 15.96, 0.5),
];
for (const x of [22.65, 27.93, 33.21, 38.5, 43.62]) {
  relief.push(opening([x, -3.57], 180, 1.36, 15.0, 17.36, 0.46));
  relief.push(opening([x, -14.18], 0, 1.36, 15.0, 17.36, 0.46));
  relief.push(opening([x, x < 24.41 ? 3.18 : 1.39], 180, 1.42, 4.11, 9.0, 0.48));
  if (x > 35.8) relief.push(opening([x, -19.48], 0, 1.42, 4.11, 9.18, 0.48));
}
for (const [x, y, direction] of [[11.3, -9.02, -90], [18.7, -9.02, 90],
  [14.95, -12.81, 0], [14.95, -5.22, 180]]) {
  const angle = direction * Math.PI / 180;
  for (const offset of [-1.17, 1.17]) {
    const at = [x + offset * Math.cos(angle), y + offset * Math.sin(angle)];
    relief.push(opening(at, direction, 1.57, 25.25, 31.52, 0.56));
  }
}

function buttress(x, y, direction, height) {
  return loft(rect(-0.49, -0.78, 0.49, 0.37), rect(-0.42, -0.09, 0.42, 0.37), base, height)
    .rotate([0, 0, direction]).translate([x, y, 0]);
}
const piers = [21.0, 25.6, 30.9, 36.2, 41.48].map((x) => buttress(x, 1.35, 180, 9.4));
const body = union([
  prism(footprint, base, 2.12), nave, choir, transept, westAisle, eastAisle,
  westChapel, eastChapel, parish, eastAnnex,
]).intersect(mask);

const church = union([body, tower, stairTower, ...piers]).subtract(union(relief)).simplify(0.0015);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error("De kerk moet één gesloten volume zonder tunnels zijn");
}

await writeLandmark({
  slug, base, nodes: [["building:kerk", church]],
  catalog: {
    name: "Sint-Michaëlskerk Harlingen", origin, xAxis: axis, groundHeight, groundOffsetMetres: 0,
    groundSamplePoints: [[10, -9], [46.0, 4.35], [65.52, -9.34], [4.4, -26.6]],
    replacesBuildings: ["NL.IMBAG.Pand.0072100000288896"],
    description: "Neogotische kruisbasiliek aan de Zuiderhaven met ingesnoerde naaldspits, driezijdige transeptarmen, kapellen en aangrenzende bouwdelen.",
    realWorld: { groundNapM: groundHeight, naveRidgeNapM: 26.74, towerTopNapM: 58.17, rijksmonument: 20786 },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/20786",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0072100000288896",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    ],
  },
});
