// Protestantse kerk van Usselo. De kapvlakken en toren volgen BAG, AHN en gevelbeelden.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "protestantse-gemeente-te-usselo-enschede";
const origin = [253827.41, 469199.82];
const angle = -0.46 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 30.44;
const base = -0.41;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, base, 62));
}

function loft(foot, low, top, high) {
  return hull([...ring3(foot, z(low)), ...ring3(top, z(high))]);
}

// Het lange zadeldak heeft een westelijke topgevel en een oostelijk dakschild.
const naveRidge = 44.30;
const nave = roofed(rect(-14.33, -7.43, 9.91, 7.20), [
  [-0.004, 0.977, 44.45], [0.002, -0.974, 44.12], [-0.963, -0.008, 46.341],
]);
const vestry = roofed(rect(9.60, -3.08, 16.27, 3.04), [
  [0.006, -0.869, 36.674], [-0.009, 0.883, 36.987], [-0.884, -0.011, 49.133],
]);
const northAnnex = roofed([
  [9.71, 2.82], [16.27, 2.82], [16.27, 4.71], [13.68, 4.71], [13.68, 6.31], [9.71, 6.32],
], [[0.003, 0.001, 33.317]]);
const southAnnex = roofed(rect(9.71, -6.39, 12.34, -2.80), [[-0.007, -0.004, 33.356]]);

// Het houten entreeportaal is met de voorgevel verbonden.
const porch = roofed(rect(-15.68, -1.73, -13.91, 1.38), [[0, 0.77, 33.86], [0, -0.77, 33.60]]);

const towerCentre = [-12.12, -0.20];
const oct = radius => circle(towerCentre, radius, 8, Math.PI / 8);
const plinth = rect(-13.49, -1.54, -10.73, 1.16);
const rim = oct(1.58);
const spireTop = [-12.13, -0.21, z(52.72)];

// De houten lantaarn heeft afwisselend wijzerplaten en galmnissen.
const tower = union([
  prism(plinth, z(42.11), z(44.60)),
  loft(plinth, 44.42, oct(1.43), 44.74),
  prism(oct(1.36), z(44.72), z(46.43)),
  loft(oct(1.32), 46.23, rim, 46.58),
  loft(rim, 46.58, oct(1.45), 46.94),
  hull([...ring3(oct(1.45), z(46.94)), spireTop]),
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
for (const [y, sign] of [[-7.43, -1], [7.20, 1]]) {
  for (const x of [-13.84, -8.61, -2.89, 2.92, 8.53]) {
    piers.push(buttress([x, y], [0, sign], 0.58, 36.98, 0.25));
  }
}
for (const y of [-1.23, 0.90]) {
  piers.push(buttress([-15.68, y], [-1, 0], 0.44, 32.76, 0.15));
}

const rakeBands = [];
for (const [a, b] of [[[7.36, 37.17], [0.15, 44.39]], [[-7.12, 37.23], [0.17, 44.39]]]) {
  const lower = [[a[0], a[1] - 0.42], [b[0], b[1] - 0.42], b, a];
  const front = [[a[0], a[1] - 0.16], [b[0], b[1] - 0.16], b, a];
  rakeBands.push(hull([...faceProfile([-14.33, 0], [-1, 0], lower, -0.12),
    ...faceProfile([-14.33, 0], [-1, 0], front, 0.11)]));
}

const openings = [
  niche([-15.68, -0.18], [-1, 0], 1.77, 30.69, 32.61, 0.15, 0.49),
  cutProfile([-14.33, -0.18], [-1, 0], circle([0, 37.80], 1.55, 6, Math.PI / 2), 0.53, i => i < 2 || i === 5),
  niche([16.27, -0.24], [1, 0], 1.46, 31.06, 33.86, 0.25, 0.40),
];
for (const [y, sign] of [[-7.43, -1], [7.20, 1]]) {
  for (const x of [-11.44, -5.76, 0.02, 5.70]) {
    openings.push(niche([x, y], [0, sign], 1.36, 32.24, 36.30, 0.66, 0.40));
  }
}
for (let i = 0; i < 8; i++) {
  const angle = i * Math.PI / 4;
  const normal = [Math.cos(angle), Math.sin(angle)];
  const distance = 1.36 * Math.cos(Math.PI / 8);
  const point = towerCentre.map((coordinate, axis) => coordinate + distance * normal[axis]);
  if (i % 2 === 0) {
    openings.push(roundNiche(point, normal, 0.44, 45.75, 0.20));
  } else {
    openings.push(niche(point, normal, 0.72, 44.84, 46.15, 0.34, 0.20));
  }
}

const solid = union([nave, vestry, northAnnex, southAnnex, porch, tower, ...piers, ...rakeBands])
  .subtract(union(openings));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Protestantse Gemeente te Usselo (Enschede)",
    origin, xAxis, groundHeight: groundNap, groundOffsetMetres: 0,
    groundSamplePoints: [[-16.2, 0], [-13, 8.3], [-13, -8.4], [-5, 8.7], [-5, -8.4], [5, 8.4], [5, -8.5], [14, -7], [17, 0], [12, 7.15]],
    replacesBuildings: ["NL.IMBAG.Pand.0153100000257034"],
    description: "Zaalkerk met westelijk portaal, zeshoekig gevelraam, houten dakruiter en een lage oostelijke aanbouw.",
    realWorld: { schipnokM: z(naveRidge), torenspitsM: spireTop[2], ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 53.743 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0153100000257034",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://usselo.protestantsekerk.net/historie",
      "https://www.protestantsegemeente-usselo.nl/",
      "https://commons.wikimedia.org/wiki/File:Nederlands_Hervormde_Kerk_Usselo.jpg",
    ],
  },
});
