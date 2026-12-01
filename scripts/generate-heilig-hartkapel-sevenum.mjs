// Heilig Hartkapel aan De Steeg in Sevenum, gebouwd in 1910.
// BAG, 3D BAG (CC BY 4.0), AHN en buitenfoto's bepalen de vorm.
// +X wijst naar de ingang in het noordoosten.

import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "heilig-hartkapel-sevenum";
const ORIGIN = [199097, 379631];
const ROTATION = 60.4 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -0.5;
const GROUND = 29.003;
const z = nap => nap - GROUND;
const CENTER = -0.145;
const FRONT = 1.273;
const GABLE_TOP = 33.05;

// De bakstenen wanden behouden de gemeten afschuiningen en lisenen.
const PLAN = [[1.275, -1.526], [1.267, 1.224], [1.041, 1.225], [1.041, 1.146], [-0.938, 1.144],
  [-0.937, 1.255], [-1.135, 1.269], [-1.133, 1.178], [-2.065, 0.500], [-2.174, 0.501],
  [-2.204, 0.280], [-2.073, 0.267], [-2.088, -0.563], [-2.209, -0.564], [-2.207, -0.781],
  [-2.129, -0.770], [-1.136, -1.412], [-1.138, -1.515], [-0.948, -1.523], [-0.943, -1.401],
  [-0.686, -1.411], [1.072, -1.409], [1.072, -1.526]];
const ROOF = [[0.065, 1.11, 33.017], [0.065, -1.11, 32.695], [1.43, 0.014, 34.545]];

function belowRoof(plan, planes) {
  return planes.reduce((solid, [a, b, intercept]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(intercept) / n);
  }, prism(plan, BASE, z(35)));
}

function alongX(profile, x0, x1) {
  return Manifold.extrude(new CrossSection([ccw(profile)]), x1 - x0)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, x0, 0, 0, 1]);
}

function rounded(width, floor, spring, rise) {
  const half = width / 2;
  const shape = [[-half, floor], [half, floor]];
  for (let i = 0; i <= 16; i++) {
    const a = i * Math.PI / 16;
    shape.push([half * Math.cos(a), spring + rise * Math.sin(a)]);
  }
  return shape;
}

function recess(profile, depth, floor, x, y, angle) {
  const overlap = 0.021;
  const incline = 1.91;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, -incline, 0, -overlap, 0, incline * overlap, 1])
    .trimByPlane([0, 0, 1], floor)
    .rotate([0, 0, angle]).translate([x, y, 0]);
}

const SCARPS = [[1.375, 31.70], [1.080, 32.04], [0.770, 32.37], [0.440, 32.70], [0.224, GABLE_TOP]];
const profile = [];
for (const [i, [half, top]] of SCARPS.entries()) {
  const bottom = i === 0 ? BASE : z(SCARPS[i - 1][1]);
  profile.push([CENTER + half, bottom], [CENTER + half, z(top)]);
}
for (const [i, [half, top]] of [...SCARPS.entries()].reverse()) {
  const bottom = i === 0 ? BASE : z(SCARPS[i - 1][1]);
  profile.push([CENTER - half, z(top)], [CENTER - half, bottom]);
}

const parts = [
  belowRoof(PLAN, ROOF).trimByPlane([-1, 0, 0], -1.124),
  alongX(profile, 0.835, FRONT),
  prism(rect(1.11, CENTER - 0.556, 1.481, CENTER + 0.548), BASE, z(29.126)),
];

// Een smalle daklijst volgt de schuine achterwanden en beide zijgevels.
for (const [a, b] of [
  [[-0.940, -1.411], [0.994, -1.409]], [[-0.936, 1.146], [1.024, 1.146]],
  [[-2.117, -0.732], [-1.134, -1.403]], [[-2.078, 0.511], [-1.135, 1.177]],
  [[-2.080, -0.563], [-2.070, 0.499]],
]) {
  const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const normal = [-Math.sin(angle), Math.cos(angle)];
  const inward = Math.sign(-normal[0] * (a[0] + b[0]) + normal[1] * (2 * CENTER - a[1] - b[1]));
  const roofAt = ([x, y]) => Math.min(...ROOF.map(([u, v, c]) => u * x + v * y + c));
  const corner = ([x, y], shift, height) =>
    [x + inward * shift * normal[0], y + inward * shift * normal[1], z(roofAt([x, y]) + height)];
  parts.push(hull([
    corner(a, 0.068, -0.27), corner(b, 0.068, -0.27),
    corner(a, 0.11, 0.025), corner(b, 0.11, 0.025),
    corner(a, -0.058, 0.025), corner(b, -0.058, 0.025),
  ]));
}

// Getoogde deur en daarboven een afzonderlijke halfronde beeldnis.
const cuts = [
  recess(rounded(1.02, z(29.129), z(30.825), 0.129), 0.123, z(29.131), FRONT + 0.003, CENTER, 180),
  recess(rounded(0.86, z(29.129), z(30.773), 0.114), 0.325, z(29.131), FRONT + 0.003, CENTER, 180),
  recess(rounded(0.53, z(31.454), z(32.040), 0.262), 0.187, z(31.463), FRONT + 0.003, CENTER, 180),
];

// De erfgoedbeschrijving noemt één ovaal raampje. De straatzijde
// is op de foto's blind. De positie aan de tuinzijde is benaderd.
const oval = circle([0, z(30.82)], 1, 24).map(([x, h]) =>
  [x * 0.156, z(30.82) + (h - z(30.82)) * 0.232]);
cuts.push(recess(oval, 0.088, z(30.587), 0.07, 1.147, -90));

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
    name: "Heilig Hartkapel",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[2.10, -0.14], [1.85, 0.85], [1.88, -0.98]],
    replacesBuildings: ["NL.IMBAG.Pand.1507100000023401"],
    description: "Bakstenen Heilig Hartkapel aan De Steeg in Sevenum met een trapgevel, getoogde deur, hogere beeldnis, afgeschuinde achterkant en een half leien schilddak.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: 32.90,
      frontGableTopNapM: GABLE_TOP,
    },
    sources: [
      "https://www.kruisenenkapellenlimburg.nl/nieuws/hartkapel-sevenum-opgeknapt?backId=277",
      "https://www.kruisenenkapellen.nl/nieuws.html",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/sevenum/h-hartkapel-de-steeg",
      "https://commons.wikimedia.org/wiki/File:Sevenum-steeg-208349.jpg",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1507100000023401",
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
