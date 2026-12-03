// Stiftskerk op het Stift in Weerselo. +X loopt van het westfront naar
// de rechte koorsluiting. De kerk en westelijke dakruiter zijn één volume.
import { circle, downFaces, hull, prism, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "stiftskerk-weerselo";
const origin = [254176, 486309];
const angle = -0.75 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 17.24;
const base = -0.55;
const z = nap => nap - groundNap;

const north = 5.04;
const south = -4.11;
const west = -10.77;
const east = 11.33;
const outline = [[west, south], [11.28, south], [11.37, north], [west, north]];
const nave = [[-0.01, -1.226, 31.05], [0.009, 1.233, 30.62]]
  .reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, base, 24));

function faceProfile([x, y], [nx, ny], profile, d) {
  return profile.map(([w, h]) => [x + d * nx - w * ny, y + d * ny + w * nx, z(h)]);
}

function opening(point, normal, width, sill, head, rise, depth, pointed = false) {
  const half = width / 2;
  const profile = [[-half, sill], [half, sill]];
  for (let i = 0; i <= 12; i++) {
    const angle = Math.PI * i / 12;
    const curve = Math.sin(angle);
    profile.push([half * Math.cos(angle), head - rise + rise * (pointed ? curve ** 1.9 : curve)]);
  }
  const inner = profile.map(([w, h], i) => [w, i >= 2 ? h - 1.45 * depth : h]);
  const outer = profile.map(([w, h], i) => [w, i >= 2 ? h + 0.62 : h]);
  return hull([...faceProfile(point, normal, inner, -depth),
    ...faceProfile(point, normal, profile, 0), ...faceProfile(point, normal, outer, 0.40)]);
}

function pier(point, normal, width, reach, height) {
  const half = width / 2;
  const toe = base + groundNap;
  const inside = [[-half, toe], [half, toe], [half, height], [-half, height]];
  const outside = [[-half, toe], [half, toe], [half, height - 1.47 * reach], [-half, height - 1.47 * reach]];
  return hull([...faceProfile(point, normal, inside, -0.25), ...faceProfile(point, normal, outside, reach)]);
}

const piers = [];
for (const x of [-9.83, -4.68, 0.48, 5.71]) {
  piers.push(pier([x, north], [0, 1], 0.94, 0.82, 24.36));
}
for (const x of [-10.03, -4.84, 0.31, 5.39]) {
  piers.push(pier([x, south], [0, -1], 0.93, 0.99, 24.78));
}
for (const [point, normal, reach] of [
  [[11.00, 4.88], [Math.SQRT1_2, Math.SQRT1_2], 1.18],
  [[10.97, -3.93], [Math.SQRT1_2, -Math.SQRT1_2], 1.18],
  [[-10.59, 4.60], [-1, 0], 1.04],
  [[-10.61, -3.61], [-1, 0], 1.00],
]) {
  piers.push(pier(point, normal, 0.93, reach, 24.85));
}

const centre = [-7.43, 0.30];
const oct = radius => circle(centre, radius, 8, Math.PI / 8);
const baseOct = oct(1.70);
const crownSections = [[1.74, 35.05], [1.97, 35.38], [1.75, 36.22],
  [1.21, 37.02], [0.64, 37.50]];
const crown = crownSections.slice(1).map(([radius, high], i) => {
  const [radiusBelow, low] = crownSections[i];
  return hull([...ring3(oct(radiusBelow), z(low)), ...ring3(oct(radius), z(high))]);
});
const apex = [centre[0], centre[1], z(37.72)];
const lantern = union([
  prism(baseOct, z(27.5), z(32.11)),
  hull([...ring3(baseOct, z(31.99)), ...ring3(oct(1.79), z(32.24))]),
  prism(oct(1.79), z(32.24), z(35.17)),
  ...crown,
  hull([...ring3(oct(0.64), z(37.50)), apex]),
]);

const recesses = [
  opening([east, 0.35], [1, 0], 2.12, 21.32, 25.82, 1.28, 0.52),
  opening([east + 0.02, 0.35], [1, 0], 0.98, 27.01, 28.80, 0.39, 0.26, true),
  opening([west, 0.41], [-1, 0], 2.27, 21.38, 25.17, 1.11, 0.53),
  opening([west, 0.41], [-1, 0], 0.96, 27.08, 28.77, 0.35, 0.28, true),
  opening([-7.39, south], [0, -1], 1.49, 17.67, 20.37, 0.75, 0.44),
  opening([-7.39, north], [0, 1], 1.20, 17.68, 20.36, 0.48, 0.37),
];
for (const [x, sill] of [[-7.40, 20.62], [-2.26, 19.66], [2.83, 19.66], [8.14, 19.53]]) {
  recesses.push(opening([x, south], [0, -1], 1.64, sill, 24.24, 1.19, 0.47, true));
}
for (const [x, width, sill] of [[-7.26, 0.96, 21.42], [-2.03, 1.30, 20.87], [3.02, 0.94, 20.83]]) {
  recesses.push(opening([x, north], [0, 1], width, sill, 23.88, 0.76, 0.36, true));
}

const inradius = 1.79 * Math.cos(Math.PI / 8);
for (let i = 0; i < 8; i += 2) {
  const direction = i * Math.PI / 4;
  const normal = [Math.cos(direction), Math.sin(direction)];
  const face = [centre[0] + inradius * normal[0], centre[1] + inradius * normal[1]];
  recesses.push(opening(face, normal, 1.26, 32.34, 35.07, 0.42, 0.84, true));
}

const solid = union([nave, lantern, ...piers]).subtract(union(recesses));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Stiftskerk (Weerselo)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-14,0],[-13,-7],[-6,-7.6],[0,-7.6],[7,-7.6],[14,-6],
      [14,0],[14,7],[7,8],[0,8],[-6,8],[-13,7]],
    replacesBuildings: ["NL.IMBAG.Pand.1774100000241476"],
    description: "Eenbeukige kerk van Bentheimersteen met vier traveeën, rechte oostsluiting en een achtzijdige dakruiter.",
    realWorld: { kapnokM: 13.69, dakruiterM: 20.48, ahnMaaiveldNAP: groundNap, lidarDakruiterNAP: 37.59 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1774100000241476",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/38415",
      "https://commons.wikimedia.org/wiki/Category:Stiftskerk,_Weerselo",
    ],
  },
});
