// Sint Plechelmusbasiliek in Oldenzaal, uit dakvlakken en afzonderlijke bouwdelen.
// De +X-as volgt het middenschip vanaf de westtoren tot aan het gotische koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-plechelmusbasiliek-oldenzaal";
const origin = [260120, 481613];
const angle = 9.041 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 46.58;
const base = -0.62;
const z = nap => nap - groundNap;
const footprint = (west, east, south, north) => rect(west, south, east, north);

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, bottom, 62));
}

// Romaans middenschip en het gotische, driezijdig gesloten priesterkoor.
const naveRoof = [[0.016, 1.537, 68.061], [-0.017, -1.515, 70.096]];
const nave = roofed([[-21.56, -6.25], [17.71, -6.20], [17.71, -5.84], [25.68, -5.95],
  [25.72, 5.52], [17.73, 7.24], [-21.56, 7.26]], naveRoof);
const choir = roofed([[25.46, -4.72], [34.05, -4.53], [37.17, -1.94], [37.49, -1.16],
  [37.33, 2.16], [36.97, 2.92], [34.72, 5.04], [25.49, 5.64]], [
  [0.016, 1.537, 68.061], [-0.011, -1.758, 69.931], [-1.479, -1.461, 119.14],
  [-2.229, 0.14, 143.749], [-1.469, 1.526, 118.129],
]);

const southAisle = roofed([[-21.46, -6.29], [-21.41, -16.57], [15.86, -16.71], [15.85, -5.48],
  [-20.94, -5.46]], [
  [0.004, 1.523, 85.786], [-0.001, -1.449, 52.423],
  [1.526, -0.04, 92.421], [-1.546, 0.006, 84.646],
]);
const northAisle = roofed(footprint(-21.44, 4.86, 5.81, 11.76), [[0.001, -0.576, 58.713]]);
const northTransept = roofed([[4.72, 3.10], [16.43, 3.10], [16.25, 17.67],
  [4.76, 17.67], [4.58, 15.71], [4.74, 15.71]], [
  [1.175, -0.015, 54.857], [-1.148, 0.025, 78.128],
]);
const lowVolumes = [
  roofed([[16.73, 6.50], [24.99, 6.47], [25.54, 7.09], [25.23, 11.74],
    [20.41, 11.75], [20.39, 12.38], [18.06, 11.51], [16.72, 11.09]],
    [[0.01, 1.507, 44.347], [0.057, -1.602, 70.582], [1.65, 0, 15.87]]),
  roofed([[25.19, 6.55], [33.92, 6.65], [34.89, 7.45], [34.89, 13.60],
    [34.21, 14.48], [25.19, 14.41]], [
    [-0.002, 1.475, 42.891], [-0.007, -1.464, 73.965], [-1.477, -0.011, 104.417],
  ]),
  roofed([[17.12, 5.41], [25.44, 5.11], [25.44, 4.89], [34.39, 4.89], [34.39, 7.10],
    [17.12, 7.10]], [[-0.008, -0.342, 55.378]]),
  roofed([[16.12, -8.67], [19.47, -8.58], [19.58, -5.76], [16.12, -5.67]],
    [[-0.694, 0.055, 66.026]]),
];

function absidiole(heart, r, eave, peak) {
  const section = circle(heart, r, 12);
  return hull([...ring3(section, base), ...ring3(section, z(eave)), [heart[0] - 0.62, heart[1], z(peak)]]);
}
const apses = [
  absidiole([15.79, -11.21], 1.91, 54.20, 57.02),
  absidiole([16.12, 12.60], 1.93, 54.19, 57.17),
];

// De vijf geledingen van de toren zijn in één romp verenigd met waterlijsten.
const towerWest = -35.12;
const towerEast = -21.34;
const towerSouth = -6.66;
const towerNorth = 7.78;
const towerTop = footprint(-35.08, -21.48, -6.58, 7.66);
const towerShaft = hull([
  ...ring3(footprint(towerWest, towerEast, towerSouth, towerNorth), base),
  ...ring3(towerTop, z(84.68)),
]);
const waterTables = [];
for (const h of [56.76, 62.12, 69.96, 76.78, 84.69]) {
  const reach = h === 84.69 ? 0.41 : 0.20;
  waterTables.push(hull([
    ...ring3(footprint(-35.04, -21.54, -6.51, 7.60), z(h - 0.73)),
    ...ring3(footprint(towerWest - reach, towerEast + reach, towerSouth - reach, towerNorth + reach), z(h - 0.08)),
    ...ring3(footprint(towerWest - reach, towerEast + reach, towerSouth - reach, towerNorth + reach), z(h + 0.12)),
  ]));
}

const lantern = [-29.13, 0.13];
const lanternRing = r => circle(lantern, r, 8, Math.PI / 8);
const spireTop = [-29.13, 0.13, z(102.73)];
const towerRoof = union([
  hull([...ring3(footprint(-35.09, -21.55, -6.54, 7.65), z(84.64)),
    ...ring3(footprint(-35.40, -21.20, -6.91, 7.95), z(85.26)),
    ...ring3(footprint(-33.81, -23.09, -5.10, 5.88), z(87.97)), ...ring3(lanternRing(2.42), z(95.08))]),
  prism(lanternRing(2.38), z(93.91), z(98.39)),
  hull([...ring3(lanternRing(2.32), z(98.10)), ...ring3(lanternRing(2.47), z(98.45)),
    ...ring3(lanternRing(1.48), z(99.64)), spireTop]),
]);

function faceProfile([x, y], [nx, ny], profile, d) {
  return profile.map(([w, h]) => [x + d * nx - w * ny, y + d * ny + w * nx, z(h)]);
}

function cutProfile(point, normal, profile, depth, isTop) {
  const inner = profile.map(([w, h], i) => [w, isTop(i) ? h - 1.45 * depth : h]);
  const outer = profile.map(([w, h], i) => [w, isTop(i) ? h + 0.62 : h]);
  return hull([...faceProfile(point, normal, inner, -depth), ...faceProfile(point, normal, profile, 0),
    ...faceProfile(point, normal, outer, 0.40)]);
}

function opening(point, normal, width, sill, head, rise, depth, pointed = false) {
  const half = width / 2;
  const profile = [[-half, sill], [half, sill]];
  for (let i = 0; i <= 12; i++) {
    const angle = Math.PI * i / 12;
    const curve = Math.sin(angle);
    profile.push([half * Math.cos(angle), head - rise + rise * (pointed ? curve ** 1.9 : curve)]);
  }
  return cutProfile(point, normal, profile, depth, i => i >= 2);
}

function buttress(point, normal, width, head, reach) {
  const half = width / 2;
  const bottom = base + groundNap;
  return hull([
    ...faceProfile(point, normal, [[-half, bottom], [half, bottom], [half, head], [-half, head]], -0.27),
    ...faceProfile(point, normal, [[-half, bottom], [half, bottom],
      [half, head - reach * 1.44], [-half, head - reach * 1.44]], reach),
  ]);
}

// Grote steunberen van de gotische zuidbeuk en het veelhoekige koor.
const piers = [];
for (const [p, normal, width, reach, height] of [
  [[-12.40, -16.63], [0, -1], 0.96, 1.80, 60.52], [[-3.59, -16.65], [0, -1], 0.96, 1.82, 60.56],
  [[4.52, -16.70], [0, -1], 0.98, 1.81, 60.59], [[-21.28, -16.30], [-Math.SQRT1_2, -Math.SQRT1_2], 0.99, 1.25, 60.54],
  [[15.79, -16.39], [Math.SQRT1_2, -Math.SQRT1_2], 0.95, 0.76, 59.87],
  [[30.82, -4.62], [0, -1], 0.92, 1.52, 59.31], [[34.42, -4.47], [0.39, -0.92], 0.96, 1.53, 59.72],
  [[37.26, -1.59], [0.93, -0.36], 0.97, 1.48, 60.25], [[37.16, 2.66], [0.93, 0.36], 0.97, 1.48, 60.09],
  [[34.55, 4.99], [0.40, 0.9165], 0.96, 1.29, 59.92],
  [[4.76, 13.58], [-1, 0], 0.92, 0.38, 59.54], [[5.95, 17.57], [0, 1], 0.92, 0.40, 59.56],
  [[14.73, 17.57], [0, 1], 0.92, 0.40, 59.57], [[16.21, 15.88], [1, 0], 0.92, 0.32, 59.34],
]) piers.push(buttress(p, normal, width, height, reach));

const reveals = [];
for (const x of [-16.93, -8.09, 0.48, 9.91]) {
  reveals.push(opening([x, -16.65], [0, -1], 3.56, 49.60, 58.42, 2.24, 0.65, true));
}
reveals.push(opening([-8.12, -16.65], [0, -1], 2.45, 46.98, 49.28, 0.84, 0.72, true));
for (const x of [-17.19, -10.14, -3.70, 2.57]) {
  reveals.push(opening([x, 11.76], [0, 1], 1.69, 48.77, 51.01, 0.45, 0.39));
  reveals.push(opening([x, 7.26], [0, 1], 1.43, 55.25, 58.20, 0.50, 0.32));
}
for (const [p, n, width] of [
  [[28.96, -4.68], [0, -1], 2.47], [[32.75, -4.54], [0, -1], 2.64],
  [[36.02, -3.06], [0.666, -0.746], 2.55], [[37.41, 0.50], [1, 0], 2.48],
  [[36.15, 3.92], [0.64, 0.768], 2.60], [[32.59, 5.40], [0, 1], 2.58],
]) reveals.push(opening(p, n, width, 48.76, 58.00, 2.05, 0.62, true));

for (const x of [7.68, 12.76]) {
  reveals.push(opening([x, 17.66], [0, 1], 1.61, 54.65, 58.25, 0.81, 0.55));
}
for (const y of [-14.45, -7.34]) {
  reveals.push(opening([15.84, y], [1, 0], 1.48, 54.54, 57.69, 0.81, 0.42));
}
for (const [p, n] of [[[17.67, -11.20], [1, 0]], [[18.03, 12.60], [1, 0]]]) {
  reveals.push(opening(p, n, 1.26, 50.37, 53.71, 0.73, 0.49));
}
for (const x of [26.38, 28.42, 30.39, 32.39]) {
  reveals.push(opening([x, 14.43], [0, 1], 1.11, 48.20, 49.50, 0.06, 0.36));
}
for (const x of [27.10, 29.90, 32.56]) {
  reveals.push(opening([x, 14.43], [0, 1], 1.17, 50.52, 51.88, 0.07, 0.40));
}

// Het vensterritme verandert van rondbogen naar hoge gotische galmnissen.
const towerFaces = [
  [[towerWest + 0.03, 0.54], [-1, 0], true], [[towerEast - 0.10, 0.54], [1, 0], false],
  [[-28.28, towerSouth + 0.06], [0, -1], false], [[-28.28, towerNorth - 0.07], [0, 1], false],
];
for (const [middle, normal, portal] of towerFaces) {
  const [nx, ny] = normal;
  for (const shift of [-4.33, 0, 4.33]) {
    const p = [middle[0] - ny * shift, middle[1] + nx * shift];
    reveals.push(opening(p, normal, 3.01, 78.18, 83.97, 1.54, shift ? 0.47 : 0.80, true));
    reveals.push(opening(p, normal, 2.80, 70.40, 76.13, 1.43, shift ? 0.35 : 0.53, true));
    reveals.push(opening(p, normal, 2.55, 62.70, 69.10, 1.37, 0.41));
  }
  for (const shift of nx > 0 ? [] : [-4.71, -2.35, 0, 2.35, 4.71]) {
    const p = [middle[0] - ny * shift, middle[1] + nx * shift];
    reveals.push(opening(p, normal, 1.32, 56.93, 61.55, 0.73, shift ? 0.21 : 0.54));
  }
  if (portal) {
    reveals.push(opening(middle, normal, 2.75, 46.73, 50.54, 0.93, 0.88));
    reveals.push(opening(middle, normal, 2.08, 52.05, 56.18, 1.08, 0.52, true));
  }
}
for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4;
  const normal = [Math.cos(a), Math.sin(a)];
  const p = [lantern[0] + normal[0] * 2.20, lantern[1] + normal[1] * 2.20];
  reveals.push(opening(p, normal, 1.14, 95.16, 97.08, 0.44, 0.55));
  if (i % 2 === 0) reveals.push(cutProfile(p, normal, circle([0, 97.53], 0.48, 20), 0.30, () => true));
}

function dormer(point, normal, width, foot, eave, high) {
  const rim = [[-width / 2, foot], [width / 2, foot], [width / 2, eave], [-width / 2, eave]];
  return hull([...faceProfile(point, normal, rim, 0), ...faceProfile(point, normal, rim, -1.50),
    ...faceProfile(point, normal, [[0, high]], 0), ...faceProfile(point, normal, [[0, high + 0.64]], -1.50)]);
}
const dormers = [
  dormer([-3.78, -15.44], [0, -1], 1.19, 61.13, 63.53, 64.51),
  dormer([6.46, -15.44], [0, -1], 1.19, 61.13, 63.53, 64.51),
  dormer([-18.75, -13.69], [-1, 0], 1.14, 62.07, 64.28, 65.40),
  dormer([13.92, 14.56], [1, 0], 1.16, 62.11, 64.35, 65.45),
  dormer([34.95, 0.33], [1, 0], 1.14, 64.09, 66.41, 67.37),
  dormer([-34.13, 0.45], [-1, 0], 1.07, 86.52, 88.76, 89.84),
  dormer([-23.35, 0.41], [1, 0], 1.07, 86.71, 88.88, 89.97),
  dormer([-28.89, -5.39], [0, -1], 1.07, 86.76, 88.68, 89.79),
  dormer([-28.69, 6.10], [0, 1], 1.07, 86.73, 88.67, 89.78),
];
const solid = union([nave, choir, northAisle, northTransept, southAisle, ...lowVolumes, ...apses, ...piers,
  towerShaft, ...waterTables, towerRoof, ...dormers]).subtract(union(reveals));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Sint Plechelmusbasiliek (Oldenzaal)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-37.1, 0.60], [-33.0, -10.0], [-17, -19.2], [-5, -20.0], [8, -20.2],
      [25, -9.0], [39.5, 0.30], [31, 17.0], [13, 20.0], [-8, 14.3], [-24.0, 11.2]],
    replacesBuildings: ["NL.IMBAG.Pand.0173100000129923"],
    description: "Romaanse zandstenen kruisbasiliek met gotische zuidbeuk en koor, absidiolen en vijfledige westtoren met ingesnoerde spits en lantaarn.",
    realWorld: { kapnokM: 22.54, torenspitsM: 56.15, ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 106.27 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0173100000129923",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/31418",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/31419",
      "https://www.plechelmusbasiliek.nl/kerk/pagina/kerk_1.htm",
      "https://www.plechelmusbasiliek.nl/toren/toren.htm",
      "https://commons.wikimedia.org/wiki/Category:Sint-Plechelmusbasiliek,_Oldenzaal",
      "https://www.uitinoldenzaal.nl/agenda-item/176178/bezoek-de-st.-plechelmusbasiliek/",
      "https://www.openmonumentendag.nl/monument/plechelmusbasiliek/",
    ],
  },
});
