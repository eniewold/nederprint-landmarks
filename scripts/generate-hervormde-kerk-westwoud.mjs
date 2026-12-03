// Hervormde Kerk, Westwoud. De BAG-contour en de lange nok bepalen de assen.
// Dakvlakken uit 3D BAG (CC BY 4.0), maaiveld en hoogte uit AHN en AHN5-laserpunten.
import { box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "hervormde-kerk-westwoud";
const origin = [138047.77, 521983.24];
const angle = -62.438325 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -0.46;
const base = -0.27;
const z = nap => nap - groundNap;

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, bottom, 33));
}

function loft(foot, low, top, high) {
  return hull([...ring3(foot, z(low)), ...ring3(top, z(high))]);
}

function gable(y, ridge, south, north) {
  return [[0, south, ridge - south * y], [0, -north, ridge + north * y]];
}

// De kerkzaal onder haar zadeldak, met verhoogde achtergevel en de lagere consistorie.
const naveRidge = 12.35;
const nave = roofed(rect(-13.90, -4.78, 6.29, 5.83), gable(0.78, naveRidge, 0.879, 0.906));
const rearGable = roofed(rect(5.94, -4.78, 6.31, 5.83), gable(0.76, 13.16, 0.899, 0.929));
const vestry = roofed(rect(6.23, -3.74, 13.82, 5.05), [
  ...gable(0.75, 8.29, 0.867, 0.887), [-0.865, 0, 16.196],
]);

const towerLow = rect(-15.42, -1.11, -12.02, 2.12);
const towerHigh = rect(-15.27, -0.91, -12.23, 2.32);
const towerCollar = rect(-15.90, -1.30, -11.93, 2.78);
const crownCentre = [-13.92, 0.94];
const oct = radius => circle(crownCentre, radius, 8, Math.PI / 8);
const spireTop = [...crownCentre, z(29.72)];

// De twee gemetselde geledingen dragen een achtkantige houten lantaarn.
const tower = union([
  prism(towerLow, base, z(11.25)),
  loft(towerLow, 10.77, towerHigh, 11.55),
  prism(towerHigh, z(11.55), z(18.80)),
  loft(rect(-15.245, -0.885, -12.255, 2.295), 18.69, towerCollar, 19.62),
  loft(towerCollar, 19.62, oct(1.46), 20.25),
  prism(oct(1.46), z(20.24), z(23.37)),
  loft(oct(1.41), 23.29, oct(1.57), 23.61),
  loft(oct(1.57), 23.61, oct(1.24), 24.00),
  hull([...ring3(oct(1.24), z(24.00)), spireTop]),
]);

const entrySteps = union([
  box(-16.00, -0.54, base, -15.36, 1.53, z(-0.15)),
  box(-15.72, -0.50, base, -15.31, 1.48, z(0.02)),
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

const s = Math.SQRT1_2;
const towerPiers = [
  buttress([-15.29, -1.03], [-s, -s], 0.94, 10.79, 0.82),
  buttress([-15.28, 2.02], [-s, s], 0.94, 10.79, 0.80),
];

// De twee klimmende daklijsten lopen met een schuine onderkant langs de voorgevel.
const rakeBands = [
  [[-2.20, 10.36], [-5.47, 7.30]],
  [[1.87, 10.34], [4.67, 7.37]],
].map((line) => {
  const lower = line.map(([w, h]) => [w, h - 0.44]);
  const inset = [...lower, ...line.toReversed()];
  const rim = [...lower.map(([w, h]) => [w, h + 0.24]), ...line.toReversed()];
  return hull([...faceProfile([-13.90, 0.35], [-1, 0], inset, -0.07),
    ...faceProfile([-13.90, 0.35], [-1, 0], rim, 0.16)]);
});

const facadeCorners = [];
for (const [y, sign] of [[-4.77, -1], [5.82, 1]]) {
  const corner = rect(-14.21, y - 0.47, -13.27, y + 0.47);
  const supported = rect(-14.12, y - 0.38, -13.34, y + 0.38);
  facadeCorners.push(
    prism(corner, base, z(7.46)),
    loft(corner, 7.24, supported, 8.68),
    hull([...ring3(supported, z(8.68)), [-13.73, y + sign * 0.02, z(9.47)]]),
  );
}
const sidePiers = [];
for (const [y, sign] of [[-4.78, -1], [5.83, 1]]) {
  for (const x of [-9.33, -4.81, -0.25, 4.29]) {
    sidePiers.push(buttress([x, y], [0, sign], 0.91, 6.79, 0.33));
  }
}

const openings = [
  niche([-15.42, 0.49], [-1, 0], 2.30, -0.11, 10.89, 0.92, 0.23),
  niche([-15.27, 0.49], [-1, 0], 1.81, -0.04, 4.67, 0.86, 0.44),
  niche([-15.27, 0.49], [-1, 0], 1.87, 5.63, 10.10, 0.97, 0.43),
  niche([-15.27, 0.72], [-1, 0], 1.51, 12.07, 18.28, 0.80, 0.24),
  niche([-15.12, 0.72], [-1, 0], 1.18, 12.49, 15.44, 0.54, 0.40),
  roundNiche([-15.12, 0.72], [-1, 0], 0.66, 16.87, 0.35),
  roundNiche([6.31, 0.76], [1, 0], 0.58, 10.07, 0.35),
  niche([13.82, -0.23], [1, 0], 1.13, -0.16, 2.51, 0.19, 0.33),
  niche([13.82, 2.69], [1, 0], 1.29, 1.06, 3.17, 0.23, 0.34),
];

for (const [y, sign] of [[-4.78, -1], [5.83, 1]]) {
  const normal = [0, sign];
  for (const x of [-11.50, -7.09, -2.52, 2.03]) {
    openings.push(niche([x, y], normal, 2.22, 1.89, 6.98, 1.08, 0.25));
    for (const shift of [-0.62, 0, 0.62]) {
      openings.push(niche([x + shift, y - sign * 0.16], normal, 0.51, 2.13, shift ? 5.80 : 6.53, 0.38, 0.37));
    }
  }
  const frontBayY = sign > 0 ? 3.65 : -2.83;
  openings.push(niche([-13.90, frontBayY], [-1, 0], 1.84, 2.51, 7.16, 0.71, 0.30));
  const vestryY = sign > 0 ? 5.05 : -3.74;
  for (const x of [8.14, 11.74]) {
    openings.push(niche([x, vestryY], normal, 1.21, 0.99, 3.22, 0.26));
  }
}
for (const [y, sign] of [[-0.91, -1], [2.32, 1]]) {
  openings.push(niche([-13.62, y], [0, sign], 0.90, 12.64, 15.48, 0.47));
}
for (let i = 0; i < 8; i++) {
  const angle = i * Math.PI / 4;
  const normal = [Math.cos(angle), Math.sin(angle)];
  const radius = 1.46 * Math.cos(Math.PI / 8);
  openings.push(niche(
    [crownCentre[0] + radius * normal[0], crownCentre[1] + radius * normal[1]],
    normal, 0.72, 20.51, 23.04, 0.45, 0.28,
  ));
}

const solid = union([
  nave, rearGable, vestry, tower, entrySteps, ...towerPiers, ...rakeBands, ...facadeCorners, ...sidePiers,
]).subtract(union(openings));

if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Hervormde Kerk (Westwoud)",
    origin, xAxis, groundOffsetMetres: 0, groundHeight: groundNap,
    groundSamplePoints: [[-16.2, 0.48], [-9.1, -5.3], [0, -5.25], [2.9, 6.28], [-9.3, 6.2], [14.2, 0.3]],
    replacesBuildings: ["NL.IMBAG.Pand.0498100000000362"],
    description: "Eenbeukige zaal met noordwestelijke fronttoren, achtkantige lantaarn en lage consistorie tegen de zuidoostelijke achtergevel.",
    realWorld: { schipnokM: z(naveRidge), torenspitsM: spireTop[2], ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 30.081 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0498100000000362",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/495653",
      "https://nwfcantorij.weebly.com/",
      "https://pknwestwoud.nl/geschiedenis",
      "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Westwoud)",
    ],
  },
});
