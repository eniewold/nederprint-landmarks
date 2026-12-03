// Sint-Wulframkerk, Waarland. De nokken en contouren liggen in het BAG-stelsel.
// Kapvlakken uit 3D BAG (CC BY 4.0) en hoogteprofielen uit AHN, in meters NAP.
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "rk-kerk-st-wulfram-waarland";
const origin = [117147.31, 526728.38];
const angle = 15.245032 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -0.82;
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

function gable(x, ridge, slope) {
  return [[slope, 0, ridge - slope * x], [-slope, 0, ridge + slope * x]];
}

// Het hoge middenschip, de twee lessenaardaken en het lagere koor aan de kerkhofzijde.
const naveRidge = 16.57;
const nave = roofed(rect(-12.26, -10.12, 0.32, 18.39), gable(-6.02, naveRidge, 1.367));
const westAisle = roofed(rect(-15.06, -10.08, -12.06, 17.88), [[0.548, 0, 12.259]]);
const eastAisle = roofed(rect(0.13, -10.08, 2.91, 17.62), [[-0.548, 0, 5.636]]);
const choir = roofed(rect(-10.01, -15.85, -2.37, -10.04), gable(-6.15, 9.95, 1.395));
const rectorySideRoom = roofed(rect(-2.44, -14.60, 2.88, -9.93), [[0.011, 0.01, 3.861]]);
const cemeterySideRoom = roofed(rect(-15.10, -14.84, -9.95, -9.92), [[0.022, 0.018, 2.212]]);
const rearLanding = roofed(rect(-12.44, -11.68, -9.97, -9.54), [[-0.006, 0.007, 4.545]]);
const tallChimney = box(-10.86, -10.88, base, -9.82, -9.72, z(14.03));

// Drie vooruitstekende ingangsdelen aan de noordzijde, met een hoger middenportaal.
const porch = roofed(rect(-9.10, 17.65, -2.92, 19.59), gable(-6.02, 6.38, 0.842));
const westDoorWing = roofed(rect(-12.03, 17.76, -8.97, 19.60), [[0.005, -0.618, 15.029]]);
const eastDoorWing = roofed(rect(-3.03, 17.52, 0.30, 19.56), [[-0.009, -0.631, 15.186]]);
const eastSideEntrance = roofed([
  [2.78, 13.63], [4.23, 14.18], [4.77, 15.28], [4.27, 16.55], [3.65, 16.80], [3.65, 17.62], [2.79, 17.62],
], [[-0.649, 0.350, -0.086], [-0.414, -0.463, 11.569]]);

const dormers = [
  ...[-2.7, 11.18].map(y => roofed(rect(-11.48, y - 0.52, -10.16, y + 0.52), [[1.14, 0, 24.20]])),
  ...[-2.40, 11.04].map(y => roofed(rect(-1.85, y - 0.53, -0.54, y + 0.53), [[-0.72, 0, 9.78]])),
];

// De voormalige pastorie heeft een vrijwel vierkant schilddak en deelt het BAG-pand.
const rectoryPlan = rect(7.98, -0.68, 21.47, 11.11);
const rectoryPlanes = [[0, 0.823, 7.49], [0.818, 0, 0.41], [-0.831, 0, 24.69], [0, -0.845, 16.81]];
const rectory = roofed(rectoryPlan, rectoryPlanes);
const rectoryLink = roofed([
  [2.81, -0.10], [8.68, -0.10], [8.68, 12.64], [4.28, 14.22], [2.83, 14.22],
], [[0.037, 0.003, 1.759]]);
const rectoryDoorStep = box(12.17, 11.03, base, 15.11, 11.95, z(-0.49));
const rectoryChimney = box(14.24, 4.87, z(11.13), 15.59, 5.98, z(13.04));
const rectoryDormers = [
  roofed(rect(13.02, -0.40, 14.38, 1.05), [[0, 0.89, 8.86]]),
  roofed(rect(15.43, -0.44, 16.69, 0.97), [[0, 0.89, 8.80]]),
  roofed(rect(13.88, 8.77, 15.15, 10.36), [[0, -0.89, 18.77]]),
];

// Vierkante dakruiter met zichtbare spitsboognissen onder een uitgezwenkte naaldspits.
const turretFoot = rect(-7.12, 15.49, -4.85, 17.65);
const turretEaves = rect(-7.24, 15.35, -4.71, 17.77);
const turretRoofSlope = rect(-6.77, 15.80, -5.15, 17.32);
const turretTop = [-5.98, 16.54, z(23.86)];
const turret = union([
  prism(turretFoot, z(13.28), z(20.20)),
  loft(turretFoot, 19.98, turretEaves, 20.22),
  loft(turretEaves, 20.22, turretRoofSlope, 20.92),
  hull([...ring3(turretRoofSlope, z(20.92)), turretTop]),
]);

function faceProfile([x, y], [nx, ny], profile, d) {
  return profile.map(([w, h]) => [x + d * nx - w * ny, y + d * ny + w * nx, z(h)]);
}

function niche(point, normal, width, sill, head, rise, depth = 0.36) {
  const half = width / 2;
  const profile = [
    [-half, sill], [half, sill], [half, head - rise],
    [half * 0.69, head - rise * 0.46], [0, head],
    [-half * 0.69, head - rise * 0.46], [-half, head - rise],
  ];
  const inProfile = profile.map(([w, h], i) => [w, i >= 2 ? h - 1.45 * depth : h]);
  const outProfile = profile.map(([w, h], i) => [w, i >= 2 ? h + 0.28 : h]);
  return hull([...faceProfile(point, normal, inProfile, -depth), ...faceProfile(point, normal, profile, 0),
    ...faceProfile(point, normal, outProfile, 0.17)]);
}

function buttress(point, normal, width, head, reach, low = base + groundNap) {
  const half = width / 2;
  return hull([
    ...faceProfile(point, normal, [[-half, low], [half, low], [half, head], [-half, head]], -0.18),
    ...faceProfile(point, normal, [[-half, low], [half, low], [half, head - reach * 1.3], [-half, head - reach * 1.3]], reach),
  ]);
}

const facadeSupports = [];
const wallNiches = [
  niche([-6.02, 19.59], [0, 1], 2.52, -0.55, 4.08, 1.07, 0.52),
  niche([-10.80, 19.60], [0, 1], 1.13, -0.52, 1.92, 0.21, 0.30),
  niche([-1.14, 19.56], [0, 1], 1.13, -0.52, 1.92, 0.21, 0.30),
  niche([-6.02, 18.39], [0, 1], 3.31, 5.92, 11.42, 1.41, 0.50),
  niche([-6.02, 18.39], [0, 1], 0.36, 12.55, 13.67, 0.17, 0.32),
  niche([-6.16, -15.85], [0, -1], 2.41, 2.25, 7.53, 1.15, 0.36),
  niche([1.28, -14.60], [0, -1], 1.19, 0.39, 2.72, 0.28, 0.30),
  niche([-13.10, -14.84], [0, -1], 1.15, -0.45, 1.29, 0.18, 0.30),
];

for (const x of [-9.10, -2.96]) {
  facadeSupports.push(buttress([x, 18.39], [0, 1], 0.94, 12.28, 0.29));
}
for (const sign of [-1, 1]) {
  const n = [sign, 0];
  const innerX = sign < 0 ? -12.26 : 0.32;
  const outerX = sign < 0 ? -15.06 : 2.91;
  for (const y of [-9.60, -5.07, -0.54, 4.00, 8.53, 13.05, 17.52]) {
    facadeSupports.push(buttress([innerX, y], n, 0.91, 7.93, 0.25));
    if (y === 17.52 || (sign < 0 && y > 8.5 && y < 13.1)) continue;
    facadeSupports.push(buttress([outerX, y], n, 0.92, 3.82, 0.97));
  }
  for (const y of [-7.35, -2.80, 1.73, 6.26, 10.79, 15.29]) {
    for (const d of [-0.84, 0, 0.84]) {
      wallNiches.push(niche([innerX, y + d], n, 0.73, 5.53, 7.69, 0.51, 0.32));
    }
    wallNiches.push(niche([outerX, y], n, 1.13, 1.22, 3.43, 0.53, 0.30));
  }
}
facadeSupports.push(buttress([-15.06, 10.76], [-1, 0], 5.14, 1.88, 1.02));
for (const [point, normal] of [
  [[-7.12, 16.57], [-1, 0]], [[-4.85, 16.57], [1, 0]],
  [[-5.985, 15.49], [0, -1]], [[-5.985, 17.65], [0, 1]],
]) {
  wallNiches.push(niche(point, normal, 1.36, 18.12, 19.97, 0.75, 0.28));
}
for (const [y, sign] of [[11.11, 1], [-0.68, -1]]) {
  for (const x of [9.44, 11.96, 14.48, 17.00, 19.52]) {
    wallNiches.push(niche([x, y], [0, sign], 1.10, 3.47, 5.92, 0.18, 0.28));
    if (x !== 14.48) wallNiches.push(niche([x, y], [0, sign], 1.15, 0.88, 2.82, 0.18, 0.29));
  }
}
wallNiches.push(
  niche([14.48, 11.11], [0, 1], 1.49, -0.52, 2.62, 0.13, 0.32),
  niche([14.48, -0.68], [0, -1], 1.22, -0.49, 2.60, 0.15, 0.31),
);
for (const y of [2.1, 5.2, 8.3]) {
  wallNiches.push(niche([21.47, y], [1, 0], 1.08, 3.58, 5.86, 0.21, 0.31));
}

const solid = union([
  nave, westAisle, eastAisle, choir, rectorySideRoom, cemeterySideRoom, rearLanding, tallChimney,
  porch, westDoorWing, eastDoorWing, eastSideEntrance, ...dormers,
  rectory, rectoryLink, rectoryDoorStep, rectoryChimney, ...rectoryDormers, turret, ...facadeSupports,
]).subtract(union(wallNiches));

if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk-en-pastorie", solid]],
  catalog: {
    name: "Sint-Wulframkerk (Waarland)",
    origin, xAxis, groundOffsetMetres: 0, groundHeight: groundNap,
    groundSamplePoints: [[-16.4, -11], [-16.6, -2], [-16.5, 8], [-11.4, 20.2], [-5.9, 20.3], [0.5, 19], [21.7, 1], [-3.2, -16.4]],
    replacesBuildings: ["NL.IMBAG.Pand.0395100000011903"],
    description: "Driebeukige basiliek met dakruiter en voorportaal aan de Kerkstraat, een lager koor aan de kerkhofzijde en aangrenzende voormalige pastorie.",
    realWorld: { schipnokM: z(naveRidge), koornokM: z(9.95), spitspuntM: turretTop[2], ahnMaaiveldNAP: groundNap },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0395100000011903",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenschagen.nl/route/fietsroute-harenkarspel-2025/",
      "https://www.bisdomhaarlem-amsterdam.nl/pdf/sk201802.pdf#page=15",
      "https://storymaps.arcgis.com/stories/7e9c221af9a3490188fef0d3b24d7417",
      "https://arsacal.nl/?id=2943&p=contentitem",
    ],
  },
});
