// Industria aan de Dam, inclusief het huidige Beurspoortje.
// Lokaal +X naar het Rokin en +Y van de Dam af. Hoogtes boven NAP +1,90 m.
import { CrossSection, Manifold, box, ccw, circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "industria-amsterdam";
const BASE = -0.5;
const GROUND_NAP = 1.9;
const ORIGIN = [121389.222, 487292.166];
const AXIS = [-0.9462, 0.3236];
const GROUND_POINTS = [[5, -2.7], [13, -2.7], [20, -2.7], [34, -2.7]];
const BAG_ID = "NL.IMBAG.Pand.0363100012165129";
const TOWER_TOP = 40.04;
const GATE = { x: 10.37, halfWidth: 1.72, spring: 2.45, rear: 5.80 };
const FOOTPRINT = [
  [0, 0], [34.37, 0], [34.37, 0.6], [36.27, 0.6], [36.27, 0],
  [37.17, 0], [37.17, 3.56], [37.82, 3.66], [36.75, 10.73],
  [37.35, 10.82], [36.92, 13.65], [36.02, 13.87], [35.64, 16.34],
  [36.34, 16.45], [36.43, 16.91], [36, 19.74], [35.4, 19.65],
  [34.32, 26.71], [32.89, 25.9], [32.8, 26.5], [31.55, 26.31],
  [30.83, 31.22], [15.46, 28.96], [15.85, 26.33], [14.32, 26.1],
  [12.97, 18.51], [12.62, 18.51], [12.61, 5.8], [8.21, 5.81],
  [7.79, 16.93], [-0.88, 16.1],
];

const wall = (x0, x1, y0, y1, top) => box(x0, y0, BASE, x1, y1, top);
const level = ([x0, x1, y0, y1], z) => ring3(rect(x0, y0, x1, y1), z);
const loft = (lower, z0, upper, z1) => hull([...level(lower, z0), ...level(upper, z1)]);

function gableX(rectangle, eave, yRidge, roofZ) {
  const [x0, x1] = rectangle;
  return hull([...level(rectangle, BASE), ...level(rectangle, eave),
    [x0, yRidge, roofZ], [x1, yRidge, roofZ]]);
}

function gableY(rectangle, eave, xRidge, roofZ, rearRidgeZ = roofZ) {
  const [, , y0, y1] = rectangle;
  return hull([...level(rectangle, BASE), ...level(rectangle, eave),
    [xRidge, y0, roofZ], [xRidge, y1, rearRidgeZ]]);
}

// De hoofdvleugel en de afgeknotte schildkap rond de huidige daklichten.
const main = [
  wall(12.55, 38.10, 0, 25.95, 22.35),
  loft([12.55, 38.10, 0, 25.95], 21.95, [18.5, 31.45, 7.4, 19.55], 31.72),
  wall(13.45, 34.8, 21.8, 28.3, 17.45),
  gableY([12.25, 22.55, -0.1, 13.15], 23.55, 17.45, 33.25, 33.12),
  gableX([20.9, 37.7, 9.95, 19.85], 22.8, 14.45, 32.23),
  gableY([14.05, 21.2, 18.25, 30.2], 17.9, 17.72, 26.1, 23.0),
  gableY([24.75, 32.7, 18.7, 31.65], 18.35, 28.57, 27.0, 23.85),
  wall(19.15, 27.6, 25.4, 31.65, 16.42),
  gableX([12.3, 23.4, 15.9, 23.25], 21.45, 19.75, 29.45),
  wall(21.3, 27.8, 11.65, 16.85, 31.01),
];

// De lagere linker kop, de twee verdiepingen boven de doorgang en
// het rooilijnverschil met de buurvleugel blijven zichtbaar boven de poort.
const eastWing = [
  wall(-0.95, 8.18, 0, 16.97, 19.52),
  gableY([-0.95, 8.18, 0.2, 16.97], 19.2, 3.35, 22.85, 22.58),
  gableY([0.3, 6.36, 0, 5.55], 18.8, 3.34, 23.35, 22.55),
  wall(7.7, 12.72, 0, 5.87, 16.35),
  loft([7.7, 12.72, 0, 5.86], 16.31, [8.2, 12.15, 0.8, 4.9], 17.65),
];

const details = [];
const cuts = [];
function face(a, b) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const dx = (b[0] - a[0]) / length;
  const dy = (b[1] - a[1]) / length;
  return {
    length,
    at: (s, z, depth) => [a[0] + dx * s - dy * depth, a[1] + dy * s + dx * depth, z],
  };
}

function corbel(f, s0, s1, bottom, top, out, seat = 0.4) {
  const profile = [[s0, bottom], [s1, bottom], [s0, top], [s1, top]];
  details.push(hull([
    ...profile.map(([s, z]) => f.at(s, z, seat)),
    ...profile.map(([s, z]) => f.at(s, z === bottom ? z + out + seat + 0.13 : z, -out)),
  ]));
}

function recess(f, points, depth, reach = 0.86) {
  const bottom = Math.min(...points.map(([, z]) => z));
  cuts.push(hull([
    ...points.map(([s, z]) => f.at(s, z === bottom ? z : z + reach * 1.13, -reach)),
    ...points.map(([s, z]) => f.at(s, Math.max(bottom, z - depth * 1.13), depth)),
  ]));
}

function window(f, centre, width, lo, hi, arched = false, depth = 0.34) {
  const r = width / 2;
  const points = [[centre - r, lo], [centre + r, lo]];
  if (arched) {
    const rise = Math.min(r, (hi - lo) * 0.6);
    for (let i = 0; i <= 8; i++) {
      const t = i * Math.PI / 8;
      points.push([centre + r * Math.cos(t), hi - rise + rise * Math.sin(t)]);
    }
  } else {
    points.push([centre + r, hi], [centre - r, hi]);
  }
  recess(f, points, depth);
}

function oculus(f, s, z, radius) {
  recess(f, Array.from({ length: 20 }, (_, i) => {
    const theta = i * Math.PI / 10;
    return [s + radius * Math.cos(theta), z + radius * Math.sin(theta)];
  }), 0.33);
}

function facade(f, count, floors, ornament = false) {
  const step = f.length / count;
  for (let i = 0; i < count; i++) {
    const s = (i + 0.5) * step;
    for (const [lo, hi, width, arched] of floors) {
      window(f, s, step * width, lo, hi, arched);
    }
    if (ornament && i > 0) corbel(f, i * step - 0.28, i * step + 0.28, 8.0, 22.15, 0.20);
  }
  corbel(f, 0.07, f.length - 0.07, 3.58, 4.68, 0.21);
}

const damLeft = face([0.02, 0], [7.7, 0]);
facade(damLeft, 3, [[0.35, 3.43, 0.75, true], [5.26, 8.23, 0.58], [9.42, 12.1, 0.57], [13.32, 16.2, 0.56]]);
const gateFront = face([8.18, 0], [12.6, 0]);
for (const lo of [6.30, 11.05]) {
  for (const s of [1.32, 3.08]) window(gateFront, s, 1.08, lo, lo + 2.85);
}
corbel(gateFront, 0.06, 4.36, 15.11, 16.25, 0.22);

const damGable = face([12.62, 0], [22.10, 0]);
facade(damGable, 5,
  [[5.35, 8.65, 0.71], [10.55, 13.55, 0.69], [15.0, 17.9, 0.69], [19.25, 22.05, 0.67], [23.38, 26.13, 0.67]], true);
for (const [s, w] of [[2.28, 3.48], [7.1, 3.36]]) window(damGable, s, w, 0.37, 3.7, true, 0.39);
oculus(damGable, 4.83, 29.68, 1.05);
corbel(damGable, 0.8, 8.68, 25.65, 26.85, 0.22);
// De erker boven de stenen sokkel en de borstwering van het balkon.
corbel(damGable, 1.55, 7.8, 4.75, 8.75, 0.77);
corbel(damGable, 1.3, 8.0, 8.33, 9.62, 0.37);
for (const s of [2.41, 4.65, 6.88]) window(damGable, s, 1.28, 6.25, 8.25, true, 0.38);

const damEntrance = face([21.8, 0], [27.0, 0]);
window(damEntrance, 2.65, 3.43, 0.11, 4.5, true, 0.94);
corbel(damEntrance, 0.49, 4.58, 4.04, 5.36, 0.28);

const damRight = face([27.05, 0.32], [37.18, 0.32]);
facade(damRight, 3, [[0.44, 3.57, 0.72, true], [5.45, 8.55, 0.57], [10.55, 13.25, 0.55],
  [14.17, 16.85, 0.55], [18.14, 20.58, 0.55]]);
corbel(damRight, 0.2, 9.8, 21.04, 22.15, 0.36);

const rokin = face([37.50, 3.7], [34.30, 26.5]);
facade(rokin, 7, [[0.45, 3.62, 0.70, true], [5.40, 8.28, 0.68], [10.40, 13.42, 0.66],
  [14.83, 17.79, 0.66], [19.04, 21.65, 0.63]], true);
oculus(rokin, 10.96, 28.45, 1.02);
for (const [s, height] of [[8.0, 25.65], [10.9, 26.6], [13.8, 25.65]]) {
  window(rokin, s, 1.14, 22.95, height);
}
corbel(rokin, 0.19, rokin.length - 0.27, 21.90, 23.15, 0.34);

const rear = face([30.83, 31.22], [15.46, 28.96]);
facade(rear, 5, [[0.62, 3.53, 0.64, true], [5.17, 8.02, 0.61], [9.44, 12.10, 0.61],
  [13.04, 15.58, 0.60]]);
for (const s of [2.65, 12.81]) {
  oculus(rear, s, 19.48, 0.91);
  corbel(rear, s - 1.15, s + 1.15, 16.03, 17.22, 0.23);
}
const passageWall = face([13.05, 25.1], [12.63, 5.81]);
facade(passageWall, 5, [[0.62, 3.65, 0.61, true], [5.18, 8.32, 0.58], [10.0, 12.96, 0.58],
  [14.1, 17.15, 0.58], [18.6, 21.46, 0.49]]);
oculus(passageWall, 6.2, 25.65, 0.83);

// Vijfhoekige erker op de hoek, met een klokvormig kapje uit vlakke segmenten.
const oriel = [[35.35, 0.05], [37.2, 0.05], [38.06, 1.00], [37.91, 2.45], [36.01, 2.83]];
const orielTop = oriel.map(([x, y]) => [36.8 + (x - 36.8) * 0.71, 1.45 + (y - 1.45) * 0.71]);
details.push(hull([...ring3(oriel.map(([x, y]) => [36.45 + (x - 36.45) * 0.41, 1.45 + (y - 1.45) * 0.50]), 4.03), ...ring3(oriel, 5.2), ...ring3(oriel, 7.48)]));
details.push(hull([...ring3(oriel, 7.31), ...ring3(orielTop, 8.04), [36.8, 1.45, 8.55]]));
const orielFace = face(oriel[0], oriel[1]);
window(orielFace, 0.87, 1.15, 5.65, 7.15, false, 0.31);

// Koperbeklede octagonale lantaarn boven het risaliet met een ojiefdak.
const tx = 23.64;
const ty = 2.70;
const tower = [tx - 2.51, tx + 2.51, -0.03, ty + 2.65];
const towerCore = [tx - 2.05, tx + 2.05, ty - 1.88, ty + 2.05];
main.push(
  wall(...tower, 29.58),
  loft(tower, 29.37, towerCore, 32.64),
  loftring(circle([tx, ty], 1.99, 8, Math.PI / 8), 32.55, circle([tx, ty], 2.18, 8, Math.PI / 8), 33.37),
);
function loftring(lower, z0, upper, z1) {
  return hull([...ring3(lower, z0), ...ring3(upper, z1)]);
}

const octagon = (r) => circle([tx, ty], r, 8, Math.PI / 8);
main.push(prism(octagon(2.18), 33.37, 36.68));
main.push(loftring(octagon(2.09), 36.06, octagon(2.33), 36.42));
main.push(loftring(octagon(2.33), 36.42, octagon(2.18), 36.69));
const copper = [[2.18, 36.64], [1.99, 37.06], [1.82, 37.75], [1.49, 38.44],
  [1.06, 39.05], [0.55, 39.64], [0.15, TOWER_TOP]];
for (let i = 1; i < copper.length; i++) {
  const [r0, z0] = copper[i - 1];
  const [r1, z1] = copper[i];
  main.push(loftring(octagon(r0), z0, octagon(r1), z1));
}
const lantern = octagon(2.18);
for (let i = 0; i < lantern.length; i++) {
  const f = face(lantern[i], lantern[(i + 1) % lantern.length]);
  window(f, f.length / 2, 0.93, 33.98, 35.88, true, 0.31);
}
const shaft = face([tx - 2.50, -0.035], [tx + 2.50, -0.035]);
for (const [lo, hi] of [[9.75, 13.17], [14.23, 17.68], [18.73, 21.96], [23.0, 25.95], [26.74, 29.07]]) {
  for (const s of [1.63, 3.36]) window(shaft, s, 0.97, lo, hi, true);
}

for (const [x0, x1, y0, y1, z] of [
  [18.4, 20.25, 8.1, 11.1, 32.48], [27.7, 29.5, 8.98, 11.3, 32.28],
  [18.7, 20.9, 15.9, 18.65, 32.9], [26.8, 29.2, 15.9, 19.1, 32.72],
  [29.9, 31.4, 21.1, 23.85, 26.6], [7.3, 8.5, 4.65, 5.45, 20.35],
]) main.push(wall(x0, x1, y0, y1, z));

for (const [x, y, z] of [[28.3, 3.5, 28.62], [32.3, 4.34, 27.73], [34.47, 7.25, 27.85],
  [34.15, 21.74, 24.62], [18.15, 12.5, 33.95], [28.8, 19.35, 34.01], [30.27, 6.55, 32.44]]) {
  main.push(gableY([x - 0.75, x + 0.75, y, y + 1.65], z - 0.91, x, z));
}

// Een doorlopend draagbaar gewelf. De boogaanzetten zijn rond; boven
// 48 graden volgt een spits profiel zodat de doorgang ook geprint open blijft.
function vaultProfile(centre, radius, spring, base) {
  const angle = 41 * Math.PI / 180;
  const shoulders = Array.from({ length: 7 }, (_, i) => {
    const a = i * angle / 6;
    return [radius * Math.cos(a), spring + radius * Math.sin(a)];
  });
  const [dx, z] = shoulders[6];
  return [
    [centre - radius, base], [centre + radius, base],
    ...shoulders.map(([x, z]) => [centre + x, z]),
    [centre, z + dx * 1.14],
    ...shoulders.toReversed().map(([x, z]) => [centre - x, z]),
  ];
}
function portalSolid(points, start, end) {
  return new CrossSection([ccw(points)]).extrude(end - start)
    .transform([1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, end, 0, 1]);
}
const cutGate = portalSolid(vaultProfile(GATE.x, GATE.halfWidth, GATE.spring, BASE - 0.45), -1.0, 6.5);
const outerArch = vaultProfile(GATE.x, GATE.halfWidth + 0.37, GATE.spring + 0.22, BASE);
details.push(portalSolid(outerArch, -0.18, 0.42), portalSolid(outerArch, GATE.rear - 0.40, GATE.rear + 0.20));

const outline = prism(FOOTPRINT, BASE, 41);
const body = union([prism(FOOTPRINT, BASE, 14.6), ...main, ...eastWing]).intersect(outline);
const roofWell = loft([22.8, 25.75, 12.35, 14.72], 25.65, [21.95, 26.55, 11.6, 15.55], 34);
const solid = union([body, ...details]).subtract(union([...cuts, cutGate, roofWell]));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.volume() <= 0) {
  throw new Error("Industria met Beurspoortje moet één gesloten printvolume vormen");
}

await writeLandmark({
  slug: SLUG,
  title: "Industria Amsterdam met Beurspoortje",
  nodes: [["building:Industria met Beurspoortje", solid]],
  base: BASE,
  catalog: {
    name: "Industria",
    origin: ORIGIN,
    xAxis: AXIS,
    groundHeight: 44.79, // Laagste PDOK-sample, ellipsoïdische hoogte.
    groundSamplePoints: GROUND_POINTS,
    replacesBuildings: [BAG_ID],
    description: "Oorsprong bij de oostelijke hoek van de Damgevel. +X loopt langs de Dam naar het Rokin, +Y naar de zuidzijde. Het Beurspoortje is een open doorgang.",
    realWorld: { groundNapM: GROUND_NAP, towerHeightM: TOWER_TOP, gateWidthM: 2 * GATE.halfWidth, gateLengthM: GATE.rear },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/518422",
      "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6843",
      "https://amsterdamopdekaart.nl/1850-1940/Dam/Gebouw_Industria",
      "https://arcam.nl/architectuur-gids/industrieele-groote-club/",
      "https://commons.wikimedia.org/wiki/Category:Beurspoortje,_Amsterdam",
      "https://www.igc.nl/en/home",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012165129",
    ],
  },
});
