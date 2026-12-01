// Sint-Josephkapel in De Weerd, Roermond. Herbouwd in 1911 naar
// ontwerp van F. Dupont. BAG, 3D BAG (CC BY 4.0) en AHN bepalen
// plaatsing en maatvoering. Portaal, klokkenmuur en geveldetails
// zijn vergeleken met foto's van Stichting Rura en Kerkgebouwen in Limburg.

import { Manifold, CrossSection, box, ccw, circle, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "jozefkapel-roermond";
const ORIGIN = [195961, 357857];
const ROTATION = 40.40 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -0.5;
const GROUND = 18.68;
const z = nap => nap - GROUND;

// +X loopt vanaf het zuidwestportaal richting koor. +Y wijst naar
// de straatzijde. Het woonhuis achter het lage bouwdeel heeft een eigen BAG-ID.
const FRONT = -5.76;
const PORTAL_FRONT = -8.01;
const SOUTH_WALL = -3.105;
const NORTH_WALL = 3.75;
const RIDGE_Y = 0.285;
const CHOIR_END = 6.83;
const BELL_TOP_NAP = 30.72;

function belowRoof(plan, planes) {
  return planes.reduce((solid, [a, b, intercept]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(intercept) / n);
  }, prism(plan, BASE, z(35)));
}

const loft = (lower, z0, upper, z1) => hull([...ring3(lower, z0), ...ring3(upper, z1)]);
const naveRoof = [[-0.029, 1.104, 28.035], [-0.031, -1.030, 28.628]];
const nave = rect(FRONT, SOUTH_WALL, 4.04, NORTH_WALL);
const apse = [[3.52, SOUTH_WALL], [4.03, -3.07], [CHOIR_END, -1.54], [CHOIR_END, 2.18], [4.00, 3.68], [3.52, NORTH_WALL]];
const annex = [[6.71, -1.54], [8.86, -1.53], [8.86, 2.08], [7.56, 2.18], [6.71, 2.18]];
const parts = [
  belowRoof(nave, naveRoof),
  belowRoof(apse, [...naveRoof, [-0.705, 0.856, 30.482], [-0.561, -0.976, 30.614], [-1.147, -0.113, 32.691]]),
  belowRoof(annex, [[-0.021, -0.011, 21.94]]),
  belowRoof(rect(FRONT - 0.09, SOUTH_WALL, FRONT + 0.34, NORTH_WALL), naveRoof.map(([a, b, intercept]) => [a, b, intercept + 0.13])),
  prism(rect(FRONT - 0.041, SOUTH_WALL - 0.05, 4.04, NORTH_WALL + 0.05), BASE, 0.43),
  prism(apse, BASE, 0.43),
];

// Ingangsvoorbouw met vier echte schildvlakken op een eigen muurplan.
const portico = rect(PORTAL_FRONT, -1.52, FRONT + 0.12, 2.03);
const porticoEaveNap = 22.15;
parts.push(
  prism(portico, BASE, z(porticoEaveNap)),
  hull([...ring3(portico, z(porticoEaveNap - 0.045)), [FRONT + 0.06, RIDGE_Y, z(24.08)]]),
  box(PORTAL_FRONT - 0.22, -1.72, BASE, FRONT + 0.03, 2.23, 0.16),
  box(PORTAL_FRONT - 0.12, -1.62, BASE, FRONT + 0.05, 2.13, 0.38),
);

// Hoek- en tussenberen met twee afgeschuinde afdekkingen, op de
// in BAG zichtbare posities rond de traveeën en de koorsluiting.
function buttress(x, y, angle, reach, width, top) {
  const shape = [
    [-0.20, BASE], [reach, BASE], [reach, 2.47], [reach - 0.18, 2.79],
    [reach - 0.18, top - 0.40], [0.07, top], [-0.20, top],
  ];
  return Manifold.extrude(new CrossSection([ccw(shape)]), width)
    .transform([1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, width / 2, 0, 1])
    .rotate([0, 0, angle]).translate([x, y, 0]);
}
for (const [x, north, south] of [[-2.22, 5.37, 5.42], [0.76, 5.25, 5.34], [4.00, 5.17, 5.20]]) {
  parts.push(
    buttress(x, NORTH_WALL - 0.02, 90, 0.65, 0.39, north),
    buttress(x, SOUTH_WALL + 0.02, -90, 0.65, 0.39, south),
  );
}
for (const [x, y, angle] of [[FRONT, SOUTH_WALL, -135], [FRONT, NORTH_WALL, 135],
  [CHOIR_END - 0.03, -1.55, -65], [CHOIR_END - 0.03, 2.16, 63]]) {
  parts.push(buttress(x, y, angle, 0.51, 0.44, x < 0 ? 5.43 : 4.96));
}

for (const [wall, side, eaveNap] of [[SOUTH_WALL, -1, 24.62], [NORTH_WALL, 1, 24.78]]) {
  const inside = wall - side * 0.23;
  const edge = wall + side * 0.072;
  const lower = rect(FRONT + 0.12, Math.min(inside, wall), 3.85, Math.max(inside, wall));
  const upper = rect(FRONT + 0.12, Math.min(inside, edge), 3.85, Math.max(inside, edge));
  parts.push(loft(lower, z(eaveNap - 0.32), upper, z(eaveNap - 0.12)));
}

// De klokkenmuur staat op de voorste kop. De dunne zijstijlen zijn
// verbonden door doorlopend metselwerk achter de twee blinde nissen.
const bellFront = -5.91;
const bellRear = -4.69;
const bellWidth = 1.47;
const bellPlan = rect(bellFront, RIDGE_Y - bellWidth / 2, bellRear, RIDGE_Y + bellWidth / 2);
const bellRim = rect(bellFront - 0.085, RIDGE_Y - 0.83, bellRear + 0.085, RIDGE_Y + 0.83);
const bellCap = rect(bellFront + 0.05, RIDGE_Y - 0.46, bellRear - 0.14, RIDGE_Y + 0.46);
const capCrown = rect(bellFront + 0.11, RIDGE_Y - 0.45, bellRear - 0.18, RIDGE_Y + 0.45);
const bellBase = rect(bellFront + 0.07, RIDGE_Y - bellWidth / 2, bellRear, RIDGE_Y + bellWidth / 2);
parts.push(
  loft(bellBase, z(27.42), bellPlan, z(28.07)),
  prism(bellPlan, z(28.07), z(30.03)),
  loft(bellPlan, z(29.76), bellRim, z(30.06)),
  prism(bellCap, z(30.03), z(30.53)),
  loft(bellCap, z(30.50), capCrown, z(BELL_TOP_NAP)),
);

function pointed(width, bottom, spring, tip) {
  const w = width / 2;
  const profile = [[-w, bottom], [w, bottom], [w, spring]];
  for (let i = 1; i <= 8; i++) profile.push([w * Math.cos(i * Math.PI / 16), spring + (tip - spring) * i / 8]);
  for (let i = 7; i >= 0; i--) profile.push([-w * Math.cos(i * Math.PI / 16), spring + (tip - spring) * i / 8]);
  return profile;
}

function recess(profile, depth, floor, x, y, inward) {
  const overlap = 0.010;
  const incline = 2.05;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, -incline, 0, -overlap, 0, incline * overlap, 1])
    .trimByPlane([0, 0, 1], floor)
    .rotate([0, 0, inward]).translate([x, y, 0]);
}
const lancet = (x, y, inward, width, bottom, spring, tip, depth) =>
  recess(pointed(width, bottom, spring, tip), depth, bottom + 0.015, x, y, inward);
const oculus = (x, y, inward, height, radius, depth) =>
  recess(circle([0, height], radius, 24), depth, height - radius + 0.012, x, y, inward);
const cuts = [
  oculus(FRONT - 0.09, RIDGE_Y, 0, 6.21, 0.73, 0.25),
  oculus(PORTAL_FRONT, RIDGE_Y, 0, 2.02, 0.49, 0.23),
  oculus(7.79, -1.533, 90, 1.80, 0.39, 0.19),
  lancet(bellFront, RIDGE_Y, 0, 0.75, z(28.92), z(29.48), z(29.82), 0.21),
  lancet(bellRear, RIDGE_Y, 180, 0.74, z(28.92), z(29.48), z(29.82), 0.10),
];
for (const [wall, inward] of [[SOUTH_WALL, 90], [NORTH_WALL, -90]]) {
  for (const x of [-3.84, -0.77, 2.24]) {
    cuts.push(lancet(x, wall, inward, 1.40, 2.03, 4.14, 5.12, 0.30));
  }
}
for (const [wall, inward] of [[-1.52, 90], [2.03, -90]]) {
  cuts.push(recess(rect(-0.49, 0.27, 0.49, 2.61), 0.28, 0.32, -6.99, wall, inward));
}

// Spitsvensters aan de drie koorvlakken. Het lage bouwdeel dekt het
// onderste gedeelte van het middelste venster af.
cuts.push(
  lancet(5.43, -2.305, 119.0, 1.28, 2.18, 4.05, 5.07, 0.28),
  lancet(5.415, 2.93, -117.9, 1.28, 2.18, 4.05, 5.07, 0.28),
  lancet(CHOIR_END, RIDGE_Y, 180, 1.34, 3.28, 4.25, 5.18, 0.24),
);

const solid = union(parts).subtract(union(cuts)).simplify(0.001);
const components = solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  const diagnostics = components.map(component => component.boundingBox());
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
    name: "Sint-Josephkapel De Weerd",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-10, 0], [0, -5], [0, 5], [-5, -4]],
    replacesBuildings: ["NL.IMBAG.Pand.0957100000239080"],
    description: "Eenbeukige bakstenen Sint-Josephkapel in De Weerd met spitsboogvensters, steunberen, schilddakportaal, klokkenmuur en driezijdige koorsluiting.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: 28.40,
      bellTopNapM: BELL_TOP_NAP,
    },
    sources: [
      "https://www.rura.nl/projecten/onroerende-zaken/sint-josephkapel/",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/roermond/jozefkapel-de-weerd",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0957100000239080",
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
