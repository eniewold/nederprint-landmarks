// Sint-Dionysiuskerk, Schinnen (rijksmonument 33329). Het BAG-pand
// omvat ook de aangebouwde pastorie en de kerkelijke dienstwoning.
// BAG, 3D BAG (CC BY 4.0), AHN en buitenfoto's bepalen de vorm.

import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-dionysiuskerk-schinnen";
const ORIGIN = [190224, 328113];
const ROTATION = 20.15 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -0.5;
const GROUND = 70.76;
const z = nap => nap - GROUND;

function belowRoof(plan, planes) {
  return planes.reduce((solid, [a, b, intercept]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(intercept) / n);
  }, prism(plan, BASE, z(109)));
}

function loft(first, z0, last, z1) {
  return hull([...ring3(first, z(z0)), ...ring3(last, z(z1))]);
}

function polygon(x, y, apothem) {
  return circle([x, y], apothem / Math.cos(Math.PI / 8), 8, Math.PI / 8);
}

function square([x, y], half) {
  return rect(x - half, y - half, x + half, y + half);
}

function archedProfile(width, floor, spring, tip, pointed) {
  const half = width / 2;
  const profile = [[-half, floor], [half, floor]];
  if (pointed) {
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      profile.push([half * Math.cos(t * Math.PI / 2), spring + (tip - spring) * t]);
    }
    for (let i = 7; i >= 0; i--) {
      const t = i / 8;
      profile.push([-half * Math.cos(t * Math.PI / 2), spring + (tip - spring) * t]);
    }
  } else {
    for (let i = 0; i <= 12; i++) {
      const a = i * Math.PI / 12;
      profile.push([half * Math.cos(a), spring + (tip - spring) * Math.sin(a)]);
    }
  }
  return profile;
}

function recess(profile, depth, floor, x, y, inward) {
  const overlap = 0.022;
  const incline = 1.94;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, -incline, 0, -overlap, 0, incline * overlap, 1])
    .trimByPlane([0, 0, 1], floor)
    .rotate([0, 0, inward]).translate([x, y, 0]);
}

function window(x, y, inward, width, floor, spring, tip, depth, pointed = false) {
  return recess(archedProfile(width, z(floor), z(spring), z(tip), pointed), depth, z(floor + 0.025), x, y, inward);
}

function edge([x0, y0], [x1, y1], [insideX, insideY], fraction = 0.5) {
  const x = x0 + (x1 - x0) * fraction;
  const y = y0 + (y1 - y0) * fraction;
  let degrees = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI + 90;
  const a = degrees * Math.PI / 180;
  if (Math.cos(a) * (insideX - x) + Math.sin(a) * (insideY - y) < 0) degrees += 180;
  return [x, y, degrees];
}

function bearing(x, y, angle, width, reach, knee, shoulder) {
  return hull([
    [-0.12, -width / 2, BASE], [-0.12, width / 2, BASE],
    [reach, -width / 2, BASE], [reach, width / 2, BASE],
    [reach, -width / 2, z(knee)], [reach, width / 2, z(knee)],
    [0.02, -width / 2, z(shoulder)], [0.02, width / 2, z(shoulder)],
    [-0.13, -width / 2, z(shoulder)], [-0.13, width / 2, z(shoulder)],
  ]).rotate([0, 0, angle]).translate([x, y, 0]);
}

// Het oude middenschip, de twee lagere zijbeuken en de hogere viering.
const WEST_NAVE = [[-21.32, -6.92], [-6.91, -6.95], [-6.92, 2.64], [-21.16, 2.79]];
const SOUTH_AISLE = [[-21.271, -11.049], [-6.671, -11.015], [-6.08, -10.26],
  [-2.84, -7.18], [-2.87, -6.81], [-21.30, -6.42]];
const NORTH_AISLE = [[-21.13, 6.306], [-7.325, 5.956], [-7.216, 10.212], [-6.621, 10.197],
  [-5.64, 4.94], [-4.47, 2.59], [-21.24, 2.58]];
const HIGH_NAVE = [[-7.15, -6.95], [-2.52, -6.98], [2.30, -2.91], [2.35, 1.37],
  [-2.47, 2.57], [-7.15, 2.65]];
const NAVE_ROOF = [[0.0016, 0.88, 90.6351], [-0.0040, -0.9065, 86.5862]];
const HIGH_ROOF = [[-0.0188, -1.1908, 87.6655], [0.0187, 1.1981, 93.3947]];
const MAIN_TRANSEPT = [[-2.65, -15.72], [6.141, -15.709], [5.995, 10.84],
  [1.69, 10.88], [-2.592, 10.985]];
const CROSS_ROOF = [[1.266, 0.004, 88.319], [-1.288, 0.0004, 92.718]];
const CHOIR = [[1.69, -6.82], [17.327, -6.769], [19.457, -4.596],
  [19.763, -3.866], [19.708, -1.133], [19.396, -0.410], [17.524, 1.488],
  [17.8, 2.03], [1.9, 2.02]];
const CHOIR_ROOF = [[0.0100, 1.2935, 93.632], [-0.0174, -1.2741, 87.5219],
  [-0.9435, -0.7577, 102.8624], [-1.1864, 0.0072, 108.451], [-0.8615, 0.85, 105.6285]];
const parts = [
  belowRoof(WEST_NAVE, NAVE_ROOF),
  belowRoof(SOUTH_AISLE, [[-0.0001, 0.5463, 85.2110]]),
  belowRoof(NORTH_AISLE, [[-0.0033, -0.4644, 82.4078]]),
  belowRoof(HIGH_NAVE, HIGH_ROOF),
  belowRoof(MAIN_TRANSEPT, CROSS_ROOF),
  belowRoof(CHOIR, CHOIR_ROOF),
  // Overlappende aansluiting van zuidbeuk en zuidtransept.
  belowRoof(rect(-3.06, -7.29, -2.57, -6.80), [[0.5347, 0.0051, 82.9162]]),
  // Lagere zijruimten langs de dwarskap en het koor.
  belowRoof([[-6.661, -15.237], [-2.50, -15.229], [-2.49, -6.70], [-4.01, -8.13], [-6.671, -11.015]],
    [[0.5347, 0.0051, 82.9162]]),
  belowRoof([[5.89, -15.62], [6.141, -15.189], [10.072, -15.179], [10.139, -11.014],
    [14.658, -10.976], [14.623, -6.792], [5.89, -6.57], [5.91, -8.44]],
    [[-0.5541, 0.0086, 84.794], [-0.0016, 0.5492, 85.1313]]),
  belowRoof([[5.88, 1.88], [14.41, 1.95], [14.65, 6.31], [6.57, 6.41], [5.9, 6.58]],
    [[-0.0104, -0.5198, 82.4671]]),
  belowRoof([[-7.216, 10.212], [-2.614, 10.095], [-2.48, 10.49], [-2.45, 2.52], [-4.49, 2.54],
    [-5.62, 4.81], [-7.35, 5.87]], [[0.4369, -0.0126, 82.6313]]),
  belowRoof([[5.88, 6.22], [12.69, 6.29], [13.35, 8.3], [13.35, 9.18], [13.72, 10.45],
    [12.60, 11.14], [10.92, 10.81], [10.817, 10.646], [5.95, 10.796]],
    [[0.0093, 1.0317, 72.4664], [-0.0255, -0.9590, 89.4042], [-0.8698, 0.0137, 90.1291]]),
];

// De terugliggende boogvelden van het koor worden door echte smalle
// steunberen gescheiden. Het gebogen afdak bovenaan rust op het metselwerk.
for (const [x, y, a] of [[17.1, -6.77, -90], [19.48, -4.40, -35], [19.59, -0.94, 31], [17.18, 1.55, 75]]) {
  parts.push(bearing(x, y, a, 0.74, 0.84, 82.94, 85.51));
}
for (const [x, y, a, top] of [[-21.06, -11.04, -90, 77.95], [-16.45, -11.04, -90, 77.82],
  [-11.50, -11.02, -90, 77.85], [-21.02, 6.30, 90, 78.17], [-16.51, 6.18, 90, 78.04], [-11.54, 6.06, 90, 78.08]]) {
  parts.push(bearing(x, y, a, 0.79, 0.56, top - 1.28, top));
}

// Toren: drie bouwkundige geledingen met terugliggende muren en
// oplopende waterlijsten, daarna een vierkante dakvoet en achthoekige spits.
const TOWER_FOOT = [[-27.87, -6.367], [-21.28, -6.350], [-21.27, 0.751], [-27.87, 0.899]];
const TOWER_SECOND = rect(-26.84, -5.57, -19.93, 1.59);
const TOWER_BELLS = rect(-26.80, -5.52, -19.97, 1.54);
const TOWER_CORNICE = rect(-27.02, -5.74, -19.74, 1.76);
const TOWER_EAVE = 95.03;
const TOWER_TOP = 107.11;
const spire = apothem => polygon(-23.325, -2.25, apothem);
parts.push(
  prism(TOWER_FOOT, BASE, z(83.46)),
  loft(TOWER_FOOT, 83.44, TOWER_SECOND, 85.25),
  prism(TOWER_SECOND, z(85.25), z(89.98)),
  prism(TOWER_BELLS, z(89.96), z(TOWER_EAVE)),
  loft(TOWER_SECOND, 89.46, rect(-26.92, -5.67, -19.82, 1.70), 89.99),
  loft(TOWER_BELLS, 94.45, TOWER_CORNICE, TOWER_EAVE),
  loft(TOWER_CORNICE, TOWER_EAVE, spire(2.24), 97.00),
  loft(spire(2.24), 96.99, spire(1.17), 102.00),
  loft(spire(1.17), 101.99, spire(0.65), 104.72),
  loft(spire(0.65), 104.71, spire(0.46), TOWER_TOP),
);

// De wijzerplaten volgen de schuine leien dakvoet. De onderste
// ring ligt verder in het dak zodat de zichtbare voorzijde wordt gedragen.
for (const [direction, radius] of [[0, 3.585], [90, 4.01], [180, 3.695], [270, 3.49]]) {
  const d = direction * Math.PI / 180;
  const nx = Math.cos(d);
  const ny = Math.sin(d);
  const point = (angle, backing) => {
    const t = 0.64 * Math.cos(angle);
    const h = 96.11 + 0.665 * Math.sin(angle);
    const edgeDistance = radius + (2.24 - radius) * (h - TOWER_EAVE) / (97 - TOWER_EAVE);
    const localDepth = edgeDistance + (backing ? -0.27 : 0.077);
    return [-23.325 + localDepth * nx - t * ny, -2.25 + localDepth * ny + t * nx,
      z(h - (backing ? 0.42 : 0))];
  };
  const ring = Array.from({ length: 16 }, (_, i) => i * Math.PI / 8);
  parts.push(hull([...ring.map(angle => point(angle, false)), ...ring.map(angle => point(angle, true))]));
}

// De dakruiter staat op de viering. De achtkantige klokkenkamer
// en de slanke spits rusten op een afgeschuinde dakvoet.
const RX = 1.72;
const RY = -2.39;
const RIDER_TIP = 97.68;
const rider = rad => polygon(RX, RY, rad);
parts.push(
  loft(rider(1.02), 89.22, rider(0.73), 91.66),
  prism(rider(0.73), z(91.60), z(93.59)),
  loft(rider(0.73), 93.43, rider(0.90), 93.67),
  loft(rider(0.90), 93.67, rider(0.48), 96.26),
  loft(rider(0.48), 96.25, rider(0.34), 97.52),
  loft(rider(0.34), 97.515, rider(0.2175), RIDER_TIP),
);

// Leien dakkapellen aan weerszijden van het middenschip en op het koorschild.
function sideDormer(x, y, y1, base, tip) {
  return belowRoof(rect(x - 0.49, Math.min(y, y1), x + 0.49, Math.max(y, y1)),
    [[0.75, 0, tip - 0.75 * x], [-0.75, 0, tip + 0.75 * x]])
    .trimByPlane([0, 0, 1], z(base));
}
for (const x of [-18.16, -14.58, -11.02, -7.83]) {
  parts.push(sideDormer(x, -6.03, -5.05, 85.04, 86.67));
}
for (const x of [-18.12, -14.51, -10.91]) {
  parts.push(sideDormer(x, 1.81, 0.87, 84.72, 86.75));
}
parts.push(belowRoof(rect(15.91, -2.95, 17.12, -1.91),
  [[0, 0.84, 91.83], [0, -0.84, 87.75]]).trimByPlane([0, 0, 1], z(87.24)));

// Aangesloten pastorie, dienstwoning en koppelbouwen. Bron voor de
// volgende dakvlakcoëfficiënten en RD-contouren: 3D BAG (CC BY 4.0),
// LoD2.2 van NL.IMBAG.Pand.0962100000208197, https://api.3dbag.nl/.
const PRESERVED_ROOFS = [
  // LoD2.2 dakvlak 13
  [[0.640203, -0.835763, 91.548742], [
    [8.5475, 17.3732], [13.4478, 16.5209], [19.1557, 20.9146], [19.1146, 24.3905],
    [18.8185, 25.5548], [8.1983, 17.4491], [8.3655, 17.2343],
  ]],
  // LoD2.2 dakvlak 14
  [[-1.123481, -0.856517, 125.767581], [
    [19.8623, 21.4585], [20.0743, 20.6255], [24.2828, 19.2985], [22.434, 21.7206],
    [22.0829, 22.9903], [20.9575, 23.6536], [19.252, 25.8857], [18.8185, 25.5548],
    [19.1146, 24.3905], [19.1557, 20.9146],
  ]],
  // LoD2.2 dakvlak 15
  [[0.031061, 0.029514, 86.150232], [
    [20.0743, 20.6255], [19.8623, 21.4585], [19.1557, 20.9146],
  ]],
  // LoD2.2 dakvlak 27
  [[-0.013588, -0.003885, 78.239952], [
    [28.2174, 18.3021], [26.5545, 20.7519], [24.4533, 19.0751], [21.1081, 16.4061],
    [22.8549, 14.3708],
  ]],
  // LoD2.2 dakvlak 28
  [[-0.36569, 0.430181, 79.451827], [
    [27.1946, 21.2627], [27.0566, 22.3146], [26.6811, 22.8444], [24.9223, 23.445],
    [23.5882, 24.1519], [22.0829, 22.9903], [22.434, 21.7206], [24.2828, 19.2985],
    [24.4533, 19.0751], [26.5545, 20.7519],
  ]],
  // LoD2.2 dakvlak 33
  [[-0.966433, -0.703548, 121.00388], [
    [24.771, 25.5436], [24.8133, 25.9754], [23.7281, 27.3984], [23.0596, 26.9119],
    [23.5882, 24.1519], [24.9223, 23.445], [26.6811, 22.8444], [24.9895, 25.2333],
  ]],
  // LoD2.2 dakvlak 34
  [[0.31916, -0.45754, 84.737801], [
    [23.7281, 27.3984], [22.8099, 28.6002], [19.252, 25.8857], [20.9575, 23.6536],
    [22.0829, 22.9903], [23.5882, 24.1519], [23.0596, 26.9119],
  ]],
  // LoD2.2 dakvlak 35
  [[0.863108, 0.591553, 42.603698], [
    [28.9554, 24.8071], [25.2761, 25.4541], [24.9895, 25.2333], [26.6811, 22.8444],
    [27.0566, 22.3146], [27.1946, 21.2627], [26.5545, 20.7519], [28.2174, 18.3021],
    [29.127, 18.9697], [32.055, 14.7103], [34.6404, 16.5833],
  ]],
  // LoD2.2 dakvlak 36
  [[0.607542, -0.859926, 86.010106], [
    [29.783, 29.5822], [24.9016, 25.8589], [24.8133, 25.9754], [24.771, 25.5436],
    [24.9895, 25.2333], [25.2761, 25.4541], [28.9554, 24.8071], [29.7489, 29.3615],
  ]],
  // LoD2.2 dakvlak 37
  [[-0.864942, -0.603198, 122.277633], [
    [34.6404, 16.5833], [37.6333, 18.751], [29.8762, 29.4532], [29.7489, 29.3615],
    [28.9554, 24.8071],
  ]],
  // LoD2.2 dakvlak 38
  [[-0.011568, 0.003908, 80.996685], [
    [14.3546, 9.5403], [16.9893, 6.0725], [22.1727, 5.7448], [21.2736, 6.9695],
    [25.8458, 10.4367], [23.4043, 13.6473], [22.8549, 14.3708], [21.1081, 16.4061],
    [13.6557, 10.4572], [13.6883, 10.4154], [13.3903, 9.2114],
  ]],
  // LoD2.2 dakvlak 39
  [[-0.606442, 0.78376, 81.557251], [
    [13.4478, 16.5209], [13.2002, 10.8182], [13.3712, 10.8226], [13.6557, 10.4572],
    [21.1081, 16.4061], [24.4533, 19.0751], [24.2828, 19.2985], [20.0743, 20.6255],
    [19.1557, 20.9146],
  ]],
  // LoD2.2 dakvlak 40
  [[-0.014604, 0.005457, 77.932197], [
    [13.3903, 9.2114], [13.1256, 9.1199], [13.0986, 8.5035], [13.1682, 8.3129],
    [12.6927, 6.39], [12.6671, 6.2854], [13.9156, 6.2683], [14.6074, 6.2232],
    [14.341, 2.0048], [17.8, 2.0202], [17.9886, 2.392], [22.2338, 5.6617],
    [22.1727, 5.7448], [16.9893, 6.0725], [14.3546, 9.5403],
  ]],
  // LoD2.2 dakvlak 41
  [[0.029194, -0.167597, 78.923201], [
    [10.899, 10.7678], [12.2606, 10.7976], [11.9778, 11.5714], [10.989, 10.9116],
  ]],
  // LoD2.2 dakvlak 44
  [[0.910266, 0.717877, 62.249366], [
    [8.2901, 17.1768], [12.4847, 11.9105], [11.9778, 11.5714], [12.2606, 10.7976],
    [12.7279, 10.8083], [13.2002, 10.8182], [13.4478, 16.5209], [8.5475, 17.3732],
    [8.3655, 17.2343],
  ]],
];
for (const [plane, plan] of PRESERVED_ROOFS) parts.push(belowRoof(plan, [plane]));
// Klein metselwerk in de aansluiting op de noordelijke kerkuitbouw.
parts.push(prism(rect(13.09, 9.16, 13.66, 10.86), BASE, z(78.05)));

// De twee schoorstenen en de middenbekroning van de vijfassige voorgevel.
const RECTORY_FRONT = [[8.1983, 17.4491], [18.8185, 25.5548]];
const middle = edge(...RECTORY_FRONT, [16.4, 19.0]);
const tangentAngle = Math.atan2(25.5548 - 17.4491, 18.8185 - 8.1983) * 180 / Math.PI;
parts.push(belowRoof(rect(-1.67, -1.47, 1.67, 0.025), [[0.98, 0, 84.08], [-0.98, 0, 84.08]])
  .rotate([0, 0, tangentAngle]).translate([middle[0], middle[1], 0]));
for (const [x, y, roof] of [[13.34, 16.4, 87.20], [19.17, 20.92, 87.39]]) {
  parts.push(prism(square([x, y], 0.53), z(84.02), z(roof)));
}

const cuts = [];
// Schip en nevenbeuken, met rondbogen in de hooggelegen lichtbeuk.
for (const x of [-18.34, -13.49, -8.53]) {
  const y = -11.047 + (x + 21.271) * 0.00233;
  cuts.push(window(x, y, 90, 1.41, 74.10, 77.00, 77.74, 0.42, true));
}
for (const x of [-18.35, -13.50, -8.74]) {
  const y = 6.30 - (x + 21.13) * 0.0254;
  cuts.push(window(x, y, -90, 1.29, 74.60, 77.05, 77.71, 0.40, true));
}
for (const x of [-18.3, -13.4, -8.85]) {
  cuts.push(window(x, -6.93, 90, 1.06, 81.84, 83.31, 83.86, 0.26),
    window(x, 2.79 - (x + 21.16) * 0.0105, -90, 1.13, 81.90, 83.27, 83.82, 0.26));
}

// Dwarse voorvelden met drie lancetten in een brede boogomlijsting.
for (const [y, a, sill] of [[-15.714, 90, 76.55], [10.903, -90, 76.68]]) {
  cuts.push(window(1.74, y, a, 4.34, sill, 81.68, 84.25, 0.175, true));
  for (const [x, height] of [[0.30, 82.66], [1.74, 83.37], [3.18, 82.66]]) {
    cuts.push(window(x, y, a, 1.22, sill + 0.18, height - 0.64, height, 0.38, true));
  }
  cuts.push(window(1.73, y, a, 0.73, 85.63, 86.56, 87.02, 0.28));
}
cuts.push(window(-4.41, 10.155, -90, 1.97, 73.47, 75.58, 76.63, 0.43, true));
for (const [x, y, a] of [[-4.64, -15.23, 90], [7.85, -15.183, 90], [12.47, -10.993, 90], [8.52, 10.77, -90]]) {
  cuts.push(window(x, y, a, 1.16, 74.70, 77.72, 78.38, 0.37));
}
for (const x of [6.99, 10.03, 13.41]) {
  cuts.push(window(x, -6.78, 90, 1.40, 81.59, 83.39, 84.10, 0.39));
}
for (const [a, b] of [[CHOIR[1], CHOIR[2]], [CHOIR[3], CHOIR[4]], [CHOIR[5], CHOIR[6]]]) {
  cuts.push(window(...edge(a, b, [15, -2.4]), 1.60, 77.05, 82.84, 83.69, 0.39));
}

// Galmgaten en kleine vensters in de westtoren. De open galerij
// van de dakruiter is als ondiep achtkantig reliëf uitgevoerd.
for (const [x, y, inward] of [[-26.80, -2.25, 0], [-19.97, -2.25, 180], [-23.325, -5.52, 90], [-23.325, 1.54, -90]]) {
  const angle = inward * Math.PI / 180;
  for (const offset of [-1.34, 1.34]) {
    cuts.push(window(x - offset * Math.sin(angle), y + offset * Math.cos(angle), inward,
      0.96, 90.16, 92.15, 92.74, 0.41));
  }
  const bend = 0.077;
  if (inward !== 180) {
    cuts.push(window(x - bend * Math.cos(angle), y - bend * Math.sin(angle), inward,
      0.91, 85.88, 88.08, 88.57, 0.36));
  }
}
cuts.push(window(-27.87, -2.68, 0, 1.94, 73.24, 74.88, 75.89, 0.40, true));
for (const degrees of [0, 45, 90, 135, 180, 225, 270, 315]) {
  const a = degrees * Math.PI / 180;
  cuts.push(window(RX + 0.73 * Math.cos(a), RY + 0.73 * Math.sin(a), degrees + 180,
    0.38, 91.94, 92.91, 93.19, 0.14, true));
}

// Vijf vensterassen van de pastorie, geschat aan de hand van de frontfoto.
const inFront = ([x, y, angle]) => {
  const a = angle * Math.PI / 180;
  return [x - 0.055 * Math.cos(a), y - 0.055 * Math.sin(a), angle];
};
cuts.push(window(...inFront(middle), 0.78, 82.81, 83.45, 83.62, 0.29));
for (const fraction of [0.12, 0.31, 0.50, 0.69, 0.88]) {
  const place = inFront(edge(...RECTORY_FRONT, [16.4, 19.0], fraction));
  cuts.push(window(...place, 1.18, 78.11, 80.03, 80.31, 0.27));
  cuts.push(window(...place, 1.20, fraction === 0.50 ? 74.12 : 75.27, 76.70, 76.98, 0.29));
}

const solid = union(parts).subtract(union(cuts)).simplify(0.001);
const components = solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  const diagnostics = components.map(component => [component.volume(), component.boundingBox()]);
  throw new Error("De kerk en aangesloten gebouwen moeten één gesloten volume vormen. " + JSON.stringify(diagnostics));
}
components.forEach(component => component.delete());

const STANDALONE_SCALES = [100, 1000];
const requestedScale = flag("--scale", undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug: SLUG,
  base: BASE,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Sint-Dionysiuskerk",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[0, -16], [-28, 0], [-12, 10], [23, 4], [35, 28]],
    replacesBuildings: ["NL.IMBAG.Pand.0962100000208197"],
    description: "Basilicale kruiskerk op de kerkheuvel van Schinnen met een westtoren, drie beuken, een driezijdig koor, een dakruiter en aangebouwde pastorie en dienstwoning die hetzelfde BAG-pand vormen.",
    realWorld: {
      groundNapM: GROUND,
      towerEaveNapM: TOWER_EAVE,
      towerRoofTipNapM: TOWER_TOP,
      riderRoofTipNapM: RIDER_TIP,
      ahnRoofPeakNapM: 106.60,
    },
    sources: [
      "https://www.monumenten.nl/monument/33329",
      "https://www.monumenten.nl/monument/33331",
      "https://beekdaelen.bestuurlijkeinformatie.nl/Document/View/bf1cc17b-307e-4428-9f55-bd51e5780ca7#page=39",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/schinnen/dionysius",
      "https://www.dbnl.org/tekst/sten009monu08_01/sten009monu08_01_0141.php",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0962100000208197",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
    ],
  },
});

if (requestedScale === undefined) {
  const dir = path.join(path.resolve(flag("--out", path.join(import.meta.dirname, "../models"))), SLUG);
  const otherScale = STANDALONE_SCALES.find(target => target !== scale);
  const file = SLUG + "-1-" + otherScale + ".stl";
  const factor = scale / otherScale;
  const printSolid = solid.translate([0, 0, -BASE]).scale([factor, factor, factor]);
  const { buffer } = toStl(printSolid, "NederPrint " + SLUG + " 1:" + otherScale + " mm Z-up");
  await writeFile(path.join(dir, file), buffer);
  const manifestPath = path.join(dir, SLUG + ".json");
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  manifest.printFiles = STANDALONE_SCALES.map(target => SLUG + "-1-" + target + ".stl");
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2));
}
