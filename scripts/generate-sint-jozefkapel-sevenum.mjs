// Sint-Jozefkapel aan de Renkensstraat in Sevenum (rijksmonument 33581).
// BAG-contour, AHN en buitenfoto's bepalen de vorm.
// +X volgt de lengteas naar de voorgevel aan de oostkant.

import { Manifold, CrossSection, ccw, flag, hull, prism, rect, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-jozefkapel-sevenum";
const ORIGIN = [198944.5, 380619.8];
const ROTATION = -2.4 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -0.5;
const GROUND = 28.02;
const z = nap => nap - GROUND;
const FRONT = 1.150;
const RIDGE = 32.04;
const GABLE_TOP = 32.70;
const EAVES = 30.04;
const RIDGE_END = -0.67;

// De actuele BAG-voetafdruk heeft een driezijdige achterwand.
const PLAN = [[1.1293, 1.2814], [-0.5998, 1.2950], [-1.5575, 0.4572],
  [-1.4931, -0.4579], [-0.6657, -1.2860], [1.1693, -1.2712]];
const MAIN_SLOPES = [[0, -1.54, RIDGE], [0, 1.55, RIDGE]];
// Het leien dak buigt bij de goot uit, met een flauwer vlak langs beide zijden.
const FOOT_SLOPES = [[0, -0.78, RIDGE - (1.54 - 0.78) * 0.72],
  [0, 0.79, RIDGE - (1.55 - 0.79) * 0.72]];
const HIP = [];
for (let i = 1; i < 4; i++) {
  const [a, b] = [PLAN[i], PLAN[i + 1]];
  const inward = [a[1] - b[1], b[0] - a[0]];
  const rise = (RIDGE - EAVES) / (inward[0] * (RIDGE_END - a[0]) - inward[1] * a[1]);
  const [u, v] = inward.map(value => value * rise);
  HIP.push([u, v, EAVES - u * a[0] - v * a[1]]);
}

function roofAt(x, y) {
  const lowest = planes => Math.min(...planes.map(([a, b, c]) => a * x + b * y + c));
  return Math.min(lowest(HIP), Math.max(lowest(MAIN_SLOPES), lowest(FOOT_SLOPES)));
}

function belowRoof(plan, planes) {
  return [...planes, ...HIP].reduce((solid, [a, b, intercept]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(intercept) / n);
  }, prism(plan, BASE, z(33)));
}

function alongX(profile, x0, x1) {
  return Manifold.extrude(new CrossSection([ccw(profile)]), x1 - x0)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, x0, 0, 0, 1]);
}

function basketArch(width, low, spring, rise) {
  const half = width / 2;
  const outline = [[-half, z(low)], [half, z(low)]];
  for (let i = 0; i <= 16; i++) {
    const a = i * Math.PI / 16;
    outline.push([half * Math.cos(a), z(spring + rise * Math.sin(a))]);
  }
  return outline;
}

function recess(profile, depth, floor, x) {
  const overlap = 0.019;
  const incline = 1.92;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0, -1, 0, 0, 0, 0, 1, 0, -1, 0, -incline, 0, x + overlap, 0, incline * overlap, 1])
    .trimByPlane([0, 0, 1], floor);
}

// De gebogen lijnen van de verhoogde klokgevel vloeien tussen schouders en kruisvoet.
const shoulder = [[1.285, 31.260], [1.092, 31.260], [1.054, 31.395], [0.944, 31.535],
  [0.799, 31.682], [0.708, 31.790], [0.661, 31.900], [0.661, 32.014], [0.482, 32.014],
  [0.451, 32.128], [0.397, 32.233], [0.319, 32.339], [0.232, 32.435],
  [0.232, GABLE_TOP]];
const facade = [[-1.285, BASE], [1.285, BASE],
  ...shoulder.map(([width, height]) => [width, z(height)]),
  ...[...shoulder].reverse().map(([width, height]) => [-width, z(height)])];

const plinth = PLAN.map(([u, v]) => [u * 1.038 - 0.011, v * 1.060]);
const parts = [
  union([belowRoof(PLAN, MAIN_SLOPES), belowRoof(PLAN, FOOT_SLOPES)]).trimByPlane([-1, 0, 0], -1.057),
  alongX(facade, 0.654, FRONT),
  prism(plinth, BASE, z(28.58)),
];

// Voorste hoeklisenen en een slanke goot aan alle vier einden van het leien dak.
for (const sign of [-1, 1]) {
  const [y0, y1] = [sign * 1.055, sign * 1.29].sort((a, b) => a - b);
  parts.push(prism(rect(0.905, y0, 1.223, y1), BASE, z(31.255)));
}
for (const [a, b] of [
  [[0.949, 1.283], PLAN[1]], [PLAN[1], PLAN[2]], [PLAN[2], PLAN[3]], [PLAN[3], PLAN[4]],
  [PLAN[4], [0.949, -1.273]],
]) {
  const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const normal = [-Math.sin(angle), Math.cos(angle)];
  const corner = ([x, y], shift, height) =>
    [x + shift * normal[0], y + shift * normal[1], z(roofAt(x, y) + height)];
  parts.push(hull([
    corner(a, 0.095, -0.26), corner(b, 0.095, -0.26),
    corner(a, 0.115, 0.025), corner(b, 0.115, 0.025),
    corner(a, -0.047, 0.025), corner(b, -0.047, 0.025),
  ]));
}

// Een diepe blinde korfboognis behoudt de zichtbare voorruimte op 1:1000.
const cuts = [
  recess(basketArch(1.34, 28.075, 29.991, 0.353), 0.169, z(28.102), 1.20),
  recess(basketArch(1.145, 28.065, 29.901, 0.321), 0.59, z(28.083), 1.20),
  recess([[-0.260, z(31.065)], [0, z(31.214)], [0.260, z(31.065)], [0, z(30.926)]],
    0.11, z(30.925), FRONT + 0.004),
];

const solid = union(parts).subtract(union(cuts)).simplify(0.001);
const components = solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  const diagnostics = components.map(component => [component.volume(), component.boundingBox()]);
  throw new Error("De kapel moet Ã©Ã©n gesloten volume vormen. " + JSON.stringify([solid.status(), solid.genus(), diagnostics]));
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
    name: "Sint-Jozefkapel",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[0, 2], [-2.8, 1], [2, 0], [0, -2]],
    replacesBuildings: ["NL.IMBAG.Pand.1507100000246920"],
    description: "Wit gepleisterde Sint-Jozefkapel aan de Renkensstraat in Sevenum, met gezwenkte klokgevel, korfboogportaal, hoeklisenen en een leien dak boven de driezijdige sluiting.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: RIDGE,
      frontGableTopNapM: GABLE_TOP,
    },
    sources: [
      "https://www.monumenten.nl/monument/33581",
      "https://www.horstaandemaas.nl/file/van-erfgoed-naar-omgevingswaarden-pdf#page=197",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/sevenum/jozefkapel-sevenum",
      "https://commons.wikimedia.org/wiki/Category:Sint-Josefkapel_(Sevenum)",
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
