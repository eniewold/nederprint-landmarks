// Johannes de Doperkerk in Oud-Valkenburg (rijksmonument 36816).
// BAG bepaalt de gebouwcontour, AHN en 3D BAG de dakvlakken. Gevels,
// openingen en profilering zijn gereconstrueerd uit buitenfoto's.

import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "johannes-de-doperkerk-schin-op-geul";
const ORIGIN = [187908, 318448];
const ROTATION = 5.29 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -0.5;
const GROUND = 81.00;
const z = nap => nap - GROUND;

function belowRoof(plan, planes) {
  return planes.reduce((solid, [a, b, intercept]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(intercept) / n);
  }, prism(plan, BASE, z(105)));
}

function inset(pts, center, factor) {
  return pts.map(([x, y]) => [center[0] + (x - center[0]) * factor, center[1] + (y - center[1]) * factor]);
}

function edgePlane([x0, y0], [x1, y1], eave, slope, [ix, iy]) {
  const length = Math.hypot(x1 - x0, y1 - y0);
  const a = -(y1 - y0) / length;
  const b = (x1 - x0) / length;
  const side = Math.sign(a * (ix - x0) + b * (iy - y0));
  return [slope * side * a, slope * side * b, eave - slope * side * (a * x0 + b * y0)];
}

function roundArch(width, floor, spring, rise = width / 2) {
  const w = width / 2;
  const profile = [[-w, floor], [w, floor]];
  for (let i = 0; i <= 16; i++) {
    const a = i * Math.PI / 16;
    profile.push([w * Math.cos(a), spring + rise * Math.sin(a)]);
  }
  return profile;
}

function recess(profile, depth, floor, x, y, inward) {
  const overlap = 0.016;
  const incline = 2.12;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, -incline, 0, -overlap, 0, incline * overlap, 1])
    .trimByPlane([0, 0, 1], floor)
    .rotate([0, 0, inward]).translate([x, y, 0]);
}

function arched(x, y, inward, width, floor, spring, depth, rise = width / 2) {
  return recess(roundArch(width, z(floor), z(spring), rise), depth, z(floor + 0.018), x, y, inward);
}

function alongEdge([x0, y0], [x1, y1], [insideX, insideY], fraction) {
  const x = x0 + (x1 - x0) * fraction;
  const y = y0 + (y1 - y0) * fraction;
  let degrees = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI + 90;
  const a = degrees * Math.PI / 180;
  if (Math.cos(a) * (insideX - x) + Math.sin(a) * (insideY - y) < 0) degrees += 180;
  return [x, y, degrees];
}

function cornice([x0, y0], [x1, y1], inside, height0, height1, projection, drop) {
  const a = alongEdge([x0, y0], [x1, y1], inside, 0.5)[2] * Math.PI / 180;
  const nx = Math.cos(a);
  const ny = Math.sin(a);
  return hull([
    [x0 + 0.23 * nx, y0 + 0.23 * ny, z(height0 - drop)],
    [x1 + 0.23 * nx, y1 + 0.23 * ny, z(height1 - drop)],
    [x0 - projection * nx, y0 - projection * ny, z(height0)],
    [x1 - projection * nx, y1 - projection * ny, z(height1)],
    [x0 + 0.25 * nx, y0 + 0.25 * ny, z(height0)],
    [x1 + 0.25 * nx, y1 + 0.25 * ny, z(height1)],
  ]);
}

// Eén langsdak over de drie beuken. De hoge koorsluiting heeft eigen
// dakvlakken bij dezelfde nok, plus een lager schilddak op de sacristie.
const NAVE = [[-14.355, -6.177], [2.474, -6.277], [2.505, 8.166], [-13.945, 8.066],
  [-14.04, 3.742], [-14.43, -1.794]];
const CHOIR = [[2.34, -2.52], [3.34, -2.52], [3.34, -2.277], [7.15, -2.282], [7.16, -2.515],
  [8.09, -2.53], [8.10, -2.23], [8.75, -2.24], [11.34, -1.056], [11.46, 3.28],
  [10.92, 3.28], [8.71, 4.344], [7.99, 4.34], [7.99, 4.55], [2.49, 4.515]];
const SACRISTY = [[10.26, -1.54], [11.34, -1.056], [14.583, -0.975], [15.417, -0.085],
  [15.403, 2.333], [14.567, 3.178], [14.541, 4.451], [10.928, 4.419], [10.917, 3.280], [10.34, 3.56]];
const TOWER = [[-16.674, -1.686], [-11.76, -1.835], [-11.76, 3.842], [-16.549, 3.802]];
const TC = [-14.24, 0.98];
const TOWER_EAVE = 93.79;
const TOWER_TOP = 99.04;
const naveSlope = [[-0.0034, 1.1574, 91.2501], [0.0027, -1.1188, 93.5418]];
const aisleSlope = [[0.0042, 0.7013, 90.6245], [0.0070, -0.7375, 92.3820]];
const choirSideHips = [
  edgePlane(CHOIR[7], CHOIR[8], 89.06, 0.93, [8, 1]), edgePlane(CHOIR[10], CHOIR[11], 89.06, 0.93, [8, 1]),
];
const choirHipUpper = [-1.07, -0.015, 100.74];
const choirHipLower = [-0.4424, -0.0355, 94.1368];
const southAislePlan = prism(rect(-15, -7, 12, -0.92), BASE, z(96));
const northAislePlan = prism(rect(-15, 2.55, 12, 8.5), BASE, z(96));
const endPlan = prism(rect(10.03, -3, 12, 5), BASE, z(96));

function alongNave(plan, hips = []) {
  return [
    belowRoof(plan, [...naveSlope, ...hips]),
    belowRoof(plan, [aisleSlope[0], ...hips]).intersect(southAislePlan),
    belowRoof(plan, [aisleSlope[1], ...hips]).intersect(northAislePlan),
  ];
}
const sacristySlope = [[-0.3139, 0.2065, 90.1867], [-0.0453, -0.5638, 87.5365],
  [0.51, 0.017, 80.43]];
for (const index of [1, 2, 3, 4, 6]) {
  sacristySlope.push(edgePlane(SACRISTY[index], SACRISTY[index + 1], 84.50, 1.67, [12.5, 1.7]));
}

const parts = [
  ...alongNave(NAVE),
  ...alongNave(CHOIR, [...choirSideHips, choirHipUpper]),
  ...alongNave(CHOIR, [...choirSideHips, choirHipLower]).map(solid => solid.intersect(endPlan)),
  belowRoof(SACRISTY, sacristySlope),
  prism(TOWER, BASE, z(TOWER_EAVE + 0.035)),
  prism(inset(TOWER, TC, 1.031), BASE, z(82.31)),
];

const brim = inset(TOWER, TC, 1.075);
const shoulder = inset(TOWER, TC, 0.837);
const top = rect(TC[0] - 0.45, TC[1] - 0.46, TC[0] + 0.45, TC[1] + 0.46);
parts.push(
  hull([...ring3(inset(TOWER, TC, 0.99), z(TOWER_EAVE - 0.37)), ...ring3(brim, z(TOWER_EAVE))]),
  hull([...ring3(brim, z(TOWER_EAVE)), ...ring3(shoulder, z(94.31))]),
  hull([...ring3(shoulder, z(94.30)), ...ring3(top, z(TOWER_TOP))]),
);

// Beide dakkapellen steken uit bestaande dakvlakken. Hun smalle
// dakranden blijven binnen het dragende volume.
parts.push(
  belowRoof(rect(-11.60, 5.60, -10.32, 6.93), [[0.64, 0, 95.57], [-0.64, 0, 81.54], [0, -0.13, 89.38]])
    .trimByPlane([0, 0, 1], z(86.97)),
  belowRoof(rect(9.43, 0.42, 10.45, 1.61), [[0, 0.64, 90.62], [0, -0.64, 91.90], [-0.15, 0, 92.77]])
    .trimByPlane([0, 0, 1], z(88.90)),
);

// Ondiepe daklijsten onder de goten en rond het koor.
for (const [a, b, plane] of [[NAVE[0], NAVE[1], aisleSlope[0]], [NAVE[2], NAVE[3], aisleSlope[1]]]) {
  const [k, l, c] = plane;
  const topAt = ([x, y]) => k * x + l * y + c;
  parts.push(cornice(a, b, [0, 0], topAt(a) + 0.025, topAt(b) + 0.025, 0.091, 0.42));
}
for (const [a, b, h0, h1] of [
  [[2.48, -2.48], CHOIR[7], 88.91, 89.09], [CHOIR[7], CHOIR[8], 89.09, 89.04],
  [[2.50, 4.515], CHOIR[11], 89.08, 89.09], [CHOIR[11], CHOIR[10], 89.09, 89.04],
]) {
  parts.push(cornice(a, b, [6, 1], h0, h1, 0.12, 0.40));
}

const cuts = [];
// Drie traveeën per zijbeuk, met een rondboogvenster in elk veld.
for (const x of [-9.13, -5.48, -1.75]) {
  cuts.push(arched(...alongEdge(NAVE[0], NAVE[1], [0, 0], (x - NAVE[0][0]) / (NAVE[1][0] - NAVE[0][0])),
    1.23, 82.96, 84.73, 0.35));
  cuts.push(arched(...alongEdge(NAVE[3], NAVE[2], [0, 0], (x - NAVE[3][0]) / (NAVE[2][0] - NAVE[3][0])),
    1.23, 82.93, 84.72, 0.35));
}
cuts.push(arched(...alongEdge(NAVE[0], NAVE[5], [0, 0], 0.51), 1.01, 82.80, 84.25, 0.32),
  arched(...alongEdge(NAVE[3], NAVE[4], [0, 0], 0.50), 1.01, 82.80, 84.25, 0.32));

// Segmentboogdeur, klein driehoekig fronton en groot rondboogvenster op de voorzijde.
const [doorX, doorY, doorAngle] = alongEdge(TOWER[3], TOWER[0], TC, 0.5);
const pediment = Manifold.extrude(new CrossSection([ccw([[-1.16, z(84.17)], [1.16, z(84.17)], [0, z(84.83)]])]), 0.18)
  .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, -1.60, 0, -0.137, 0, 0, 1])
  .rotate([0, 0, doorAngle]).translate([doorX, doorY, 0]);
parts.push(pediment);
cuts.push(
  arched(doorX - 0.103, doorY, doorAngle, 1.63, 81.09, 83.75, 0.46, 0.19),
  arched(doorX, doorY, doorAngle, 1.22, 85.09, 87.04, 0.36),
);
for (let index = 0; index < TOWER.length; index += 1) {
  const a = TOWER[index];
  const b = TOWER[(index + 1) % TOWER.length];
  const [x, y, inward] = alongEdge(a, b, TC, 0.5);
  if (index === 2) {
    cuts.push(arched(x, y, inward, 0.86, 91.49, 92.53, 0.32));
  } else {
    cuts.push(recess([[-0.43, z(91.54)], [0.43, z(91.54)], [0.43, z(92.96)], [-0.43, z(92.96)]],
      0.34, z(91.54), x, y, inward));
  }
  if (index === 0 || index === 3) {
    const [clockX, clockY, clockAngle] = alongEdge(a, b, TC, index === 0 ? 0.79 : 0.76);
    const clockFace = Array.from({ length: 16 }, (_, i) => {
      const t = i * Math.PI / 8;
      return [0.51 * Math.cos(t), z(92.20 + 0.51 * Math.sin(t))];
    });
    cuts.push(recess(clockFace, 0.097, z(91.68), clockX, clockY, clockAngle));
  }
}

// Hoge Couven-vensters en ondiepe blinde velden tegen de sluiting.
cuts.push(
  arched(...alongEdge(CHOIR[2], CHOIR[3], [6, 1], 0.5), 1.94, 83.73, 86.55, 0.38),
  arched(...alongEdge(CHOIR[13], CHOIR[14], [6, 1], 0.48), 1.91, 83.67, 86.49, 0.38),
  arched(...alongEdge(CHOIR[7], CHOIR[8], [7, 1], 0.50), 1.12, 83.40, 85.94, 0.23),
  arched(...alongEdge(CHOIR[10], CHOIR[11], [7, 1], 0.51), 1.12, 83.45, 86.02, 0.23),
);

cuts.push(
  arched(...alongEdge(SACRISTY[1], SACRISTY[2], [12, 1], 0.54), 0.95, 81.00, 83.20, 0.24, 0.12),
  arched(...alongEdge(SACRISTY[6], SACRISTY[7], [12, 1], 0.53), 1.03, 82.01, 83.42, 0.22, 0.16),
);

const solid = union(parts).subtract(union(cuts)).simplify(0.001);
const components = solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  const diagnostics = components.map(component => [component.volume(), component.boundingBox()]);
  throw new Error("De kerk moet één gesloten volume vormen. " + JSON.stringify(diagnostics));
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
    name: "Johannes de Doperkerk",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-19, 0], [-8, -7.2], [0, 10], [13, -4]],
    replacesBuildings: ["NL.IMBAG.Pand.0994100002016897"],
    description: "Johannes de Doperkerk in Oud-Valkenburg. De ongelede middeleeuwse mergeltoren heeft een vierzijdig tentdak. Eén zadeldak overdekt de drie beuken en sluit aan op het driezijdige Couven-koor en de lagere sacristie.",
    realWorld: {
      groundNapM: GROUND,
      choirRoofRidgeNapM: 92.42,
      towerEaveNapM: TOWER_EAVE,
      towerRoofTipNapM: TOWER_TOP,
      ahnRoofPeakNapM: 99.06,
    },
    sources: [
      "https://www.monumenten.nl/monument/36816",
      "https://kerkschinopgeul.nl/oud-valkenburg/",
      "https://heemkundesjin.nl/periodieken-pdf/3-bouwgeschiedenis_kerk_oud-valkenburg.pdf",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/oud-valkenburg/johannes-de-doper",
      "https://commons.wikimedia.org/wiki/Category:Johannes_de_Doperkerk,_Oud-Valkenburg",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0994100002016897",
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
