// Kerk Zuiderwoude. BAG en de lange nok bepalen de footprint en lokale assen.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "kerk-zuiderwoude";
const origin = [130916.68, 493924.54];
const angle = 3.26 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.30;
const base = -0.34;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, base, 30));
}

function loft(foot, low, top, high) {
  return hull([...ring3(foot, z(low)), ...ring3(top, z(high))]);
}

// Zaalkerk met een westelijk dakschild en een recht opgaande oostelijke voorgevel.
const naveRidge = 14.55;
const navePlanes = [[0, 1.335, naveRidge], [0, -1.326, naveRidge], [1.292, 0.009, 21.17]];
const nave = roofed([[-10.29, -5.06], [10.17, -4.96], [10.06, 5.06], [-10.03, 5.09]], navePlanes);
const gable = roofed(rect(9.91, -2.80, 10.37, 2.83), [[0, 1.337, 14.66], [0, -1.327, 14.66]]);
const surround = roofed(rect(10.24, -1.44, 10.58, 1.46), [[0, 1.78, 6.01], [0, -1.78, 6.01]]);

const towerCentre = [8.22, 0.01];
const towerFoot = (hx, hy) => rect(
  towerCentre[0] - hx, towerCentre[1] - hy,
  towerCentre[0] + hx, towerCentre[1] + hy,
);
const towerShaft = towerFoot(1.43, 1.41);
const towerList = towerFoot(1.67, 1.64);
const spireCentre = [8.15, -0.025];
const spireRing = radius => circle(spireCentre, radius, 8, Math.PI / 8);
const spireTop = [...spireCentre, z(25.24)];

// Houten geveltoren met paarsgewijze galmgaten, uitspringende lijst en ingesnoerde spits.
const tower = union([
  prism(towerShaft, z(11.45), z(19.08)),
  loft(towerFoot(1.39, 1.37), 18.59, towerList, 19.17),
  prism(towerList, z(19.17), z(19.48)),
  loft(towerList, 19.48, spireRing(1.10), 19.97),
  loft(spireRing(1.10), 19.97, spireRing(0.82), 20.89),
  hull([...ring3(spireRing(0.82), z(20.89)), spireTop]),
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
for (const x of [-6.075, -2.06, 1.865, 5.86]) {
  piers.push(buttress([x, 5.07], [0, 1], 0.68, 7.61, 0.44));
}
for (const x of [-6.00, -2.00, 1.95, 5.70]) {
  piers.push(buttress([x, -5.01], [0, -1], 0.68, 7.54, 0.43));
}
for (const [x, y, nx, ny, reach] of [
  [-10.08, 4.90, -0.707, 0.707, 0.59], [-10.26, -4.87, -0.707, -0.707, 0.52],
  [10.10, 4.91, 0.707, 0.707, 0.55], [10.17, -4.83, 0.707, -0.707, 0.58],
]) {
  piers.push(buttress([x, y], [nx, ny], 0.76, 8.82, reach));
}
for (const y of [-1.52, 1.49]) {
  piers.push(buttress([-10.16, y], [-1, 0], 0.69, 7.97, 0.46));
  piers.push(buttress([10.37, y], [1, 0], 0.77, 12.10, 0.54));
}

const rakeBands = [];
for (const [a, b] of [[[-4.77, 8.63], [-0.02, 14.59]], [[0.02, 14.59], [4.78, 8.65]]]) {
  const inProfile = [[a[0], a[1] - 0.73], [b[0], b[1] - 0.73], b, a];
  const outProfile = [[a[0], a[1] - 0.29], [b[0], b[1] - 0.29], b, a];
  rakeBands.push(hull([...faceProfile([10.34, 0], [1, 0], inProfile, -0.39),
    ...faceProfile([10.34, 0], [1, 0], outProfile, 0.10)]));
}

const openings = [
  pointedNiche([10.58, 0], [1, 0], 1.63, 0.53, 4.47, 0.92, 0.49),
  roundNiche([10.58, 0], [1, 0], 0.41, 5.22, 0.26),
  roundNiche([10.37, -0.03], [1, 0], 0.66, 12.44, 0.31),
];
for (const y of [-0.64, 0.64]) {
  openings.push(pointedNiche([10.37, y], [1, 0], 0.65, 8.62, 10.64, 0.59, 0.34));
}
for (const y of [-3.34, 3.34]) {
  openings.push(pointedNiche([10.11, y], [1, 0], 1.54, 3.24, 8.15, 0.76, 0.25));
}
for (const sign of [-1, 1]) {
  const y = sign > 0 ? 5.07 : -5.02;
  for (const x of [-8.08, -4.04, -0.04, 3.87]) {
    openings.push(pointedNiche([x, y], [0, sign], 1.72, 3.02, 7.67, 0.80, 0.37));
  }
  openings.push(
    pointedNiche([7.84, y], [0, sign], 1.68, 4.37, 7.65, 0.78, 0.40),
    pointedNiche([7.84, y], [0, sign], 1.31, 1.76, 4.01, 0.24, 0.29),
  );
}
for (const [normal, distance] of [
  [[1, 0], 1.43], [[-1, 0], 1.43], [[0, -1], 1.41], [[0, 1], 1.41],
]) {
  for (const offset of [-0.58, 0.58]) {
    const centre = [towerCentre[0] + distance * normal[0] - offset * normal[1],
      towerCentre[1] + distance * normal[1] + offset * normal[0]];
    openings.push(pointedNiche(centre, normal, 0.90, 15.18, 18.62, 0.73, 0.33));
  }
}

const solid = union([nave, gable, surround, tower, ...piers, ...rakeBands]).subtract(union(openings));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Kerk Zuiderwoude (Zuiderwoude)",
    origin, xAxis, groundHeight: groundNap, groundOffsetMetres: 0,
    groundSamplePoints: [[-11.45, 0], [-8, 6.04], [-3, 5.9], [3, 5.9], [8, 6], [11.3, -1.7], [8, -6], [2, -6.12], [-4, -6.12], [-8, -6.12]],
    replacesBuildings: ["NL.IMBAG.Pand.0852100000008923"],
    description: "Neogotische zaalkerk met houten geveltoren boven de oostgevel, vijf venstertraveeën en een afgewolfd westelijk dakeinde.",
    realWorld: { schipnokM: z(naveRidge), torenspitsM: spireTop[2], ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 27.49 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0852100000008923",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/11090",
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/11090",
      "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Zuiderwoude)",
    ],
  },
});
