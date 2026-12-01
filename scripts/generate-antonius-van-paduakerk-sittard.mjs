// Antonius van Paduakerk in Ophoven, Sittard, van Jos Wielders.
// BAG, 3D BAG (CC BY 4.0), AHN en buitenfoto's bepalen de vorm.
// +X volgt het schip vanaf de ingang aan de Kromstraat naar het koor.

import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "antonius-van-paduakerk-sittard";
const ORIGIN = [187959, 333537];
const ROTATION = -16.32 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -0.5;
const GROUND = 50.76;
const z = nap => nap - GROUND;

function belowRoof(plan, planes) {
  return planes.reduce((solid, [a, b, intercept]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(intercept) / n);
  }, prism(plan, BASE, z(84)));
}

function loft(first, z0, last, z1) {
  return hull([...ring3(first, z(z0)), ...ring3(last, z(z1))]);
}

function edge([x0, y0], [x1, y1], [insideX, insideY], fraction = 0.5) {
  const x = x0 + (x1 - x0) * fraction;
  const y = y0 + (y1 - y0) * fraction;
  let degrees = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI + 90;
  const a = degrees * Math.PI / 180;
  if (Math.cos(a) * (insideX - x) + Math.sin(a) * (insideY - y) < 0) degrees += 180;
  return [x, y, degrees];
}

function cornice(a, b, inside, [u, v, c], projection) {
  const inward = edge(a, b, inside)[2] * Math.PI / 180;
  const corner = ([x, y], shift, height) =>
    [x + shift * Math.cos(inward), y + shift * Math.sin(inward), z(u * x + v * y + c + height)];
  return hull([
    corner(a, 0.133, -0.65), corner(b, 0.133, -0.65),
    corner(a, 0.146, 0.022), corner(b, 0.146, 0.022),
    corner(a, -projection, 0.022), corner(b, -projection, 0.022),
  ]);
}

function arched(width, floor, spring, tip, pointed) {
  const half = width / 2;
  const arc = [[-half, z(floor)], [half, z(floor)]];
  for (let i = 0; i <= 14; i++) {
    const t = i * Math.PI / 14;
    const rise = pointed ? (1 - Math.abs(Math.cos(t))) ** 0.63 : Math.sin(t);
    arc.push([half * Math.cos(t), z(spring + (tip - spring) * rise)]);
  }
  return arc;
}

function recess(profile, depth, floor, x, y, inward) {
  const overlap = 0.034;
  const incline = 1.94;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, -incline, 0, -overlap, 0, incline * overlap, 1])
    .trimByPlane([0, 0, 1], floor)
    .rotate([0, 0, inward]).translate([x, y, 0]);
}

function window(x, y, inward, width, floor, spring, tip, depth, pointed = false) {
  return recess(arched(width, floor, spring, tip, pointed), depth, z(floor + 0.012), x, y, inward);
}

function rectangularOpening(x, y, inward, width, floor, top, depth) {
  const half = width / 2;
  return recess([[-half, z(floor)], [half, z(floor)], [half, z(top)], [-half, z(top)]],
    depth, z(floor + 0.015), x, y, inward);
}

function octagon([x, y], apothem) {
  const radius = apothem / Math.cos(Math.PI / 8);
  return Array.from({ length: 8 }, (_, i) => {
    const a = Math.PI / 8 + i * Math.PI / 4;
    return [x + radius * Math.cos(a), y + radius * Math.sin(a)];
  });
}

// De contouren en dakvlakken volgen BAG en 3D BAG (CC BY 4.0).
const NAVE = [[-25.365, -5.467], [-24.209, -5.465], [-19.024, -5.459], [-9.341, -5.401],
  [5.90, -5.462], [7.28, 2.101], [5.94, 9.705], [-25.362, 9.670]];
const NAVE_ROOF = [[-0.0037, 1.1885, 69.1556], [0.0002, -1.1884, 74.327]];
const CROSS = [[0.263, -5.47], [6.935, -5.59], [9.58, -5.97], [12.73, -5.46],
  [12.72, 9.694], [6.091, 9.919], [0.278, 9.725]];
const CROSS_ROOF = [[1.368, 0, 62.244], [-1.3747, 0, 81.255]];
const UPPER_EAST = [[6.92, -4.92], [12.79, -5.50], [14.566, -3.25], [14.577, 10.77],
  [12.70, 11.067], [12.71, 8.82], [6.92, 3.95]];
const UPPER_ROOF = [[0.0183, 1.1973, 68.9881], [0.0131, -1.1902, 74.1796]];
const APSE = [[13.31, -1.91], [23.38, -1.91], [25.415, -1.599], [27.841, 0.202],
  [27.823, 4.038], [27.507, 4.639], [24.01, 6.624], [23.78, 7.058], [13.32, 6.70]];
const APSE_ROOF = [[-0.0274, 1.4818, 64.7924], [-0.002, -1.4489, 70.6038],
  [-0.8047, 1.4655, 83.5263], [-0.8492, -1.4331, 90.9669], [-1.6573, 0.0359, 107.099]];
const NORTH_CHOIR = [[12.70, 6.12], [24.00, 6.55], [24.048, 21.186], [12.821, 21.161], [12.806, 12.291]];
const NORTH_ROOF = [[-1.0589, -0.0033, 82.4223], [1.0689, 0.0016, 42.8293]];
const PORCH = [[-29.767, -0.802], [-25.23, -0.790], [-25.22, 4.945], [-29.759, 4.970]];
const PORCH_ROOF = [[0.0035, -1.1359, 60.8965], [-0.0145, 1.1766, 55.5591]];
const SOUTH_AISLE = [[-9.335, -5.40], [-9.260, -8.897], [13.28, -8.933],
  [13.43, -8.86], [13.44, -5.39], [-1.27, -5.39]];
const LOW_NORTH = [[-0.14, 9.625], [6.092, 9.885], [6.014, 13.464], [8.174, 13.506],
  [8.163, 12.168], [12.806, 12.291], [12.718, 9.66]];
const SOUTH_CHAPEL = [[13.27, -8.98], [13.272, -11.165], [23.974, -11.164], [23.979, -8.016],
  [25.174, -8.018], [25.209, -5.884], [23.991, -5.853], [23.993, -4.797], [25.14, -4.721],
  [25.502, -4.51], [25.77, -4.186], [25.91, -3.791], [25.906, -3.371], [25.415, -1.599],
  [23.38, -1.619], [13.35, -1.59]];
const SOUTH_ROOF = [[0.0028, 0.0083, 63.8039], [-1.7653, 0.0144, 102.6244],
  [-0.0058, 1.7766, 79.8094], [1.7908, 0.0033, 35.9627], [0.0112, -1.8144, 56.7963]];

const parts = [
  belowRoof(NAVE, NAVE_ROOF),
  belowRoof(CROSS, CROSS_ROOF),
  belowRoof(UPPER_EAST, UPPER_ROOF),
  belowRoof(APSE, APSE_ROOF),
  belowRoof(NORTH_CHOIR, NORTH_ROOF),
  belowRoof(SOUTH_CHAPEL, SOUTH_ROOF),
  belowRoof(SOUTH_AISLE, [[-0.0047, 0.5621, 60.8583]]),
  belowRoof(rect(12.74, -5.51, 13.43, -4.58), [[-1.378, -0.031, 81.227]]),
  belowRoof(LOW_NORTH, [[-0.0022, -0.6632, 61.8918]]),
  belowRoof(PORCH, PORCH_ROOF),
  belowRoof([[-28.062, 4.40], [-25.32, 4.40], [-25.32, 7.42], [-28.062, 7.4]],
    [[1.1533, 0.0077, 86.0056], [0.0356, -0.0256, 56.1885]]),
  belowRoof([[-28.056, -3.224], [-25.33, -3.206], [-25.326, -0.40], [-28.058, -0.40]],
    [[1.1544, 0.0193, 86.1553], [-0.0184, 1.1878, 57.1651], [-0.0042, 0.0251, 55.0223]]),
];

// Getrapte baksteenpenanten en drie lage kapelgevels aan de noordkant.
for (const x of [-18.49, -12.18, -5.90, 0.44]) {
  const inner = rect(x - 0.44, 9.38, x + 0.44, 10.14);
  const outer = rect(x - 0.46, 9.40, x + 0.46, 10.80);
  parts.push(prism(outer, BASE, z(58.86)), loft(outer, 58.85, inner, 59.53),
    belowRoof(inner, [NAVE_ROOF[1]]));
}
for (const x of [-15.35, -8.98, -2.64]) {
  const floor = rect(x - 1.72, 9.64, x + 1.72, 10.70);
  parts.push(belowRoof(floor, [[0.716, 0, 54.83 - 0.716 * x], [-0.716, 0, 54.83 + 0.716 * x]]));
}

// De schuin afgedekte steunberen van het driezijdige koor.
for (const [x, y, turn] of [[27.68, 0.19, -31], [27.66, 4.10, 32], [25.20, -1.45, -54]]) {
  const foot = rect(-0.15, -0.40, 0.88, 0.40);
  const head = rect(-0.12, -0.39, 0.21, 0.39);
  parts.push(prism(foot, BASE, z(57.51)).rotate([0, 0, turn]).translate([x, y, 0]),
    loft(foot, 57.49, head, 59.65).rotate([0, 0, turn]).translate([x, y, 0]));
}

parts.push(prism(rect(-30.031, 0.10, -29.654, 4.05), BASE, z(50.98)));
parts.push(
  cornice([-24.87, 9.670], [-0.28, 9.700], [0, 0], NAVE_ROOF[1], 0.175),
  cornice([-24.63, -5.432], [-19.521, -5.448], [0, 0], NAVE_ROOF[0], 0.158),
  cornice([24.036, 8.21], [24.045, 21.08], [18, 12], NORTH_ROOF[0], 0.133),
);

// Kleine dakkapellen aan beide zijden van het lange leien schip.
for (const [x, y, top] of [[-17.07, 7.24, 67.04], [-7.35, 7.31, 66.95],
  [-16.91, -3.13, 66.86], [-7.60, -3.16, 66.96]]) {
  const a = y > 2.1 ? y - 0.93 : y - 0.46;
  const b = y > 2.1 ? y + 0.46 : y + 0.93;
  parts.push(belowRoof(rect(x - 0.56, a, x + 0.56, b),
    [[0.37, 0, top - 0.37 * x], [-0.37, 0, top + 0.37 * x]]));
}

// De vieringruiter heeft een leien voet, lantaarnkraag en achtkantige naald.
const TURRET_CENTER = [6.91, 2.16];
const TURRET_TOP = 80.68;
const lantern = octagon(TURRET_CENTER, 1.05);
parts.push(
  loft(octagon(TURRET_CENTER, 1.13), 69.86, octagon(TURRET_CENTER, 1.52), 70.66),
  loft(octagon(TURRET_CENTER, 1.51), 70.65, octagon(TURRET_CENTER, 1.21), 73.47),
  loft(octagon(TURRET_CENTER, 1.21), 73.45, octagon(TURRET_CENTER, 1.58), 74.14),
  loft(octagon(TURRET_CENTER, 1.53), 74.12, lantern, 74.56),
  prism(lantern, z(74.53), z(76.19)),
  loft(lantern, 75.76, octagon(TURRET_CENTER, 1.278), 76.23),
  loft(octagon(TURRET_CENTER, 1.261), 76.217, octagon(TURRET_CENTER, 0.37), TURRET_TOP),
);


const cuts = [];
// Spitsboogportaal met dubbele dagkant, hoofdroos en kruisreliëf.
const frontX = -25.371;
const centerY = 2.105;
cuts.push(
  window(-29.775, centerY, 0, 3.95, 50.85, 54.45, 56.76, 0.51, true),
  window(-29.775, centerY, 0, 3.10, 50.86, 54.10, 56.22, 1.06, true),
  rectangularOpening(-29.78, centerY, 0, 0.46, 57.00, 57.68, 0.20),
  recess(circle([0, z(63.34)], 1.91, 32), 0.50, z(61.40), frontX, centerY, 0),
  recess(circle([0, z(63.34)], 1.58, 32), 0.72, z(61.74), frontX, centerY, 0),
  rectangularOpening(frontX, centerY, 0, 0.32, 66.92, 69.06, 0.133),
  rectangularOpening(frontX, centerY, 0, 1.54, 67.74, 68.10, 0.132),
);
for (const y of [-2.46, -1.61, 5.79, 6.65]) {
  cuts.push(rectangularOpening(-28.073, y, 0, 0.47, 51.93, 53.0, 0.235));
}

// Schipvensters in paren met een aparte kleine gevel tussen de beren.
for (const x of [-21.61, -15.36, -8.97, -2.63]) {
  for (const delta of [-0.76, 0.76]) {
    cuts.push(window(x + delta, 9.709, -90, 1.01, 57.20, 60.65, 61.32, 0.41));
  }
}
for (const x of [-15.35, -8.98, -2.64]) {
  for (const delta of [-0.47, 0, 0.47]) cuts.push(rectangularOpening(x + delta, 10.709, -90,
    0.30, 52.22, 53.4, 0.225));
}
for (const x of [-15.30, -8.92, -2.61]) {
  for (const delta of [-0.76, 0.76]) {
    cuts.push(window(x + delta, -5.467, 90, 0.97, 58.25, 60.71, 61.34, 0.355));
  }
}

// De oorspronkelijke noordelijke dwarsgevel en de grote gevel van 1954
// hebben ieder hun eigen vensterritme en roos.
for (const [x, tip] of [[4.83, 64.23], [6.91, 64.95], [8.98, 64.23]]) {
  const opening = edge(CROSS[6], CROSS[4], [6.95, 0], (x - CROSS[6][0]) / (CROSS[4][0] - CROSS[6][0]));
  const [u, v, angle] = opening;
  cuts.push(window(u, v + 0.23, angle, 1.25, 56.25, tip - 0.75, tip, 0.423));
}
cuts.push(recess(circle([0, z(66.87)], 0.99, 24), 0.27, z(65.86), 6.95, 9.941, -90));
for (const offset of [-2.87, -1.44, 0, 1.44, 2.87]) {
  cuts.push(window(18.574 + offset, 21.194, -90, 0.99, 53.10, 55.74, 56.29, 0.39));
}
cuts.push(recess(circle([0, z(58.70)], 1.59, 28), 0.425, z(57.08), 18.59, 21.194, -90));
for (const y of [8.82, 11.18, 13.57, 15.96, 18.36]) {
  cuts.push(window(24.06, y, 180, 0.99, 52.72, 54.66, 55.20, 0.38));
}

for (const [a, b] of [[APSE[2], APSE[3]], [APSE[3], APSE[4]], [APSE[5], APSE[6]]]) {
  cuts.push(window(...edge(a, b, [24.0, 2.0], 0.51), 1.38, 53.92, 58.53, 59.65, 0.44, true));
}
for (const x of [15.92, 18.22, 20.60, 22.84]) {
  cuts.push(rectangularOpening(x, -11.173, 90, 0.87, 52.02, 54.45, 0.36));
}
for (const y of [-10.12, -9.05, -5.15]) {
  cuts.push(rectangularOpening(24.006, y, 180, 0.80, 52.14, 54.32, 0.31));
}

// De open lantaarn krijgt schaalvaste, steil afgeschuinde vensters.
for (const degrees of [0, 45, 90, 135, 180, 225, 270, 315]) {
  const a = degrees * Math.PI / 180;
  const [u, v] = TURRET_CENTER;
  cuts.push(window(u + 1.054 * Math.cos(a), v + 1.054 * Math.sin(a), degrees + 180,
    0.62, 74.79, 75.56, 75.92, 0.24));
}

const MONASTERY = [[-19.024, -5.459], [-19.034, -22.071], [-9.103, -18.285],
  [-9.112, -8.905], [-9.266, -8.906], [-9.341, -5.401]];
const monastery = prism(MONASTERY, BASE - 0.02, z(77));
const solid = union(parts).subtract(union([...cuts, monastery])).simplify(0.001);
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
    name: "Antonius van Paduakerk",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-31, 0], [-15, 12], [0, 13], [24, 18], [31, 0], [20, -19], [0, -14]],
    replacesBuildings: ["NL.IMBAG.Pand.1883100000003488"],
    description: "Eenbeukige voormalige Antonius van Paduakerk in Ophoven, Sittard, met spitsboogportaal, pseudotransept, vieringdakruiter en driezijdig koor met noordelijke uitbreiding.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: 71.78,
      choirRoofRidgeNapM: 67.50,
      northWingRidgeNapM: 62.71,
      roofTurretTipNapM: TURRET_TOP,
      ahnRoofTurretPeakNapM: 75.99,
    },
    sources: [
      "https://www.rk-kerken-sittard.nl/?page_id=763",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/ophoven/antonius-van-padua",
      "https://www.dbnl.org/tekst/sten009monu08_01/sten009monu08_01_0149.php",
      "https://www.archimon.nl/limburg/sittard.html",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1883100000003488",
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
