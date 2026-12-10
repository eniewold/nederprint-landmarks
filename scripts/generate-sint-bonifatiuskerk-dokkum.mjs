import {
  box, circle, gableRoof, hull, prism, rect, ring3, spire, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "sint-bonifatiuskerk-dokkum";
const origin = [195658.863625, 593451.1895];
const axis = [0.9962, -0.0871];
const base = -0.3;
const groundHeight = 5.558;
const towerCentre = [31.82, 5.38];
const stairCentre = [3.39, 6.44];
const crossing = 21.67;

const footprint = [
  [4.63, 4.82], [4.55, 3.88], [4.08, 3.91], [4.02, 3.13], [4.46, 3.09],
  [4.44, 2.64], [5.2, 2.57], [5.26, 3.03], [9.17, 2.68], [9.13, 2.23],
  [9.79, 2.16], [9.82, 2.63], [13.59, 2.3], [13.55, 1.84], [14.21, 1.78],
  [14.25, 2.24], [17.94, 1.92], [17.9, 1.41], [17.99, 1.3], [18.82, 1.22],
  [18.84, 1.32], [21.12, 1.1], [21.63, 0.95], [21.67, 1.38], [22.76, 1.27],
  [22.72, 0.84], [23.24, 0.79], [23.25, 0.89], [25.54, 0.68], [26.36, 0.5],
  [26.51, 1.16], [29.18, 0.94], [29.15, 0.54], [30.33, 0.32], [30.37, 0.43],
  [33.17, 0.2], [33.17, 0.08], [34.37, 0.09], [34.46, 1.2], [34.38, 1.45],
  [35.3, 1.66], [35.76, 2.49], [35.45, 3.38], [34.57, 3.74], [34.72, 4.23],
  [36.42, 4.64], [36.69, 4.37], [37.19, 4.69], [37.01, 5.02], [38.05, 6.38],
  [38.4, 6.22], [38.63, 6.83], [38.29, 6.96], [38.44, 8.69], [38.82, 8.77],
  [38.66, 9.43], [38.29, 9.35], [37.43, 10.81], [37.68, 11.09], [37.18, 11.53],
  [36.94, 11.24], [35.35, 11.9], [34.08, 22.96], [23.36, 21.57], [23.53, 20.47],
  [17.83, 19.63], [18.14, 17.29], [6.26, 18.29], [6.22, 18.38], [5.72, 18.43],
  [5.44, 15.02], [1.21, 15.31], [1.19, 15.59], [0.64, 15.59], [0, 7.04],
  [1, 6.84], [2.99, 6.81], [2.87, 5.74], [3.56, 4.93],
].map(([x, y]) => [x * axis[0] + y * axis[1], -x * axis[1] + y * axis[0]]);

function roofed(outline, eave, ridge, highest) {
  return union([
    prism(outline, base, eave + 0.02),
    hull([...ring3(outline, eave), ...ring3(ridge, highest)]),
  ]);
}
function band(lower, upper, low, high) {
  return hull([...ring3(lower, low), ...ring3(upper, high)]);
}

const nave = roofed(rect(-0.92, 6.89, 33.65, 15.78), 10.76,
  [[-0.92, 11.36], [33.65, 11.36]], 16.73);
const transept = roofed(
  [[17.55, 4.22], [19.25, 3.14], [24.1, 3.14], [25.75, 4.24], [25.75, 17.96],
    [23.98, 20.57], [19.32, 20.57], [17.55, 17.96]],
  10.72, [[crossing, 4.62], [crossing, 19.21]], 16.73,
);
const choir = roofed(
  [[29.0, 6.86], [34.92, 6.86], [37.1, 8.41], [37.72, 10.12],
    [37.72, 12.62], [36.4, 14.28], [34.42, 15.19], [29.0, 15.25]],
  10.65, [[28.98, 11.36], [33.83, 11.36]], 16.7,
);
const southAisle = roofed(rect(3.64, 2.99, 29.5, 7.04), 6.10,
  [[3.69, 7.04], [29.35, 7.04]], 8.11);
const northAisle = roofed(rect(4.32, 15.2, 18.01, 19.24), 6.05,
  [[4.39, 15.21], [17.94, 15.21]], 8.04);
const sacristy = roofed(rect(23.86, 13.95, 34.75, 25.97), 4.98,
  [[26.52, 16.2], [29.57, 24.9]], 8.18);
const mask = prism(footprint, base, 20.1);

const towerFoot = rect(29.04, 2.98, 34.46, 7.86);
const wider = rect(28.89, 2.83, 34.61, 8.01);
const crown = circle(towerCentre, 2.67, 8, Math.PI / 8);
const neck = circle(towerCentre, 1.32, 8, Math.PI / 8);
const mainTower = union([
  prism(towerFoot, base, 24.90),
  band(towerFoot, wider, 24.87, 25.37),
  band(wider, crown, 25.37, 27.01),
  band(crown, neck, 26.98, 32.87),
  spire(towerCentre, 1.32, 32.84, 46.52),
]);
const stairPlan = circle(stairCentre, 1.42, 8, Math.PI / 8);
const stairTower = union([
  prism(stairPlan, base, 16.03),
  spire(stairCentre, 1.42, 16.01, 22.00),
]);

function opening([x, y], direction, width, lo, hi, depth) {
  const half = width / 2;
  const section = [[-half, lo], [half, lo], [half, hi - 1.22 * half],
    [0, hi], [-half, hi - 1.22 * half]];
  return prism(section, -depth, 0.49)
    .rotate([90, 0, direction]).translate([x, y, 0]);
}

const relief = [
  opening([-0.53, 11.39], -90, 2.36, 0.64, 4.84, 0.47),
  opening([-0.53, 11.39], -90, 2.35, 6.0, 12.43, 0.47),
  opening([37.7, 11.35], 90, 1.34, 3.86, 9.67, 0.47),
  opening([crossing, 3.12], 0, 2.22, 4.43, 10.05, 0.45),
  opening([crossing, 20.55], 180, 2.22, 4.43, 10.05, 0.45),
  opening([31.77, 2.98], 0, 2.0, 0.68, 4.82, 0.4),
];
for (const x of [6.4, 10.81, 15.23]) {
  relief.push(opening([x, 3.04], 0, 1.42, 2.28, 5.64, 0.54));
  relief.push(opening([x, 19.12], 180, 1.42, 2.28, 5.64, 0.6));
  relief.push(opening([x, 6.89], 0, 1.26, 8.62, 10.41, 0.3));
  relief.push(opening([x, 15.78], 180, 1.26, 8.62, 10.41, 0.3));
}
for (const [x, y, direction] of [[31.75, 2.98, 0], [34.46, 5.37, 90],
  [31.75, 7.86, 180], [29.04, 5.37, -90]]) {
  const radians = direction * Math.PI / 180;
  for (const offset of [-0.95, 0.95]) {
    const at = [x + offset * Math.cos(radians), y + offset * Math.sin(radians)];
    relief.push(opening(at, direction, 1.34, 19.79, 24.35, 0.4));
  }
}

function dormer(x, y, bottom, direction) {
  const mass = union([box(-0.57, -0.62, bottom, 0.57, 0.62, bottom + 1.22),
    gableRoof(1.24, 1.14, bottom + 0.72, bottom + 1.84).rotate([0, 0, 90])]);
  return mass.rotate([0, 0, direction]).translate([x, y, 0]);
}
const dormers = [5.85, 10.29, 14.76].flatMap((x) =>
  [dormer(x, 8.97, 12.3, 0), dormer(x, 13.66, 12.3, 180)],
);
const body = union([
  prism(footprint, base, 1.45), nave, transept, choir, northAisle, southAisle, sacristy,
]).intersect(mask);
const church = union([body, mainTower, stairTower, ...dormers])
  .subtract(union(relief)).simplify(0.0015);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error("De kerk moet één gesloten volume zonder tunnels zijn");
}

await writeLandmark({
  slug, base, nodes: [["building:kerk", church]],
  catalog: {
    name: "Sint-Bonifatiuskerk Dokkum", origin, xAxis: axis, groundHeight, groundOffsetMetres: 0,
    groundSamplePoints: [[-0.8, 12.7], [9.2, 2.3], [24.4, 2.6], [40.0, 11.22]],
    replacesBuildings: ["NL.IMBAG.Pand.0058100000213614"],
    description: "Driebeukige neogotische kruisbasiliek van Cuypers, met zuidelijke klokkentoren, westelijk traptorentje en vijfzijdig koor.",
    realWorld: { groundNapM: groundHeight, bellTowerPublishedHeightM: 47,
      bellTowerModelHeightM: 46.52, stairTowerHeightM: 22, naveRidgeNapM: 22.29,
      highestDsmSampleNapM: 51.64, rijksmonument: 13139 },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/13139",
      "https://behoudbonifatiuserfgoed.nl/Bonifatiuserfgoed.html",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0058100000213614",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    ],
  },
});
