// Oostzijderkerk, Zaandam. De twee evenwijdige kappen zijn afgeleid uit de 3D BAG-dakvlakken.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "oostzijderkerk-zaandam";
const origin = [116868.08, 494836.81];
const angle = 29.5 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.24;
const base = -0.88;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, base, 32));
}

function loft(foot, low, top, high) {
  return hull([...ring3(foot, z(low)), ...ring3(top, z(high))]);
}

const endHips = [
  [-1.118, 0.002, 38.311], [-0.921, -0.654, 38.11], [-1.034, 0.751, 40.313],
];

// De lage zakgoot ligt tussen de twee bijna even hoge beuken.
const northNave = roofed([
  [-22.16, 0.37], [23.96, 0.37], [23.99, 6.46], [22.10, 9.84], [19.25, 11.16], [-22.56, 11.24],
], [
  [-0.006, -1.148, 24.035], [0.007, 1.125, 11.11], [1.131, 0.024, 39.187], ...endHips,
]);
const southNave = roofed([
  [-20.91, -9.90], [18.62, -10.02], [21.64, -8.57], [23.85, -4.23], [23.96, 0.39], [-22.16, 0.39],
], [
  [-0.001, 1.084, 22.614], [-0.001, -1.132, 11.954], [1.137, 0.139, 39.172], ...endHips,
]);

// De gepleisterde zuidwestelijke zijruimte en twee kleine voorportalen.
const southwestAnnex = roofed([
  [-20.89, -9.20], [-19.03, -15.44], [-1.63, -13.72], [-1.72, -10.47], [-7.36, -10.17], [-7.63, -9.29],
], [
  [-0.015, 0.275, 13.904], [0.554, 0.125, 22.372], [-0.554, -0.026, 6.68],
]);
const southwestPorch = roofed([
  [-5.02, -10.57], [-1.65, -10.54], [-1.63, -13.72], [-4.90, -14.04],
], [[0.001, 0.01, 4.766]]);
const eastPorch = roofed([
  [21.39, -8.37], [23.48, -9.04], [25.18, -6.04], [23.67, -5.23],
], [[-0.553, 0.307, 19.833], [0.297, -0.660, -7.01]]);

const towerCentre = [-1.07, 13.18];
const towerFoot = (hx, hy) => rect(
  towerCentre[0] - hx, towerCentre[1] - hy,
  towerCentre[0] + hx, towerCentre[1] + hy,
);
const towerShaft = towerFoot(2.69, 2.64);
const towerCollar = towerFoot(2.99, 2.93);
const lantern = radius => circle(towerCentre, radius, 6, Math.PI / 6);
const spireTop = [-0.94, 13.31, z(46.80)];

// Gemetselde noordtoren met kroonlijst, zeszijdige klokkengeleding en naaldspits.
const tower = union([
  prism(towerFoot(2.86, 2.80), base, z(2.98)),
  prism(towerShaft, z(2.97), z(28.50)),
  loft(towerFoot(2.65, 2.60), 28.12, towerCollar, 28.66),
  prism(towerCollar, z(28.66), z(29.08)),
  loft(towerCollar, 29.08, lantern(2.16), 30.15),
  prism(lantern(2.16), z(30.15), z(35.30)),
  loft(lantern(2.11), 35.06, lantern(2.26), 35.40),
  loft(lantern(2.26), 35.40, lantern(1.39), 37.82),
  loft(lantern(1.39), 37.82, lantern(0.75), 41.55),
  hull([...ring3(lantern(0.75), z(41.55)), spireTop]),
]);

function faceProfile([x, y], [nx, ny], profile, d) {
  return profile.map(([w, h]) => [x + d * nx - w * ny, y + d * ny + w * nx, z(h)]);
}

function cutProfile(point, normal, profile, depth, isTop) {
  const inProfile = profile.map(([w, h], i) => [w, isTop(i) ? h - 1.47 * depth : h]);
  const outProfile = profile.map(([w, h], i) => [w, isTop(i) ? h + 0.25 : h]);
  return hull([...faceProfile(point, normal, inProfile, -depth), ...faceProfile(point, normal, profile, 0),
    ...faceProfile(point, normal, outProfile, 0.15)]);
}

function niche(point, normal, width, sill, head, rise, depth = 0.30) {
  const half = width / 2;
  const profile = [[-half, sill], [half, sill]];
  for (let i = 0; i <= 10; i++) {
    const t = Math.PI * i / 10;
    profile.push([half * Math.cos(t), head - rise + rise * Math.sin(t)]);
  }
  return cutProfile(point, normal, profile, depth, i => i >= 2);
}

function roundNiche(point, normal, radius, h, depth = 0.28) {
  return cutProfile(point, normal, circle([0, h], radius, 20), depth, () => true);
}

function wallPier([x, y], [nx, ny], width, reach, head) {
  const section = (half, out) => [[-half, -0.34], [half, -0.34], [half, out], [-half, out]]
    .map(([w, d]) => [x + nx * d - ny * w, y + ny * d + nx * w]);
  const foot = section(width / 2, reach);
  const pier = section(width * 0.44, 0.36);
  return union([loft(foot, base + groundNap, pier, 5.65), prism(pier, z(5.64), z(head))]);
}

const piers = [];
for (const x of [-21.99, -16.12, -10.32, 7.89, 13.41, 18.77]) {
  piers.push(wallPier([x, 11.17 + Math.max(0, -x) * 0.005], [0, 1], 1.00, 1.19, 10.94));
}
for (const [x, y] of [[-1.11, -9.85], [3.47, -9.92], [8.14, -9.97], [11.81, -10.01], [15.34, -10.02], [18.94, -9.91]]) {
  piers.push(wallPier([x, y], [0, -1], 1.04, 1.21, 10.86));
}
for (const [x, y, nx, ny] of [
  [23.97, 0.63, 1, 0], [23.95, 7.00, 0.94, 0.342], [21.70, 10.13, 0.41, 0.912],
]) {
  piers.push(wallPier([x, y], [nx, ny], 1.05, 1.42, 10.56));
}

// Twee brede raamtraveeën met vooruitstekend hoekwerk aan de westgevel.
for (const [x, y, height] of [[-20.95, -9.24, 11.13], [-22.14, 0.43, 14.81], [-22.53, 10.67, 11.84]]) {
  piers.push(wallPier([x, y], [-1, 0], 0.96, 0.50, height));
}

// De klimmende lijsten tekenen het dubbele westfront af boven de gevelramen.
const westRakes = [];
for (const [point, normal, profile] of [
  [[-21.51, -4.83], [-0.992, -0.129], [[-4.58, 11.84], [0, 14.72], [3.95, 11.18]]],
  [[-22.36, 5.73], [-0.999, -0.043], [[-4.91, 11.80], [0, 14.77], [4.75, 11.78]]],
]) {
  for (const [left, right] of [[profile[0], profile[1]], [profile[1], profile[2]]]) {
    const inset = [[left[0], left[1] - 1.31], [right[0], right[1] - 1.31], right, left];
    const front = [[left[0], left[1] - 0.62], [right[0], right[1] - 0.62], right, left];
    westRakes.push(hull([...faceProfile(point, normal, inset, -0.35), ...faceProfile(point, normal, front, 0.19)]));
  }
}

const pediments = [];
for (let i = 0; i < 6; i++) {
  const a = i * Math.PI / 3;
  const normal = [Math.cos(a), Math.sin(a)];
  const wall = 2.16 * Math.cos(Math.PI / 6);
  const point = towerCentre.map((coordinate, axis) => coordinate + normal[axis] * wall);
  const inset = [[-0.94, 34.69], [0.94, 34.69], [0.94, 35.54], [0, 37.37], [-0.94, 35.54]];
  const front = [[-0.88, 35.31], [0.88, 35.31], [0.88, 35.68], [0, 37.43], [-0.88, 35.68]];
  pediments.push(hull([...faceProfile(point, normal, inset, -0.34), ...faceProfile(point, normal, front, 0.18)]));
}

const pinnacles = [];
for (const x of [-3.61, 1.47]) {
  for (const y of [10.74, 15.62]) {
    pinnacles.push(hull([...ring3(rect(x - 0.45, y - 0.45, x + 0.45, y + 0.45), z(28.96)), [x, y, z(30.42)]]));
  }
}

const openings = [];
for (const x of [-19.2, -13.32, -6.93, 4.79, 10.70, 16.23]) {
  openings.push(niche([x, 11.17 + Math.max(0, -x) * 0.005], [0, 1], 2.13, 3.38, 10.56, 0.87, 0.43));
}
for (const x of [1.20, 5.76, 9.93, 13.55, 17.28]) {
  openings.push(niche([x, -9.85 - x * 0.009], [0, -1], 2.02, 3.30, 10.55, 0.82, 0.42));
}
for (const [x, y, nx, ny] of [
  [20.10, -9.30, 0.448, -0.894], [22.71, -6.59, 0.852, -0.523],
  [23.92, -1.99, 1, 0], [23.97, 3.86, 1, 0], [23.06, 8.13, 0.858, 0.514], [20.53, 10.55, 0.41, 0.912],
]) {
  openings.push(niche([x, y], [nx, ny], 2.08, 3.33, 10.43, 0.86, 0.50));
}
for (const [x, y, nx, ny] of [[-21.51, -4.83, -0.992, -0.129], [-22.36, 5.73, -0.999, -0.043]]) {
  openings.push(niche([x, y], [nx, ny], 3.17, 5.78, 13.40, 1.44, 0.48),
    niche([x, y], [nx, ny], 1.77, 2.15, 5.07, 0.68, 0.45));
}
for (const x of [-16.41, -13.43, -10.62, -7.89]) {
  const y = -15.44 + (x + 19.03) * 0.099;
  openings.push(niche([x, y], [0.099, -0.995], 1.26, 2.04, 5.10, 0.48, 0.38),
    niche([x, y], [0.099, -0.995], 1.26, 6.13, 9.41, 0.55, 0.38));
}

for (const [nx, ny, distance] of [[1, 0, 2.69], [0, 1, 2.64], [-1, 0, 2.69], [0, -1, 2.64]]) {
  const point = [towerCentre[0] + nx * distance, towerCentre[1] + ny * distance];
  for (const offset of [-0.66, 0.66]) {
    const centre = [point[0] - ny * offset, point[1] + nx * offset];
    openings.push(niche(centre, [nx, ny], 1.00, 20.50, 25.08, 0.61, 0.46));
    openings.push(niche(centre, [nx, ny], 0.82, 25.59, 27.72, 0.43, 0.26));
    openings.push(niche(centre, [nx, ny], 0.84, 12.62, 16.77, 0.57, 0.39));
  }
  openings.push(niche(point, [nx, ny], 2.32, 20.48, 25.78, 0.86, 0.19));
}
openings.push(niche([-1.07, 15.82], [0, 1], 1.86, 1.33, 5.22, 0.73, 0.43));
for (const x of [-1.72, -0.42]) {
  openings.push(niche([x, 15.82], [0, 1], 0.93, 6.96, 10.93, 0.63, 0.36));
}

for (let i = 0; i < 6; i++) {
  const a = i * Math.PI / 3;
  const normal = [Math.cos(a), Math.sin(a)];
  const wall = 2.16 * Math.cos(Math.PI / 6);
  openings.push(roundNiche(towerCentre.map((coordinate, axis) => coordinate + normal[axis] * wall), normal, 0.74, 33.65, 0.31));
}

const solid = union([
  northNave, southNave, southwestAnnex, southwestPorch, eastPorch,
  tower, ...piers, ...westRakes, ...pediments, ...pinnacles,
]).subtract(union(openings));

if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Oostzijderkerk (Zaandam)",
    origin, xAxis, groundHeight: groundNap, groundOffsetMetres: 0,
    groundSamplePoints: [[26, 1], [9, 13], [15, 13], [-11, 13], [-1, 17], [2, -12], [10, -12], [-4, -15]],
    replacesBuildings: ["NL.IMBAG.Pand.0479100000000653"],
    description: "Tweebeukige hallenkerk met evenwijdige kappen, vijfzijdige oostsluiting en hoge noordtoren met zeszijdige naaldspits.",
    realWorld: { schipnokM: z(17.53), torenspitsM: spireTop[2], ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 47.73 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0479100000000653",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/40087",
      "https://commons.wikimedia.org/wiki/Category:Oostzijderkerk,_Zaandam",
      "https://zaanserfgoed.nl/wp-content/uploads/2024/01/ZE-053-2015.pdf#page=34",
      "https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0190.php",
    ],
  },
});
