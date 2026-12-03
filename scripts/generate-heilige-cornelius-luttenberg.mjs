// De Heilige Corneliuskerk in Luttenberg, met de aangebouwde pastorie
// in hetzelfde BAG-pand. +X loopt vanaf de straat naar het koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "heilige-cornelius-luttenberg";
const origin = [221729.25, 491135.10];
const angle = -147.696 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 9.67;
const base = -0.75;
const z = nap => nap - groundNap;
const footprint = (front, back, left, right) => rect(front, left, back, right);

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, bottom, 33));
}

const nave = roofed(footprint(-17.72, 2.03, -5.40, 5.37),
  [[-0.013, 1.004, 21.706], [-0.001, -0.994, 21.908]]);
const northAisle = roofed([[-20.19, 6.46], [-19.30, 3.78], [-16.49, 2.30], [-0.93, 2.40],
  [-0.93, 9.15], [-18.74, 9.12], [-19.32, 8.97]], [
  [-0.006, 1.014, 12.797], [0.006, -0.995, 26.251], [1.057, -0.103, 38.752], [-1.005, -0.009, 15.489],
]);
const southAisle = roofed([[-20.19, -6.78], [-19.27, -3.69], [-16.63, -2.29], [-1.43, -2.31],
  [-1.43, -9.74], [-19.10, -9.82]], [
  [-0.004, 1.008, 26.189], [0.001, -1.004, 13.003], [1.107, -0.121, 38.193], [-0.977, -0.009, 15.592],
]);

const transept = roofed([[-2.64, -8.97], [2.91, -9.02], [5.26, -8.53], [5.36, -4.55],
  [5.56, -4.32], [5.57, 4.12], [4.78, 9.18], [-0.98, 9.17], [-2.64, 7.72]], [
  [-1.502, -0.008, 24.447], [1.512, 0.017, 19.396], [0.009, 1.549, 29.897], [0.001, -1.488, 29.731],
]);
const choir = roofed([[3.91, -4.54], [8.64, -4.61], [9.07, -3.96], [11.22, -2.37], [11.20, 1.26],
  [8.56, 3.13], [8.84, 3.97], [3.91, 4.12]], [
  [-0.075, 1.466, 22.097], [-0.060, -1.449, 22.333],
  [-0.873, 1.072, 28.266], [-1.704, -0.021, 35.838], [-0.844, -1.358, 28.789],
]);

// Zijaanbouw en het tussenlid naar de pastorie volgen de contour in hetzelfde BAG-object.
const links = [
  roofed([[-5.83, -12.68], [2.10, -12.62], [2.07, -9.87], [3.29, -9.86], [3.28, -8.55],
    [-5.79, -8.49]], [[0.019, 0.04, 12.644]]),
  roofed([[0.55, 7.97], [0.55, 9.96], [2.38, 9.96], [2.38, 14.21], [9.67, 14.41],
    [9.67, 11.63], [11.67, 11.63], [11.67, 3.98], [8.63, 3.97], [8.39, 3.15], [6.24, 3.23]],
    [[-0.002, -0.002, 13.516]]),
  roofed([[5.22, -4.61], [8.77, -4.60], [9.32, -4.37], [9.29, -3.36], [5.22, -3.39]],
    [[0.009, -0.074, 13.315]]),
];

const pastorie = [
  roofed(footprint(2.01, 9.94, 13.91, 29.34),
    [[0.904, 0.004, 14.674], [-0.906, -0.004, 24.815]]),
  roofed([[6.20, 21.22], [15.52, 21.29], [18.03, 21.24], [18.03, 29.85],
    [12.83, 29.85], [12.83, 29.34], [6.20, 29.35]],
    [[-0.003, 0.847, -2.576], [0.008, -0.864, 41.333]]),
  roofed(footprint(9.58, 18.03, 15.92, 22.97), [
    [-0.004, 0.873, -0.614], [-0.013, -0.907, 32.649], [-0.041, -0.006, 16.271], [-0.907, -0.013, 29.719],
  ]),
  roofed(footprint(13.30, 17.59, 12.31, 16.28), [[0.021, 0.011, 12.32]]),
  roofed(footprint(12.80, 18.03, 29.60, 33.21), [[0.018, -0.027, 13.33]]),
  prism(footprint(5.05, 5.99, 21.59, 22.47), z(19.09), z(20.45)),
];

function clippedSquare([x, y], half, clip) {
  const corner = half - clip;
  return [[x - half, y - corner], [x - corner, y - half], [x + corner, y - half], [x + half, y - corner],
    [x + half, y + corner], [x + corner, y + half], [x - corner, y + half], [x - half, y + corner]];
}
const towerCentre = [-18.00, -0.10];
const square = footprint(-20.20, -14.91, -2.65, 2.20);
const gallery = clippedSquare(towerCentre, 2.68, 0.88);
const cap = clippedSquare(towerCentre, 2.78, 0.93);
const spireTop = [-18.04, -0.09, z(38.76)];
const tower = union([
  hull([...ring3(square, base), ...ring3(square, z(18.86)),
    ...ring3(footprint(-20.26, -15.18, -2.60, 2.31), z(20.65))]),
  hull([...ring3(footprint(-20.14, -15.23, -2.53, 2.18), z(19.76)), ...ring3(gallery, z(21.33)), ...ring3(gallery, z(27.08))]),

  hull([...ring3(clippedSquare(towerCentre, 2.63, 0.89), z(26.76)),
    ...ring3(cap, z(27.29)), ...ring3(clippedSquare(towerCentre, 1.96, 0.65), z(30.12))]),
  hull([...ring3(clippedSquare(towerCentre, 1.98, 0.63), z(29.95)), spireTop]),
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

const piers = [];
for (const [wall, side, xs] of [[9.13, 1, [-15.26, -10.58, -5.80]], [-9.77, -1, [-15.27, -10.49, -5.98]]]) {
  for (const x of xs) piers.push(buttress([x, wall], [0, side], 0.96, 16.28, 0.73));
}
for (const [p, normal, top, reach] of [
  [[-20.15, 2.15], [-1, 0], 18.83, 0.62], [[-20.15, -2.56], [-1, 0], 18.83, 0.62],
  [[-19.07, 8.98], [-0.6, 0.8], 16.67, 0.60], [[-19.01, -9.55], [-0.6, -0.8], 16.68, 0.59],
  [[5.26, -8.52], [0.54, -0.84], 16.07, 0.67], [[11.14, -2.15], [0.88, -0.475], 16.34, 0.95],
  [[11.13, 1.55], [0.73, 0.68], 16.38, 0.89], [[8.46, 3.42], [0.29, 0.96], 16.42, 0.50],
]) {
  piers.push(buttress(p, normal, 0.94, top, reach));
}

// Halfronde wijzerplaatnissen liggen in de afgeplatte hoeken van het klokkenhuis.
const reveals = [];
for (const [face, normal, tangent] of [
  [[-20.68, -0.10], [-1, 0], [0, 1]], [[-15.32, -0.10], [1, 0], [0, 1]],
  [[-18.00, 2.58], [0, 1], [1, 0]], [[-18.00, -2.78], [0, -1], [1, 0]],
]) {
  for (const side of [-1, 1]) {
    const p = face.map((n, i) => n + tangent[i] * side * 0.79);
    reveals.push(opening(p, normal, 1.03, 21.86, 26.30, 1.24, 0.45, true));
  }
}
for (const [x, y] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
  const p = [towerCentre[0] + x * 2.24, towerCentre[1] + y * 2.24];
  const normal = [x * Math.SQRT1_2, y * Math.SQRT1_2];
  reveals.push(cutProfile(p, normal, circle([0, 26.31], 0.61, 20), 0.30, () => true));
}
for (const [wall, side] of [[9.13, 1], [-9.77, -1]]) {
  for (const x of [-17.15, -12.85, -8.32, -3.44]) {
    reveals.push(opening([x, wall], [0, side], 1.97, 11.39, 16.30, 1.28, 0.43, true));
  }
}
reveals.push(
  opening([-20.18, -0.16], [-1, 0], 2.46, 12.48, 17.50, 1.49, 0.53, true),
  opening([-20.18, -0.16], [-1, 0], 1.67, 9.71, 12.41, 0.57, 0.49),
  opening([-19.88, 6.56], [-1, 0], 1.76, 11.94, 16.26, 1.25, 0.42, true),
  opening([-19.94, -6.68], [-1, 0], 1.73, 11.94, 16.20, 1.25, 0.42, true),
  opening([11.21, -0.56], [1, 0], 1.31, 11.28, 15.10, 0.97, 0.34, true),
  opening([10.25, -2.95], [0.62, -0.78], 1.18, 11.31, 15.12, 0.97, 0.34, true),
  opening([10.04, 2.08], [0.64, 0.77], 1.16, 11.31, 15.20, 0.97, 0.34, true),
);

for (const y of [15.54, 18.48, 21.52, 24.44, 27.42]) {
  reveals.push(opening([2.01, y], [-1, 0], 1.28, 13.81, 15.47, 0.15, 0.32));
  reveals.push(opening([2.01, y], [-1, 0], 1.31, 10.77, 12.60, 0.16, 0.32));
}
for (const x of [7.31, 10.52, 14.00, 16.66]) {
  const hasAnnex = x > 12.80;
  const wall = hasAnnex ? 29.85 : 29.34;
  reveals.push(opening([x, wall], [0, 1], 1.25, 13.52, 15.18, 0.13, 0.31));
  if (!hasAnnex) reveals.push(opening([x, wall], [0, 1], 1.27, 10.71, 12.59, 0.15, 0.31));
}
const solid = union([nave, northAisle, southAisle, transept, choir, tower, ...piers, ...links, ...pastorie])
  .subtract(union(reveals));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Heilige Cornelius (Luttenberg)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-23.0, -0.1], [-22.3, -7.5], [-22.1, 7.4], [-14.0, 11.4], [-5.6, 11.5],
      [-13.4, -11.8], [-7.3, -12.3], [4.1, -11.5], [12.6, -0.4], [19.9, 28.1]],
    replacesBuildings: ["NL.IMBAG.Pand.0177100000207402"],
    description: "Driebeukige neogotische hallenkerk met achtkantig klokkenhuis, slanke spits en aangebouwde pastorie.",
    realWorld: { kapnokM: 12.39, torenspitsM: 29.09, ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 39.87 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0177100000207402",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://reliwiki.nl/index.php/Luttenberg,_Butzelaarstraat_22_-_Cornelius",
      "https://www.dbnl.org/tekst/sten009monu03_01/sten009monu03_01_0085.php",
      "https://parelenkerk.nl/wp-content/uploads/2024/10/20240515_Procesverslag.pdf#page=5",
      "https://commons.wikimedia.org/wiki/File:Luttenberg-butzelaarstraat-254437.jpg",
    ],
  },
});
