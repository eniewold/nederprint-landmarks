// Sint-Annakapel aan de Grubbenvorsterweg in Sevenum, gebouwd in 1911.
// BAG, 3D BAG (CC BY 4.0), AHN en buitenfoto's bepalen de vorm.
// +X volgt de lengteas naar de voorgevel aan de oostkant.

import { Manifold, CrossSection, ccw, flag, hull, prism, rect, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-annakapel-sevenum";
const ORIGIN = [202269.6, 381268.8];
const ROTATION = -2.38 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -0.5;
const GROUND = 25.25;
const z = nap => nap - GROUND;
const CENTER = 0.095;
const FRONT = 1.295;
const GABLE_TOP = 29.38;
const RIDGE = 29.23;
const EAVES = 27.70;

// De voetafdruk behoudt de onregelmatige vijfzijdige achterzijde.
const PLAN = [[1.195, 1.295], [-0.337, 1.291], [-1.227, 0.701], [-1.602, 0.195],
  [-1.616, -0.001], [-1.161, -0.511], [-0.342, -1.113], [1.188, -1.117],
  [1.188, -0.516], [FRONT, -0.517], [FRONT, 0.711], [1.195, 0.711]];
const ROOF = [[0, -1.28, RIDGE + CENTER * 1.28], [0, 1.27, RIDGE - CENTER * 1.27]];

// Ieder achterste schildvlak sluit van de gemeten gootkant naar de korte nok.
const hipX = -0.77;
for (let i = 1; i < 6; i++) {
  const [a, b] = [PLAN[i], PLAN[i + 1]];
  const edge = [b[0] - a[0], b[1] - a[1]];
  const inset = [edge[1], -edge[0]];
  const rise = (RIDGE - EAVES) / (inset[0] * (hipX - a[0]) + inset[1] * (CENTER - a[1]));
  const [u, v] = inset.map(value => value * rise);
  ROOF.push([u, v, EAVES - u * a[0] - v * a[1]]);
}

function roofAt(x, y) {
  return Math.min(...ROOF.map(([a, b, c]) => a * x + b * y + c));
}

function belowRoof(plan) {
  return ROOF.reduce((solid, [a, b, intercept]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(intercept) / n);
  }, prism(plan, BASE, z(31)));
}

function alongX(profile, x0, x1) {
  return Manifold.extrude(new CrossSection([ccw(profile)]), x1 - x0)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, x0, 0, 0, 1]);
}

function pointed(width, low, shoulder, apex) {
  const half = width / 2;
  return [[-half, z(low)], [half, z(low)], [half, z(shoulder)], [0, z(apex)], [-half, z(shoulder)]];
}

function recess(profile, depth, floor, x, y, angle) {
  const overlap = 0.021;
  const incline = 1.95;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, -incline, 0, -overlap, 0, incline * overlap, 1])
    .trimByPlane([0, 0, 1], floor)
    .rotate([0, 0, angle]).translate([x, y, 0]);
}

// De gemetselde frontonrand heeft één sprong boven iedere lage schouder
// en eindigt in een korte rechthoekige voet voor het metalen kruis.
const shoulder = [[1.204, 27.965], [0.998, 27.965], [0.863, 28.184], [0.682, 28.460],
  [0.532, 28.693], [0.532, 28.795], [0.364, 28.795], [0.240, 29.146], [0.240, GABLE_TOP]];
const profile = [[CENTER - 1.204, BASE], [CENTER + 1.204, BASE],
  ...shoulder.map(([width, height]) => [CENTER + width, z(height)]),
  ...[...shoulder].reverse().map(([width, height]) => [CENTER - width, z(height)])];

const parts = [
  belowRoof(PLAN).trimByPlane([-1, 0, 0], -1.11),
  alongX(profile, 0.782, 1.194),
  alongX(profile, 1.110, FRONT).intersect(prism(rect(1.09, -0.516, 1.31, 0.710), BASE - 0.02, z(30))),
  prism(rect(1.112, CENTER - 0.468, 1.427, CENTER + 0.468), BASE, z(25.365)),
];

// De dunne gootlijn is aan de onderzijde schuin met de muren verbonden.
for (let i = 0; i < 6; i++) {
  const a = i === 0 ? [0.956, 1.291] : PLAN[i];
  const b = PLAN[i + 1];
  const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const normal = [-Math.sin(angle), Math.cos(angle)];
  const corner = ([x, y], shift, height) =>
    [x + shift * normal[0], y + shift * normal[1], z(roofAt(x, y) + height)];
  parts.push(hull([
    corner(a, 0.095, -0.28), corner(b, 0.095, -0.28),
    corner(a, 0.115, 0.035), corner(b, 0.115, 0.035),
    corner(a, -0.060, 0.035), corner(b, -0.060, 0.035),
  ]));
}
const sideStart = [0.955, -1.115];
const sideEnd = PLAN[6];
parts.push(hull([sideStart, sideEnd].flatMap(([x, y]) => [
  [x, y + 0.095, z(roofAt(x, y) - 0.28)],
  [x, y + 0.115, z(roofAt(x, y) + 0.035)],
  [x, y - 0.060, z(roofAt(x, y) + 0.035)],
])));

// Smalle lisenen ondersteunen de herkenbare overgang naar het blinde koor.
for (const index of [1, 2, 5, 6]) {
  const [x, y] = PLAN[index];
  const outer = y > CENTER ? 0.072 : -0.072;
  const lx = x - 0.035;
  parts.push(prism(rect(lx - 0.09, Math.min(y - outer, y + outer), lx + 0.085,
    Math.max(y - outer, y + outer)), BASE, z(roofAt(x, y) - 0.14)));
}

const cuts = [
  recess(pointed(1.22, 25.35, 27.02, 27.73), 0.105, z(25.368), FRONT + 0.003, CENTER, 180),
  recess(pointed(0.82, 25.35, 26.92, 27.46), 0.395, z(25.368), FRONT + 0.003, CENTER, 180),
  recess([[-0.258, z(28.055)], [0.258, z(28.055)], [0, z(28.565)]],
    0.143, z(28.055), FRONT + 0.003, CENTER, 180),
  recess(pointed(0.55, 26.14, 26.73, 27.09), 0.205, z(26.14), 0.525, 1.293, -90),
  recess(pointed(0.55, 26.14, 26.73, 27.09), 0.205, z(26.14), 0.525, -1.117, 90),
];

const solid = union(parts).subtract(union(cuts)).simplify(0.001);
const components = solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  const diagnostics = components.map(component => [component.volume(), component.boundingBox()]);
  throw new Error("De kapel moet één gesloten volume vormen. " + JSON.stringify([solid.status(), solid.genus(), diagnostics]));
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
    name: "Sint-Annakapel",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[2, 0], [2.5, 1], [-2.8, 1]],
    replacesBuildings: ["NL.IMBAG.Pand.1507100000022083"],
    description: "Bakstenen Sint-Annakapel uit 1911 aan de Grubbenvorsterweg in Sevenum, met een verhoogde schoudergevel, spitsboogdeur, lancetten en een leien schild boven het vijfzijdige koor.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: RIDGE,
      frontGableTopNapM: GABLE_TOP,
    },
    sources: [
      "https://www.kerkgebouwen-in-limburg.nl/kerken/sevenum/annakapel-dijkerheide",
      "https://www.kruisenenkapellen.nl/www.kruisenenkapellen.nl/Kapellen.html",
      "https://www.openstreetmap.org/way/274563153",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1507100000022083",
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
