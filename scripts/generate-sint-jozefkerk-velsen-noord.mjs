// Sint Jozefkerk, Velsen-Noord. Lokale assen uit de schipnok en de BAG.
// De daken volgen AHN 0,5 m en dakvlakken uit 3D BAG (CC BY 4.0).
import { box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-jozefkerk-velsen-noord";
const origin = [104476.43, 498138.85];
const angle = 10.1243 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.08;
const base = -0.38;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, base, 43));
}

function loft(foot, low, top, high) {
  return hull([...ring3(foot, low), ...ring3(top, high)]);
}

function gableAlongX(y, ridge, slope) {
  return [[0, slope, ridge - slope * y], [0, -slope, ridge + slope * y]];
}

function gableAlongY(x, ridge, slope) {
  return [[slope, 0, ridge - slope * x], [-slope, 0, ridge + slope * x]];
}

// Het middenschip blijft hoger dan de nokken van de dwarsarmen.
const naveRidge = 20.32;
const naveY = -3.32;
const nave = roofed(rect(-23.19, -9.19, 23.12, 2.66), gableAlongX(naveY, naveRidge, 0.567));
const northAisle = roofed(rect(-19.22, 2.46, 6.65, 5.06), [[-0.003, -0.791, 13.645]]);
const southAisle = roofed(rect(-18.53, -11.31, 6.66, -8.97), [[0.003, 0.799, 18.925]]);
const northTransept = roofed(rect(5.96, 2.52, 20.17, 7.72), gableAlongY(13.32, 16.30, 0.578));
const southTransept = roofed(rect(6.39, -13.73, 20.10, -9.07), gableAlongY(13.24, 16.29, 0.572));
const choirBayNorth = roofed(rect(20.0, 2.49, 23.12, 2.73), [[0, -0.567, 18.438]]);
const choirBaySouth = roofed(rect(20.0, -9.06, 23.12, -8.82), [[0, 0.567, 22.202]]);

const confessionalBoxes = [
  [-12.49, 4.89, -9.56, 6.30], [-2.38, 4.95, 0.35, 6.28],
  [-12.49, -12.60, -9.68, -11.14], [-2.44, -12.65, 0.35, -11.16],
].map(foot => prism(rect(...foot), base, z(5.52)));
const boilerRoom = roofed(rect(1.43, 4.97, 6.19, 13.41), [[0.001, -0.006, 5.462]]);
const sacristy = roofed([[5.98, 7.52], [20.11, 7.52], [19.75, 13.49], [6.91, 13.56], [6.92, 13.31], [5.98, 13.31]], [
  [0, 1.248, -3.193], [0, -1.286, 23.697], [1.016, 0, -0.776], [-1.015, 0, 26.199],
]);

// De koorabsis en de twee zijkapellen hebben een veelhoekige kap boven ronde muren.
function apse([x, y], depths, eaves, crown, sides) {
  const [radiusX, radiusY] = depths;
  const arc = Array.from({ length: sides + 1 }, (_, i) => {
    const direction = -Math.PI / 2 + i * Math.PI / sides;
    return [x + radiusX * Math.cos(direction), y + radiusY * Math.sin(direction)];
  });
  const plan = [[x - 0.09, y - radiusY], ...arc, [x - 0.09, y + radiusY]];
  return union([
    prism(plan, base, z(eaves) + 0.02),
    hull([...ring3(plan, z(eaves)), [x - 0.09, y, z(crown)]]),
  ]);
}
const choirApse = apse([23.09, -3.21], [3.59, 3.88], 11.46, 15.05, 10);
const chapels = [
  apse([20.09, 4.67], [1.47, 1.62], 6.62, 8.39, 8),
  apse([20.03, -11.12], [1.53, 1.76], 6.61, 8.44, 8),
];
const shrine = roofed(rect(26.44, -4.46, 26.94, -2.13), [...gableAlongX(-3.29, 6.31, 1.38), [-0.60, 0, 22.29]]);

// Het driekwartronde doopkapelletje en het vooruitgeschoven westportaal.
const baptisteryCentre = [-21.01, 3.55];
const baptisteryPlan = circle(baptisteryCentre, 2.61, 18).map(([x, y]) => [x, Math.min(6.18, y)]);
const baptistery = union([
  prism(baptisteryPlan, base, z(6.42)),
  hull([...ring3(baptisteryPlan, z(6.37)), [-20.95, 3.50, z(10.96)]]),
  roofed(rect(-21.0, 2.51, -18.55, 4.10), [[1.12, 0, 34.58], [0, -0.90, 14.15]]),
]);
const westPortal = roofed(rect(-26.88, -7.23, -23.05, 1.12), gableAlongX(-3.16, 9.64, 0.975));
const entranceSteps = [
  box(-27.52, -5.05, base, -26.85, -1.38, z(2.28)),
  box(-27.23, -4.96, base, -26.78, -1.48, z(2.50)),
];

// Het torenlichaam, een afgeschuinde dakrand en het koperen tentdak.
const towerFoot = rect(-23.62, -13.20, -18.38, -7.99);
const towerTop = [-21.06, -10.84, z(32.60)];
const towerCornice = rect(-23.88, -13.45, -18.18, -7.77);
const tower = union([
  prism(towerFoot, base, z(29.72)),
  loft(towerFoot, z(29.47), towerCornice, z(29.83)),
  hull([...ring3(towerCornice, z(29.83)), towerTop]),
]);

function surround(foot, crown, low, high, width) {
  const skirt = rect(foot[0][0] - width, foot[0][1] - width, foot[2][0] + width, foot[2][1] + width);
  return union([loft(foot, z(low), skirt, z(crown)), loft(skirt, z(crown), foot, z(high))]);
}

const towerBands = [
  surround(towerFoot, 25.56, 25.29, 26.00, 0.16),
  surround(towerFoot, 29.16, 28.90, 29.35, 0.14),
];

function faceProfile([x, y], [nx, ny], profile, d) {
  return profile.map(([w, h]) => [x + d * nx - w * ny, y + d * ny + w * nx, z(h)]);
}

function niche(point, normal, width, sill, head, rise, depth = 0.29) {
  const half = width / 2;
  const profile = [[-half, sill], [half, sill]];
  for (let i = 0; i <= 10; i++) {
    const t = Math.PI * i / 10;
    profile.push([half * Math.cos(t), head - rise + rise * Math.sin(t)]);
  }
  const inProfile = profile.map(([w, h], i) => [w, i >= 2 ? h - 1.51 * depth : h]);
  const outProfile = profile.map(([w, h], i) => [w, i >= 2 ? h + 0.24 : h]);
  return hull([...faceProfile(point, normal, inProfile, -depth), ...faceProfile(point, normal, profile, 0),
    ...faceProfile(point, normal, outProfile, 0.15)]);
}

function roundNiche(point, normal, radius, height, depth = 0.29) {
  const profile = circle([0, height], radius, 20);
  return hull([
    ...faceProfile(point, normal, profile.map(([w, h]) => [w, h - 1.51 * depth]), -depth),
    ...faceProfile(point, normal, profile, 0),
    ...faceProfile(point, normal, profile.map(([w, h]) => [w, h + 0.24]), 0.15),
  ]);
}

function pier(point, normal, width, height, reach) {
  return hull([
    ...faceProfile(point, normal, [[-width / 2, base + groundNap], [width / 2, base + groundNap], [width / 2, height], [-width / 2, height]], -0.12),
    ...faceProfile(point, normal, [[-width / 2, base + groundNap], [width / 2, base + groundNap], [width / 2, height - 0.65], [-width / 2, height - 0.65]], reach),
  ]);
}

const facadeSupports = [];
const wallNiches = [
  niche([-26.88, -3.18], [-1, 0], 2.65, 2.40, 6.17, 1.33, 0.52),
  niche([-24.87, 1.12], [0, 1], 0.96, 2.32, 4.48, 0.48),
  niche([-24.90, -7.23], [0, -1], 0.96, 2.32, 4.47, 0.48),
  roundNiche([-23.19, -3.25], [-1, 0], 1.63, 12.54, 0.37),
  roundNiche([-23.19, -3.25], [-1, 0], 0.52, 17.76),
  roundNiche([-23.19, -3.61], [-1, 0], 0.44, 17.16),
  roundNiche([-23.19, -2.87], [-1, 0], 0.44, 17.16),
  niche([23.12, -3.20], [1, 0], 0.98, 15.44, 17.46, 0.47, 0.22),
  niche([26.94, -3.30], [1, 0], 1.09, 2.77, 5.07, 0.49, 0.35),
];

for (const sign of [-1, 1]) {
  const n = [0, sign];
  const mainY = sign > 0 ? 2.66 : -9.19;
  const aisleY = sign > 0 ? 5.06 : -11.31;
  for (const x of [-16.95, -13.85, -8.83, -3.83, 1.86]) {
    facadeSupports.push(pier([x, mainY], n, 0.96, 16.23, 0.31));
    facadeSupports.push(pier([x, aisleY], n, 0.91, 9.20, 0.24));
  }
  for (const x of [-15.68, -10.93, -5.45, -0.76, 3.93]) {
    for (const offset of [-0.77, 0.77]) {
      wallNiches.push(niche([x + offset, mainY], n, 0.99, 12.16, 15.97, 0.47));
    }
    wallNiches.push(niche([x, aisleY], n, 1.21, 5.77, 8.63, 0.61));
  }
  if (sign > 0) wallNiches.push(niche([-20.35, mainY], n, 1.03, 12.48, 16.05, 0.47));
  const y = sign > 0 ? 7.72 : -13.73;
  for (const x of [10.80, 13.33, 15.83]) {
    wallNiches.push(niche([x, y], n, 1.37, 10.13, 13.19, 0.63));
  }
  wallNiches.push(
    roundNiche([13.28, y], n, 0.61, 14.61),
    niche([20.10, sign > 0 ? 4.67 : -11.12], [1, 0], 1.30, 9.15, 11.93, 0.65),
  );
  for (const [x, y] of [[6.94, 13.52], [12.10, 13.53], [17.36, 13.50]]) {
    if (sign > 0) wallNiches.push(niche([x, y], n, 1.05, 3.34, 5.34, 0.48));
  }
}
wallNiches.push(niche([1.43, 11.65], [-1, 0], 1.14, 2.35, 4.64, 0.49));
for (const theta of [-1.14, -0.59, 0.0, 0.59, 1.14]) {
  const nx = Math.cos(theta), ny = Math.sin(theta);
  wallNiches.push(niche([23.09 + 3.55 * nx, -3.21 + 3.83 * ny], [nx, ny], 1.0, 6.09, 10.32, 0.47, 0.32));
}
for (const y of [4.67, -11.12]) {
  for (const theta of [-0.81, 0, 0.81]) {
    const nx = Math.cos(theta), ny = Math.sin(theta);
    wallNiches.push(niche([20.06 + 1.48 * nx, y + 1.68 * ny], [nx, ny], 0.90, 3.48, 5.66, 0.44, 0.29));
  }
}
for (const theta of [0.83, 1.43, 2.05, 2.64, 3.21]) {
  const nx = Math.cos(theta), ny = Math.sin(theta);
  wallNiches.push(niche([baptisteryCentre[0] + 2.57 * nx, baptisteryCentre[1] + 2.57 * ny], [nx, ny], 0.91, 3.91, 5.90, 0.44));
}
for (const [point, normal] of [
  [[-23.62, -10.60], [-1, 0]], [[-18.38, -10.60], [1, 0]],
  [[-21.0, -13.20], [0, -1]], [[-21.0, -7.99], [0, 1]],
]) {
  const [x, y] = point;
  const [nx, ny] = normal;
  for (const w of [-1.47, 0, 1.47]) {
    wallNiches.push(niche([x - w * ny, y + w * nx], normal, 1.09, 26.13, 28.98, 0.56, 0.58));
  }
  wallNiches.push(roundNiche([x + 0.16 * nx, y + 0.16 * ny], normal, 0.89, 25.45, 0.43));
  for (const w of [-0.37, 0.37]) {
    wallNiches.push(niche([x - w * ny, y + w * nx], normal, 0.50, 19.58, 21.60, 0.28));
  }
}
wallNiches.push(niche([-23.62, -10.53], [-1, 0], 1.20, 2.39, 5.18, 0.55, 0.34));

// De bogen blijven blinde nissen. Hun binnenkappen lopen steil genoeg voor 1:1000.
const solid = union([
  nave, northAisle, southAisle, northTransept, southTransept, choirBayNorth, choirBaySouth,
  ...confessionalBoxes, boilerRoom, sacristy, choirApse, ...chapels, shrine, baptistery, westPortal,
  ...entranceSteps, tower, ...towerBands, ...facadeSupports,
]).subtract(union(wallNiches));

if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldige kerk: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Sint Jozefkerk (Velsen-Noord)",
    origin, xAxis, groundOffsetMetres: 0, groundHeight: groundNap,
    groundSamplePoints: [[-27.8, -3.1], [-20.2, -13.8], [-15.0, 6.0], [-4.3, -12.6], [8.6, -14.6], [20.8, -13.7], [25.0, 1.2]],
    replacesBuildings: ["NL.IMBAG.Pand.0453100000000961"],
    description: "Driebeukige basiliek met westportaal en hoektoren aan de Wijkerstraatweg, en drie oostelijke absiden richting de Grote Hout- of Koningsweg.",
    realWorld: { torenDakTopM: z(32.60), schipNokM: z(naveRidge), transeptNokM: z(16.30), ahnMaaiveldNAP: groundNap },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0453100000000961",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/520714",
      "https://www.openmonumentendag.nl/wp-content/uploads/2019/01/Brochure-OMD-2021-klein.pdf#page=5",
      "https://home.solcon.nl/mndenharder/HollandsKustpad/HollandsKustpad34.htm",
      "https://www.vanderkrogt.net/standbeelden/object.php?record=NH50ay",
      "https://www.vanderkrogt.net/standbeelden/object.php?record=NH50az",
    ],
  },
});
