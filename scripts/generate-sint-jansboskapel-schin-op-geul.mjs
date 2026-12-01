// Sint-Jansboskapel bij Oud-Valkenburg. De kapel uit circa 1915
// is gebouwd in opdracht van de bewoners van kasteel Genhoes.
// BAG, 3D BAG (CC BY 4.0) en AHN bepalen grondslag en hoofdvorm.

import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-jansboskapel-schin-op-geul";
const ORIGIN = [187682, 318292];
const ROTATION = -152.4 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -0.5;
const GROUND = 79.63;
const z = nap => nap - GROUND;

// +X gaat van de oostnoordoostelijke ingang naar de blinde achterkop.
const FRONT = -2.029;
const REAR = 0.679;
const LEFT = -0.786;
const RIGHT = 1.594;
const CENTER = 0.405;
const RIDGE_NAP = 83.73;
const ROOF = [[-0.027, 1.47, 83.121], [-0.027, -1.42, 84.292]];
const BODY = [[-2.025, -0.789], [0.685, -0.775], [0.673, 1.599], [-2.037, 1.586]];

function belowRoof(plan, planes) {
  return planes.reduce((solid, [a, b, intercept]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(intercept) / n);
  }, prism(plan, BASE, z(90)));
}

function loft(first, z0, last, z1) {
  return hull([...ring3(first, z(z0)), ...ring3(last, z(z1))]);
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

function recess(profile, depth, floor, x, y, angle, incline = 1.91) {
  const overlap = 0.019;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, -incline, 0, -overlap, 0, incline * overlap, 1])
    .trimByPlane([0, 0, 1], floor)
    .rotate([0, 0, angle]).translate([x, y, 0]);
}

const parts = [
  belowRoof(BODY, ROOF),
  belowRoof(rect(FRONT - 0.11, LEFT - 0.005, FRONT + 0.25, RIGHT + 0.005),
    ROOF.map(([a, b, c]) => [a, b, c + 0.19])),
  belowRoof(rect(REAR - 0.235, LEFT + 0.005, REAR + 0.02, RIGHT + 0.005),
    ROOF.map(([a, b, c]) => [a, b, c + 0.133])),
  prism(rect(FRONT - 0.45, CENTER - 0.69, FRONT + 0.16, CENTER + 0.69), BASE, z(79.70)),
  prism(rect(FRONT - 0.30, CENTER - 0.65, FRONT + 0.16, CENTER + 0.65), BASE, z(79.76)),
  prism(rect(FRONT - 0.15, CENTER - 0.62, FRONT + 0.16, CENTER + 0.62), BASE, z(79.82)),
];

// De pinakels rusten op de beide korte, gemetselde frontberen.
const CROCKET_FOOT = FRONT - 0.15;
for (const center of [LEFT + 0.192, RIGHT - 0.192]) {
  const body = rect(CROCKET_FOOT + 0.052, center - 0.226, FRONT + 0.26, center + 0.226);
  const ledge = rect(CROCKET_FOOT - 0.02, center - 0.252, FRONT + 0.31, center + 0.252);
  const lower = rect(CROCKET_FOOT + 0.024, center - 0.232, FRONT + 0.340, center + 0.232);
  const tip = rect(CROCKET_FOOT + 0.049, center - 0.207, FRONT + 0.328, center + 0.207);
  parts.push(prism(body, BASE, z(82.13)),
    loft(body, 82.06, ledge, 82.23),
    loft(ledge, 82.23, lower, 82.35),
    prism(lower, z(82.35), z(82.59)),
    loft(lower, 82.588, tip, 82.89),
    hull([...ring3(tip, z(82.888)), [FRONT + 0.113, center, z(83.08)]]));
}

// De gebeeldhouwde hogels volgen de twee steile randen van de voorgevel.
// Elke hogel is met de onderste schuine rand in de kopgevel verankerd.
for (const side of [-1, 1]) {
  const [a, b, c] = ROOF[side < 0 ? 0 : 1];
  for (const offset of [0.24, 0.42, 0.60, 0.78, 0.96]) {
    const y = CENTER + side * offset;
    const elevation = a * FRONT + b * y + c + 0.19;
    const base = rect(FRONT - 0.075, y - 0.061, FRONT + 0.14, y + 0.061);
    const crest = rect(FRONT - 0.048, y - 0.047 + side * 0.045, FRONT + 0.116, y + 0.047 + side * 0.045);
    parts.push(loft(base, elevation - 0.13, crest, elevation + 0.12));
  }
}

// Smalle maar zelfdragende gootlijsten op de twee blinde dakranden.
for (const [wall, side, [a, b, c]] of [[LEFT, -1, ROOF[0]], [RIGHT, 1, ROOF[1]]]) {
  const inner = wall - side * 0.145;
  const outer = wall + side * 0.068;
  const x0 = FRONT + 0.18;
  const x1 = REAR - 0.02;
  const point = (x, y, offset) => [x, y, z(a * x + b * wall + c + offset)];
  parts.push(hull([point(x0, inner, -0.33), point(x1, inner, -0.33),
    point(x0, inner, -0.055), point(x1, inner, -0.055),
    point(x0, outer, -0.055), point(x1, outer, -0.055)]));
}

const CROSS_FOOT_NAP = 84.095;
parts.push(loft(rect(FRONT - 0.076, CENTER - 0.23, FRONT + 0.39, CENTER + 0.23), 83.37,
  rect(FRONT - 0.079, CENTER - 0.22, FRONT + 0.38, CENTER + 0.22), CROSS_FOOT_NAP));

const face = FRONT - 0.112;
const cuts = [
  recess(pointedArch(1.41, z(79.82), z(81.93), z(82.76)), 0.128, z(79.82), face, CENTER, 0),
  recess(pointedArch(1.20, z(79.82), z(81.87), z(82.58)), 0.79, z(79.82), face, CENTER, 0, 1.63),
];

// Het vierpas blijft leesbaar als een ondiepe medaillonnis in de opstand.
const FOURFOIL_NAP = 83.16;
function medallion(radius, amplitude) {
  return Array.from({ length: 32 }, (_, i) => {
    const a = i * Math.PI / 16;
    const r = radius + amplitude * Math.cos(4 * a);
    return [r * Math.cos(a), z(FOURFOIL_NAP + r * Math.sin(a))];
  });
}
cuts.push(recess(medallion(0.178, 0), 0.072, z(82.981), face, CENTER, 0),
  recess(medallion(0.113, 0.031), 0.139, z(83.011), face, CENTER, 0));

// Elke zijwand bevat één smal lancetvenster. De achterkop is blind.
for (const [wall, angle] of [[LEFT, 90], [RIGHT, -90]]) {
  cuts.push(recess(pointedArch(0.31, z(80.85), z(81.37), z(81.76)), 0.186, z(80.86),
    -0.68, wall, angle));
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
    name: "Sint-Jansboskapel",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-2.70, 0.40], [-2.65, -0.25], [-2.70, 1.15]],
    replacesBuildings: ["NL.IMBAG.Pand.0994100002017653"],
    description: "Neogotische mergelstenen veldkapel bij Oud-Valkenburg met hoog spitsboogportaal, twee pinakels, een vierpas in de voorgevel en een pannenzadeldak tussen verhoogde kopgevels.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: RIDGE_NAP,
      crossFootNapM: CROSS_FOOT_NAP,
    },
    sources: [
      "https://www.natuurmonumenten.nl/natuurgebieden/genhoes/monumenten/sint-jansboskapel",
      "https://www.valkenburg.nl/data/downloadables/4/3/7/landgoed-genhoes-analyse-rapport.pdf#page=57",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/oud-valkenburg/st-jansboskapel",
      "https://commons.wikimedia.org/wiki/Category:Sint-Jansboskapel",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0994100002017653",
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
