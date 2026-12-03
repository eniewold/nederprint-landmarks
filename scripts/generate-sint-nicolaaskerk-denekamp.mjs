// Sint-Nicolaaskerk, Denekamp. De middeleeuwse kerk en de centraalbouw van 1912.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-nicolaaskerk-denekamp";
const origin = [265223.04, 488667.73];
const angle = 2.45 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 25.83;
const base = -0.44;
const z = nap => nap - groundNap;

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, bottom, 74));
}

function loft(foot, low, top, high) {
  return hull([...ring3(foot, z(low)), ...ring3(top, z(high))]);
}

// Het tweetraveeën tellende schip van Bentheimersteen met zijn langskap.
const naveRidge = 41.48;
const nave = roofed([[-26.44, -3.64], [-4.82, -3.69], [-4.82, 6.78], [-26.44, 6.47]], [
  [-0.004, 1.355, 39.37], [0.005, -1.421, 43.66],
]);

const towerBase = rect(-35.16, -3.61, -26.04, 6.26);
const towerShaft = rect(-34.91, -3.37, -26.18, 5.99);
const towerRoof = rect(-35.02, -3.51, -26.02, 6.13);
const spireCentre = [-30.80, 1.17];
const spireRing = radius => circle(spireCentre, radius, 8, Math.PI / 8);
const spireTop = [-30.80, 1.04, z(65.25)];
const tower = union([
  prism(towerBase, base, z(35.39)),
  loft(towerBase, 35.20, rect(-35.37, -3.82, -25.87, 6.44), 35.56),
  loft(rect(-35.37, -3.82, -25.87, 6.44), 35.56, towerShaft, 36.06),
  prism(towerShaft, z(36.03), z(44.34)),
  loft(rect(-34.88, -3.34, -26.21, 5.96), 44.16, towerRoof, 44.57),
  prism(towerRoof, z(44.57), z(44.83)),
  loft(towerRoof, 44.83, spireRing(3.43), 49.45),
  hull([...ring3(spireRing(3.43), z(49.45)), spireTop]),
]);

// Oostelijke kruiskerk met achtkante tamboer, transept en vier hoektorentjes.
const crossingCentre = [0.34, 1.57];
const drumFoot = circle(crossingCentre, 7.30, 8, Math.PI / 8);
const drumRoof = circle(crossingCentre, 7.49, 8, Math.PI / 8);
const crossingRoofTop = [0.57, 1.62, z(49.63)];
const crossing = union([
  prism(drumFoot, base, z(45.03)),
  hull([...ring3(drumFoot, z(44.86)), ...ring3(drumRoof, z(45.19)),
    ...ring3(drumRoof, z(45.36)), crossingRoofTop]),
]);
const transepts = [
  roofed(rect(-4.75, -14.08, 6.02, -3.96), [[1.220, -0.002, 43.643], [-1.227, -0.008, 45.058]]),
  roofed(rect(-4.89, 3.40, 5.96, 17.42), [[1.212, 0.023, 43.659], [-1.225, -0.015, 45.011]]),
];

const turrets = [];
for (const [x, y, top] of [[-4.26, 7.20, 42.96], [5.21, 7.17, 43.09], [-4.84, -4.11, 43.17], [5.60, -4.37, 43.32]]) {
  const foot = rect(x - 1.38, y - 1.38, x + 1.38, y + 1.38);
  turrets.push(prism(foot, base, z(top - 1.67)),
    hull([...ring3(foot, z(top - 1.67)), [x, y, z(top)]]));
}

const apse = [[18.65, -2.97], [21.43, -2.07], [23.35, 0.25], [23.35, 3.19], [21.51, 5.69], [19.10, 6.33]];
const choir = roofed([
  [5.06, -5.71], [18.75, -5.71], ...apse, [19.31, 8.86], [5.06, 8.86],
], [
  [-0.007, 1.070, 39.617], [0.003, -1.067, 42.922],
  [-0.549, -1.137, 52.439], [-0.550, 1.144, 48.693], [-1.488, -0.123, 69.592],
]);

const northApse = [[18.69, 8.72], [21.19, 10.10], [21.15, 13.12], [18.69, 14.53]];
const southApse = [[18.84, -10.86], [21.41, -9.48], [21.44, -6.61], [18.67, -5.21]];
const sideChapels = [
  roofed([[5.12, 8.67], ...northApse, [14.57, 14.55], [14.60, 16.88], [5.14, 16.87]], [
    [-0.007, 1.157, 23.306], [0.009, -1.016, 50.587], [-1.285, 0.018, 60.352],
  ]),
  roofed([[5.50, -13.91], [16.42, -13.86], ...southApse, [5.45, -5.42]], [
    [-0.002, 1.034, 47.688], [0.022, -1.180, 26.469], [-0.705, -0.914, 42.209], [-0.745, 1.017, 58.923],
  ]),
];

const westAisles = [
  roofed([[-8.99, 6.65], [-4.58, 6.67], [-4.59, 17.38], [-8.99, 16.72]], [
    [-0.011, 0.981, 25.494], [0.012, -1.049, 51.139],
  ]),
  roofed(rect(-8.51, -14.13, -4.22, -3.52), [
    [-0.005, -1.273, 26.751], [-0.001, 1.149, 47.972],
  ]),
];
const stairCentre = [-8.81, 12.51];
const stairFoot = circle(stairCentre, 2.40, 8, Math.PI / 8);
const stairTower = union([
  prism(stairFoot, base, z(33.91)),
  hull([...ring3(stairFoot, z(33.91)), [...stairCentre, z(37.58)]]),
]);

// Lage sacristie, verbinding met de pastorie en het noordportaal.
const annexes = [
  roofed(rect(-8.51, -15.64, -0.33, -11.71), [[-0.019, 0.004, 28.708]]),
  roofed(rect(-0.49, -19.48, 7.65, -13.80), [[-0.006, 0.014, 29.043]]),
  roofed(rect(7.43, -19.70, 14.88, -13.49), [[0.005, -0.969, 15.624], [-0.008, 0.976, 48.290]]),
  roofed(rect(14.55, -17.45, 19.32, -10.92), [
    [-1.201, 0.004, 52.394], [1.239, 0.015, 10.932], [-0.026, 1.169, 49.859], [0.017, -1.173, 15.443],
  ]),
  roofed(rect(4.88, 16.65, 7.48, 19.42), [[0.060, -1.081, 49.561]]),
];

// De kleine dakkapellen op de gesloten kappen van het koor en de absidiolen.
const dormers = [
  [21.54, 1.78, 35.92, 37.93, 39.05],
  [19.42, -9.07, 33.83, 35.77, 36.84],
  [19.48, 11.83, 34.30, 35.99, 37.06],
  [12.93, -1.02, 37.57, 39.31, 40.41],
  [15.57, -1.02, 37.57, 39.31, 40.41],
].map(([x, y, foot, head, top]) => {
  const shape = rect(x - 0.47, y - 0.46, x + 0.47, y + 0.46);
  return hull([...ring3(shape, z(foot)), ...ring3(shape, z(head)), [x, y, z(top)]]);
});

const riderCentre = [16.55, 1.58];
const riderFoot = circle(riderCentre, 0.91, 8, Math.PI / 8);
const riderRim = circle(riderCentre, 0.98, 8, Math.PI / 8);
const rider = union([
  prism(riderFoot, z(39.39), z(44.70)),
  loft(riderFoot, 44.58, riderRim, 44.88),
  hull([...ring3(riderRim, z(44.88)), [16.70, 1.64, z(46.43)]]),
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

function pointedNiche(point, normal, width, sill, head, rise, depth = 0.31) {
  const half = width / 2;
  const spring = head - rise;
  const profile = [
    [-half, sill], [half, sill], [half, spring],
    [0.83 * half, spring + 0.46 * rise], [0.51 * half, spring + 0.76 * rise], [0, head],
    [-0.51 * half, spring + 0.76 * rise], [-0.83 * half, spring + 0.46 * rise], [-half, spring],
  ];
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
for (const [x, y, nx, ny, w, reach] of [
  [-27.50, -3.57, 0, -1, 1.66, 1.82], [-27.57, 6.30, 0, 1, 1.55, 1.82],
  [-15.53, -3.64, 0, -1, 0.89, 1.60], [-15.70, 6.65, 0, 1, 0.91, 1.55],
]) {
  piers.push(buttress([x, y], [nx, ny], w, x < -20 ? 40.09 : 35.74, reach));
}
for (const [x, y, nx, ny] of [
  [-4.50, -13.99, -0.45, -0.893], [5.69, -13.96, 0.46, -0.888],
  [-4.68, 17.16, -0.43, 0.903], [5.66, 17.17, 0.44, 0.898],
]) {
  piers.push(buttress([x, y], [nx, ny], 1.11, 36.74, 0.69));
}

const openings = [
  pointedNiche([-35.16, 1.32], [-1, 0], 1.59, 25.98, 29.46, 0.75, 0.46),
  pointedNiche([-34.91, 1.37], [-1, 0], 0.56, 37.85, 39.26, 0.26, 0.29),
  pointedNiche([0.60, -14.08], [0, -1], 3.51, 30.27, 38.80, 1.34, 0.56),
  pointedNiche([0.30, 17.42], [0, 1], 3.57, 29.49, 38.98, 1.37, 0.58),
  pointedNiche([6.12, 19.42], [0, 1], 1.27, 25.91, 28.80, 0.53, 0.43),
  pointedNiche([17.27, -17.45], [0, -1], 1.20, 26.10, 29.05, 0.50, 0.39),
];

for (const [normal, face, other] of [
  [[-1, 0], -34.91, 1.31], [[1, 0], -26.18, 1.31],
  [[0, -1], -3.37, -30.52], [[0, 1], 5.99, -30.52],
]) {
  const xFace = normal[0] !== 0;
  for (const offset of [-2.27, 2.27]) {
    const p = xFace ? [face, other + offset] : [other + offset, face];
    openings.push(pointedNiche(p, normal, 1.48, 41.14, 43.57, 0.83, 0.49));
  }
  openings.push(roundNiche(xFace ? [face, other] : [other, face], normal, 0.77, 43.50, 0.35));
}

for (const [y, sign] of [[-3.66, -1], [6.65, 1]]) {
  for (const x of [-21.26, -11.67]) {
    openings.push(pointedNiche([x, y], [0, sign], 2.02, 29.11, 36.06, 1.47, 0.54));
  }
}
for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4;
  const normal = [Math.cos(a), Math.sin(a)];
  const p = crossingCentre.map((coordinate, axis) => coordinate + normal[axis] * 7.30 * Math.cos(Math.PI / 8));
  openings.push(pointedNiche(p, normal, 1.74, 42.04, 44.71, 0.69, 0.40));
  if (i % 2 !== 0) continue;
  const riderFace = riderCentre.map((coordinate, axis) => coordinate + normal[axis] * 0.91 * Math.cos(Math.PI / 8));
  openings.push(pointedNiche(riderFace, normal, 0.59, 42.38, 44.48, 0.31, 0.20));
}

for (const [outline, sill, head, width] of [[apse, 28.39, 34.18, 1.76],
  [northApse, 28.38, 33.15, 1.47], [southApse, 28.38, 33.15, 1.47]]) {
  for (let i = 0; i < outline.length - 1; i++) {
    const [x0, y0] = outline[i], [x1, y1] = outline[i + 1];
    const length = Math.hypot(x1 - x0, y1 - y0);
    const normal = [(y1 - y0) / length, -(x1 - x0) / length];
    const p = [(x0 + x1) / 2, (y0 + y1) / 2];
    openings.push(pointedNiche(p, normal, width, sill, head, 0.91, 0.41));
    if (outline === apse) openings.push(roundNiche(p, normal, 0.53, 27.05, 0.32));
  }
}
openings.push(pointedNiche([-10.98, 12.52], [-1, 0], 1.35, 28.22, 33.34, 0.69, 0.42));
for (const x of [8.98, 12.28]) {
  openings.push(pointedNiche([x, 16.88], [0, 1], 1.38, 28.27, 33.18, 0.73, 0.40));
}

const solid = union([
  nave, tower, crossing, ...transepts, ...turrets, choir, ...sideChapels,
  ...westAisles, stairTower, ...annexes, ...dormers, rider, ...piers,
]).subtract(union(openings));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Sint-Nicolaaskerk (Denekamp)",
    origin, xAxis, groundHeight: groundNap, groundOffsetMetres: 0,
    groundSamplePoints: [[-37, 0], [-35, 8], [-29, -6], [-20, 8], [-15, -6], [16, -20], [21, -16], [25, 1], [9, 18], [-3, 18.5]],
    replacesBuildings: ["NL.IMBAG.Pand.1774100000251343"],
    description: "Middeleeuws schip en westtoren met een oostelijke centraalbouw, achtkante tamboer, vier hoektorentjes en een driedelig koor.",
    realWorld: {
      schipnokM: z(naveRidge), torenspitsM: spireTop[2], vieringkapM: crossingRoofTop[2],
      koorruiterM: z(46.43), ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 66.350,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1774100000251343",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/508941",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/12330",
      "https://commons.wikimedia.org/wiki/Category:Saint_Nicholas_Church_(Denekamp)",
    ],
  },
});
