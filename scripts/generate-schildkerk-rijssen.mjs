// De Schildkerk in Rijssen, driebeukige hallenkerk met een neoclassicistisch westfront.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "schildkerk-rijssen";
const origin = [232400, 480580];
const angle = 4.859 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 14.47;
const base = -0.57;
const z = nap => nap - groundNap;
const footprint = (west, east, south, north) => rect(west, south, east, north);

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, bottom, 33));
}

// Twee naastgelegen langskappen eindigen in driezijdig gesloten koren.
const northNave = roofed([[-16.18, -0.56], [7.73, -0.60], [10.79, 0.58], [10.79, 1.15], [13.52, 1.15],
  [16.25, 3.54], [16.57, 4.34], [16.55, 7.38], [16.22, 8.10], [14.03, 10.36],
  [10.62, 10.45], [10.58, 11.55], [-16.18, 11.57]], [
    [0.002, 1.683, 22.88], [-0.039, -1.524, 41.482], [1.234, 0.020, 44.722],
    [-1.585, 1.484, 45.373], [-1.596, -1.514, 63.047], [-2.525, 0.005, 66.822],
  ]);
const middleNave = roofed([[-16.28, -6.52], [-15.69, -7.09], [8.78, -6.97], [9.44, -6.12], [10.27, -5.83],
  [11.77, -3.32], [11.75, -1.23], [11.29, -0.01], [10.58, 0.78], [9.09, 1.59],
  [7.66, 1.70], [-16.28, 1.79]], [
    [-0.003, 1.623, 35.715], [-0.024, -1.691, 28.514], [1.198, -0.036, 44.191],
    [-2.273, 1.051, 55.13], [-2.049, -1.439, 47.568], [-2.78, -0.018, 57.49],
  ]);

const southOuter = -14.13;
const southBays = [
  roofed(footprint(-10.56, -5.65, southOuter, -4.25), [[1.675, -0.036, 42.714],
    [-1.681, -0.016, 15.776]]),
  roofed(footprint(-5.74, -0.90, southOuter, -4.02), [[1.693, -0.028, 34.901],
    [-1.693, -0.022, 23.701]]),
  roofed(footprint(-0.96, 3.87, southOuter, -4.12), [[1.617, -0.033, 26.745],
    [-1.635, 0.007, 32.028]]),
  roofed([[3.68, southOuter], [6.82, -14.19], [7.55, -13.91], [8.63, -12.60], [8.76, -11.81],
    [8.80, -6.54], [3.68, -6.55]], [
    [-0.083, 1.199, 42.004], [-0.004, -1.322, 15.857], [-1.259, 0.048, 36.205],
  ]),
];

const sideRooms = [
  roofed([[-15.98, -12.19], [-13.80, -12.19], [-13.78, -13.87], [-10.45, -13.84],
    [-10.45, -6.29], [-15.98, -6.43]], [[0.543, 0.003, 30.06], [0.024, 1.114, 34.079]]),
  roofed([[-6.69, 10.51], [4.21, 10.51], [4.21, 15.55], [3.55, 16.28], [-6.68, 16.60]], [
    [-0.006, -1.515, 45.195], [-0.013, 1.626, -0.205], [1.071, -0.010, 27.626], [-1.10, -0.018, 19.333],
  ]),
  roofed([[3.83, 10.56], [6.88, 10.56], [6.88, 14.02], [6.20, 15.54], [4.17, 15.54]],
    [[-0.042, -1.477, 42.261], [-0.003, -0.004, 20.313]]),
  roofed([[6.77, 10.33], [10.23, 10.44], [10.24, 15.23], [9.71, 16.18], [7.81, 16.36], [7.36, 16.04]],
    [[-1.767, -0.023, 40.085], [1.699, -0.020, 10.526], [0.036, -1.681, 48.928]]),
  roofed([[8.63, -7.92], [10.38, -8.13], [11.35, -7.42], [10.22, -5.85], [8.62, -5.53]],
    [[-0.353, 0.959, 32.937], [-0.82, -0.332, 29.01]]),
];

// Het neoclassicistische front met een breed fronton en Dorische pilasters.
const facade = prism(footprint(-16.42, -15.90, -6.26, 11.49), base, z(23.26));
const facadeGable = roofed(footprint(-16.51, -14.98, -6.25, 11.52),
  [[0, 0.456, 26.70], [0, -0.442, 28.93]], z(23.28));
const cornice = hull([
  ...ring3(footprint(-16.34, -15.93, -6.12, 11.43), z(22.84)),
  ...ring3(footprint(-16.69, -15.89, -6.35, 11.59), z(23.42)),
  ...ring3(footprint(-16.69, -15.89, -6.35, 11.59), z(23.61)),
]);
const pilasters = [-5.47, 0.39, 5.86, 10.81].map(y =>
  prism(footprint(-16.55, -16.20, y - 0.43, y + 0.43), base, z(23.17)));

const lowerTower = footprint(-16.38, -10.53, -0.71, 5.56);
const upperTower = footprint(-15.27, -11.61, 0.65, 4.38);
const tower = union([
  prism(lowerTower, z(23.28), z(32.44)),
  hull([...ring3(footprint(-16.25, -10.60, -0.63, 5.44), z(32.16)),
    ...ring3(footprint(-16.54, -10.35, -0.88, 5.75), z(32.62)),
    ...ring3(footprint(-16.54, -10.35, -0.88, 5.75), z(32.92)),
    ...ring3(footprint(-15.28, -11.60, 0.64, 4.42), z(33.27))]),
  prism(upperTower, z(33.05), z(38.91)),
  hull([...ring3(footprint(-15.19, -11.70, 0.75, 4.28), z(38.44)),
    ...ring3(footprint(-15.67, -11.14, 0.20, 4.83), z(39.16))]),
  hull([...ring3(footprint(-15.53, -11.34, 0.34, 4.69), z(39.06)),
    ...ring3(footprint(-15.67, -11.14, 0.20, 4.83), z(39.16)),
    ...ring3(footprint(-14.65, -12.40, 1.25, 3.70), z(39.78))]),
  hull([...ring3(footprint(-14.62, -12.43, 1.28, 3.67), z(39.76)),
    ...ring3(footprint(-14.65, -12.40, 1.25, 3.70), z(39.78)),
    ...ring3(footprint(-14.03, -13.07, 2.00, 2.99), z(40.61))]),
  hull([...ring3(footprint(-14.02, -13.08, 2.01, 2.98), z(40.59)),
    ...ring3(footprint(-14.03, -13.07, 2.00, 2.99), z(40.61)),
    [-13.62, 2.50, z(42.08)]]),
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
for (const x of [-9.95, -5.56, -0.78, 4.09]) {
  piers.push(buttress([x, southOuter], [0, -1], 0.94, 24.94, 0.99));
}
for (const [p, normal, width, reach, height] of [
  [[6.94, -13.98], [0.475, -0.88], 0.96, 0.84, 24.33], [[8.62, -12.45], [0.83, -0.558], 0.96, 0.89, 24.44],
  [[10.67, -6.54], [0.842, -0.54], 1.08, 1.33, 25.04], [[11.75, -3.75], [0.94, -0.342], 1.07, 1.52, 24.94],
  [[13.50, 1.30], [0.475, -0.88], 0.94, 0.96, 24.60], [[16.29, 3.91], [0.90, -0.436], 0.99, 1.12, 24.82],
  [[16.30, 7.84], [0.891, 0.454], 0.99, 1.14, 25.02], [[13.87, 10.35], [0.381, 0.925], 0.96, 1.14, 24.82],
  [[-15.56, 11.53], [0, 1], 0.92, 0.98, 23.59], [[-10.83, 11.53], [0, 1], 0.91, 0.98, 23.67],
]) piers.push(buttress(p, normal, width, height, reach));

const reveals = [];
for (const x of [-8.12, -3.33, 1.51]) {
  reveals.push(opening([x, southOuter], [0, -1], 2.76, 17.45, 24.74, 1.89, 0.52, true));
}
for (const [p, n, w, top] of [
  [[5.47, -14.15], [0, -1], 1.82, 24.05], [[7.82, -13.51], [0.82, -0.57], 1.60, 23.83],
  [[15.13, 2.53], [0.685, -0.729], 1.88, 24.45], [[16.56, 5.74], [1, 0], 1.97, 24.75],
  [[15.07, 9.38], [0.655, 0.756], 1.91, 24.44], [[11.75, -2.25], [1, 0], 1.52, 25.10],
  [[10.88, -4.82], [0.81, -0.59], 1.66, 24.92], [[11.06, 0.48], [0.71, 0.70], 1.59, 24.16],
]) reveals.push(opening(p, n, w, 17.44, top, 1.72, 0.54, true));

for (const x of [-13.16, -8.81, -4.14, 0.62, 5.41]) {
  reveals.push(opening([x, 11.56], [0, 1], 1.66, 20.22, 24.78, 1.19, 0.42, true));
}
for (const x of [-5.49, -2.01, 1.45]) {
  reveals.push(opening([x, 16.42 - 0.03 * x], [0.030, 1], 1.14, 16.35, 19.78, 0.50, 0.30));
}
const front = [-1, 0];
reveals.push(
  opening([-16.43, 2.94], front, 2.70, 14.76, 21.02, 1.42, 0.58),
  opening([-16.43, -2.70], front, 1.85, 16.47, 20.79, 1.00, 0.42),
  opening([-16.43, 8.44], front, 1.85, 16.47, 20.79, 1.00, 0.42),
  opening([-16.51, 2.85], front, 0.99, 25.57, 26.11, 0.36, 0.29),
  cutProfile([-16.51, 2.74], front, [[-7.33, 23.81], [7.31, 23.81], [0, 26.93]], 0.18, () => true),
);
for (const [p, normal] of [
  [[-16.38, 2.46], [-1, 0]], [[-10.53, 2.46], [1, 0]],
  [[-13.59, -0.71], [0, -1]], [[-13.59, 5.56], [0, 1]],
]) {
  for (const shift of [-0.65, 0.65]) {
    const f = [p[0] - normal[1] * shift, p[1] + normal[0] * shift];
    reveals.push(opening(f, normal, 0.96, 28.92, 31.52, 0.62, 0.44));
  }
}
for (const [p, normal] of [
  [[-15.27, 2.52], [-1, 0]], [[-11.61, 2.52], [1, 0]],
  [[-13.44, 0.65], [0, -1]], [[-13.44, 4.38], [0, 1]],
]) {
  reveals.push(opening(p, normal, 1.20, 33.65, 35.70, 0.61, 0.47));
  reveals.push(cutProfile(p, normal, circle([0, 37.18], 0.68, 20), 0.32, () => true));
}
const solid = union([northNave, middleNave, ...southBays, ...sideRooms, facade, facadeGable, cornice,
  ...pilasters, ...piers, tower]).subtract(union(reveals));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Schildkerk (Rijssen)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-18.7, 2.4], [-18.4, -6.4], [-18.3, 10.1], [-7.3, -17.3], [3.1, -17.3],
      [11.6, -10.9], [19, 5.8], [12.4, 17.4], [0.2, 18.7]],
    replacesBuildings: ["NL.IMBAG.Pand.1742100000000141"],
    description: "Driebeukige hallenkerk met twee driezijdige koren, drie steekkappen en neoclassicistisch westfront met klokkentoren.",
    realWorld: { kapnokM: 18.36, torenspitsM: 27.61, ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 42.68 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1742100000000141",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/33026",
      "https://www.hervormdrijssen.nl/gebouwen/3/schildkerk",
      "https://www.dbnl.org/tekst/sten009monu03_01/sten009monu03_01_0087.php",
      "https://commons.wikimedia.org/wiki/Category:Schildkerk",
      "https://www.openmonumentendag.nl/monument/schildkerk-2/",
    ],
  },
});
