// Onze-Lieve-Vrouw-van-Troostkapel in Ronckenstein, Reuver.
// De BAG-voetafdruk en 3D BAG (CC BY 4.0) bepalen de kern en het
// zadeldak. Het AHN-DTM geeft de terreinhoogte; het DSM bevat vooral
// boomkruinen. Foto's van Commons en de RCE bepalen het gevelprofiel.

import { Manifold, CrossSection, circle, flag, hull, prism, rect, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "mariakapel-reuver";

const BASE = -0.5;
const GROUND = 22.26;
const ORIGIN = [204292, 367495];
const ROTATION = -21.29 * Math.PI / 180;
const X_AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];

// De profielbouw gebruikt +X als voorzijde. Bij plaatsing wordt dat de
// westnoordwestelijke kop aan de Onderstehofweg.
const FRONT = 1.34;
const FRONT_FACE = 1.385;
const REAR = -2.46;
const SOUTH_WALL = -1.0;
const NORTH_WALL = 1.77;
const RIDGE_Y = 0.385;
const RIDGE_Z = 4.12;
const SOUTH_PITCH = 0.811;
const NORTH_PITCH = 0.738;

function roofed(plan) {
  const lower = prism(plan, BASE, 6);
  const planes = [
    [SOUTH_PITCH, RIDGE_Z - SOUTH_PITCH * RIDGE_Y],
    [-NORTH_PITCH, RIDGE_Z + NORTH_PITCH * RIDGE_Y],
  ];
  return planes.reduce((solid, [slope, intercept]) => {
    const n = Math.hypot(slope, 1);
    return solid.trimByPlane([0, slope / n, -1 / n], -intercept / n);
  }, lower);
}

const at = (points, z) => points.map(([x, y]) => [x, y, z]);
const loft = (lower, z0, upper, z1) => hull([...at(lower, z0), ...at(upper, z1)]);
const footprint = rect(REAR, SOUTH_WALL, FRONT_FACE, NORTH_WALL);
const parts = [
  roofed(footprint),
  prism(rect(REAR - 0.045, SOUTH_WALL - 0.046, FRONT_FACE + 0.046, NORTH_WALL + 0.045), BASE, 0.26),
  prism(rect(FRONT_FACE - 0.07, RIDGE_Y - 0.62, FRONT_FACE + 0.195, RIDGE_Y + 0.62), BASE, 0.12),
];

// Het tuitgevelprofiel wordt in één keer over de geveldiepte geëxtrudeerd.
function facade(profile, x0, x1) {
  return Manifold.extrude(new CrossSection([profile]), x1 - x0)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, x0, RIDGE_Y, 0, 1]);
}
const frontProfile = [
  [-1.385, BASE], [1.385, BASE], [1.385, 3.19], [0.98, 3.39],
  [0.54, 3.85], [0.40, 4.25], [-0.40, 4.25], [-0.54, 3.85],
  [-0.98, 3.39], [-1.385, 3.11],
];
const rearProfile = [
  [-1.385, BASE], [1.385, BASE], [1.385, 3.17], [0.52, 3.89],
  [0.25, 4.22], [-0.25, 4.22], [-0.52, 3.89], [-1.385, 3.07],
];
parts.push(
  facade(frontProfile, FRONT - 0.35, FRONT_FACE),
  facade(rearProfile, REAR - 0.035, REAR + 0.28),
);

// De middenbekroningen liggen op de gemetselde front- en achtertuit. De
// onderkant bevindt zich geheel in metselwerk/dak. De beide kappen lopen
// naar boven toe smaller zonder zelf een los onderdeel te vormen.
parts.push(
  loft(rect(FRONT - 0.84, RIDGE_Y - 0.46, FRONT_FACE, RIDGE_Y + 0.46), 3.67,
    rect(FRONT - 0.42, RIDGE_Y - 0.23, FRONT_FACE - 0.012, RIDGE_Y + 0.23), 5.02),
  loft(rect(REAR - 0.03, RIDGE_Y - 0.43, REAR + 0.88, RIDGE_Y + 0.43), 3.66,
    rect(REAR - 0.02, RIDGE_Y - 0.20, REAR + 0.40, RIDGE_Y + 0.20), 4.59),
);

// Vier bouwkundige hoekpilasters. Hun twee armen volgen de BAG-contour
// van langs- en kopgevel. Het hogere voorste paar draagt de hoektuiten.
const farNorth = [[0.66, 1.61], [1.28, 1.61], [1.28, 1.20], [1.58, 1.20],
  [1.58, 1.72], [1.33, 1.72], [1.33, 1.85], [1.205, 1.85],
  [1.205, 2.048], [0.665, 2.048]];
const nearNorth = [[-2.46, 1.20], [-2.18, 1.20], [-2.18, 1.67], [-1.815, 1.67],
  [-1.815, 2.064], [-2.33, 2.064], [-2.33, 1.791], [-2.475, 1.80],
  [-2.48, 1.70], [-2.76, 1.70], [-2.76, 1.20]];
function sideOf(points, sign) {
  return points.map(([x, y]) => [x, RIDGE_Y + sign * (y - RIDGE_Y)]);
}
for (const sign of [-1, 1]) {
  const frontPlan = sideOf(farNorth, sign);
  const rearPlan = sideOf(nearNorth, sign);
  parts.push(prism(frontPlan, BASE, 3.09), prism(rearPlan, BASE, 2.99));
  // Een afgeschuinde piek heeft zijn brede voet in pijler én dak.
  const y = RIDGE_Y + sign * 1.14;
  const innerY = y - sign * 0.13;
  parts.push(loft(
    rect(FRONT - 0.87, innerY - 0.34, FRONT_FACE - 0.01, innerY + 0.34), 2.34,
    rect(FRONT - 0.28, y - 0.24, FRONT + 0.19, y + 0.24), 4.21,
  ));
  parts.push(loft(
    rect(REAR + 0.01, innerY - 0.33, REAR + 0.92, innerY + 0.33), 2.24,
    rect(REAR - 0.14, y - 0.22, REAR + 0.28, y + 0.22), 3.39,
  ));
}

// Gootlijsten blijven als dun gevelreliëf aan het gebouw vastzitten.
for (const [wall, side, eave] of [[SOUTH_WALL, -1, 2.997], [NORTH_WALL, 1, 3.098]]) {
  const a = wall - side * 0.17;
  const b = wall + side * 0.075;
  parts.push(loft(
    rect(REAR + 0.2, Math.min(a, wall), FRONT - 0.22, Math.max(a, wall)), eave - 0.19,
    rect(REAR + 0.2, Math.min(a, b), FRONT - 0.22, Math.max(a, b)), eave,
  ));
}

function arch(width, floor, spring, rise) {
  const half = width / 2;
  const points = [[-half, floor], [half, floor], [half, spring]];
  for (let i = 1; i <= 16; i++) {
    const angle = i * Math.PI / 16;
    points.push([half * Math.cos(angle), spring + rise * Math.sin(angle)]);
  }
  return points;
}

// Projecteer een profiel in (breedte, hoogte) op de gevel. Elke lijn
// loopt de muur in ook 1,8 keer zo ver omlaag. Zo krijgen zowel een
// rechte bovendorpel als een ronde boog een zelfdragende onderkant.
function recess(profile, depth, floor, x, y, angle) {
  const overlap = 0.006;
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
const frontCut = (profile, depth, floor) => recess(profile, depth, floor, FRONT_FACE, RIDGE_Y, 180);
const cuts = [
  frontCut(arch(0.94, 0.075, 1.91, 0.23), 0.25, 0.10),
  frontCut(circle([0, 3.05], 0.29, 24), 0.15, 2.74),
  // Het kleine mergelstenen hoornschild ligt als een ondiepe markering.
  frontCut([[-0.18, 3.61], [0, 3.51], [0.18, 3.61], [0.18, 3.83], [-0.18, 3.83]], 0.068, 3.51),
  recess(arch(0.66, 1.40, 2.38, 0.30), 0.17, 1.42, -0.56, NORTH_WALL, -90),
  recess(arch(0.66, 1.40, 2.38, 0.30), 0.17, 1.42, -0.56, SOUTH_WALL, 90),
];
const solid = union(parts).subtract(union(cuts)).mirror([1, 0, 0])
  .translate([FRONT + REAR, 0, 0]).simplify(0.001);
const components = solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  throw new Error("De kapel moet één gesloten volume zonder doorgaande openingen vormen.");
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
    name: "Onze-Lieve-Vrouw-van-Troostkapel",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[2.24, 0.32], [-3.35, 0.49], [-0.30, 2.72], [-0.35, -1.7]],
    replacesBuildings: ["NL.IMBAG.Pand.0889100000255928"],
    description: "Kapel in Ronckenstein met bakstenen tuitgevels, gemetselde hoekpilasters, een zadeldak met dakpannen, een westnoordwestelijk segmentboogportaal en halfronde zijvensters.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: +(GROUND + RIDGE_Z).toFixed(2),
      footprintLengthM: FRONT - REAR,
      footprintWidthM: NORTH_WALL - SOUTH_WALL,
    },
    sources: [
      "https://www.kerkgebouwen-in-limburg.nl/kerken/reuver/kapel-o-l-vrouw-van-troost",
      "https://commons.wikimedia.org/wiki/Category:Onze-Lieve-Vrouw-van-Troostkapel_(Reuver)",
      "https://maas-enswalmdal.nl/beeldbank/mediaviewer/assets_view.php?editid1=12329",
      "https://maas-enswalmdal.nl/beeldbank/mediaviewer/assets_view.php?editid1=12328",
      "https://www.kuladig.de/Objektansicht/KLD-267779",
      "https://www.kruisenenkapellenlimburg.nl/files/3857/k%26k-nummer%2B62.pdf",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0889100000255928",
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
