// Mariakapel of Bevrijdingskapel in Schoonbron, Schin op Geul.
// BAG, 3D BAG en AHN bepalen de kapelcontour en de drie dakvlakken.
// De natuurstenen voorgevel en de openingen zijn naar buitenfoto's opgebouwd.

import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "mariakapel-bevrijdingskapel-schin-op-geul";
const ORIGIN = [189435, 318177];
const ROTATION = 157.3 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -0.5;
const GROUND = 79.82;
const z = nap => nap - GROUND;

// +X gaat van de ingang aan het wegkruispunt naar de blinde achterwand.
const FRONT = -1.561;
const AXIAL_Y = 0.293;
const OUTLINE = [[-1.545, -1.377], [0.989, -1.407], [2.709, -0.590], [2.628, 1.185],
  [0.986, 1.936], [-1.584, 1.931]];
const ROOF = [[-0.1705, 0.9318, 83.5368], [-0.1716, -0.9172, 84.0978], [-0.8998, -0.0777, 84.6755]];

function belowRoof(plan, planes) {
  return planes.reduce((solid, [a, b, intercept]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(intercept) / n);
  }, prism(plan, BASE, z(90)));
}

function loft(first, lower, last, upper) {
  return hull([...ring3(first, z(lower)), ...ring3(last, z(upper))]);
}

function pointedArch(width, floor, spring, tip) {
  const half = width / 2;
  const points = [[-half, floor], [half, floor], [half, spring]];
  for (let i = 1; i <= 8; i++) {
    const t = i / 8;
    points.push([half * Math.cos(t * Math.PI / 2), spring + (tip - spring) * t]);
  }
  for (let i = 7; i >= 0; i--) {
    const t = i / 8;
    points.push([-half * Math.cos(t * Math.PI / 2), spring + (tip - spring) * t]);
  }
  return points;
}

function recess(profile, depth, floor, x, y, angle, incline = 1.85) {
  const overlap = 0.019;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, -incline, 0, -overlap, 0, incline * overlap, 1])
    .trimByPlane([0, 0, 1], floor)
    .rotate([0, 0, angle]).translate([x, y, 0]);
}

const parts = [
  belowRoof(OUTLINE, ROOF),
  belowRoof(rect(FRONT - 0.115, -1.372, FRONT + 0.238, 1.931),
    ROOF.slice(0, 2).map(([a, b, c]) => [a, b, c + 0.111])),
  prism(OUTLINE, BASE, z(80.11)),
];

// Steunberen, natuurstenen deklijsten en de twee leien pinakels.
for (const center of [-1.159, 1.712]) {
  const body = rect(FRONT - 0.246, center - 0.285, FRONT + 0.324, center + 0.285);
  const lip = rect(FRONT - 0.295, center - 0.313, FRONT + 0.368, center + 0.313);
  const pin = rect(FRONT - 0.192, center - 0.252, FRONT + 0.312, center + 0.252);
  const point = rect(FRONT - 0.142, center - 0.207, FRONT + 0.272, center + 0.207);
  parts.push(
    prism(body, BASE, z(82.88)),
    loft(body, 82.82, lip, 83.02),
    loft(lip, 83.02, pin, 83.11),
    loft(pin, 83.11, point, 83.49),
    hull([...ring3(point, z(83.487)), [FRONT + 0.05, center, z(83.58)]]),
  );
  // Lage gemetselde wang van de toegang. Het schuine afdekvlak
  // draagt de kleine uitsprong naar de voorste hoek.
  const cheek = rect(FRONT - 0.79, center - 0.285, FRONT - 0.095, center + 0.285);
  const cheekLip = rect(FRONT - 0.834, center - 0.314, FRONT - 0.062, center + 0.314);
  parts.push(prism(cheek, BASE, z(80.61)), loft(cheek, 80.53, cheekLip, 80.69));
}
parts.push(
  prism(rect(FRONT - 0.61, AXIAL_Y - 1.09, FRONT + 0.08, AXIAL_Y + 1.09), BASE, z(79.96)),
  prism(rect(FRONT - 0.41, AXIAL_Y - 1.04, FRONT + 0.08, AXIAL_Y + 1.04), BASE, z(80.08)),
  prism(rect(FRONT - 0.227, AXIAL_Y - 0.98, FRONT + 0.14, AXIAL_Y + 0.98), BASE, z(80.19)),
);

// Afgeschuinde dakrand op iedere zij- en achtergevel. De bovenkant
// volgt de laagste dakhoogte langs de gemeten gevelrand.
for (let i = 0; i < OUTLINE.length - 1; i++) {
  const a = OUTLINE[i];
  const b = OUTLINE[i + 1];
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const normal = [-(b[1] - a[1]) / length, (b[0] - a[0]) / length];
  const elevation = ([x, y]) => Math.min(...ROOF.map(([u, v, w]) => u * x + v * y + w));
  const point = ([x, y], shift, offset) => [x + shift * normal[0], y + shift * normal[1], z(elevation([x, y]) + offset)];
  parts.push(hull([
    point(a, 0.16, -0.30), point(a, -0.07, 0.02), point(a, 0.17, 0.02),
    point(b, 0.16, -0.30), point(b, -0.07, 0.02), point(b, 0.17, 0.02),
  ]));
}
const CROSS_BASE = 84.33;
parts.push(loft(rect(FRONT - 0.082, AXIAL_Y - 0.245, FRONT + 0.377, AXIAL_Y + 0.245), 83.63,
  rect(FRONT - 0.113, AXIAL_Y - 0.22, FRONT + 0.344, AXIAL_Y + 0.22), CROSS_BASE));
const FINIAL = 84.12;
parts.push(loft(rect(0.91, AXIAL_Y - 0.26, 1.37, AXIAL_Y + 0.26), 83.25,
  rect(0.93, AXIAL_Y - 0.204, 1.34, AXIAL_Y + 0.204), FINIAL));

const face = FRONT - 0.109;
const cuts = [
  recess(pointedArch(2.25, z(80.19), z(81.70), z(82.55)), 0.154, z(80.19), face, AXIAL_Y, 0),
  recess(pointedArch(1.68, z(80.20), z(81.55), z(82.30)), 0.84, z(80.20), face, AXIAL_Y, 0, 1.52),
];

// De smalle gotische vensters zijn gevelreliëf. De twee kleine nissen
// houden een stenen middenstijl en een ononderbroken achterkant.
for (const [wall, angle] of [[-1.393, 90], [1.933, -90]]) {
  for (const x of [-0.63, 0.10]) {
    cuts.push(recess(pointedArch(0.40, z(80.63), z(81.22), z(81.60)), 0.158,
      z(80.64), x, wall, angle));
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
    name: "Mariakapel / Bevrijdingskapel",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-2.6, 0.33], [-2.4, 0.33], [-1.5, 1.95]],
    replacesBuildings: ["NL.IMBAG.Pand.0994100002017555"],
    description: "Natuurstenen Mariakapel in Schoonbron met een brede neogotische portaalboog, hoekberen met pinakels, ondiepe spitsboogvensters en een leien schilddak.",
    realWorld: {
      groundNapM: GROUND,
      rearTerrainNapM: 79.44,
      frontGableCopingNapM: CROSS_BASE,
      rearFinialNapM: FINIAL,
      ahnRoofPeakNapM: 83.83,
    },
    sources: [
      "https://www.valkenburg.nl/voor-inwoners-en-ondernemers/kerngegevens-gemeentelijke-monumenten",
      "https://heemkundesjin.nl/periodieken-pdf/17-kapelletje_schoonbron.pdf",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/schoonbron/mariakapel-schoonbron-bevrijdingskapel",
      "https://commons.wikimedia.org/wiki/Category:Mariakapel_(Schoonbron)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0994100002017555",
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
