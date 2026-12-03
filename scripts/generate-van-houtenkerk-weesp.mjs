// Van Houtenkerk, Weesp. Plan uit BAG en dakvlakken uit 3D BAG (CC BY 4.0).
// AHN-raster en AHN5-laserpunten (Het Waterschapshuis, CC BY) voor de opstand.
import { box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "van-houtenkerk-weesp";
const origin = [131559.02, 479843.33];
const angle = 140.586819 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.62;
const base = -0.29;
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

function gableAlongY(x, ridge, slope) {
  return [[slope, 0, ridge - slope * x], [-slope, 0, ridge + slope * x]];
}

function gableAlongX(y, ridge, slope) {
  return [[0, slope, ridge - slope * y], [0, -slope, ridge + slope * y]];
}

const naveRidge = 16.04;
const nave = roofed([
  [-6.07, -7.39], [6.84, -7.39], [6.80, 14.15], [-6.29, 14.15],
], [[-1.156, 0.001, 15.973], [1.162, -0.005, 16.082]]);
const rearGable = roofed(rect(-6.16, -7.43, 6.85, -7.13), gableAlongY(-0.02, 16.79, 1.18));
const frontGable = roofed(rect(-6.32, 13.81, 6.92, 14.13), gableAlongY(0.02, 16.72, 1.19));
const apse = roofed(rect(-3.59, -9.49, 3.60, -7.30), gableAlongY(-0.03, 14.59, 1.17));

// De consistorie en pastorie aan de Nieuwstraat delen het BAG-pand met de zaal.
const westRearBay = roofed(rect(-8.99, -15.20, -3.30, -10.73), gableAlongY(-6.29, 9.10, 1.018));
const eastRearBay = roofed([
  [2.16, -15.20], [9.61, -15.20], [9.67, -6.82], [6.77, -6.78], [2.16, -7.24],
], gableAlongY(6.23, 9.08, 0.996));
const rearConnector = roofed(rect(-4.64, -15.20, 4.70, -7.27), [
  [-0.002, 1.030, 20.60], [0.002, 0.021, 7.726], [-0.079, -0.005, 8.256],
]);
const rearWing = roofed(rect(-9.0, -11.13, -3.08, -6.66), [[0.004, 0.011, 8.758]]);
const rearRoofLight = roofed(rect(-0.83, -14.13, 0.50, -12.69), gableAlongY(-0.16, 8.86, 0.82), z(5.62));
const rearRidgeBlocks = [
  box(-6.68, -15.19, z(8.63), -5.91, -14.24, z(9.50)),
  box(5.88, -15.19, z(8.61), 6.59, -14.28, z(9.49)),
];

// Hoekuitbouwen met afgeknotte schildkappen, en de hogere lessenaarsdaken naar de toren.
const vestibules = [
  roofed(rect(-6.83, 13.24, -4.02, 16.63), [
    [1.089, -0.067, 15.625], [-0.93, 0.02, 4.74], [0.041, -1.169, 26.337], [0, 0.96, -5.69], [0, 0, 8.82],
  ]),
  roofed(rect(4.40, 13.27, 7.50, 16.64), [
    [0.92, 0.02, 2.73], [-1.153, 0.018, 12.835], [-0.07, -1.084, 23.159], [0, 0.89, -4.99], [0, 0, 7.64],
  ]),
];
const shoulderRoofs = [
  roofed(rect(-4.32, 13.77, -1.86, 16.63), [[1.12, 0.012, 13.26]]),
  roofed(rect(2.32, 13.77, 4.80, 16.63), [[-1.11, 0.02, 13.343]]),
];
const doorstep = union([
  box(-1.39, 17.24, base, 1.94, 17.91, z(0.68)),
  box(-1.29, 17.12, base, 1.84, 17.69, z(0.83)),
]);

// Vijf gekoppelde dakvensters per vlak, met vier kleinere ventilatiekapellen hogerop.
const dormerBays = [-4.47, -0.52, 3.40, 7.36, 11.27];
const smallDormerBays = [-2.57, 1.41, 5.29, 9.22];
const dormers = [];
for (const sign of [-1, 1]) {
  const edge = sign < 0 ? 5.78 : 5.86;
  for (const y of dormerBays) {
    dormers.push(roofed(
      rect(sign < 0 ? -edge : 3.17, y - 1.24, sign < 0 ? -3.17 : edge, y + 1.24),
      gableAlongX(y, 12.37, 1.045),
      z(9.13),
    ));
  }
  for (const y of smallDormerBays) {
    const x0 = sign < 0 ? -2.74 : 1.52;
    const x1 = sign < 0 ? -1.54 : 2.66;
    dormers.push(roofed(rect(x0, y - 0.55, x1, y + 0.55), [
      ...gableAlongX(y, 14.35, 0.72), [-0.54 * sign, 0, 15.36],
    ], z(12.54)));
  }
}

function ridgeLantern(y) {
  const foot = rect(-0.59, y - 0.56, 0.55, y + 0.56);
  const lip = rect(-0.66, y - 0.62, 0.62, y + 0.62);
  return union([
    prism(foot, z(15.15), z(16.82)), loft(foot, 16.74, lip, 16.92),
    hull([...ring3(lip, z(16.92)), [-0.02, y, z(17.50)]]),
  ]);
}
const ridgeLanterns = [-0.66, 7.16].map(ridgeLantern);

// De gemetselde frontonen sluiten aan op de leien helm en de achthoekige lantaarn.
const towerPlan = rect(-1.96, 13.10, 2.46, 17.42);
const helmFoot = rect(-1.94, 13.14, 2.43, 17.37);
const crownCentre = [0.12, 15.47];
const oct = radius => circle(crownCentre, radius, 8, Math.PI / 8);
const needleTop = [...crownCentre, z(27.02)];
const towerFrontons = [
  roofed(rect(-1.96, 17.05, 2.46, 17.42), gableAlongY(0.24, 16.69, 1.235), z(13.34)),
  roofed(rect(-1.96, 13.10, 2.46, 13.41), gableAlongY(0.24, 16.57, 1.197), z(13.34)),
  roofed(rect(-1.96, 13.10, -1.60, 17.42), gableAlongX(15.29, 16.64, 1.23), z(13.34)),
  roofed(rect(2.11, 13.10, 2.46, 17.42), gableAlongX(15.29, 16.64, 1.23), z(13.34)),
];
const tower = union([
  prism(towerPlan, base, z(14.03)), ...towerFrontons,
  loft(helmFoot, 13.95, oct(1.055), 21.60),
  prism(oct(1.055), z(21.54), z(22.58)),
  loft(oct(1.055), 22.33, oct(1.11), 22.53),
  hull([...ring3(oct(1.11), z(22.53)), needleTop]),
]);

function faceProfile([x, y], [nx, ny], profile, d) {
  return profile.map(([w, h]) => [x + d * nx - w * ny, y + d * ny + w * nx, z(h)]);
}

function cutProfile(point, normal, profile, depth, isTop) {
  const inProfile = profile.map(([w, h], i) => [w, isTop(i) ? h - 1.46 * depth : h]);
  const outProfile = profile.map(([w, h], i) => [w, isTop(i) ? h + 0.27 : h]);
  return hull([...faceProfile(point, normal, inProfile, -depth), ...faceProfile(point, normal, profile, 0),
    ...faceProfile(point, normal, outProfile, 0.16)]);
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

function support(point, normal, width, head, reach, low = base + groundNap) {
  const half = width / 2;
  return hull([
    ...faceProfile(point, normal, [[-half, low], [half, low], [half, head], [-half, head]], -0.21),
    ...faceProfile(point, normal, [[-half, low], [half, low], [half, head - reach * 1.3], [-half, head - reach * 1.3]], reach),
  ]);
}

const portalFrieze = hull([
  ...faceProfile([0.24, 17.42], [0, 1], [[-1.94, 5.12], [1.94, 5.12], [1.94, 6.09], [-1.94, 6.09]], -0.10),
  ...faceProfile([0.24, 17.42], [0, 1], [[-1.94, 5.58], [1.94, 5.58], [1.94, 6.00], [-1.94, 6.00]], 0.27),
]);

const facadeSupports = [
  support([-1.83, 17.42], [0, 1], 0.90, 14.05, 0.19),
  support([2.31, 17.42], [0, 1], 0.90, 14.05, 0.19),
  support([-6.34, 14.73], [-1, 0], 0.92, 6.21, 0.61),
  support([6.84, 14.72], [1, 0], 0.96, 5.79, 0.62),
];
const openings = [
  niche([0.24, 17.42], [0, 1], 2.68, 0.73, 4.87, 1.42, 0.37),
  niche([0.24, 17.26], [0, 1], 2.06, 0.80, 4.56, 1.13, 0.52),
  roundNiche([0.24, 17.42], [0, 1], 1.12, 8.14, 0.24),
  roundNiche([0.24, 17.20], [0, 1], 0.26, 8.16, 0.21),
  roundNiche([0.24, 17.42], [0, 1], 0.30, 15.08, 0.35),
  roundNiche([0.24, 13.10], [0, -1], 0.29, 15.12),
  roundNiche([-1.96, 15.29], [-1, 0], 0.30, 15.13),
  roundNiche([2.46, 15.29], [1, 0], 0.30, 15.13),
];
for (const x of [-1.25, -0.76, -0.26, 0.24, 0.74, 1.24, 1.73]) {
  openings.push(niche([x, 17.66], [0, 1], 0.32, 5.57, 5.92, 0.10, 0.13));
}
for (const [x, h] of circle([0.24, 8.15], 0.63, 6, Math.PI / 2)) {
  openings.push(roundNiche([x, 17.20], [0, 1], 0.23, h, 0.20));
}
for (const [x, sign] of [[-1.96, -1], [2.46, 1]]) {
  for (const y of [14.20, 15.28, 16.36]) {
    openings.push(niche([x, y], [sign, 0], 0.69, 11.31, 13.67, 0.40, 0.41));
  }
}
for (const x of [-1.17, -0.45, 0.26, 0.97, 1.69]) {
  openings.push(niche([x, 17.42], [0, 1], 0.50, 11.40, 13.76, 0.36, 0.40));
}
for (const [x, y, h] of [[-5.77, 16.63, 5.64], [5.94, 16.64, 4.69]]) {
  for (const d of [-0.37, 0.37]) openings.push(niche([x + d, y], [0, 1], 0.61, 2.09, h, 0.32));
}
for (const x of [-3.08, 3.63]) {
  openings.push(
    niche([x, 16.63], [0, 1], 0.87, 1.39, 4.04, 0.44),
    niche([x, 16.63], [0, 1], 0.88, 6.22, 8.43, 0.44),
  );
}
for (const sign of [-1, 1]) {
  const x = sign < 0 ? -6.15 : 6.82;
  const dormerX = sign < 0 ? -5.78 : 5.86;
  const normal = [sign, 0];
  for (const y of [-2.65, 1.33, 5.25, 9.20, 13.31]) {
    facadeSupports.push(support([x, y], normal, 0.93, 7.84, sign < 0 ? 0.73 : 0.91));
  }
  for (const y of dormerBays) {
    openings.push(niche([x, y], normal, 2.90, 2.47, 7.22, 1.36, 0.20));
    for (const d of [-0.75, 0, 0.75]) {
      openings.push(
        niche([x - 0.15 * sign, y + d], normal, 0.57, 2.84, 5.84, 0.35, 0.34),
        niche([dormerX, y + d * 0.83], normal, 0.52, 9.80, 11.80, 0.35, 0.26),
      );
    }
  }
}

for (const [middle, count] of [[-6.28, 2], [6.26, 3]]) {
  const offsets = count === 2 ? [-1.35, 1.35] : [-1.82, 0, 1.82];
  for (const x of offsets.map(offset => offset + middle)) {
    openings.push(niche([x, -15.20], [0, -1], 1.36, 1.65, 4.85, 0.19));
  }
  openings.push(niche([middle, -15.20], [0, -1], 1.27, 5.78, 7.76, 0.29));
}
for (const x of [-2.82, -1.53, 1.28, 2.51]) {
  openings.push(niche([x, -15.20], [0, -1], 0.91, 1.64, 4.16, 0.26));
}
openings.push(niche([-0.10, -15.20], [0, -1], 1.08, 0.81, 4.15, 0.21));
for (const y of [-13.48, -11.09, -8.57]) {
  openings.push(niche([9.64, y], [1, 0], 1.19, 1.49, 4.75, 0.25));
}
for (let i = 0; i < 8; i++) {
  const angle = i * Math.PI / 4;
  const normal = [Math.cos(angle), Math.sin(angle)];
  const radius = 1.055 * Math.cos(Math.PI / 8);
  openings.push(niche(
    [crownCentre[0] + radius * normal[0], crownCentre[1] + radius * normal[1]],
    normal, 0.52, 21.77, 22.37, 0.19, 0.18,
  ));
}

// Sluit de steunberen, dakkapellen en torengeledingen tot één printbaar geheel.
const solid = union([
  nave, rearGable, frontGable, apse, westRearBay, eastRearBay, rearConnector, rearWing,
  rearRoofLight, ...rearRidgeBlocks, ...vestibules, ...shoulderRoofs, doorstep,
  ...dormers, ...ridgeLanterns, tower, portalFrieze, ...facadeSupports,
]).subtract(union(openings));

if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk-en-aanbouwen", solid]],
  catalog: {
    name: "Van Houtenkerk (Weesp)",
    origin, xAxis, groundOffsetMetres: 0, groundHeight: groundNap,
    groundSamplePoints: [[0, 18], [3.1, 17.1], [7.9, 12], [-7.3, 1], [-7.3, 12]],
    replacesBuildings: ["NL.IMBAG.Pand.0457100000059177"],
    description: "Eenbeukige zaal met het torenportaal aan de Oudegracht, tien grote dakkapellen, twee noklantaarns en de achterbouw aan de Nieuwstraat.",
    realWorld: { schipnokM: z(naveRidge), torenspitsM: needleTop[2], ahnMaaiveldNAP: groundNap, lidarSpitspuntNAP: 26.932 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0457100000059177",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/512906",
      "https://stadsherstel.nl/monumenten/de-van-houtenkerk/",
      "https://stadsherstel.nl/monumenten/consistorie-van-houtenkerk/",
      "https://amsterdamopdekaart.nl/1850-1940/Oudegracht_Weesp/Van_Houtenkerk",
    ],
  },
});
