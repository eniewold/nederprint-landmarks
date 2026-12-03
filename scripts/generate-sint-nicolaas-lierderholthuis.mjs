// Sint Nicolaas in Lierderholthuis. Zaalkerk van H.J. Wennekers en
// westtoren met ingesnoerde spits. +X loopt van toren naar koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-nicolaas-lierderholthuis";
const origin = [209720, 494567];
const angle = -40.038 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.26;
const base = -0.55;
const z = nap => nap - groundNap;
const footprint = (west, east, south, north) => rect(west, south, east, north);

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, bottom, 33));
}

const naveNorth = 5.96;
const naveSouth = -4.64;
const mainRoof = [[-0.003, 1.315, 20.88], [0.002, -1.317, 22.747]];
const nave = roofed(footprint(-14.35, 16.61, naveSouth, naveNorth), mainRoof);
const naveEaves = hull([
  ...ring3(footprint(-14.32, 16.59, -4.60, 5.91), z(14.55)),
  [-14.45, -4.94, z(15.00)], [16.54, -4.94, z(14.93)],
  [-14.45, 6.27, z(14.93)], [16.54, 6.27, z(14.99)],
  [-14.45, 0.70, z(21.86)], [16.54, 0.70, z(21.84)],
]);
const apse = roofed([[13.32, -4.62], [17.42, -4.53], [19.67, -2.01], [20.00, -1.07], [20.00, 2.23],
  [19.67, 3.19], [17.31, 5.64], [16.38, 6.00], [13.32, 5.98]],
  [...mainRoof, [-1.031, 0.717, 36.228], [-1.003, -0.789, 36.931], [-1.167, -0.027, 38.312]]);

const additions = [
  roofed(footprint(-8.57, 4.93, -6.53, -4.38), [[-0.005, 0.567, 9.377]]),
  roofed(footprint(4.76, 13.35, -10.23, -4.55), [[0.021, 1.812, 24.734], [-0.008, -1.72, -2.961]]),
  roofed([[13.08, -9.83], [13.36, -9.70], [14.52, -8.92], [14.69, -6.92],
    [13.35, -6.14], [13.08, -6.20]], [[-0.109, 0.038, 8.114]]),
  roofed(footprint(-12.63, -9.26, -5.99, -4.46), [[0.945, -0.52, 14.166], [-1.169, -0.752, -9.947]]),
  roofed(footprint(-12.56, -9.37, 5.78, 7.23), [[0.88, 0.331, 14.06], [-1.035, 0.634, -8.819]]),
];

const chimney = union([
  prism(footprint(2.62, 3.55, -5.93, -4.52), z(5.43), z(17.91)),
  hull([...ring3(footprint(2.67, 3.50, -5.86, -4.55), z(17.53)),
    ...ring3(footprint(2.55, 3.66, -6.03, -4.45), z(18.14))]),
]);
const capDormer = hull([...ring3(footprint(17.51, 18.91, -0.20, 1.12), z(16.00)),
  ...ring3(footprint(17.51, 18.91, -0.20, 1.12), z(17.01)),
  [18.91, 0.46, z(17.76)], [17.51, 0.46, z(18.38)]]);

const towerWest = -20.18;
const towerEast = -13.13;
const towerSouth = -2.23;
const towerNorth = 3.28;
const towerFoot = footprint(towerWest, towerEast, towerSouth, towerNorth);
const towerTop = footprint(-19.89, -13.24, -2.52, 3.58);
const towerCentre = [-16.41, 0.52];
const oct = r => circle(towerCentre, r, 8, Math.PI / 8);
const spireTop = [-16.38, 0.41, z(40.98)];
const tower = union([
  hull([...ring3(towerFoot, base), ...ring3(footprint(-20.10, -13.13, -2.27, 3.34), z(15.28))]),
  hull([...ring3(footprint(-20.05, -13.19, -2.20, 3.29), z(14.68)), ...ring3(towerTop, z(25.70))]),
  hull([...ring3(footprint(-19.85, -13.31, -2.47, 3.53), z(25.39)),
    ...ring3(footprint(-20.02, -13.05, -2.74, 3.83), z(25.96)),
    ...ring3(oct(2.23), z(29.18))]),
  hull([...ring3(oct(2.25), z(28.98)), spireTop]),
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
for (const [wall, side, xs] of [[naveNorth, 1, [-13.84, -8.10, -2.59, 2.95, 8.61, 12.81]],
  [naveSouth, -1, [-13.80, -8.13, -2.59, 2.95, 8.60, 12.84]]]) {
  for (const x of xs) piers.push(buttress([x, wall], [0, side], 0.97, 14.78, 1.14));
}

for (const [p, normal] of [
  [[17.01, 5.75], [0.343, 0.939]], [[19.85, 2.68], [0.392, 0.920]],
  [[19.85, -1.52], [0.404, -0.915]], [[17.06, -4.57], [0.166, -0.986]],
]) {
  piers.push(buttress(p, normal, 0.99, 14.99, 1.16));
}

// De schuin afgedekte verjongingen vormen de grote torensteunberen.
function towerPier(x, wall, side) {
  const section = [[0, 1.12], [5.21, 1.12], [5.91, 0.88], [14.77, 0.88],
    [15.49, 0.71], [19.64, 0.71], [20.36, 0.54], [24.77, 0.54], [25.47, 0]];
  return union(section.slice(1).map(([high, top], i) => {
    const [low, reach] = section[i];
    const shape = extension => footprint(x - 0.55, x + 0.55,
      wall + Math.min(-side * 0.36, side * extension),
      wall + Math.max(-side * 0.36, side * extension));
    return hull([...ring3(shape(reach), i ? z(low) - 0.025 : base),
      ...ring3(shape(top), z(high) + 0.025)]);
  }));
}
for (const x of [-18.57, -14.33]) {
  piers.push(towerPier(x, towerNorth, 1), towerPier(x, towerSouth, -1));
}

const reveals = [];
for (const [wall, side] of [[naveNorth, 1], [naveSouth, -1]]) {
  for (const x of [-10.91, -5.34, 0.18, 5.76, 10.77, 14.88]) {
    reveals.push(opening([x, wall], [0, side], 2.12, 5.84, 13.90, 1.85, 0.60, true));
  }
}
for (const [point, normal, width] of [
  [[18.55, -3.27], [0.746, -0.666], 1.94], [[20.00, 0.58], [1, 0], 1.75],
  [[18.54, 4.41], [0.722, 0.691], 1.94],
]) {
  reveals.push(opening(point, normal, width, 5.86, 13.93, 1.90, 0.54, true));
}
for (const x of [6.26, 8.92, 11.63]) {
  reveals.push(opening([x, -10.23], [0, -1], 0.94, 3.42, 5.78, 0.48, 0.32, true));
}
reveals.push(
  opening([4.76, -8.02], [-1, 0], 1.45, 2.70, 5.61, 0.73, 0.42, true),
  opening([4.76, -8.02], [-1, 0], 0.95, 6.77, 8.39, 0.27, 0.24),
  opening([18.91, 0.46], [1, 0], 0.92, 16.32, 17.30, 0.22, 0.27),
  opening([towerWest, 0.54], [-1, 0], 2.40, 2.59, 7.56, 1.73, 0.63, true),
  opening([towerWest + 0.52, 0.54], [-1, 0], 1.83, 2.59, 5.57, 0.10, 0.45),
  opening([towerWest + 0.04, 0.54], [-1, 0], 2.77, 8.48, 17.14, 2.16, 0.66, true),
);
for (const [point, normal, dial] of [
  [[-19.93, 0.50], [-1, 0], true], [[-13.25, 0.51], [1, 0], false],
  [[-16.53, 3.52], [0, 1], true], [[-16.53, -2.46], [0, -1], true],
]) {
  reveals.push(opening(point, normal, 1.80, 19.42, 23.78, 1.34, 0.53, true));
  if (dial) reveals.push(cutProfile(point, normal, circle([0, 24.62], 0.59, 20), 0.26, () => true));
}
const solid = union([nave, naveEaves, apse, ...additions, chimney, capDormer, tower, ...piers]).subtract(union(reveals));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Sint Nicolaas (Lierderholthuis)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-23.1, 0.52], [-19.0, -7.0], [-9.1, -8.7], [4.6, -12.1], [15.0, -12.4],
      [23, 0.50], [15.2, 9.4], [4.0, 9.2], [-9.2, 8.9]],
    replacesBuildings: ["NL.IMBAG.Pand.0177100000198399"],
    description: "Neogotische zaalkerk met veelhoekig koor, lage zuidelijke sacristie en vierkante toren met ingesnoerde spits.",
    realWorld: { kapnokM: 19.60, torenspitsM: 38.72, ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 41.78 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0177100000198399",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.raalte.nl/lierderholthuis",
      "https://www.dorpsarchiefheino.nl/archief/dorpsarchiefheino/documentarchief/17665344004445013.pdf#page=44",
      "https://reliwiki.nl/index.php/Lierderholthuis,_Kerkslagen_1_-_Nicolaas",
      "https://commons.wikimedia.org/wiki/File:Overzicht_zuidwestgevel_met_kerktoren_-_Lierderholthuis_-_20350771_-_RCE.jpg",
    ],
  },
});
