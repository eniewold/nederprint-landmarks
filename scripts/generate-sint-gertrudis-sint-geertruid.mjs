// Sint-Gertrudiskerk in Sint Geertruid, rijksmonument 34688.
// BAG, 3D BAG (CC BY 4.0), AHN, historische opmeting en buitenfoto's.
// +X volgt het schip vanaf de westtoren naar het driezijdige koor.

import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-gertrudis-sint-geertruid";
const ORIGIN = [181601, 311806];
const ROTATION = 12.3 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -0.5;
const GROUND = 134.544;
const z = nap => nap - GROUND;

function belowRoof(plan, planes) {
  return planes.reduce((solid, [a, b, intercept]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(intercept) / n);
  }, prism(plan, BASE, z(166)));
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
    corner(a, 0.135, -0.62), corner(b, 0.135, -0.62),
    corner(a, 0.145, 0.022), corner(b, 0.145, 0.022),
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
  const incline = 1.97;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, -incline, 0, -overlap, 0, incline * overlap, 1])
    .trimByPlane([0, 0, 1], floor)
    .rotate([0, 0, inward]).translate([x, y, 0]);
}

function window(x, y, inward, width, floor, spring, tip, depth, pointed = false) {
  return recess(arched(width, floor, spring, tip, pointed), depth, z(floor + 0.015), x, y, inward);
}

function rectangularOpening(x, y, inward, width, floor, top, depth) {
  const half = width / 2;
  return recess([[-half, z(floor)], [half, z(floor)], [half, z(top)], [-half, z(top)]],
    depth, z(floor + 0.012), x, y, inward);
}

function buttress(x, y, angle, width, reach, knee, shoulder) {
  return hull([
    [-0.20, -width / 2, BASE], [-0.20, width / 2, BASE], [reach, -width / 2, BASE], [reach, width / 2, BASE],
    [reach, -width / 2, z(knee)], [reach, width / 2, z(knee)], [0.07, -width / 2, z(shoulder)],
    [0.07, width / 2, z(shoulder)], [-0.19, -width / 2, z(shoulder)], [-0.19, width / 2, z(shoulder)],
  ]).rotate([0, 0, angle]).translate([x, y, 0]);
}

// Het halleschip heeft een enkele gezamenlijke leien kap. De polygonen
// en hun afzonderlijke hellingen volgen BAG en 3D BAG (CC BY 4.0).
const NAVE = [[-10.09, 3.725], [-9.974, 6.910], [10.449, 6.886], [10.658, 5.96],
  [9.74, 5.17], [9.66, 3.08], [9.62, 1.77], [9.59, -1.78], [7.09, -3.70],
  [6.20, -3.965], [4.23, -5.58], [3.98, -5.543], [-5.858, -5.264],
  [-5.86, -2.37], [-10.12, -2.12]];
const NAVE_ROOF = [[0.0036, -1.1956, 148.96], [-0.0049, 1.2237, 147.1319]];
const CHOIR = [[6.26, -3.66], [9.34, -3.15], [10.587, -2.109], [12.019, -1.121],
  [12.394, -0.674], [12.415, 2.278], [13.157, 2.729], [14.335, 2.730], [11.092, 3.58],
  [10.449, 7.059], [10.449, 6.886], [9.66, 6.887], [8.91, 4.12], [6.30, 4.07]];
const CHOIR_ROOF = [[-0.7225, -1.5262, 154.5832], [-2.1362, 0.0339, 167.4511],
  [-0.8127, 1.2990, 152.6244]];
const BAPTISTERY = [[-10.698, -1.96], [-10.414, -5.81], [-10.231, -6.161],
  [-6.170, -6.199], [-5.838, -5.884], [-5.829, -2.25]];
const BAPTISTERY_ROOF = [[1.1891, -0.0046, 152.4757], [-1.067, -0.163, 133.0963]];
const TOMB_CHAPEL = [[3.759, -4.08], [4.338, -8.048], [11.418, -6.725], [10.587, -2.109],
  [8.12, -2.57], [6.51, -3.55]];
const TOMB_ROOF = [[1.1992, 0.1829, 135.5283], [-1.3057, -0.2056, 152.4679]];

// De noordelijke sacristie zit aan dezelfde kerk, met een eigen BAG-ID.
const SACRISTY = [[10.405, 7.057], [11.061, 3.535], [14.315, 2.69], [15.878, 2.731],
  [15.871, 11.698], [10.455, 11.689]];
const SACRISTY_EDGE = [-0.5802, -0.0013, 147.2106];
const SACRISTY_WEST = [0.5727, -0.002, 132.0671];
const parts = [
  belowRoof(NAVE, NAVE_ROOF),
  belowRoof(CHOIR, [...NAVE_ROOF, ...CHOIR_ROOF]),
  // Gemeten kilgoot bij de westkapel en doorlopende dakvlakken bij het koor.
  belowRoof([[-8.26, -1.60], [-8.36, -3.60], [-8.105, -3.94], [-5.855, -5.57],
    [-5.85, -2.29], [-5.61, -2.29]], NAVE_ROOF),
  belowRoof([[7.54, -3.48], [9.33, -3.14], [10.52, -2.15], [9.51, -1.82], [10.08, -0.56],
    [10.01, 0.79], [9.51, 0.74], [8.52, -1.57]], NAVE_ROOF),
  belowRoof([[9.46, 0.69], [9.88, 0.15], [10.40, 0.10], [11.17, 0.03], [12.10, -1.09],
    [12.39, -0.66], [12.39, 2.26], [11.02, 1.74], [10.16, 1.62], [9.51, 1.75]],
  [...NAVE_ROOF, CHOIR_ROOF[1]]),
  belowRoof(BAPTISTERY, BAPTISTERY_ROOF),
  belowRoof(TOMB_CHAPEL, TOMB_ROOF),
  belowRoof(SACRISTY, [SACRISTY_EDGE, SACRISTY_WEST]),
  belowRoof([[10.43, 7.09], [11.06, 3.535], [14.315, 2.69], [15.878, 2.731], [15.875, 7.12]],
    [SACRISTY_EDGE]),
];

// Toren in een ongelede mergelstenen schacht, met insnoering in de leien voet.
const TOWER = [[-12.219, 3.752], [-12.279, -2.199], [-6.154, -2.422], [-6.037, 3.992]];
const TOWER_SKIRT = [[0.0078, -1.5254, 156.4679], [-1.511, 0.0139, 141.079],
  [1.6566, 0.0017, 171.1694], [0.0111, 1.7342, 154.5762]];
const TOWER_CENTER = [-9.362, 0.716];
const CORNICE = 150.62;
const SPIRE_TIP = 164.31;
function octagon(apothem) {
  const radius = apothem / Math.cos(Math.PI / 8);
  return Array.from({ length: 8 }, (_, i) => {
    const a = Math.PI / 8 + i * Math.PI / 4;
    return [TOWER_CENTER[0] + radius * Math.cos(a), TOWER_CENTER[1] + radius * Math.sin(a)];
  });
}
parts.push(prism(TOWER, BASE, z(CORNICE + 0.12)), belowRoof(TOWER, TOWER_SKIRT));
parts.push(loft(TOWER, CORNICE - 0.465, TOWER.map(([x, y]) =>
  [TOWER_CENTER[0] + (x - TOWER_CENTER[0]) * 1.042, TOWER_CENTER[1] + (y - TOWER_CENTER[1]) * 1.042]), CORNICE));
parts.push(
  loft(octagon(1.89), 152.03, octagon(0.713), 160.10),
  loft(octagon(0.713), 160.09, octagon(0.37), SPIRE_TIP),
);

// De schuine beren staan bij de koorfacetten en langs de doopkapel.
for (const a of [
  [-10.39, -5.92, -132, 0.88, 0.67, 138.90, 139.73],
  [-5.92, -6.05, -49, 0.88, 0.72, 138.88, 139.66],
  [12.18, -0.89, -35, 0.92, 0.69, 139.04, 140.08],
  [12.31, 2.25, 30, 0.88, 0.55, 139.09, 140.00],
  [10.55, -2.02, -62, 0.84, 0.45, 139.02, 140.00],
]) parts.push(buttress(...a));

// Kleine westelijke aanbouw vóór het oude gotische venster.
parts.push(belowRoof([[-10.89, 4.18], [-10.90, 6.28], [-9.83, 6.27], [-9.84, 4.24]],
  [[0, 0.78, 134.88], [0, -0.76, 142.87]]));
parts.push(prism(rect(-12.60, -0.53, -12.09, 2.02), BASE, z(135.41)));
// De kleine schoorsteen aan de noordkop steekt uit de sacristienok.
parts.push(prism(rect(12.81, 11.10, 13.46, 11.67), z(138.93), z(140.25)));

// Doorlopende gootlijsten sluiten met een afgeschuinde onderkant op de muren aan.
for (const [a, b, inside, plane, projection] of [
  [NAVE[1], [10.11, 6.887], [0, 0], NAVE_ROOF[0], 0.135],
  [NAVE[11], NAVE[12], [0, 0], NAVE_ROOF[1], 0.130],
  [CHOIR[2], CHOIR[3], [9, 0], CHOIR_ROOF[2], 0.115],
  [CHOIR[4], CHOIR[5], [9, 0], CHOIR_ROOF[1], 0.151],
  [TOMB_CHAPEL[2], TOMB_CHAPEL[3], [8, -5], [0, 0, 138.96], 0.116],
  [SACRISTY[3], SACRISTY[4], [12, 8], SACRISTY_EDGE, 0.107],
]) parts.push(cornice(a, b, inside, plane, projection));

const cuts = [];
// Eenvoudig westportaal, vier galmvelden en één vierkante zuidklok.
const entry = edge(TOWER[0], TOWER[1], TOWER_CENTER, 0.496);
cuts.push(rectangularOpening(...entry, 2.09, 135.33, 137.76, 0.13),
  rectangularOpening(...entry, 1.65, 135.33, 137.55, 0.57));
for (let i = 0; i < TOWER.length; i++) {
  const start = TOWER[i];
  const end = TOWER[(i + 1) % TOWER.length];
  const hall = edge(start, end, TOWER_CENTER, i === 1 ? 0.432 : 0.50);
  const a = hall[2] * Math.PI / 180;
  const opening = offset => [hall[0] - offset * Math.sin(a), hall[1] + offset * Math.cos(a), hall[2]];
  const floor = i === 2 ? 148.14 : 147.03;
  cuts.push(window(...hall, 1.67, floor, 148.94, 149.68, 0.162));
  for (const delta of [-0.37, 0.37]) {
    cuts.push(window(...opening(delta), 0.56, floor + 0.022, 148.48, 149.16, 0.496, true));
  }
  cuts.push(recess(circle([0, z(149.28)], 0.187, 16), 0.263, z(149.096), ...hall));
}
const clock = edge(TOWER[1], TOWER[2], TOWER_CENTER, 0.77);
cuts.push(rectangularOpening(...clock, 1.43, 148.24, 149.65, 0.122));

// De ellipsvensters van het schip en het lage gotische venster naast de toren.
for (const x of [-3.23, 1.25]) {
  const south = edge(NAVE[12], NAVE[11], [0, 0], (x - NAVE[12][0]) / (NAVE[11][0] - NAVE[12][0]));
  const north = edge(NAVE[1], NAVE[2], [0, 0], (x - NAVE[1][0]) / (NAVE[2][0] - NAVE[1][0]));
  cuts.push(window(...south, 1.53, 136.78, 139.43, 139.82, 0.57),
    window(...north, 1.41, 136.76, 139.40, 139.84, 0.53));
}
const gothicX = -7.08;
const gothic = edge(NAVE[1], NAVE[2], [0, 0], (gothicX - NAVE[1][0]) / (NAVE[2][0] - NAVE[1][0]));
cuts.push(window(...gothic, 1.19, 136.83, 137.43, 138.42, 0.391, true));
cuts.push(window(...edge(BAPTISTERY[2], BAPTISTERY[3], [-8.05, -4.3]), 1.08, 135.80, 136.50, 136.99, 0.38));
cuts.push(window(...edge(TOMB_CHAPEL[1], TOMB_CHAPEL[2], [7.97, -4.18]), 1.85, 135.57, 138.31, 139.95, 0.49, true),
  window(...edge(TOMB_CHAPEL[2], TOMB_CHAPEL[3], [7.97, -4.18]), 1.76, 136.55, 137.87, 138.74, 0.112, true),
  window(...edge(TOMB_CHAPEL[0], TOMB_CHAPEL[1], [7.97, -4.18], 0.56), 1.08, 135.14, 137.13, 137.65, 0.43));

// Koorspitboog met venster op het zuidoosten en ondiepe ronde oostelijke nis.
cuts.push(window(...edge(CHOIR[2], CHOIR[3], [9, 0]), 1.47, 136.30, 139.16, 140.40, 0.43, true),
  window(...edge(CHOIR[4], CHOIR[5], [9, 0]), 1.43, 136.63, 138.35, 138.89, 0.413),
  window(...edge(CHOIR[5], CHOIR[6], [9, 0]), 1.13, 136.68, 138.62, 139.62, 0.211, true));
for (const y of [5.51, 8.38]) cuts.push(rectangularOpening(15.887, y, 180, 1.04, 135.67, 136.93, 0.37));
cuts.push(rectangularOpening(13.13, 11.701, -90, 0.78, 135.86, 136.88, 0.29),
  rectangularOpening(10.452, 9.18, 0, 0.78, 135.85, 136.77, 0.28));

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
    name: "Sint-Gertrudiskerk",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-13.2, 0], [-8, 8], [0, -7.2], [10, -9], [14.5, 0], [12.5, 12.5]],
    replacesBuildings: ["NL.IMBAG.Pand.0936100000007457", "NL.IMBAG.Pand.0936100000007460"],
    description: "Driebeukige Sint-Gertrudiskerk in Sint Geertruid met mergelen westtoren, gedeelde leien kap, driezijdig koor, doopkapel, grafkapel en noordelijke sacristie.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: 148.06,
      towerCorniceNapM: CORNICE,
      towerRoofTipNapM: SPIRE_TIP,
      ahnTowerPeakNapM: 164.41,
    },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/34688",
      "https://www.heemkundestgeertruid.nl/historie/kerk",
      "https://www.dbnl.org/tekst/agt_001zuid02_01/agt_001zuid02_01_0019.php",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/geertruid-st/gertrudis",
      "https://commons.wikimedia.org/wiki/Category:Sint-Gertrudiskerk_(Sint_Geertruid)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0936100000007457",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0936100000007460",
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
