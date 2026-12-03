// Sint Sebastianus, Hellendoorn. Schip en westtoren van Alfred Tepe,
// uitgebreid met dwarsschip en koor naar ontwerp van C.A. Hardeman.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-sebastianus-hellendoorn";
const origin = [227472, 489864];
const angle = 3.66 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 11.31;
const base = -1.08;
const z = nap => nap - groundNap;
const bagId = "NL.IMBAG.Pand.0163100000522910";
const footprint = (west, east, south, north) => rect(west, south, east, north);

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, bottom, 33));
}

const naveSouth = -14.31;
const naveNorth = 0.20;
const naveRoof = [[-0.007, 1.18, 37.47], [-0.007, -1.19, 20.48]];
const nave = roofed(footprint(-18.05, 8.52, naveSouth, naveNorth), naveRoof);
const naveEaves = hull([
  ...ring3(footprint(-18.02, 8.49, -14.24, 0.12), z(20.13)),
  [-18.16, -14.59, z(20.70)], [8.52, -14.59, z(20.50)],
  [-18.16, 0.48, z(20.69)], [8.52, 0.48, z(20.50)],
  [-18.16, -7.17, z(29.00)], [8.52, -7.17, z(28.91)],
]);

const transeptRidge = 28.47;
const transept = roofed([[1.40, -17.58], [13.84, -17.58], [13.84, -14.38], [12.85, -12.22],
  [12.85, -2.44], [11.16, 0.85], [11.16, 2.96], [1.40, 2.96]],
  [[1.24, 0, 18.37], [-1.23, 0, 38.64]]);
const choir = roofed([[8.11, -14.35], [17.28, -14.35], [17.28, -12.52], [19.25, -12.39],
  [21.64, -11.10], [23.49, -9.43], [23.49, -5.74], [21.60, -4.13], [19.38, -3.03],
  [17.29, -2.39], [17.29, -1.97], [8.11, -1.97]],
  [[0.008, 1.19, 36.41], [0.008, -1.19, 18.40],
    [-1.43, -0.46, 49.72], [-1.43, 0.47, 57.06], [-1.23, 0, 48.14]]);
// De topgevel tussen het koordak en het afgeschuinde dak van de apsis.
const choirGable = roofed(footprint(17.91, 18.72, -12.21, -2.98),
  [[0, 1.24, 37.02], [0, -1.26, 18.07]]);
const annexes = [
  roofed(footprint(13.45, 17.23, -16.21, -12.56),
    [[0.015, 1.44, 39.80], [-1.12, -0.02, 35.17], [1.17, -0.02, -0.08]]),
  roofed([[10.83, 2.78], [13.67, 2.79], [13.67, 7.69], [11.16, 7.69], [11.16, 2.85]],
    [[-0.035, -0.015, 15.14]]),
  roofed([[13.67, 2.37], [17.27, 2.37], [17.27, 2.59], [19.23, 2.59], [19.23, 9.50], [13.67, 9.50]],
    [[1.20, -0.02, -0.94], [-1.23, 0.03, 38.91], [0.01, 1.42, 12.31], [-0.01, -1.53, 29.61]]),
  roofed([[1.40, 0.01], [3.15, 0.01], [3.15, 3.08], [1.40, 3.08]], [[0.46, 0, 13.36]]),
  roofed([[-22.50, 12.36], [-14.63, 3.84], [-17.15, 3.84], [-17.25, 0.07], [-12.21, 0.07], [-12.21, 4.68], [-12.66, 7.02],
    [-20.72, 13.68]], [[-0.007, -0.006, 14.67]]),
  roofed([[-20.62, 13.46], [-14.89, 18.71], [-8.04, 11.29], [-13.72, 6.03]],
    [[0.195, 0.179, 15.551], [-0.236, -0.219, 14.749]]),
];
const chimney = hull([...ring3(footprint(16.66, 17.77, -2.18, -1.25), base),
  ...ring3(footprint(16.66, 17.77, -2.18, -1.25), z(22.95)),
  ...ring3(footprint(16.74, 17.69, -2.10, -1.33), z(23.27))]);

const towerWest = -23.17;
const towerEast = -17.61;
const towerSouth = -9.47;
const towerNorth = -4.15;
const towerCentre = [-20.33, -6.79];
const towerFoot = footprint(towerWest, towerEast, towerSouth, towerNorth);
const towerUpper = footprint(-22.96, -17.93, -9.38, -4.25);
const shaft = union([
  prism(towerFoot, base, z(24.23)),
  hull([...ring3(footprint(-23.10, -17.76, -9.42, -4.19), z(23.79)), ...ring3(towerUpper, z(33.58))]),
]);
const octSpire = (radius) => circle(towerCentre, radius, 8, Math.PI / 8);
const spireTop = [-20.28, -6.78, z(50.01)];
const towerRoof = union([
  hull([...ring3(footprint(-22.90, -17.99, -9.32, -4.31), z(33.32)),
    ...ring3(footprint(-23.08, -17.79, -9.58, -4.09), z(33.70)), ...ring3(octSpire(2.41), z(36.75))]),
  hull([...ring3(octSpire(2.43), z(36.52)), spireTop]),
]);
const stairs = [
  hull([...ring3([[-19.91, -8.94], [-17.15, -9.32], [-17.23, -10.73], [-18.10, -11.40],
    [-19.45, -11.40], [-20.00, -10.79]], base), ...ring3(circle([-18.62, -10.08], 1.36, 8), z(23.22)),
    [-18.47, -10.06, z(25.86)]]),
  roofed([[-21.08, -3.11], [-19.48, -1.01], [-19.12, 0.35], [-17.75, 0.35], [-16.92, -0.95],
    [-16.87, -4.44], [-20.88, -4.38]], [[1.08, -1.58, 36.54], [-1.12, 0, 2.76], [0, 1.19, 25.56]]),
];

const lantern = [13.85, -7.53];
const lanternRing = (radius) => circle(lantern, radius, 6, Math.PI / 6);
const roofRider = union([
  prism(lanternRing(0.82), z(25.22), z(28.67)),
  hull([...ring3(lanternRing(0.77), z(28.48)), ...ring3(lanternRing(1.05), z(28.91)),
    [13.85, -7.53, z(31.18)]]),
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
for (const [wall, side, xs] of [[naveSouth, -1, [-17.56, -12.60, -7.54, -2.51]], [naveNorth, 1, [-11.83, -7.45, -2.38]]]) {
  for (const x of xs) piers.push(buttress([x, wall], [0, side], 0.92, 20.21, 0.92));
}
for (const [p, normal, head, reach] of [
  [[2.55, -17.58], [0, -1], 21.23, 0.71], [[13.53, -17.49], [0, -1], 21.01, 0.84],
  [[13.85, -17.30], [1, 0], 20.89, 0.77], [[2.85, 2.95], [0, 1], 21.21, 0.83],
  [[10.76, 2.94], [0, 1], 22.50, 0.48], [[-22.81, -4.66], [-Math.SQRT1_2, Math.SQRT1_2], 25.07, 0.91],
  [[-22.79, -8.99], [-Math.SQRT1_2, -Math.SQRT1_2], 24.91, 0.85],
  [[21.58, -11.11], [0.56, -0.83], 22.63, 0.82], [[23.43, -9.15], [1, 0], 20.29, 0.68],
  [[23.44, -6.02], [1, 0], 20.47, 0.65], [[21.71, -4.06], [0.63, 0.776], 22.38, 0.81],
]) {
  piers.push(buttress(p, normal, 0.91, head, reach));
}

// Twee kleine dakkapellen per dakvlak, met hun voeten in het hoofddak.
const dormers = [];
const dormerReveals = [];
for (const [front, side] of [[-12.65, -1], [-1.62, 1]]) {
  for (const x of [-12.55, -6.75]) {
    const back = front - side * 1.62;
    const foot = footprint(x - 0.55, x + 0.55, Math.min(front, back), Math.max(front, back));
    dormers.push(hull([
      ...ring3(foot, z(21.33)),
      ...ring3(foot, z(23.03)),
      [x, front, z(23.80)], [x, back, z(24.03)],
    ]));
    dormerReveals.push(opening([x, front], [0, side], 0.58, 22.83, 23.55, 0.22, 0.21, true));
  }
}
// Ramen en galmgaten zijn diepe blinde nissen met schuin oplopende dagkanten.
const reveals = [];
for (const [wall, side, xs] of [[naveSouth, -1, [-15.18, -10.07, -5.17, -0.42]], [naveNorth, 1, [-14.81, -9.90, -4.98, -0.34]]]) {
  for (const x of xs) reveals.push(opening([x, wall], [0, side], 2.11, 14.80, 19.51, 1.33, 0.44, true));
}
for (const [wall, side] of [[-17.58, -1], [2.96, 1]]) {
  reveals.push(opening([8.18, wall], [0, side], 2.71, 13.20, 22.48, 1.89, 0.48, true));
  for (const x of [7.71, 8.64]) {
    reveals.push(opening([x, wall], [0, side], 0.91, 23.70, 26.65, 0.67, 0.27, true));
  }
}
for (const [p, n, w, top] of [
  [[22.59, -10.31], [0.673, -0.740], 1.82, 20.34], [[23.49, -7.64], [1, 0], 1.79, 20.58],
  [[22.62, -5.00], [0.649, 0.761], 1.78, 20.30], [[20.56, -3.61], [0.452, 0.892], 1.55, 20.61],
  [[20.46, -11.76], [0.477, -0.879], 1.60, 20.58],
]) {
  reveals.push(opening(p, n, w, 14.53, top, 1.27, 0.42, true));
}
reveals.push(
  opening([towerWest, -6.78], [-1, 0], 2.31, 11.91, 16.30, 0.93, 0.47, true),
  opening([towerWest, -6.78], [-1, 0], 2.51, 17.32, 23.64, 1.68, 0.57, true),
  opening([19.23, 6.19], [1, 0], 0.96, 12.61, 14.72, 0.67, 0.32, true),
  opening([15.05, 9.50], [0, 1], 1.06, 12.56, 14.76, 0.66, 0.32, true),
  opening([17.87, 9.50], [0, 1], 1.06, 12.56, 14.76, 0.66, 0.32, true),
  opening([17.23, -14.93], [1, 0], 0.98, 12.86, 15.69, 0.64, 0.34, true),
);
for (const [p, n] of [
  [[-22.99, -6.79], [-1, 0]], [[-17.91, -6.79], [1, 0]],
  [[-20.42, -9.39], [0, -1]], [[-20.42, -4.24], [0, 1]],
]) {
  for (const tangent of [-1.19, 0, 1.19]) {
    const point = [p[0] - n[1] * tangent, p[1] + n[0] * tangent];
    reveals.push(opening(point, n, 0.92, 29.13, 31.91, 1.03, 0.40, true));
    reveals.push(opening(point, n, 0.93, 24.89, 28.19, 1.14, 0.27, true));
  }
  reveals.push(cutProfile(p, n, circle([0, 32.68], 0.64, 18), 0.30, () => true));
}
for (let i = 0; i < 6; i++) {
  const face = i * Math.PI / 3;
  const normal = [Math.cos(face), Math.sin(face)];
  const point = [lantern[0] + 0.71 * normal[0], lantern[1] + 0.71 * normal[1]];
  reveals.push(opening(point, normal, 0.55, 27.35, 28.43, 0.37, 0.13, true));
}
const solid = union([nave, naveEaves, transept, choir, choirGable, ...annexes, chimney, shaft,
  ...stairs, towerRoof, roofRider, ...piers, ...dormers]).subtract(union([...reveals, ...dormerReveals]));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Sint Sebastianus (Hellendoorn)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-25, -7], [-22.7, -11.2], [-12, -16], [0, -16], [4, -19], [14, -19],
      [25, -7], [24, -3], [4, 5]],
    replacesBuildings: [bagId],
    description: "Neogotische kruiskerk met vierkante westtoren, ingesnoerde spits, dakruiter en driezijdig gesloten koor.",
    realWorld: { kapnokM: z(29.00), dwarsschipnokM: z(transeptRidge), torenspitsM: spireTop[2],
      dakruiterM: z(31.18), ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 51.44 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0163100000522910",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://sintmarcellinus.nl/hellendoorn/over-de-geloofsgemeenschap/geschiedenis/",
      "https://www.hellendoorn.nl/direct-regelen/sport-cultuur-en-onderwijs/cultuur/monumenten/",
      "https://www.dbnl.org/tekst/sten009monu03_01/sten009monu03_01_0050.php",
      "https://reliwiki.nl/index.php/Hellendoorn,_Bibenstraat_36_-_Sebastianus",
    ],
  },
});
