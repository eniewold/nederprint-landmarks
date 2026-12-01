// Sint-Lambertuskapel, Reuver. De neogotische zaal en de oudere
// maaskeienkapel vormen één verbonden volume. Dakmaten uit BAG, 3D BAG
// (CC BY 4.0) en AHN. Het gevelreliëf is afgeleid uit de foto's van
// de Rijksdienst voor het Cultureel Erfgoed en Kerkgebouwen in Limburg.

import { Manifold, CrossSection, flag, hull, prism, rect, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-lambertuskapel-reuver";

const BASE = -0.5;
const GROUND = 25.95;
const ORIGIN = [202300, 366515];
const ROTATION = 111.15 * Math.PI / 180;
const X_AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];

// +X loopt langs de nok vanaf de ingang bij de Sint Lambertusweg naar
// de aangebouwde oude kapel. +Y wijst naar de westzuidwestelijke zijde.
const FRONT = -4.41;
const REAR = 2.42;
const LOW_WALL = -2.14;
const HIGH_WALL = 2.74;
const RIDGE_Y = 0.40;
const RIDGE_Z = 8.13;
const AXIS_SLOPE = 1.31;
const OLD_RIDGE_Y = 0.43;
const OLD_RIDGE_Z = 3.38;

function roofed(plan, centre, ridge, lowSlope, highSlope) {
  const planes = [
    [lowSlope, ridge - lowSlope * centre],
    [-highSlope, ridge + highSlope * centre],
  ];
  return planes.reduce((solid, [slope, intercept]) => {
    const n = Math.hypot(slope, 1);
    return solid.trimByPlane([0, slope / n, -1 / n], -intercept / n);
  }, prism(plan, BASE, 10));
}

const at = (points, z) => points.map(([x, y]) => [x, y, z]);
const loft = (lower, z0, upper, z1) => hull([...at(lower, z0), ...at(upper, z1)]);
const hall = rect(FRONT, LOW_WALL, REAR, HIGH_WALL);
const oldChapel = rect(REAR - 0.16, -0.80, 4.81, 1.34);
const parts = [
  roofed(hall, RIDGE_Y, RIDGE_Z, AXIS_SLOPE, AXIS_SLOPE),
  roofed(oldChapel, OLD_RIDGE_Y, OLD_RIDGE_Z, 1.00, 0.95),
  prism(rect(FRONT - 0.042, LOW_WALL - 0.04, REAR + 0.045, HIGH_WALL + 0.04), BASE, 0.22),
  // De voordrempel sluit aan op de kapel. De losliggende buitentrap valt
  // buiten het bouwvolume en wordt in de terreinvorm al gevolgd door DTM.
  prism(rect(FRONT - 0.26, RIDGE_Y - 0.86, FRONT + 0.04, RIDGE_Y + 0.86), BASE, 0.12),
];

// Gemetselde voor- en achtertop met een licht verhoogde stenen afdekking.
for (const [x0, x1, ridge] of [[FRONT, FRONT + 0.27, 8.29], [REAR - 0.25, REAR, 8.23]]) {
  parts.push(roofed(rect(x0, LOW_WALL, x1, HIGH_WALL), RIDGE_Y, ridge, AXIS_SLOPE, AXIS_SLOPE));
}

// Korte horizontale schouderstukken op de vier dakhoeken. Hun voet
// zit binnen de muur en de schuin opgaande deksteen rust op het metselwerk.
for (const [x0, x1] of [[FRONT, FRONT + 0.48], [REAR - 0.48, REAR]]) {
  for (const [wall, side, eave] of [[LOW_WALL, -1, 4.805], [HIGH_WALL, 1, 5.065]]) {
    const inner = wall - side * 0.74;
    const edge = wall - side * 0.024;
    const rim = wall + side * 0.035;
    const shoulder = rect(x0, Math.min(inner, edge), x1, Math.max(inner, edge));
    const coping = rect(x0, Math.min(inner, rim), x1, Math.max(inner, rim));
    parts.push(
      prism(shoulder, eave - 0.39, eave + 0.16),
      loft(shoulder, eave + 0.14, coping, eave + 0.35),
    );
  }
}


// Steunberen lopen over twee afgeschuinde sprongen terug naar de gevel.
// Hun voet, breedte en hartpunten volgen de BAG-contour.
function buttress(x, y, angle, reach, height) {
  const body = [
    [-0.16, BASE], [reach, BASE], [reach, 1.55], [0.35, 1.79],
    [0.35, height - 0.77], [0.23, height - 0.54],
    [0.23, height - 0.27], [0.045, height], [-0.16, height],
  ];
  return Manifold.extrude(new CrossSection([body]), 0.61)
    .transform([1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0.305, 0, 1])
    .rotate([0, 0, angle])
    .translate([x, y, 0]);
}
for (const [x, low, high] of [[-4.11, 4.65, 4.73], [-0.98, 4.48, 4.54], [2.12, 4.65, 4.73]]) {
  parts.push(buttress(x, LOW_WALL, -90, 0.49, low), buttress(x, HIGH_WALL, 90, 0.49, high));
}
for (const y of [-1.83, 2.43]) {
  parts.push(buttress(FRONT, y, 180, 0.49, 4.73), buttress(REAR, y, 0, 0.49, 4.68));
}

// Smalle bakstenen gootlijsten en de doorlopende lijst onder de nisgroep.
// De voorrand bouwt vanaf de dragende gevel schuin op.
for (const [wall, side, eave] of [[LOW_WALL, -1, 4.805], [HIGH_WALL, 1, 5.065]]) {
  const a = wall - side * 0.19;
  const b = wall + side * 0.11;
  parts.push(loft(
    rect(FRONT + 0.15, Math.min(a, wall), REAR - 0.15, Math.max(a, wall)), eave - 0.29,
    rect(FRONT + 0.15, Math.min(a, b), REAR - 0.15, Math.max(a, b)), eave - 0.035,
  ));
}
for (const [wall, sign] of [[FRONT, -1], [REAR, 1]]) {
  const inward = wall - sign * 0.16;
  const lip = wall + sign * 0.105;
  parts.push(loft(
    rect(Math.min(inward, wall), RIDGE_Y - 1.95, Math.max(inward, wall), RIDGE_Y + 1.95), 4.97,
    rect(Math.min(inward, lip), RIDGE_Y - 1.95, Math.max(inward, lip), RIDGE_Y + 1.95), 5.19,
  ));
}

// Een spitsboog wordt met twee spiegelende halve krommen opgebouwd.
// De buitenste punten sluiten recht op de staande stijlen aan.
function pointedArch(width, floor, spring, tip) {
  const half = width / 2;
  const rise = tip - spring;
  const points = [[-half, floor], [half, floor], [half, spring]];
  for (let i = 1; i <= 8; i++) {
    const t = i / 8;
    points.push([half * Math.cos(t * Math.PI / 2), spring + rise * t]);
  }
  for (let i = 7; i >= 0; i--) {
    const t = i / 8;
    points.push([-half * Math.cos(t * Math.PI / 2), spring + rise * t]);
  }
  return points;
}

// Het profiel schuift tijdens de extrusie schuin de muur in. Daardoor
// blijft het gevelbeeld herkenbaar zonder horizontaal nisplafond.
function recess(profile, depth, floor, x, y, angle) {
  const overlap = 0.008;
  const slope = 1.8;
  return Manifold.extrude(new CrossSection([profile]), depth + overlap)
    .transform([
      0, 1, 0, 0,
      0, 0, 1, 0,
      1, 0, -slope, 0,
      -overlap, 0, slope * overlap, 1,
    ])
    .trimByPlane([0, 0, 1], floor)
    .rotate([0, 0, angle])
    .translate([x, y, 0]);
}
const niches = [
  recess(pointedArch(1.81, 0.10, 2.76, 4.02), 0.16, 0.12, FRONT, RIDGE_Y, 0),
  recess(rect(-0.67, 0.09, 0.67, 2.34), 0.34, 0.12, FRONT, RIDGE_Y, 0),
];
for (const [x, angle] of [[FRONT, 0], [REAR, 180]]) {
  for (const [offset, width, spring, top] of [
    [-0.84, 0.68, 6.11, 6.57],
    [0, 0.71, 6.80, 7.30],
    [0.84, 0.68, 6.11, 6.57],
  ]) {
    niches.push(recess(pointedArch(width, 5.20, spring, top), 0.18, 5.23,
      x, RIDGE_Y + offset, angle));
  }
}
for (const [wall, angle] of [[LOW_WALL, 90], [HIGH_WALL, -90]]) {
  for (const x of [-2.54, 0.55]) {
    niches.push(recess(pointedArch(1.02, 2.08, 3.67, 4.15), 0.23, 2.11, x, wall, angle));
  }
}

const solid = union(parts).subtract(union(niches)).simplify(0.001);
const components = solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  throw new Error("De twee kapeldelen moeten één gesloten volume zonder doorgaande openingen vormen.");
}
components.forEach(component => component.delete());

const STANDALONE_SCALES = [100, 1000];
const requestedScale = flag("--scale", undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug: SLUG,
  base: BASE,
  nodes: [["building:kapel", solid]],
  catalog: {
    name: "Sint-Lambertuskapel",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-5.0, 0.4], [0, -3.6], [0, 3.8], [5.0, -1.5], [5.0, 1.5]],
    replacesBuildings: ["NL.IMBAG.Pand.0889100000255967"],
    description: "Neogotische zaalkapel met twee spitsboogvensters per zijde, steunberen, gemetselde dakschouders en aangebouwde lage maaskeienkapel onder een eigen zadeldak.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: +(GROUND + RIDGE_Z).toFixed(2),
      oldChapelRidgeNapM: +(GROUND + OLD_RIDGE_Z).toFixed(2),
    },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/8887",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/reuver/lambertuskapel-reuver",
      "https://commons.wikimedia.org/wiki/Category:Sint-Lambertuskapel_(Reuver)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0889100000255967",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
    ],
  },
});

if (requestedScale === undefined) {
  const dir = path.join(path.resolve(flag("--out", path.join(import.meta.dirname, "../models"))), SLUG);
  const otherScale = STANDALONE_SCALES.find(target => target !== scale);
  const name = SLUG + "-1-" + otherScale + ".stl";
  const factor = scale / otherScale;
  const printSolid = solid.translate([0, 0, -BASE]).scale([factor, factor, factor]);
  const { buffer } = toStl(printSolid, "NederPrint " + SLUG + " 1:" + otherScale + " mm Z-up");
  await writeFile(path.join(dir, name), buffer);
  const manifestPath = path.join(dir, SLUG + ".json");
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  manifest.printFiles = STANDALONE_SCALES.map(target => SLUG + "-1-" + target + ".stl");
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2));
}
