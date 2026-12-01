// Sint-Remigiuskerk in Simpelveld, rijksmonument 33584.
// BAG, 3D BAG (CC BY 4.0), AHN en buitenfoto's bepalen de vorm.
// +X volgt het schip vanaf de westtoren naar het ronde koor.

import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-remigiuskerk-simpelveld";
const ORIGIN = [196909, 316197];
const ROTATION = 19.46 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -0.5;
const GROUND = 137.12;
const z = nap => nap - GROUND;

function belowRoof(plan, planes) {
  return planes.reduce((solid, [a, b, intercept]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(intercept) / n);
  }, prism(plan, BASE, z(179)));
}

function loft(first, z0, last, z1) {
  return hull([...ring3(first, z(z0)), ...ring3(last, z(z1))]);
}

function roofEdge(a, b, outward, projection, [u, v, c]) {
  const corner = ([x, y], shift, height) =>
    [x + shift * outward[0], y + shift * outward[1], z(u * x + v * y + c + height)];
  return hull([
    corner(a, -0.14, -0.67), corner(b, -0.14, -0.67),
    corner(a, -0.16, 0.02), corner(b, -0.16, 0.02),
    corner(a, projection, 0.02), corner(b, projection, 0.02),
  ]);
}

function roundArch(width, floor, spring, tip) {
  const half = width / 2;
  const outline = [[-half, z(floor)], [half, z(floor)]];
  for (let i = 0; i <= 12; i++) {
    const a = i * Math.PI / 12;
    outline.push([half * Math.cos(a), z(spring + (tip - spring) * Math.sin(a))]);
  }
  return outline;
}

function recess(profile, depth, floor, x, y, inward) {
  const overlap = 0.031;
  const incline = 1.94;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, -incline, 0, -overlap, 0, incline * overlap, 1])
    .trimByPlane([0, 0, 1], floor)
    .rotate([0, 0, inward]).translate([x, y, 0]);
}

function arch(x, y, inward, width, floor, spring, tip, depth) {
  return recess(roundArch(width, floor, spring, tip), depth, z(floor + 0.012), x, y, inward);
}

function ellipse([x, y], radii, count = 32) {
  return circle([0, 0], 1, count).map(([a, b]) => [x + radii[0] * a, y + radii[1] * b]);
}

function halfRound([x, y], width, radius, endsTowardEast, count = 16) {
  const sign = endsTowardEast ? 1 : -1;
  const arc = Array.from({ length: count + 1 }, (_, i) => {
    const a = -Math.PI / 2 + i * Math.PI / count;
    return [x + sign * radius * Math.cos(a), y + width * Math.sin(a)];
  });
  return [...arc, [x - sign * 0.24, y + width], [x - sign * 0.24, y - width]];
}

function alongEdge([x0, y0], [x1, y1], [insideX, insideY], fraction = 0.5) {
  const x = x0 + (x1 - x0) * fraction;
  const y = y0 + (y1 - y0) * fraction;
  let degrees = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI + 90;
  const a = degrees * Math.PI / 180;
  if (Math.cos(a) * (insideX - x) + Math.sin(a) * (insideY - y) < 0) degrees += 180;
  return [x, y, degrees];
}

function windowInRoundWall([x, y], [rx, ry], a, width, floor, spring, tip, depth) {
  const t = a * Math.PI / 180;
  const inward = Math.atan2(-Math.sin(t) / ry, -Math.cos(t) / rx) * 180 / Math.PI;
  return arch(x + (rx + 0.005) * Math.cos(t), y + (ry + 0.005) * Math.sin(t),
    inward, width, floor, spring, tip, depth);
}

const NAVE_ROOF = [[-0.0073, 0.9896, 156.3987], [0.0046, -1.0038, 156.2603]];
const CROSS = [[1.90, -14.96], [13.52, -14.87], [13.14, 14.734], [1.759, 14.687]];
const CROSS_ROOF = [[1.0, 0.003, 148.82], [-1.01, 0.001, 163.82]];
const CHOIR = [[7.24, -6.00], [19.25, -5.72], [19.26, 5.52], [7.31, 5.84]];
const CHOIR_ROOF = [[0.0077, 0.9955, 156.2972], [0.0038, -0.9907, 156.1399]];
const AISLE_NORTH = [[-19.40, 5.44], [1.92, 5.53], [1.87, 11.036], [-19.322, 11.027]];
const AISLE_SOUTH = [[-19.33, -5.73], [-19.273, -11.347], [1.896, -11.398], [1.918, -5.90]];

const parts = [
  belowRoof([[-21.74, -5.87], [7.57, -6.18], [7.57, 5.87], [-22.22, 5.49]], NAVE_ROOF),
  belowRoof(CROSS, CROSS_ROOF),
  belowRoof(CHOIR, CHOIR_ROOF),
  belowRoof(AISLE_NORTH, [[-0.0001, -0.5284, 149.7753]]),
  belowRoof(AISLE_SOUTH, [[0.0007, 0.5301, 149.9522]]),
];

// Ieder van de zes lagere kapellen heeft een eigen haaks zadeldak.
for (const [front, inner, centers] of [[11.03, 6.78, [-15.45, -8.54, -1.65]],
  [-11.38, -6.76, [-15.37, -8.47, -1.55]]]) {
  for (const center of centers) {
    const ridge = front > 0 ? 146.96 : 146.94;
    const footprint = rect(center - 3.28, Math.min(inner, front), center + 3.28, Math.max(inner, front));
    parts.push(belowRoof(footprint, [[0.906, 0, ridge - 0.906 * center], [-0.906, 0, ridge + 0.906 * center]]));
  }
}

// Twee lage, afgeronde westelijke zijruimten en de aansluitingen op de toren.
const WEST_N = [-19.104, 8.052];
const WEST_S = [-19.105, -8.312];
parts.push(
  belowRoof(halfRound(WEST_N, 2.084, 2.084, false), [[0.468, 0.054, 153.2645]]),
  belowRoof(halfRound(WEST_S, 2.084, 2.084, false), [[0.5064, -0.17, 153.0032], [0.0007, 0.5303, 149.952]]),
  belowRoof(rect(-25.01, 3.27, -19.15, 5.49), [[0.0109, -0.495, 146.6366]]),
  belowRoof(rect(-24.988, -5.873, -19.14, -3.60), [[0.0242, 0.4669, 147.0035]]),
);

// Het hoge ronde koor heeft een lager leien apsisdak. Noordelijk
// staat een tweede apsis met eigen schild en aansluiting op het transept.
const MAIN_APSE = [[18.75, -4.95], [20.46, -4.49], [21.47, -3.96], [22.30, -3.05],
  [23.19, -2.07], [23.195, 0.501], [22.818, 1.429], [22.377, 2.327], [21.595, 3.435],
  [21.198, 3.80], [20.742, 4.089], [20.239, 4.284], [19.711, 4.390], [18.75, 4.394]];
const MAIN_APSE_ROOF = [[-0.7306, -0.8900, 168.0016], [-0.5543, 1.0064, 164.957], [-1.1847, 0.2706, 176.7696]];
const NORTH_APSE = [[13.09, 5.75], [19.659, 5.658], [20.087, 5.819], [20.471, 6.068],
  [20.791, 6.395], [21.037, 6.781], [21.259, 7.344], [21.395, 7.933], [21.443, 8.581],
  [21.405, 9.228], [21.321, 9.573], [21.178, 9.896], [20.858, 10.379], [20.488, 10.825],
  [20.222, 11.065], [19.922, 11.263], [19.596, 11.411], [19.252, 11.511],
  [19.155, 12.839], [13.243, 12.824]];
const NORTH_APSE_ROOF = [[1.1531, 0.0064, 131.9738], [-0.0074, -0.8962, 157.8447],
  [-0.0058, 1.0774, 141.019], [-1.0574, -0.0199, 166.7765]];
parts.push(belowRoof(MAIN_APSE, MAIN_APSE_ROOF), belowRoof(NORTH_APSE, NORTH_APSE_ROOF));
// Twee gemeten dakvlakken sluiten aan op de lagere ronde noordapsis (3D BAG, CC BY 4.0).
parts.push(
  belowRoof([[20.51, 6.09], [20.79, 6.395], [21.037, 6.781], [21.259, 7.344], [21.395, 7.933],
    [21.443, 8.581], [21.405, 9.228], [21.321, 9.573], [21.25, 9.71], [18.61, 8.69], [18.22, 8.37]],
  [[-1.0199, 0.1949, 165.2775]]),
  belowRoof([[20.35, 10.93], [17.36, 9.32], [18.22, 8.37], [18.61, 8.69], [21.25, 9.71],
    [21.178, 9.896], [20.858, 10.379], [20.488, 10.825]], [[-0.6209, -0.8336, 166.7872]]),
);

// De zuidoostelijke sacristie heeft een vlakke buitenbouw, een
// dwars schilddak aan de hoek en een laag dak bij de apsis.
const VESTRY = [[9.52, -12.02], [9.836, -17.021], [12.357, -17.064], [12.449, -18.608],
  [19.259, -18.627], [19.308, -18.426], [21.205, -18.428], [22.372, -17.914],
  [22.725, -17.627], [22.999, -17.263], [23.156, -16.882], [23.212, -16.473],
  [23.183, -2.308], [20.28, -2.20], [18.66, -4.27], [13.04, -5.22]];
const VESTRY_ROOF = [[1.2119, 0.0021, 131.1566], [-0.0092, 0.9438, 158.7486], [-1.117, 0.0136, 167.9103],
  [0.012, -0.87, 143.04]];
parts.push(
  belowRoof(VESTRY, [[0.0007, 0.0033, 144.157]]),
  belowRoof([[13.05, -5.75], [19.46, -5.69], [19.83, -12.80], [19.23, -13.27], [13.48, -13.25]], VESTRY_ROOF),
  belowRoof([[18.56, -9.19], [21.57, -9.83], [20.46, -4.49], [19.11, -4.95]], [[-0.7132, -0.6548, 155.467], [-1.0067, 0.1645, 168.011]]),
);


// De zware, ongelede toren volgt de gemeten tand van de aansluiting
// op het schip. De vier voetvlakken van de spits komen uit 3D BAG.
const TOWER = [[-28.517, 3.451], [-28.474, -3.831], [-21.421, -3.863], [-21.022, 3.542]];
const TOWER_SKIRT = [[-1.0911, 0.002, 138.5757], [-0.0031, 1.0364, 165.6969],
  [0.0053, -1.0268, 165.4788], [1.1256, -0.0007, 193.9446]];
const CORNICE = 161.82;
const SPIRE_TIP = 176.99;
const SPIRE_CENTER = [-24.90, -0.11];
function octagon(center, apothem) {
  const radius = apothem / Math.cos(Math.PI / 8);
  return Array.from({ length: 8 }, (_, i) => {
    const a = Math.PI / 8 + i * Math.PI / 4;
    return [center[0] + radius * Math.cos(a), center[1] + radius * Math.sin(a)];
  });
}
function spireRing(height) {
  return octagon(SPIRE_CENTER, Math.max(0.47, (179.12 - height) / 8.36));
}
parts.push(prism(TOWER, BASE, z(CORNICE + 0.08)));
parts.push(belowRoof(TOWER, TOWER_SKIRT));
parts.push(loft(TOWER, CORNICE - 0.25, TOWER.map(([x, y]) =>
  [SPIRE_CENTER[0] + (x - SPIRE_CENTER[0]) * 1.049, SPIRE_CENTER[1] + (y - SPIRE_CENTER[1]) * 1.049]), CORNICE));
parts.push(loft(spireRing(163.10), 163.10, spireRing(SPIRE_TIP), SPIRE_TIP));

// Steunend hoekvolume en toegangstrap volgen de muurvoet.
parts.push(
  prism(rect(-29.09, -1.99, -28.35, 1.65), BASE, z(140.25)),
  prism(rect(-28.82, -1.86, -28.29, 1.52), BASE, z(140.47)),
  belowRoof(rect(-26.48, 3.26, -24.21, 4.12), [[1.08, 0, 172.24], [-1.12, 0, 116.04], [0, -0.62, 147.36]]),
);
for (const [a, b, side, roof] of [
  [[-21.42, -5.87], [1.42, -6.17], [0, -1], NAVE_ROOF[0]],
  [[-21.45, 5.51], [1.56, 5.87], [0, 1], NAVE_ROOF[1]],
  [[1.94, -14.89], [1.87, -7.02], [-1, 0], CROSS_ROOF[0]],
  [[1.77, 14.66], [1.84, 7.12], [-1, 0], CROSS_ROOF[0]],
  [[13.12, 14.67], [13.35, 7.48], [1, 0], CROSS_ROOF[1]],
]) parts.push(roofEdge(a, b, side, 0.235, roof));

// Vieringruiter boven het dak, met een gekraagde achtkante lantaarn.
const ROOF_TURRET = [7.36, -0.04];
const drum = octagon(ROOF_TURRET, 0.65);
const collar = octagon(ROOF_TURRET, 0.94);
parts.push(
  prism(drum, z(155.52), z(158.22)),
  loft(drum, 158.02, collar, 158.52),
  loft(octagon(ROOF_TURRET, 0.925), 158.51, octagon(ROOF_TURRET, 0.239), 161.04),
);

// De acht kleine leien dakkapellen liggen op AHN-pieken van hun kapvlakken.
function dormer(x, y, tip, outward) {
  const [dx, dy] = outward;
  const u = -dy;
  const v = dx;
  const plan = rect(-0.61, -1.02, 0.61, 0.39).map(([a, b]) => [x + a * u + b * dx, y + a * v + b * dy]);
  const slope = 0.41;
  const ridge = u * x + v * y;
  return belowRoof(plan, [[slope * u, slope * v, tip - slope * ridge], [-slope * u, -slope * v, tip + slope * ridge]]);
}
for (const [x, y, tip] of [[-15.28, 3.28, 154.01], [-8.32, 3.47, 154.06],
  [-15.25, -3.68, 154.12], [-8.29, -3.49, 154.09]]) {
  parts.push(dormer(x, y, tip, [0, Math.sign(y)]));
}
for (const [x, y, tip] of [[4.39, 8.66, 154.39], [10.55, 8.47, 154.36],
  [4.35, -8.70, 154.55], [10.48, -8.61, 154.52]]) {
  parts.push(dormer(x, y, tip, [Math.sign(x - 7.44), 0]));
}

// Doorlopende stenen waterlijsten aan het koor en de lage sacristie.
function curvedBand(plan, start, end, inside, projection, planeAt) {
  for (let i = start; i < end; i++) {
    const [a, b] = [plan[i], plan[i + 1]];
    const inward = alongEdge(a, b, inside)[2] * Math.PI / 180;
    parts.push(roofEdge(a, b, [-Math.cos(inward), -Math.sin(inward)], projection, planeAt(a, b)));
  }
}
curvedBand(MAIN_APSE, 1, 12, [19.10, -0.15], 0.155, () => [0, 0, 140.78]);
curvedBand(NORTH_APSE, 1, 17, [17.40, 8.67], 0.138, () => [0, 0, 140.72]);
curvedBand(VESTRY, 3, 5, [16.15, -12.21], 0.146, () => [0, 0, 140.83]);
curvedBand(VESTRY, 7, 13, [16.15, -12.21], 0.146, () => [0, 0, 140.83]);
const apseRise = ([x, y]) => Math.min(...MAIN_APSE_ROOF.map(([a, b, c]) => a * x + b * y + c));
function apseEavePlane(a, b) {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const slope = (apseRise(b) - apseRise(a)) / (dx * dx + dy * dy);
  return [slope * dx, slope * dy, apseRise(a) - slope * (a[0] * dx + a[1] * dy)];
}
curvedBand(MAIN_APSE, 1, 3, [19.10, -0.15], 0.36, apseEavePlane);
curvedBand(MAIN_APSE, 4, 12, [19.10, -0.15], 0.245, apseEavePlane);

const cuts = [];
// Het diepe rondboogportaal bestaat uit twee verspringende omlijstingen.
cuts.push(
  arch(-28.54, -0.19, 0, 3.36, 140.46, 143.77, 145.53, 0.46),
  arch(-28.54, -0.19, 0, 2.58, 140.45, 143.56, 145.05, 0.93),
);
for (const [a, b] of [[TOWER[0], TOWER[1]], [TOWER[1], TOWER[2]], [TOWER[2], TOWER[3]], [TOWER[3], TOWER[0]]]) {
  const [x, y, inward] = alongEdge(a, b, SPIRE_CENTER);
  const ang = inward * Math.PI / 180;
  const wallPoint = offset => [x - offset * Math.sin(ang), y + offset * Math.cos(ang), inward];
  for (const offset of [-1.32, 0, 1.32]) {
    cuts.push(arch(...wallPoint(offset), 0.92, 157.46, 158.38, 158.83, 0.48));
  }
  if (a !== TOWER[2]) cuts.push(arch(x, y, inward, 0.81, 151.39, 152.22, 152.60, 0.35));
  cuts.push(recess(circle([0, z(160.08)], 0.89, 24), 0.31, z(159.168), x, y, inward));
}
cuts.push(arch(-25.31, 4.13, -90, 1.37, 139.58, 142.36, 142.70, 0.46));
cuts.push(arch(-24.13, -5.877, 90, 0.91, 140.84, 142.48, 142.78, 0.28),
  arch(-23.70, 5.499, -90, 0.83, 141.02, 142.42, 142.76, 0.24));

for (const [side, centers, inward] of [[-11.39, [-15.37, -8.47, -1.55], 90],
  [11.027, [-15.45, -8.54, -1.65], -90]]) {
  for (const cx of centers) {
    for (const [dx, top] of [[-1.29, 145.27], [0, 145.99], [1.29, 145.27]]) {
      cuts.push(arch(cx + dx, side, inward, 0.89, 142.38, top - 0.42, top, 0.42));
    }
  }
}

for (const [side, inward] of [[-6.107, 90], [5.814, -90]]) {
  for (const x of [-15.7, -8.71, -1.80]) {
    for (const [dx, tip] of [[-1.22, 149.41], [0, 149.56], [1.22, 149.41]]) {
      cuts.push(arch(x + dx, side, inward, 0.92, 147.02, tip - 0.44, tip, 0.45));
    }
  }
  cuts.push(arch(-19.81, side, inward, 1.14, 147.21, 149.21, 149.79, 0.61));
}

for (const [a, b] of [[CROSS[0], CROSS[1]], [CROSS[3], CROSS[2]]]) {
  const gablePoint = x => alongEdge(a, b, [7.44, 0], (x - a[0]) / (b[0] - a[0]));
  for (const [x, width, top] of [[4.84, 1.48, 149.70], [7.44, 1.69, 150.38], [10.04, 1.48, 149.70]]) {
    cuts.push(arch(...gablePoint(x), width, 143.75, top - 0.72, top, 0.53));
  }
  for (const x of [3.05, 4.04, 5.04, 6.03, 7.02, 7.94, 8.94, 9.94, 10.94, 11.92]) {
    const height = 153.7 - 0.95 * Math.abs(x - 7.44);
    const profile = [[-0.263, z(height)], [0.263, z(height)], [0.263, z(height + 0.35)], [-0.263, z(height + 0.35)]];
    cuts.push(recess(profile, 0.129, z(height), ...gablePoint(x)));
  }
}

for (const y of [7.56, 9.33, 11.10]) {
  const face = alongEdge(CROSS[3], CROSS[0], [7, 0], (y - CROSS[3][1]) / (CROSS[0][1] - CROSS[3][1]));
  cuts.push(arch(...face, 1.03, 147.05, 148.89, 149.37, 0.315));
}

cuts.push(
  windowInRoundWall(WEST_N, [2.084, 2.084], 156, 0.87, 141.13, 142.41, 142.79, 0.58),
  windowInRoundWall(WEST_S, [2.084, 2.084], 208, 0.86, 141.22, 142.49, 142.88, 0.56),
  arch(23.201, -0.99, 180, 1.37, 143.85, 147.36, 148.01, 0.62),
  arch(...alongEdge(MAIN_APSE[6], MAIN_APSE[7], [19, 0]), 1.34, 144.23, 147.39, 148.05, 0.59),
);
for (const x of [14.50, 16.90]) cuts.push(arch(x, 12.834, -90, 1.10, 142.40, 145.05, 145.56, 0.42));
for (const y of [-15.37, -12.58, -9.72, -6.85, -4.20]) {
  for (const [floor, top] of [[137.96, 139.60], [141.36, 143.27]]) {
    cuts.push(arch(23.216, y, 180, 0.91, floor, top - 0.12, top, 0.32));
  }
}
for (const x of [13.67, 16.13, 18.40]) {
  for (const [floor, top] of [[137.93, 139.47], [141.25, 143.19]]) {
    cuts.push(arch(x, -18.626, 90, 0.89, floor, top - 0.15, top, 0.32));
  }
}
for (const a of [0, 90, 180, 270]) {
  const angle = a * Math.PI / 180;
  cuts.push(arch(ROOF_TURRET[0] + 0.657 * Math.cos(angle), ROOF_TURRET[1] + 0.657 * Math.sin(angle), 180 + a,
    0.49, 157.01, 157.69, 157.93, 0.115));
}

const solid = union(parts).subtract(union(cuts)).simplify(0.001);
const components = solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  const diagnostics = components.map(component => [component.volume(), component.boundingBox()]);
  throw new Error("De kerk moet één gesloten volume vormen. " + JSON.stringify([solid.status(), solid.genus(), diagnostics]));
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
    name: "Sint-Remigiuskerk",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-28.5, -6], [-12, -13], [7.5, 16], [18.5, 14], [24, 4], [24, -15]],
    replacesBuildings: ["NL.IMBAG.Pand.0965100000806694"],
    description: "Driebeukige neoromaanse kruisbasiliek in Simpelveld, met vierkante westtoren met naaldspits, zes dwarskapellen, twee ronde koorsluitingen en een dakruiter.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: 156.32,
      towerCorniceNapM: CORNICE,
      towerRoofTipNapM: SPIRE_TIP,
      roofTurretTipNapM: 161.04,
    },
    sources: [
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/33584",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/simpelveld/remigius",
      "https://de-pelgrim.nl/historie/",
      "https://commons.wikimedia.org/wiki/Category:Sint-Remigiuskerk_(Simpelveld)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0965100000806694",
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
