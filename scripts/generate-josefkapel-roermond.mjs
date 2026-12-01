// Josefkapel aan 't Gebroek in Roermond. De gemetselde schoren,
// kopgevels en blinde portaalnis volgen de buitenfoto's. De maatvoering
// is gebaseerd op BAG, 3D BAG (CC BY 4.0) en het AHN-maaiveld.

import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "josefkapel-roermond";
const ORIGIN = [198011, 355307];
const ROTATION = 95.60 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -0.5;
const GROUND = 22.84;

// +X wijst naar de ingang aan de noordzijde, +Y naar de westgevel.
const FRONT = 1.55;
const REAR = -2.17;
const EAST_WALL = -1.25;
const WEST_WALL = 1.78;
const RIDGE_Y = 0.28;
const RIDGE_Z = 4.095;
const FRONT_GABLE_Z = 4.46;
const REAR_GABLE_Z = 4.35;

function roofed(plan, ridge) {
  return [[1.03, ridge - 1.03 * RIDGE_Y], [-0.94, ridge + 0.94 * RIDGE_Y]]
    .reduce((solid, [slope, intercept]) => {
      const n = Math.hypot(slope, 1);
      return solid.trimByPlane([0, slope / n, -1 / n], -intercept / n);
    }, prism(plan, BASE, 6));
}

const loft = (lower, z0, upper, z1) => hull([...ring3(lower, z0), ...ring3(upper, z1)]);
const body = rect(REAR, EAST_WALL, FRONT, WEST_WALL);
const parts = [
  roofed(body, RIDGE_Z),
  roofed(rect(FRONT - 0.31, EAST_WALL, FRONT, WEST_WALL), FRONT_GABLE_Z),
  roofed(rect(REAR, EAST_WALL, REAR + 0.28, WEST_WALL), REAR_GABLE_Z),
  prism(rect(REAR - 0.035, EAST_WALL - 0.04, FRONT + 0.035, WEST_WALL + 0.04), BASE, 0.39),
];

// Overhoekse steunberen. Het schuine afdekkingsvlak verloopt van
// de gemeten buitenhoek naar de gemetselde muur.
for (const [x, y, direction, top] of [
  [FRONT, WEST_WALL, 45, 2.10], [FRONT, EAST_WALL, -45, 2.10],
  [REAR, WEST_WALL, 135, 2.12], [REAR, EAST_WALL, -135, 2.12],
]) {
  const shape = [[-0.24, BASE], [0.35, BASE], [0.35, top - 0.43], [-0.24, top]];
  const plinth = rect(-0.25, -0.20, 0.355, 0.20);
  parts.push(
    Manifold.extrude(new CrossSection([ccw(shape)]), 0.37)
      .transform([1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0.185, 0, 1])
      .rotate([0, 0, direction]).translate([x, y, 0]),
    prism(plinth, BASE, 0.39).rotate([0, 0, direction]).translate([x, y, 0]),
  );
}

// De korte getrapte schouderlijsten onder de gemetselde ezelsruggen
// groeien schuin uit de wand voordat ze naar buiten komen.
for (const [wall, side, eave] of [[EAST_WALL, -1, 2.53], [WEST_WALL, 1, 2.69]]) {
  const underGutter = wall - side * 0.16;
  const gutterRim = wall + side * 0.055;
  parts.push(loft(
    rect(REAR + 0.26, Math.min(underGutter, wall), FRONT - 0.27, Math.max(underGutter, wall)), eave - 0.19,
    rect(REAR + 0.26, Math.min(underGutter, gutterRim), FRONT - 0.27, Math.max(underGutter, gutterRim)), eave - 0.045,
  ));
  for (const [xMin, xMax, faceSign] of [[FRONT - 0.32, FRONT, 1], [REAR, REAR + 0.32, -1]]) {
    const inside = wall - side * 0.32;
    const inset = wall - side * 0.045;
    for (const [height, reach] of [[eave - 0.06, 0.12], [eave + 0.23, 0.16]]) {
      const edge = wall + side * reach;
      const x0 = faceSign > 0 ? xMin : xMin - 0.095;
      const x1 = faceSign > 0 ? xMax + 0.095 : xMax;
      const support = rect(xMin + 0.025, Math.min(inside, inset), xMax - 0.025, Math.max(inside, inset));
      const rim = rect(x0, Math.min(inside, edge), x1, Math.max(inside, edge));
      parts.push(loft(support, height - 0.38, rim, height));
    }
  }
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

function recess(profile, depth, floor, x) {
  const overlap = 0.009;
  const incline = 2.12;
  return Manifold.extrude(new CrossSection([profile]), depth + overlap)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, -incline, 0, -overlap, 0, overlap * incline, 1])
    .trimByPlane([0, 0, 1], floor)
    .rotate([0, 0, 180]).translate([x, RIDGE_Y, 0]);
}

const outerArch = recess(pointedArch(1.38, 0.10, 2.08, 3.00), 0.14, 0.14, FRONT + 0.038);
const door = recess(pointedArch(1.05, 0.11, 2.04, 2.86), 0.31, 0.14, FRONT + 0.038);
const solid = union(parts).subtract(union([outerArch, door])).simplify(0.001);
const components = solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  throw new Error("De kapel moet één gesloten volume vormen.");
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
    name: "Josefkapel",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[0, -3], [3, 0], [-4, 0]],
    replacesBuildings: ["NL.IMBAG.Pand.0957100000210873"],
    description: "Neogotische Josefkapel aan 't Gebroek met zadeldak, twee verhoogde kopgevels met ezelsruggen, overhoekse steunberen en een verdiept spitsboogportaal.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: +(GROUND + RIDGE_Z).toFixed(2),
      frontGableNapM: +(GROUND + FRONT_GABLE_Z).toFixed(2),
      rearGableNapM: +(GROUND + REAR_GABLE_Z).toFixed(2),
    },
    sources: [
      "https://www.kerkgebouwen-in-limburg.nl/kerken/maasniel/jozefkapel-maasniel",
      "https://stichtingruimteroermond.nl/wp-content/uploads/2013/06/Ruimtelijk-12-2-JUNI-2007.pdf#page=11",
      "https://commons.wikimedia.org/wiki/File:Gebroek-kapelletje.jpg",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0957100000210873",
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
