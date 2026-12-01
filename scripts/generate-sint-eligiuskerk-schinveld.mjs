// Sint-Eligiuskerk in Schinveld (rijksmonument 42089).
// De huidige kerk is gebouwd naar een ontwerp van Johannes Kayser. Het
// model volgt BAG en 3D BAG (CC BY 4.0), AHN en buitenfoto's.

import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-eligiuskerk-schinveld";
const ORIGIN = [196476, 331204];
const ROTATION = -34.45 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -0.5;
const GROUND = 58.895;
const z = nap => nap - GROUND;

function belowRoof(plan, planes) {
  return planes.reduce((solid, [a, b, intercept]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(intercept) / n);
  }, prism(plan, BASE, z(118)));
}

function loft(first, z0, last, z1) {
  return hull([...ring3(first, z(z0)), ...ring3(last, z(z1))]);
}

function pointed(width, floor, spring, tip) {
  const half = width / 2;
  const profile = [[-half, floor], [half, floor], [half, spring]];
  for (let i = 1; i <= 8; i++) {
    const t = i / 8;
    profile.push([half * Math.cos(t * Math.PI / 2), spring + (tip - spring) * t]);
  }
  for (let i = 7; i >= 0; i--) {
    const t = i / 8;
    profile.push([-half * Math.cos(t * Math.PI / 2), spring + (tip - spring) * t]);
  }
  return profile;
}

function recess(profile, depth, floor, x, y, inward) {
  const overlap = 0.024;
  const incline = 1.94;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, -incline, 0, -overlap, 0, incline * overlap, 1])
    .trimByPlane([0, 0, 1], floor)
    .rotate([0, 0, inward]).translate([x, y, 0]);
}

function lancet(x, y, inward, width, floor, spring, tip, depth) {
  return recess(pointed(width, z(floor), z(spring), z(tip)), depth, z(floor + 0.022), x, y, inward);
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
    [-0.19, -width / 2, BASE], [-0.19, width / 2, BASE],
    [reach, -width / 2, BASE], [reach, width / 2, BASE],
    [reach, -width / 2, z(knee)], [reach, width / 2, z(knee)],
    [0.02, -width / 2, z(shoulder)], [0.02, width / 2, z(shoulder)],
    [-0.18, -width / 2, z(shoulder)], [-0.18, width / 2, z(shoulder)],
  ]).rotate([0, 0, angle]).translate([x, y, 0]);
}

// Het middenschip onder een zadeldak, met beide zijbeuken onder lezenaars.
const NAVE = [[-27.48, -3.98], [3.83, -4.02], [3.82, 4.75], [-28.43, 4.77]];
const AISLE_SOUTH = [[-28.421, -8.169], [-27.963, -8.124], [-27.989, -7.876], [-5.017, -7.924],
  [-2.518, -7.903], [0.11, -7.96], [0.08, -3.88], [-29.0, -3.12]];
const AISLE_NORTH = [[-29.685, 4.285], [0.24, 4.60], [0.24, 8.95], [-29.445, 8.927],
  [-29.484, 9.387], [-30.121, 9.331]];
const NAVE_ROOF = [[0.0136, 1.3155, 75.6723], [-0.0125, -1.3505, 76.9216]];
const CROSS = [[-0.74, -7.955], [7.216, -8.214], [7.454, 8.949], [-0.44, 8.945]];
const CROSS_ROOF = [[1.3255, -0.007, 71.4074], [-1.3408, 0.005, 81.1324]];
const CHOIR = [[3.31, -3.98], [16.88, -3.97], [19.06, -1.92], [19.00, 1.86],
  [17.01, 4.53], [3.31, 4.70]];
const CHOIR_ROOF = [[0.0199, 1.3406, 75.6662], [-0.0124, -1.3182, 76.8577],
  [-0.9086, 0.8655, 88.8773], [-1.2502, 0.0913, 93.8399], [-0.9421, -0.8367, 89.8956]];

const parts = [
  belowRoof(NAVE, NAVE_ROOF),
  belowRoof(AISLE_SOUTH, [[0.0051, 0.5614, 69.0758]]),
  belowRoof(AISLE_NORTH, [[-0.0053, -0.5545, 69.4615]]),
  belowRoof(CROSS, CROSS_ROOF),
  belowRoof(CHOIR, CHOIR_ROOF),
];

// De twee gemeten bovenste gootlijsten hebben een schuine onderkant
// die vanuit de hoge kerkmuur naar buiten loopt.
function roofEdge(a, b, outward, projection, [u, v, c]) {
  const corner = ([x, y], shift, height) =>
    [x + shift * outward[0], y + shift * outward[1], z(u * x + v * y + c + height)];
  return hull([
    corner(a, -0.15, -0.69), corner(b, -0.15, -0.69),
    corner(a, -0.16, 0.015), corner(b, -0.16, 0.015),
    corner(a, projection, 0.015), corner(b, projection, 0.015),
  ]);
}
parts.push(
  roofEdge([-22.68, 4.766], [-0.48, 4.753], [0, 1], 0.35, NAVE_ROOF[1]),
  roofEdge([7.218, -8.077], [7.275, -4.06], [1, 0], 0.395, CROSS_ROOF[1]),
);

// De lage koorkapellen en de polygonale, gebogen aansluiting
// achter het oude koor volgen hun eigen dakvlakken.
const SOUTH_CHAPEL = [[7.20, -8.14], [7.244, -11.929], [7.25, -14.49], [7.594, -14.569],
  [7.407, -20.397], [16.489, -20.502], [16.407, -9.441], [16.56, -3.85], [8.78, -3.84]];
const NORTH_CHAPEL = [[7.73, 4.42], [16.84, 4.42], [17.17, 13.55], [17.15, 18.20],
  [16.961, 18.108], [16.993, 21.018], [7.773, 21.122], [7.709, 15.293],
  [7.65, 12.69], [7.558, 9.974], [7.36, 8.90]];
const SOUTH_ROOF = [[0.5827, -0.0023, 59.6892], [-0.5935, 0.0129, 73.9109], [0.0084, 0.8951, 82.0789]];
const NORTH_ROOF = [[0.5853, -0.0124, 59.6964], [-0.5866, 0.0061, 73.8085], [0.0003, -0.931, 83.6047]];
const LOW_APSE = [[16.21, -4.00], [16.36, -9.42], [18.156, -9.428], [18.152, -8.951],
  [23.277, -3.358], [23.34, 3.418], [18.804, 8.974], [18.871, 9.706], [20.288, 9.686],
  [20.32, 10.161], [18.26, 13.32], [17.03, 13.66], [16.22, 4.50]];
parts.push(
  belowRoof(SOUTH_CHAPEL, SOUTH_ROOF),
  belowRoof(NORTH_CHAPEL, NORTH_ROOF),
  belowRoof(rect(7.05, -8.28, 8.88, -3.69), SOUTH_ROOF),
  belowRoof(rect(7.13, 4.49, 8.04, 8.98), NORTH_ROOF),
  belowRoof(LOW_APSE, [[-0.2164, 0.1460, 67.6889], [-0.2483, -0.1639, 68.5123]]),
  belowRoof([[17.14, 9.66], [20.988, 9.682], [21.080, 18.061], [17.09, 18.107]], [[-0.0044, -0.0021, 61.9067]]),
  belowRoof([[5.045, -11.946], [7.46, -11.91], [7.65, -14.56], [5.063, -14.488]], [[-0.0410, 0.0177, 62.2627]]),
  belowRoof([[5.404, 12.716], [7.87, 12.67], [7.74, 15.29], [5.469, 15.345]], [[-0.0395, 0.0204, 61.7411]]),
  belowRoof([[-5.018, -7.88], [-5.003, -9.90], [-2.502, -9.909], [-2.518, -7.88]], [[0.0033, 0.0294, 61.7226]]),
);

// De hoge bakstenen schoorsteen naast het zuidelijke dwarsschip
// staat tegen de lage koorkapel. De leien dakkapellen rusten in het dak.
parts.push(prism(rect(-1.74, -8.595, -0.84, -7.745), BASE, z(76.95)));
function dormer(x, y, inside, floor, apex) {
  return belowRoof(rect(x - 0.53, Math.min(y, inside), x + 0.53, Math.max(y, inside)),
    [[1.12, 0, apex - 1.12 * x], [-1.12, 0, apex + 1.12 * x]])
    .trimByPlane([0, 0, 1], z(floor));
}
for (const [x, y, apex] of [
  [-15.68, -2.69, 73.26], [-7.08, -2.85, 73.31],
  [-15.82, 3.91, 73.40], [-6.85, 3.79, 73.36],
  [9.93, -3.07, 73.15], [9.89, 3.85, 73.35],
]) {
  const inward = y < 0 ? 1 : -1;
  parts.push(dormer(x, y - inward * 0.16, y + inward * 1.18, 70.64, apex));
}

// De kleine muurberen staan op de zijgevel van de beuken en op de
// vlakken van het driezijdige koor, met afgeschuinde afdekkingen.
for (const x of [-25.54, -20.44, -15.36, -10.22, -5.15]) {
  parts.push(bearing(x, -7.91, -90, 0.89, 0.26, 63.18, 64.16),
    bearing(x, 8.94, 90, 0.91, 0.24, 63.20, 64.31));
}
for (const [x, y, a] of [[16.78, -3.96, -86], [18.95, -2.01, -36], [18.95, 1.94, 38], [16.93, 4.40, 84]]) {
  parts.push(bearing(x, y, a, 0.82, 0.46, 69.37, 70.81));
}

// De middeleeuwse westtoren staat licht gedraaid ten opzichte van het
// schip. Zijn vijf huidige geledingen dragen een geknikte leien spits.
const TX = -26.72;
const TY = 0.53;
const TURN = 5.67;
const towerAngle = TURN * Math.PI / 180;
const towerPoint = ([x, y]) => [TX + x * Math.cos(towerAngle) - y * Math.sin(towerAngle),
  TY + x * Math.sin(towerAngle) + y * Math.cos(towerAngle)];
const towerRect = (x0, y0, x1, y1) => rect(x0, y0, x1, y1).map(towerPoint);
const STAGES = [
  { floor: 58.395, ceiling: 65.23, x0: -3.56, y0: -3.66, x1: 3.72, y1: 3.79 },
  { floor: 65.22, ceiling: 69.85, x0: -3.53, y0: -3.62, x1: 3.64, y1: 3.75 },
  { floor: 69.84, ceiling: 74.41, x0: -3.48, y0: -3.57, x1: 3.62, y1: 3.64 },
  { floor: 74.40, ceiling: 80.03, x0: -3.43, y0: -3.50, x1: 3.53, y1: 3.59 },
  { floor: 80.02, ceiling: 89.68, x0: -3.39, y0: -3.46, x1: 3.48, y1: 3.54 },
];
for (const [index, stage] of STAGES.entries()) {
  const { floor, ceiling, x0, y0, x1, y1 } = stage;
  const plan = towerRect(x0, y0, x1, y1);
  const lip = index === 4 ? 0.175 : 0.12;
  const rim = towerRect(x0 - lip, y0 - lip, x1 + lip, y1 + lip);
  parts.push(prism(plan, z(floor), z(ceiling)),
    loft(plan, ceiling - 0.31, rim, ceiling));
}

const skirting = STAGES[0];
parts.push(loft(towerRect(skirting.x0, skirting.y0, skirting.x1, skirting.y1), 60.63,
  towerRect(skirting.x0 - 0.105, skirting.y0 - 0.10, skirting.x1 + 0.10, skirting.y1 + 0.10), 61.03));

const SPIRE_BASE = 89.68;
const SPIRE_TIP = 111.17;
const oct = apothem => circle([0, 0], apothem / Math.cos(Math.PI / 8), 8).map(([x, y]) => {
  const [u, v] = towerPoint([x, y]);
  return [u + 0.04, v + 0.10];
});
parts.push(
  loft(towerRect(-3.565, -3.635, 3.655, 3.715), SPIRE_BASE, oct(2.12), 93.62),
  loft(oct(2.12), 93.61, oct(1.325), 100.59),
  loft(oct(1.325), 100.58, oct(0.61), 107.75),
  loft(oct(0.61), 107.74, oct(0.46), SPIRE_TIP),
);

const cuts = [];
// Spitsvensters per travee in de beide zijbeuken en de hogere lichtbeuk.
// De gemetselde tussenschalken lopen in het gebouwvolume door.
for (const x of [-22.60, -17.93, -13.27, -8.56, -3.87]) {
  for (const [wall, inward] of [[-4.035, 90], [4.785, -90]]) {
    for (const [offset, height] of [[-1.10, 69.05], [0, 70.01], [1.10, 69.05]]) {
      cuts.push(lancet(x + offset, wall, inward, 0.86, 67.19, height - 0.47, height, 0.29));
    }
  }
  for (const [wall, inward] of [[-7.91, 90], [8.93, -90]]) {
    for (const [offset, tip] of [[-1.04, 63.23], [0, 63.90], [1.04, 63.23]]) {
      const sill = inward === 90 && x > -5 ? 61.52 : 60.31;
      cuts.push(lancet(x + offset, wall, inward, 0.87, sill, tip - 1.22, tip, 0.36));
    }
  }
}

// De twee dwarsgevels hebben vijf oplopende lancetten en een tweede
// groep in de top. De brede rand en de spitsnissen liggen elk in hun eigen vlak.
for (const [a, b, sill] of [[CROSS[0], CROSS[1], 63.61], [CROSS[3], CROSS[2], 63.63]]) {
  const opening = offset => edge(a, b, [3.6, 0], (3.60 + offset - a[0]) / (b[0] - a[0]));
  cuts.push(lancet(...opening(0), 6.24, sill - 0.06, 68.27, 73.70, 0.168));
  for (const [offset, height] of [[-2.44, 69.80], [-1.22, 70.84], [0, 71.63], [1.22, 70.84], [2.44, 69.80]]) {
    cuts.push(lancet(...opening(offset), 0.95, sill, height - 0.73, height, 0.39));
  }
  for (const [offset, height] of [[-1.54, 72.62], [-0.77, 73.70], [0, 74.70], [0.77, 73.70], [1.54, 72.62]]) {
    cuts.push(lancet(...opening(offset), 0.52, 72.06, height - 0.28, height, 0.29));
  }
}
for (const [a, b] of [[CHOIR[1], CHOIR[2]], [CHOIR[2], CHOIR[3]], [CHOIR[3], CHOIR[4]]]) {
  cuts.push(lancet(...edge(a, b, [15, 0.35]), 1.58, 64.66, 68.21, 69.54, 0.42));
}
for (const x of [9.18, 11.74, 14.29]) {
  cuts.push(lancet(x, -3.97, 90, 1.11, 67.23, 69.36, 70.15, 0.27),
    lancet(x, 4.71 - (x - 3.31) * 0.0123, -90, 1.10, 67.24, 69.22, 70.05, 0.26));
}

function towerLancet(x, y, inward, width, floor, spring, tip, depth) {
  cuts.push(lancet(...towerPoint([x, y]), inward + TURN, width, floor, spring, tip, depth));
}
towerLancet(-3.78, 0.02, 0, 2.55, 59.08, 62.86, 64.78, 0.36);
towerLancet(-3.78, 0.02, 0, 1.94, 59.08, 62.35, 62.62, 0.71);
for (const [stage, width, floor, spring, tip] of [
  [STAGES[1], 1.66, 65.61, 68.23, 69.24],
  [STAGES[2], 1.52, 70.28, 72.84, 73.89],
  [STAGES[3], 1.44, 74.88, 78.17, 79.32],
]) {
  towerLancet(stage.x0, 0.01, 0, width, floor, spring, tip, 0.51);
  if (stage !== STAGES[1]) {
    towerLancet(0, stage.y0, 90, width, floor, spring, tip, 0.39);
    towerLancet(0, stage.y1, -90, width, floor, spring, tip, 0.39);
  }
}

const upper = STAGES[4];
for (const [x, y, inward] of [[upper.x0, 0, 0], [upper.x1, 0, 180], [0, upper.y0, 90], [0, upper.y1, -90]]) {
  const angle = inward * Math.PI / 180;
  for (const lateral of [-1.95, 0, 1.95]) {
    const dx = -lateral * Math.sin(angle);
    const dy = lateral * Math.cos(angle);
    towerLancet(x + dx, y + dy, inward, 1.42, 80.40, 87.37, 88.88, 0.32);
  }
  towerLancet(x, y, inward, 1.22, 83.23, 87.49, 88.77, 0.49);
  const center = towerPoint([x, y]);
  cuts.push(recess(circle([0, z(81.68)], 0.70, 24), 0.48, z(80.96), ...center, inward + TURN));
}

// Voorste zijbeukramen, lagere kapelvensters en het luik op het koor.
cuts.push(lancet(...edge(AISLE_SOUTH[0], AISLE_SOUTH.at(-1), [-24.8, -5]), 1.66, 60.03, 63.63, 65.16, 0.41),
  lancet(...edge(AISLE_NORTH[0], AISLE_NORTH.at(-1), [-26.5, 6]), 1.63, 60.02, 63.67, 65.17, 0.41));
for (const v of [-17.2, -14.32, -11.52]) {
  cuts.push(lancet(16.515, v, 180, 1.27, 60.02, 61.78, 62.78, 0.24));
}
for (const v of [16.0, 18.88]) {
  cuts.push(lancet(7.72, v, 0, 1.15, 60.09, 61.84, 62.79, 0.22));
}

// De lage zuidelijke kapel heeft bijna onder de goot een reeks
// kleine rondbogen op de zijde die naar de toren is gekeerd.
for (const [a, b, positions] of [
  [SOUTH_CHAPEL[4], SOUTH_CHAPEL[3], [-19.52, -18.33, -17.14, -15.95]],
  [SOUTH_CHAPEL[2], SOUTH_CHAPEL[1], [-14.14, -13.13, -12.22]],
]) {
  const shape = [[-0.31, z(62.14)], [0.31, z(62.14)]];
  for (let i = 0; i <= 12; i++) {
    const t = i * Math.PI / 12;
    shape.push([0.31 * Math.cos(t), z(63.24 + 0.31 * Math.sin(t))]);
  }
  for (const v of positions) {
    const face = edge(a, b, [11.77, -13.50], (v - a[1]) / (b[1] - a[1]));
    cuts.push(recess(shape, 0.18, z(62.157), ...face));
  }
}

const solid = union(parts).subtract(union(cuts)).simplify(0.001);
const components = solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  const diagnostics = components.map(component => [component.volume(), component.boundingBox()]);
  throw new Error("De kerk moet één gesloten volume vormen. " + JSON.stringify(diagnostics));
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
    name: "Sint-Eligiuskerk",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-31.5, -2], [-12, -9], [-10, 10], [24.5, -4], [22, 18]],
    replacesBuildings: ["NL.IMBAG.Pand.0881100000605678"],
    description: "Basilicale kruiskerk in Schinveld met twee zijbeuken, een driezijdig koor, twee lage koorkapellen en een toren van vijf geledingen met geknikte naaldspits.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: 76.3,
      towerCorniceNapM: SPIRE_BASE,
      towerRoofTipNapM: SPIRE_TIP,
      towerHeightWithoutMetalM: 52.30,
      towerHeightIncludingMetalM: 56.39,
      ahnTowerPeakNapM: 113.93,
    },
    sources: [
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/42089",
      "https://www.eligiusschinveld.nl/de-parochie/history",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/schinveld/eligius",
      "https://beekdaelen.bestuurlijkeinformatie.nl/Document/View/bf1cc17b-307e-4428-9f55-bd51e5780ca7#page=46",
      "https://www.dbnl.org/tekst/sten009monu08_01/sten009monu08_01_0142.php",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0881100000605678",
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
