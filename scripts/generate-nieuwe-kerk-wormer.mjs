// Nieuwe Kerk, Wormer. BAG bepaalt de contour, 3D BAG en AHN5 de dakvlakken en torenhoogte.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "nieuwe-kerk-wormer";
const origin = [117636.25, 501730.48];
const angle = 7.14 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.74;
const base = -0.30;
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

// Het zadeldak heeft een doorgaande nok en een oostelijk schild.
const naveRidge = 12.35;
const nave = roofed(rect(-9.62, -7.46, 11.94, 2.88), [
  [-0.004, 1.261, 15.265], [-0.004, -1.270, 9.433], [-1.263, -0.018, 20.884],
]);

// De noordelijke nevenvleugel en de lagere aanbouw met het platte dak.
const wing = roofed([[-10.19, 1.32], [-2.66, 1.28], [-2.76, 8.80], [-10.19, 8.62]], [
  [0.969, 0, 15.29], [-1.001, 0, 2.724],
]);
const extension = roofed([[-3.83, 2.18], [11.92, 2.42], [11.98, 3.46],
  [2.67, 3.55], [2.38, 9.96], [-3.77, 9.95]], [[-0.008, -0.006, 4.801]]);

const towerCentre = [-8.04, -2.35];
const towerFoot = (hx, hy) => rect(
  towerCentre[0] - hx, towerCentre[1] - hy,
  towerCentre[0] + hx, towerCentre[1] + hy,
);
const towerShaft = towerFoot(1.47, 1.44);
const spireTop = [-7.90, -2.30, z(24.70)];
// De houten toren staat op het westelijke dakeinde. De brede lijst is van onderen afgeschuind.
const tower = union([
  prism(towerShaft, z(9.64), z(16.48)),
  loft(towerFoot(1.43, 1.40), 15.94, towerFoot(1.76, 1.72), 16.46),
  prism(towerFoot(1.76, 1.72), z(16.46), z(16.86)),
  loft(towerFoot(1.76, 1.72), 16.86, towerFoot(1.22, 1.20), 17.42),
  loft(towerFoot(1.22, 1.20), 17.42, towerFoot(0.55, 0.55), 20.07),
  hull([...ring3(towerFoot(0.55, 0.55), z(20.07)), spireTop]),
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
for (const x of [-9.24, -4.98, -0.15, 4.50, 8.66, 11.52]) {
  piers.push(buttress([x, -7.46], [0, -1], 0.54, 6.09, 0.30));
}
for (const x of [0.25, 4.50, 8.66, 11.47]) {
  piers.push(buttress([x, 2.88], [0, 1], 0.54, 5.79, 0.28));
}
for (const y of [-7.12, -3.72, -0.91, 2.51]) {
  piers.push(buttress([-9.62, y], [-1, 0], 0.53, 6.9 + (3.4 - Math.abs(y + 2.30)) * 0.67, 0.27));
}
for (const x of [-9.86, -2.98]) {
  piers.push(buttress([x, 8.69], [0, 1], 0.47, 5.40, 0.31));
}
const wingFinial = hull([...ring3(rect(-6.62, 8.20, -6.13, 8.68), z(8.33)), [-6.38, 8.48, z(9.72)]]);

const openings = [
  niche([-9.62, -2.30], [-1, 0], 1.45, 0.55, 4.02, 0.68, 0.38),
  niche([-9.62, -5.57], [-1, 0], 1.38, 2.16, 5.80, 0.74, 0.37),
  niche([-9.62, 0.97], [-1, 0], 1.38, 2.16, 5.80, 0.74, 0.37),
  niche([-9.62, -2.30], [-1, 0], 1.21, 7.22, 9.39, 0.60, 0.33),
  niche([-6.36, 8.65], [0, 1], 1.15, 5.53, 7.63, 0.21, 0.31),
  niche([-6.44, 8.70], [0, 1], 1.56, 1.79, 4.50, 0.20, 0.31),
  niche([-10.19, 6.94], [-1, 0], 1.23, 0.54, 3.48, 0.18, 0.30),
  niche([2.50, 7.68], [1, 0], 1.30, 0.62, 2.90, 0.14, 0.37),
];

for (const x of [-7.05, -2.57, 2.13, 6.62, 10.10]) {
  openings.push(niche([x, -7.46], [0, -1], 1.97, 1.90, 5.63, 0.89, 0.39));
}
for (const x of [-0.88, 2.84, 6.57, 10.06]) {
  openings.push(niche([x, 2.88], [0, 1], 1.79, 1.90, 5.49, 0.84, 0.38));
}
for (const y of [-5.45, 0.76]) {
  openings.push(niche([11.94, y], [1, 0], 1.54, 1.90, 5.22, 0.68, 0.31));
}
for (const [normal, distance] of [
  [[-1, 0], 1.47], [[1, 0], 1.47], [[0, -1], 1.44], [[0, 1], 1.44],
]) {
  const centre = towerCentre.map((coordinate, i) => coordinate + distance * normal[i]);
  openings.push(
    niche(centre, normal, 1.14, 12.44, 14.35, 0.57, 0.34),
    roundNiche(centre, normal, 0.50, 15.24, 0.30),
  );
}
const sundial = hull([
  ...faceProfile([-4.98, -7.74], [0, -1], [[-0.33, 4.63], [0.33, 4.63], [0.33, 5.44], [-0.33, 5.44]], -0.10),
  ...faceProfile([-4.98, -7.74], [0, -1], [[-0.30, 4.84], [0.30, 4.84], [0.30, 5.44], [-0.30, 5.44]], 0.10),
]);

const solid = union([nave, wing, extension, tower, wingFinial, sundial, ...piers]).subtract(union(openings));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Nieuwe Kerk (Wormer)",
    origin, xAxis, groundHeight: groundNap, groundOffsetMetres: 0,
    groundSamplePoints: [[-10.11, -3.9], [-8.09, -8.13], [1.32, -8.19], [12.49, -2.41], [3.77, 4.03], [-5.25, 10.45]],
    replacesBuildings: ["NL.IMBAG.Pand.0880100000009273"],
    description: "Hervormde zaalkerk met westelijke houten geveltoren, oostelijk dakschild en twee noordelijke aanbouwen.",
    realWorld: { schipnokM: z(naveRidge), torenspitsM: spireTop[2], ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 25.722 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0880100000009273",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/39524",
      "https://www.pknwormer.nl/",
      "https://www.pknwormer.nl/uploads/klant73/files/Profielschets%20PKN%20Wormer.pdf#page=2",
      "https://genootschapwormer.nl/wp-content/uploads/2018/05/Torenklanken_2_2006.pdf#page=3",
    ],
  },
});
