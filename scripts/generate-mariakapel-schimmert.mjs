// Mariakapel op Kruis in Schimmert, gebouwd in 1937. De voetafdruk,
// daken en terreinhoogte komen uit BAG, 3D BAG (CC BY 4.0) en AHN.
// Foto's tonen de hoekpinakels, het spitsboogportaal en het dakruitertje.

import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "mariakapel-schimmert";
const ORIGIN = [184982, 324101];
const ROTATION = -112.0 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -1.02;
const GROUND = 132.56;
const z = nap => nap - GROUND;

// +X gaat van de ingang aan de Bekerbaan naar het driezijdige koor.
const FRONT = -1.34;
const REAR = 1.18;
const WEST = -1.935;
const EAST = 1.07;
const RIDGE_Y = -0.44;
const RIDGE_NAP = 136.61;
const RIDER_TIP_NAP = 137.34;

function belowRoof(plan, planes) {
  return planes.reduce((solid, [a, b, intercept]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(intercept) / n);
  }, prism(plan, BASE, z(141)));
}
const loft = (lower, z0, upper, z1) => hull([...ring3(lower, z0), ...ring3(upper, z1)]);
const roof = [[-0.078, 1.028, 137.071], [-0.095, -0.987, 136.157]];
const choir = [[REAR - 0.13, -1.708], [REAR, -1.708], [2.396, -1.092], [2.381, 0.25],
  [REAR, 0.868], [REAR - 0.13, 0.868]];
const parts = [
  belowRoof(rect(FRONT, WEST, REAR, EAST), roof),
  belowRoof(choir, [...roof, [-1.117, 0.051, 137.932]]),
  belowRoof(rect(FRONT - 0.042, WEST, FRONT + 0.23, EAST), roof.map(([a, b, c]) => [a, b, c + 0.20])),
  prism(rect(FRONT - 0.062, WEST - 0.037, REAR, EAST + 0.037), BASE, 0.25),
  prism(choir, BASE, 0.25),
];

// De met het front gemetselde hoekpenanten dragen lage afgeschuinde
// stenen pinakels. Hun voet blijft volledig aaneengesloten met de gevel.
for (const [cy, wall] of [[WEST + 0.225, WEST], [EAST - 0.225, EAST]]) {
  const pillar = rect(FRONT - 0.084, cy - 0.23, FRONT + 0.43, cy + 0.23);
  const lip = rect(FRONT - 0.12, cy - 0.26, FRONT + 0.45, cy + 0.26);
  const top = rect(FRONT + 0.006, cy - 0.145, FRONT + 0.29, cy + 0.145);
  const shoulder = z(wall < 0 ? 135.39 : 135.42);
  parts.push(
    prism(pillar, BASE, shoulder),
    loft(pillar, shoulder - 0.15, lip, shoulder + 0.11),
    loft(lip, shoulder + 0.11, top, z(136.02)),
  );
}

// Iets uitspringende gootlijsten sluiten met een schuine onderkant
// op de wanden aan. Het koor heeft drie korte dakranden.
for (const [wall, side, level, slope] of [[WEST, -1, 135.083, -0.078], [EAST, 1, 135.101, -0.095]]) {
  const inner = wall - side * 0.115;
  const outer = wall + side * 0.073;
  const structural = rect(FRONT + 0.15, Math.min(inner, wall), REAR - 0.03, Math.max(inner, wall));
  const lip = rect(FRONT + 0.15, Math.min(inner, outer), REAR - 0.03, Math.max(inner, outer));
  const eavePoints = (plan, offset) => plan.map(([x, y]) => [x, y, z(level + slope * x + offset)]);
  parts.push(hull([...eavePoints(structural, -0.21), ...eavePoints(lip, 0.026)]));
}

// Het bakstenen dakruitertje staat bij de overgang naar het koor.
// De gedrongen kap en zijn korte opstand zitten geheel vast aan het dak.
const riderFoot = rect(0.68, RIDGE_Y - 0.29, 1.30, RIDGE_Y + 0.29);
const riderStem = rect(0.74, RIDGE_Y - 0.245, 1.24, RIDGE_Y + 0.245);
const riderRim = rect(0.63, RIDGE_Y - 0.345, 1.35, RIDGE_Y + 0.345);
const riderNeck = rect(0.70, RIDGE_Y - 0.277, 1.28, RIDGE_Y + 0.277);
const riderCrown = rect(0.78, RIDGE_Y - 0.205, 1.20, RIDGE_Y + 0.205);
parts.push(
  loft(rect(0.61, RIDGE_Y - 0.36, 1.37, RIDGE_Y + 0.36), z(135.92), riderFoot, z(136.71)),
  loft(riderFoot, z(136.71), riderStem, z(136.76)),
  prism(riderStem, z(136.76), z(136.85)),
  loft(riderStem, z(136.83), riderRim, z(136.98)),
  loft(riderRim, z(136.98), riderNeck, z(137.08)),
  loft(riderNeck, z(137.08), riderCrown, z(RIDER_TIP_NAP)),
);

// De gemetselde bordestrap heeft vier gebogen treden. Alle treden
// delen één onderkant en sluiten in de kapel achter de voordrempel.
function fanStep(reach, halfWidth, level) {
  const cut = -1.23;
  const points = Array.from({ length: 25 }, (_, i) => {
    const a = (-Math.PI / 2) + (i * Math.PI) / 24;
    return [cut - reach * Math.cos(a), RIDGE_Y + halfWidth * Math.sin(a)];
  });
  return prism(points, BASE, z(level));
}
for (const [reach, width, nap] of [[2.34, 2.45, 131.93], [2.06, 2.26, 132.12],
  [1.73, 2.07, 132.33], [1.36, 1.87, 132.53]]) {
  parts.push(fanStep(reach, width, nap));
}

function pointed(width, bottom, spring, tip) {
  const w = width / 2;
  const profile = [[-w, bottom], [w, bottom], [w, spring]];
  for (let i = 1; i <= 8; i++) profile.push([w * Math.cos(i * Math.PI / 16), spring + (tip - spring) * i / 8]);
  for (let i = 7; i >= 0; i--) profile.push([-w * Math.cos(i * Math.PI / 16), spring + (tip - spring) * i / 8]);
  return profile;
}

function recess(profile, depth, floor, x, y, inward) {
  const overlap = 0.014;
  const incline = 2.16;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, -incline, 0, -overlap, 0, incline * overlap, 1])
    .trimByPlane([0, 0, 1], floor)
    .rotate([0, 0, inward]).translate([x, y, 0]);
}
const lancet = (x, y, inward, width, bottom, spring, peak, depth) =>
  recess(pointed(width, z(bottom), z(spring), z(peak)), depth, z(bottom + 0.015), x, y, inward);
const face = FRONT - 0.048;
const cuts = [
  lancet(face, RIDGE_Y, 0, 2.05, 132.68, 134.24, 135.55, 0.14),
  lancet(face, RIDGE_Y, 0, 1.58, 132.68, 134.22, 135.35, 0.38),
  lancet(face, RIDGE_Y, 0, 0.38, 135.64, 136.01, 136.28, 0.16),
];
for (const [wall, inward] of [[WEST, 90], [EAST, -90]]) {
  for (const x of [-0.53, -0.10]) {
    cuts.push(lancet(x, wall, inward, 0.35, 133.65, 134.18, 134.59, 0.19));
  }
}

const solid = union(parts).subtract(union(cuts)).simplify(0.001);
const components = solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  const diagnostics = components.map(component => [component.volume(), component.boundingBox()]);
  throw new Error("De kapel moet één gesloten volume vormen. " + JSON.stringify(diagnostics));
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
    name: "Mariakapel Kruis-Schimmert",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-1.85, 1.78], [-2.0, -2.14], [0, -3.0], [0, 2.4]],
    replacesBuildings: ["NL.IMBAG.Pand.0951100000009657"],
    description: "Neogotische bakstenen wegkapel op Kruis met spitsboogportaal, frontpinakels, driezijdig koor, een dakruitertje en een ronde gemetselde bordestrap.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: RIDGE_NAP,
      riderRoofTipNapM: RIDER_TIP_NAP,
      ahnRoofPeakNapM: 136.92,
    },
    sources: [
      "https://www.kerkgebouwen-in-limburg.nl/kerken/kruis-schimmert/mariakapel-kruis-schimmert",
      "https://020apps.nl/mip/beschrijvingen/Mijnstreek.pdf#page=138",
      "https://commons.wikimedia.org/wiki/Category:Mariakapel_(Kruis)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0951100000009657",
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
