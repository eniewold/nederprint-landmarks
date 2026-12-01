// Sint-Hubertuskapel in Groot Haasdal, Schimmert. De in 1820
// gestichte kapel is in 1931 op deze plek herbouwd. BAG, 3D BAG
// (CC BY 4.0), AHN en buitenfoto's bepalen vorm en maatvoering.

import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-hubertuskapel-schimmert";
const ORIGIN = [185348, 322421];
const ROTATION = -139.50 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -0.5;
const GROUND = 130.01;
const z = nap => nap - GROUND;

// +X gaat van de noordoostelijke entree naar het zuidwestelijke koor.
const FRONT = -1.237;
const REAR = 2.441;
const WEST = -1.77;
const EAST = 1.214;
const RIDGE_Y = -0.248;
const RIDGE_NAP = 134.82;
const RIDER_TIP_NAP = 136.78;

function belowRoof(plan, planes) {
  return planes.reduce((solid, [a, b, intercept]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(intercept) / n);
  }, prism(plan, BASE, z(141)));
}
const loft = (lower, z0, upper, z1) => hull([...ring3(lower, z0), ...ring3(upper, z1)]);
const westRoof = [-0.081, 1.135, 135.130];
const eastRoof = [-0.054, -1.124, 134.599];
const roof = [westRoof, eastRoof];
const nave = rect(FRONT, WEST, REAR, EAST);
const choir = [[REAR - 0.13, WEST], [2.435, -1.773], [3.447, -0.903],
  [3.447, 0.394], [2.451, 1.215], [REAR - 0.13, EAST]];
const parts = [
  belowRoof(nave, roof),
  belowRoof(choir, [...roof, [-1.23, -0.045, 137.58]]),
  belowRoof(rect(FRONT - 0.043, WEST, FRONT + 0.245, EAST), roof.map(([a, b, c]) => [a, b, c + 0.23])),
  prism(rect(FRONT - 0.032, WEST - 0.038, REAR, EAST + 0.038), BASE, 0.24),
  prism(choir, BASE, 0.24),
  prism(rect(FRONT - 0.27, RIDGE_Y - 0.99, FRONT + 0.035, RIDGE_Y + 0.99), BASE, 0.13),
];

// De natuurstenen hoekblokken en hogere afdekking horen bij het
// frontprofiel en groeien schuin uit het achterliggende metselwerk.
for (const [cy, vol] of [[WEST + 0.19, 133.66], [EAST - 0.19, 133.69]]) {
  const lower = rect(FRONT - 0.018, cy - 0.152, FRONT + 0.297, cy + 0.152);
  const ledge = rect(FRONT - 0.135, cy - 0.246, FRONT + 0.325, cy + 0.246);
  const crown = rect(FRONT - 0.079, cy - 0.171, FRONT + 0.287, cy + 0.171);
  parts.push(
    loft(lower, z(vol - 0.51), ledge, z(vol - 0.18)),
    loft(ledge, z(vol - 0.18), crown, z(vol + 0.08)),
  );
}

// Doorlopende gootlijsten volgen het licht hellende langsdak.
for (const [wall, side, [a, b, c]] of [[WEST, -1, westRoof], [EAST, 1, eastRoof]]) {
  const innermost = wall - side * 0.122;
  const outermost = wall + side * 0.082;
  const structural = rect(FRONT + 0.18, Math.min(innermost, wall), REAR - 0.03, Math.max(innermost, wall));
  const lip = rect(FRONT + 0.18, Math.min(innermost, outermost), REAR - 0.03, Math.max(innermost, outermost));
  const height = (points, offset) => points.map(([x, y]) => [x, y, z(a * x + b * wall + c + offset)]);
  parts.push(hull([...height(structural, -0.21), ...height(lip, 0.04)]));
}

// De schubbenvoet, achtkante klokkenkamer en spits zijn één
// dragend bouwdeel boven de aanzet van het driezijdige koordak.
const riderX = 2.17;
const riderY = -0.25;
const oct = apothem => circle([riderX, riderY], apothem / Math.cos(Math.PI / 8), 8, Math.PI / 8);
const stem = oct(0.365);
const rim = oct(0.384);
const shoulder = oct(0.316);
parts.push(
  loft(oct(0.381), z(134.12), stem, z(135.01)),
  prism(stem, z(134.98), z(135.62)),
  loft(stem, z(135.58), rim, z(135.79)),
  loft(rim, z(135.79), shoulder, z(135.93)),
  loft(shoulder, z(135.93), oct(0.246), z(136.28)),
  loft(oct(0.246), z(136.28), oct(0.205), z(RIDER_TIP_NAP)),
);

function roundArch(width, floor, spring) {
  const w = width / 2;
  const profile = [[-w, floor], [w, floor]];
  for (let i = 0; i <= 16; i++) {
    const a = i * Math.PI / 16;
    profile.push([w * Math.cos(a), spring + w * Math.sin(a)]);
  }
  return profile;
}

function recess(profile, depth, floor, x, y, inward) {
  const overlap = 0.013;
  const incline = 2.14;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, -incline, 0, -overlap, 0, incline * overlap, 1])
    .trimByPlane([0, 0, 1], floor)
    .rotate([0, 0, inward]).translate([x, y, 0]);
}
const arched = (x, y, inward, width, floor, spring, depth) =>
  recess(roundArch(width, z(floor), z(spring)), depth, z(floor + 0.016), x, y, inward);
const face = FRONT - 0.049;
const cuts = [
  arched(face, RIDGE_Y, 0, 2.13, 130.16, 131.76, 0.128),
  arched(face, RIDGE_Y, 0, 1.75, 130.16, 131.68, 0.39),
  arched(face, RIDGE_Y, 0, 0.40, 133.23, 133.84, 0.18),
  recess([[0, z(134.21)], [0.20, z(134.40)], [0, z(134.59)], [-0.20, z(134.40)]],
    0.063, z(134.21), face, RIDGE_Y, 0),
  arched(0.47, WEST, 90, 0.62, 131.42, 132.25, 0.22),
  arched(0.47, EAST, -90, 0.62, 131.42, 132.25, 0.22),
];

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
    name: "Sint-Hubertuskapel",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-2.4, -0.17], [0, 1.8], [-0.7, -2.35]],
    replacesBuildings: ["NL.IMBAG.Pand.0951100000009634"],
    description: "Bakstenen Sint-Hubertuskapel in Groot Haasdal met een rondboogportaal en kruisnis, één rondboograam per zijde, driezijdig koor en achtkantige dakruiter.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: RIDGE_NAP,
      riderRoofTipNapM: RIDER_TIP_NAP,
      ahnRoofPeakNapM: 136.20,
    },
    sources: [
      "https://www.kerkgebouwen-in-limburg.nl/kerken/groot-haasdal/hubertuskapel-groot-haasdal",
      "https://veldkruus.nl/kruisVdMnd.php?dtm=2014-12-01",
      "https://commons.wikimedia.org/wiki/Category:Sint-Hubertuskapel_(Groot_Haasdal)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0951100000009634",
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
