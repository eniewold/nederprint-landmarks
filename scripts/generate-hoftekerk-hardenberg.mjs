// Höftekerk, Hardenberg. De achtkante centraalbouw en het voorgebouw uit 1923.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "hoftekerk-hardenberg";
const origin = [238436.05, 510428.55];
const angle = 87.56 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 9.28;
const base = -0.51;
const z = nap => nap - groundNap;

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, bottom, 54));
}

function loft(foot, low, top, high) {
  return hull([...ring3(foot, z(low)), ...ring3(top, z(high))]);
}

const centralFoot = [[-3.10, -3.70], [2.83, -8.97], [10.80, -8.77], [15.21, -2.89],
  [14.94, 4.81], [9.63, 8.88], [2.38, 9.28], [-3.34, 3.72]];
const centralEave = 19.82;
const roofTop = [6.47, 0.18, z(27.53)];
const hall = hull([...ring3(centralFoot, base), ...ring3(centralFoot, z(centralEave)), roofTop]);

// De vier diagonaal geplaatste topgevels lopen onder vier eigen zadeldaken.
const gables = [];
const gableFaces = [];
for (const [edge, top] of [[0, 24.62], [2, 25.14], [4, 24.80], [6, 24.76]]) {
  const a = centralFoot[edge];
  const b = centralFoot[edge + 1];
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const length = Math.hypot(dx, dy);
  const inward = [-dy / length, dx / length];
  const wall = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const slopes = [];
  for (const sign of [-1, 1]) {
    const p = sign * 1.27 * dx / length;
    const q = sign * 1.27 * dy / length;
    slopes.push([p, q, top - p * wall[0] - q * wall[1]]);
  }
  gables.push(roofed([a, b, b.map((coordinate, i) => coordinate + 5.31 * inward[i]),
    a.map((coordinate, i) => coordinate + 5.31 * inward[i])], slopes));
  gableFaces.push([wall, inward.map(value => -value), top]);
}

const modernGable = roofed(rect(-9.57, -3.76, 0.62, 2.81), [
  [-0.085, 0.996, 23.017], [0.079, -0.997, 22.945],
]);
const galleryEast = roofed([[-9.63, -8.01], [-7.44, -9.83], [3.21, -8.92], [3.26, -3.42], [-9.63, -3.42]], [
  [0, 0.02, 19.753],
]);
const galleryWest = roofed([[-10.72, 2.65], [-0.70, 2.65], [0.94, 9.58], [-9.42, 8.98], [-10.72, 8.54]], [
  [0.006, 0.016, 19.615],
]);

// Lager voorportaal, zijbouwen en toegangsvleugels langs het kerkplein.
const entryWall = y => -15.03 - 0.0845 * y;
const entryFoot = (y0, y1) => [[entryWall(y0), y0], [-9.32, y0], [-9.32, y1], [entryWall(y1), y1]];
const entry = [
  roofed(entryFoot(-1.83, 5.89), [[0.005, 0.002, 14.255]]),
  roofed(entryFoot(-3.59, -1.73), [[-0.017, 0.027, 15.277]]),
  roofed(entryFoot(-8.40, -3.40), [[-0.015, 0.027, 18.374]]),
  roofed([[-14.09, 6.01], [-9.20, 5.75], [-7.39, 8.91], [-14.35, 8.20]], [[-0.034, 0.460, 12.40]]),
];

const sideAdditions = [
  roofed([[0.19, 7.11], [9.69, 8.42], [9.15, 11.38], [0.21, 9.82]], [[0.059, -0.940, 28.43]]),
  roofed([[3.02, -9.00], [10.75, -8.66], [10.81, -11.45], [3.09, -11.63]], [
    [0.898, 0.034, 11.322], [-0.040, 0.929, 24.877], [-0.957, -0.073, 23.451],
  ]),
];

const chimney = prism(rect(-10.40, 2.40, -9.45, 3.38), z(14.03), z(23.95));
const towerCentre = [6.43, 0.27];
const oct = radius => circle(towerCentre, radius, 8, Math.PI / 8);
const spireTop = [6.46, 0.18, z(38.60)];
const tower = union([
  prism(oct(1.63), z(25.71), z(31.27)),
  loft(oct(1.60), 31.12, oct(1.92), 31.51),
  loft(oct(1.92), 31.51, oct(1.17), 32.39),
  loft(oct(1.17), 32.39, oct(0.59), 34.21),
  hull([...ring3(oct(0.59), z(34.21)), spireTop]),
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

function buttress(point, normal, width, head, reach) {
  const half = width / 2;
  const bottom = base + groundNap;
  return hull([
    ...faceProfile(point, normal, [[-half, bottom], [half, bottom], [half, head], [-half, head]], -0.26),
    ...faceProfile(point, normal, [[-half, bottom], [half, bottom], [half, head - reach * 1.32], [-half, head - reach * 1.32]], reach),
  ]);
}

const piers = [];
for (const [point, normal, top] of gableFaces) {
  for (const shift of [-2.12, 2.12]) {
    piers.push(buttress([point[0] - shift * normal[1], point[1] + shift * normal[0]], normal, 0.68, top - 4.54, 0.23));
  }
}
const normalLength = Math.hypot(1, 0.0845);
const entryNormal = [-1 / normalLength, -0.0845 / normalLength];
for (const y of [-7.92, -6.31, -4.73]) {
  piers.push(buttress([entryWall(y), y], entryNormal, 0.55, 17.93, 0.24));
}

const openings = [
  niche([entryWall(-0.49), -0.49], entryNormal, 3.47, 9.74, 13.72, 1.02, 0.43),
  niche([entryWall(-0.49) + 0.11, -0.49], entryNormal, 2.75, 9.72, 13.29, 0.83, 0.56),
  roundNiche([-9.57, -0.49], [-1, 0], 2.15, 19.22, 0.42),
  niche([-14.24, 7.16], [-1, 0], 1.28, 9.68, 12.30, 0.19, 0.32),
];

for (const y of [2.36, 3.27, 4.20]) {
  openings.push(niche([entryWall(y), y], entryNormal, 0.69, 11.40, 12.83, 0.15, 0.30));
}
for (const y of [-7.43, -6.25, -5.05]) {
  openings.push(niche([entryWall(y), y], entryNormal, 0.75, 10.31, 17.73, 0.30, 0.38));
}
for (const y of [4.50, 5.70, 6.92, 8.13]) {
  openings.push(niche([-10.72 + Math.max(0, y - 8.54) * 0.81, y], [-1, 0], 0.73, 15.94, 18.65, 0.32, 0.38));
}
for (const y of [-6.91, -5.79, -4.64]) {
  openings.push(niche([-9.62, y], [-1, 0], 0.77, 15.08, 18.61, 0.27, 0.35));
}

for (const [point, normal, top] of gableFaces) {
  const openingTop = top - 2.02;
  openings.push(niche(point, normal, 2.46, 13.74, openingTop, 1.47, 0.53));
  for (const shift of [-0.70, 0.70]) {
    const p = [point[0] - shift * normal[1] - normal[0] * 0.26,
      point[1] + shift * normal[0] - normal[1] * 0.26];
    openings.push(niche(p, normal, 0.78, 14.06, openingTop - 0.68, 0.63, 0.44));
  }
}
for (const [x, y, nx, ny] of [[15.08, 0.90, 1, 0], [7.82, -8.84, 0, -1]]) {
  for (const shift of [-1.23, 1.23]) {
    openings.push(niche([x - shift * ny, y + shift * nx], [nx, ny], 1.37, 13.33, 18.84, 0.61, 0.42));
  }
}
openings.push(niche([-7.14, 9.11], [-0.058, 0.998], 1.53, 12.02, 17.64, 0.88, 0.40));
openings.push(niche([-3.27, 9.34], [-0.058, 0.998], 1.53, 12.02, 17.65, 0.88, 0.40));
openings.push(niche([7.03, 11.02], [-0.163, 0.987], 1.27, 9.61, 12.41, 0.29, 0.35));
for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4;
  const normal = [Math.cos(a), Math.sin(a)];
  const p = towerCentre.map((coordinate, axis) => coordinate + normal[axis] * 1.63 * Math.cos(Math.PI / 8));
  openings.push(niche(p, normal, 0.77, 28.27, 30.98, 0.51, 0.34));
}

const solid = union([
  hall, ...gables, modernGable, galleryEast, galleryWest, ...entry, ...sideAdditions,
  chimney, tower, ...piers,
]).subtract(union(openings));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Höftekerk (Hardenberg)",
    origin, xAxis, groundHeight: 51.43, groundOffsetMetres: 0,
    groundSamplePoints: [[-17, 0], [-16, -9], [-8, -10.7], [4, -12], [13, -7], [17, 0]],
    replacesBuildings: ["NL.IMBAG.Pand.0160100001403554"],
    description: "Achtkante centraalbouw met vier topgevels, ingesnoerde naaldspits en expressionistisch voorgebouw met roosvenster.",
    realWorld: { kapnokM: roofTop[2], torenspitsM: spireTop[2], ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 39.578 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0160100001403554",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.pknhardenbergheemse.nl/uploads/klant229/files/Historie/Gebouwen/0%20H%C3%B6ftekerk.pdf",
      "https://historischeprojecten.nl/geheugenvanhardenberg/toen-op-21-september-1923-ingebruikname-verbouwde-hoftekerk/",
      "https://www.dbnl.org/tekst/sten009monu03_01/sten009monu03_01_0046.php",
      "https://commons.wikimedia.org/wiki/File:H%C3%B6ftekerk_-_Hardenberg_-_20350802_-_RCE.jpg",
    ],
  },
});
