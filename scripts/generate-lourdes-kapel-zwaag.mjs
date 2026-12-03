// Lourdeskapel, Zwaag. De zeshoek, de kappen en de lantaarn volgen BAG en AHN5.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "lourdes-kapel-zwaag";
const origin = [133959.46, 520074.19];
const angle = -37.7 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -0.46;
const base = -0.29;
const z = nap => nap - groundNap;

const mainFoot = [[-7.55, 0.70], [-4.47, -4.37], [1.18, -4.38],
  [4.42, 0.98], [1.20, 6.20], [-4.54, 6.24]];
const towerCentre = [-1.88, 0.77];
const ring = radius => circle(towerCentre, radius, 6);

function loft(foot, low, top, high) {
  return hull([...ring3(foot, z(low)), ...ring3(top, z(high))]);
}

// De hexagonale kap rust op een geprofileerde lijst onder de dakvoet.
const eave = 6.23;
const rim = mainFoot.map(point => point.map((coordinate, i) => towerCentre[i] + (coordinate - towerCentre[i]) * 1.024));
const hall = union([
  prism(mainFoot, base, z(eave)),
  hull([...ring3(mainFoot, z(5.94)), ...ring3(rim, z(6.22)), ...ring3(rim, z(6.38)),
    [...towerCentre, z(9.68)]]),


]);

// Een lokale draaiing plaatst de voorbouw en de lagere aanbouw tegenover elkaar.
const cos = Math.sqrt(3) / 2;
const sin = 0.5;
const fromPlan = ([u, v]) => [cos * u + sin * v, -sin * u + cos * v];
const outline = (u0, v0, u1, v1) => rect(u0, v0, u1, v1).map(fromPlan);
function roofed(outline, planes) {
  return planes.reduce((solid, [u, v, h]) => {
    const [a, b] = fromPlan([u, v]);
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(h) / length);
  }, prism(outline, base, 24));
}
const portalU = -8.73;
const porchV = -0.03;
const porch = roofed(outline(portalU, -1.92, -6.54, 1.86), [
  [0, 1.42, 6.36 - 1.42 * porchV], [0, -1.42, 6.36 + 1.42 * porchV],
]);
const annex = roofed(outline(2.98, -3.13, 9.18, 3.34), [
  [-0.594, 0.53, 8.44], [-0.594, -0.53, 8.63],
]);

const spireTop = [-1.86, 0.77, z(16.68)];
const lantern = union([
  prism(ring(1.09), z(8.42), z(11.57)),
  loft(ring(1.05), 11.30, ring(1.28), 11.71),
  prism(ring(1.28), z(11.71), z(11.88)),
  loft(ring(1.28), 11.88, ring(0.94), 12.32),
  hull([...ring3(ring(0.94), z(12.32)), spireTop]),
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
for (const point of mainFoot) {
  const displacement = point.map((coordinate, i) => coordinate - towerCentre[i]);
  const length = Math.hypot(...displacement);
  const normal = displacement.map(d => d / length);
  piers.push(buttress(point, normal, 0.75, 6.15, 0.74));
}
const porchNormal = [-cos, sin];
for (const v of [-1.73, 1.67]) {
  piers.push(buttress(fromPlan([portalU + 0.13, v]), porchNormal, 0.60, 3.74, 0.26));
}

const portalCentre = fromPlan([portalU, porchV]);
const porchRakes = [];
for (const [left, right] of [[[-1.88, 3.73], [0, 6.39]], [[0, 6.39], [1.88, 3.73]]]) {
  const inset = [[left[0], left[1] - 0.69], [right[0], right[1] - 0.69], right, left];
  const front = [[left[0], left[1] - 0.27], [right[0], right[1] - 0.27], right, left];
  porchRakes.push(hull([...faceProfile(portalCentre, porchNormal, inset, -0.24),
    ...faceProfile(portalCentre, porchNormal, front, 0.11)]));
}
const figure = hull([
  ...ring3(outline(-8.69, -0.47, -7.78, 0.44), z(5.43)),
  ...ring3(outline(-8.65, -0.33, -7.90, 0.30), z(6.30)),
  [...fromPlan([-8.39, -0.02]), z(7.08)],
]);

const openings = [
  pointedNiche(portalCentre, porchNormal, 1.75, -0.38, 2.62, 0.66, 0.43),
  roundNiche(portalCentre, porchNormal, 0.58, 4.00, 0.33),
  pointedNiche(fromPlan([9.18, 0.10]), [cos, -sin], 1.23, -0.15, 2.14, 0.32, 0.37),
];
for (let i = 0; i < mainFoot.length; i++) {
  if (i === 2 || i === 5) continue;
  const a = mainFoot[i];
  const b = mainFoot[(i + 1) % mainFoot.length];
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const length = Math.hypot(dx, dy);
  const point = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  openings.push(pointedNiche(point, [dy / length, -dx / length], 1.52, 1.49, 5.54, 0.78, 0.43));
}
for (let i = 0; i < 6; i++) {
  const angle = (i + 0.5) * Math.PI / 3;
  const normal = [Math.cos(angle), Math.sin(angle)];
  const distance = 1.09 * Math.cos(Math.PI / 6);
  const point = towerCentre.map((coordinate, axis) => coordinate + distance * normal[axis]);
  openings.push(pointedNiche(point, normal, 0.68, 9.55, 11.29, 0.48, 0.30));
}

const solid = union([hall, porch, annex, lantern, figure, ...piers, ...porchRakes]).subtract(union(openings));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kapelvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kapel", solid]],
  catalog: {
    name: "Lourdeskapel (Zwaag)",
    origin, xAxis, groundHeight: groundNap, groundOffsetMetres: 0,
    groundSamplePoints: [[-9.5, 2], [-3.4, 6.94], [0, 6.9], [5, 1.9], [9.2, -4.7], [5, -7], [-2, -5.1], [-5.7, -3.3]],
    replacesBuildings: ["NL.IMBAG.Pand.0405100000551765"],
    description: "Zeshoekige Lourdeskapel met hoge dakruiter en spits, vooruitstekend ingangsportaal met Mariabeeld en lage aanbouw.",
    realWorld: { kapnokM: z(9.68), torenspitsM: spireTop[2], ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 17.647 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0405100000551765",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://mooinoord-holland.nl/wp-content/uploads/2025/01/KV_boekje_2021_A5_defdef_mail.pdf#page=28",
      "https://commons.wikimedia.org/wiki/Category:Lourdeskapel_(Zwaag)",
    ],
  },
});
