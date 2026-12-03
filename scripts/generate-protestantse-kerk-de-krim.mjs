// Eben Haëzer, De Krim. BAG, AHN en de luchtfoto bepalen assen, volumes en kapvlakken.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "protestantse-kerk-de-krim";
const origin = [238765.95, 519039.17];
const angle = 97.44 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 10.37;
const base = -0.44;
const z = nap => nap - groundNap;

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, bottom, 44));
}

function loft(foot, low, top, high) {
  return hull([...ring3(foot, z(low)), ...ring3(top, z(high))]);
}

// Zaalkerk met een rechtgesloten koor en het platte verenigingsgebouw erachter.
const naveRidge = 24.36;
const longRoof = [[-0.002, 0.974, 23.27], [0.002, -0.973, 25.49]];
const nave = roofed(rect(-23.87, -5.98, 2.19, 8.29), longRoof);
const frontRisalite = roofed(rect(-24.95, -1.32, -23.66, 3.63), [
  [-0.002, 1.08, 23.40], [0.002, -1.08, 25.86],
]);
const association = roofed(rect(2.07, -3.51, 20.52, 8.35), [[-0.001, 0, 16.377]]);
const rearWing = roofed(rect(11.64, -13.46, 20.52, -3.21), [[-0.014, -0.006, 14.981]]);
const linkWing = roofed([
  [2.12, -7.33], [8.87, -7.33], [8.87, -8.29], [11.81, -8.29], [11.81, -3.20], [2.12, -3.20],
], [[0.005, -0.009, 13.777]]);

const towerCentre = [-24.04, 1.02];
const towerFoot = (hx, hy) => rect(
  towerCentre[0] - hx, towerCentre[1] - hy,
  towerCentre[0] + hx, towerCentre[1] + hy,
);
const clockFoot = towerFoot(1.15, 1.16);
const lanternFoot = towerFoot(1.11, 1.12);
const rim = towerFoot(1.49, 1.51);
const oct = radius => circle(towerCentre, radius, 8, Math.PI / 8);
const spireTop = [-24.07, 1.00, z(34.43)];

// Houten lantaarn boven het risaliet, met klokplaten en omlopende frontons.
const tower = union([
  prism(rect(-24.94, -0.20, -22.66, 2.43), z(22.20), z(24.68)),
  loft(rect(-24.94, -0.20, -22.66, 2.43), 24.64, towerFoot(1.43, 1.45), 25.26),
  loft(towerFoot(1.43, 1.45), 25.26, clockFoot, 25.67),
  prism(clockFoot, z(25.65), z(27.27)),
  loft(towerFoot(1.14, 1.15), 27.16, towerFoot(1.34, 1.35), 27.52),
  loft(towerFoot(1.34, 1.35), 27.52, lanternFoot, 27.84),
  prism(lanternFoot, z(27.82), z(29.79)),
  loft(towerFoot(1.08, 1.09), 29.60, rim, 30.13),
  prism(rim, z(30.13), z(30.36)),
  loft(rim, 30.36, oct(0.90), 31.15),
  hull([...ring3(oct(0.90), z(31.15)), spireTop]),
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

const piers = [];
for (const [y, sign] of [[-5.98, -1], [8.29, 1]]) {
  for (const x of [-23.08, -19.26, -14.80, -10.32, -5.85, -1.31, 1.80]) {
    piers.push(buttress([x, y], [0, sign], 0.69, 17.38, 0.36));
  }
}
for (const [y, side] of [[-5.66, -1], [7.95, 1]]) {
  const corner = rect(-24.24, y - 0.47, -23.22, y + 0.47);
  const cap = rect(-24.34, y - 0.58, -23.14, y + 0.58);
  piers.push(
    prism(corner, base, z(17.37)),
    loft(corner, 17.33, cap, 17.67),
    loft(cap, 17.67, rect(-24.07, y - 0.30, -23.45, y + 0.30), 18.18 + side * 0.01),
  );
}
for (const y of [-0.99, 3.30]) {
  piers.push(buttress([-24.95, y], [-1, 0], 0.61, 22.00, 0.23));
}

const rakeBands = [];
for (const [a, b] of [[[5.65, 17.87], [1.22, 22.34]], [[-3.46, 22.02], [-7.84, 17.79]]]) {
  const inner = [[a[0], a[1] - 1.07], [b[0], b[1] - 1.07], b, a];
  const front = [[a[0], a[1] - 0.46], [b[0], b[1] - 0.46], b, a];
  rakeBands.push(hull([...faceProfile([-23.87, 0], [-1, 0], inner, -0.30),
    ...faceProfile([-23.87, 0], [-1, 0], front, 0.16)]));
}

const pediments = [];
for (const normal of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
  const p = towerCentre.map((coordinate, i) => coordinate + normal[i] * 1.47);
  const inset = [[-0.89, 29.95], [0.89, 29.95], [0.89, 30.36], [0, 31.14], [-0.89, 30.36]];
  const front = [[-0.82, 30.29], [0.82, 30.29], [0.82, 30.53], [0, 31.20], [-0.82, 30.53]];
  pediments.push(hull([...faceProfile(p, normal, inset, -0.29), ...faceProfile(p, normal, front, 0.02)]));
}

const dormers = [];
const openings = [
  niche([-24.95, 1.16], [-1, 0], 1.82, 10.67, 14.60, 0.86, 0.43),
  niche([-24.95, 1.16], [-1, 0], 2.25, 16.25, 20.08, 0.96, 0.38),
  niche([-24.95, 1.16], [-1, 0], 1.19, 21.33, 23.33, 0.43, 0.33),
];
for (const y of [-3.61, 5.92]) {
  openings.push(niche([-23.87, y], [-1, 0], 1.47, 16.15, 18.94, 0.61, 0.42));
  for (const shift of [-0.43, 0.43]) {
    openings.push(niche([-23.87, y + shift], [-1, 0], 0.58, 11.41, 13.43, 0.31, 0.31));
    openings.push(niche([-23.87, y + shift], [-1, 0], 0.59, 14.02, 15.62, 0.21, 0.32));
  }
}
for (const [wall, sign, dormerEdge] of [[-5.98, -1, -3.90], [8.29, 1, 6.05]]) {
  for (const x of [-21.12, -16.98, -12.56, -8.02, -3.56, 0.26]) {
    openings.push(niche([x, wall], [0, sign], 1.91, 12.06, 17.42, 0.94, 0.44));
  }
  for (const x of [-17.32, -10.66, -3.24]) {
    const inner = dormerEdge - sign * 2.14;
    dormers.push(roofed(rect(x - 0.81, Math.min(inner, dormerEdge), x + 0.81, Math.max(inner, dormerEdge)), [
      [1.32, 0, 22.82 - 1.32 * x], [-1.32, 0, 22.82 + 1.32 * x],
    ], z(18.91)));
    openings.push(niche([x, dormerEdge], [0, sign], 0.70, 20.34, 21.57, 0.24, 0.27));
  }
}
for (const normal of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
  const squareFace = normal[0] ? 1.15 : 1.16;
  const lanternFace = normal[0] ? 1.11 : 1.12;
  const clock = towerCentre.map((coordinate, i) => coordinate + normal[i] * squareFace);
  openings.push(roundNiche(clock, normal, 0.57, 26.53, 0.30));
  for (const offset of [-0.47, 0.47]) {
    const point = [towerCentre[0] + normal[0] * lanternFace - normal[1] * offset,
      towerCentre[1] + normal[1] * lanternFace + normal[0] * offset];
    openings.push(niche(point, normal, 0.67, 28.10, 29.61, 0.33, 0.28));
  }
}

const solid = union([
  nave, frontRisalite, association, rearWing, linkWing,
  tower, ...piers, ...rakeBands, ...pediments, ...dormers,
]).subtract(union(openings));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Protestantse Kerk (De Krim)",
    origin, xAxis, groundHeight: groundNap, groundOffsetMetres: 0,
    groundSamplePoints: [[-26, 1], [-24, 9], [-24, -7], [-14, -7], [-8, 9.73], [1, -7.2], [11, 9.5], [14, -14.5]],
    replacesBuildings: ["NL.IMBAG.Pand.0160100001377234"],
    description: "Zaalkerk Eben Haëzer met zes dakkapellen, houten geveltoren met vier frontons en een plat verenigingsgebouw.",
    realWorld: { schipnokM: z(naveRidge), torenspitsM: spireTop[2], ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 34.929 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0160100001377234",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://historischeprojecten.nl/geheugenvanhardenberg/archieven/oude-huisplaatsen/huisplaatsen-te-de-krim/parallelweg-39/",
      "https://www.dbnl.org/tekst/sten009monu03_01/sten009monu03_01_0024.php",
      "https://commons.wikimedia.org/wiki/File:Overzicht_noordwestgevel_met_buurpand_-_De_Krim_-_20350827_-_RCE.jpg",
    ],
  },
});
