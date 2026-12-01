// Hervormde kerk aan de Gruizenstraat in Sittard, rijksmonument 33668.
// De lokale X-as loopt van de gesloten achtergevel naar het voorplein.

import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "hervormde-kerk-sittard";
const ORIGIN = [188845, 334310];
const ROTATION = 62.289 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -0.5;
const GROUND = 44.07;
const CUPOLA_TOP = 67.0;
const z = nap => nap - GROUND;

// BAG-voetafdruk en uitgewerkte 3D BAG-dakvlakken (CC BY 4.0).
const CHURCH = [[6.0263,-5.0431],[6.0563,.4092],[6.7713,.3555],[6.9768,2.9169],[7.063,3.9979],
  [3.5332,4.4086],[-1.9494,4.2081],[-7.8458,3.7373],[-7.8375,3.6377],[-7.4715,-.9537],
  [-7.2378,-3.8909],[-6.3143,-4.8641],[-6.3197,-5.0432],[-5.7176,-5.0432],[-5.5132,-5.0431]];
const NAVE_ROOF = [[.0728,-1.0151,54.3459],[-.0296,1.0089,55.3433]];
const CROSS = [[6.0263,-5.0431],[6.054,.115],[5.663,-.206],[5.14,.212],[4.623,-.221],
  [4.963,-.782],[-.218,-5.041]];
const CROSS_ROOF = [[.8427,-.0523,50.1839]];
const TOWER = [[3.22,.66],[6.7713,.3555],[7.063,3.9979],[3.5332,4.4086]];
const CROWN_CENTER = [5.21, 2.42];

function belowRoof(plan, planes) {
  return planes.reduce((solid, [a, b, intercept]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(intercept) / n);
  }, prism(plan, BASE, z(70)));
}

function loft(first, z0, last, z1) {
  return hull([...ring3(first, z(z0)), ...ring3(last, z(z1))]);
}

function edge([x0, y0], [x1, y1], [insideX, insideY], fraction = 0.5) {
  const x = x0 + (x1 - x0) * fraction;
  const y = y0 + (y1 - y0) * fraction;
  let degrees = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI + 90;
  const a = degrees * Math.PI / 180;
  if (Math.cos(a) * (insideX - x) + Math.sin(a) * (insideY - y) < 0) degrees += 180;
  return [x, y, degrees];
}

function opening(width, floor, spring, tip, arch = "round") {
  const half = width / 2;
  const profile = [[-half, z(floor)], [half, z(floor)]];
  for (let i = 0; i <= 12; i++) {
    const t = i * Math.PI / 12;
    const rise = arch === "pointed" ? (1 - Math.abs(Math.cos(t))) ** 0.72 : Math.sin(t);
    profile.push([half * Math.cos(t), z(spring + (tip - spring) * rise)]);
  }
  return profile;
}

function recess(profile, depth, floor, x, y, inward) {
  const overlap = .035;
  const incline = 1.94;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0,1,0,0,0,0,1,0,1,0,-incline,0,-overlap,0,incline * overlap,1])
    .trimByPlane([0,0,1], z(floor))
    .rotate([0,0,inward]).translate([x,y,0]);
}

function window(loc, width, floor, spring, tip, depth, arch) {
  return recess(opening(width,floor,spring,tip,arch), depth, floor + .012, ...loc);
}

function square(loc, width, floor, top, depth) {
  const half = width / 2;
  return recess([[-half,z(floor)],[half,z(floor)],[half,z(top)],[-half,z(top)]], depth, floor + .013, ...loc);
}

function octagon(radius) {
  return circle(CROWN_CENTER, radius / Math.cos(Math.PI / 8), 8, Math.PI / 8);
}

function scaledRing(ring, factor) {
  return ring.map(([x, y]) => [CROWN_CENTER[0] + (x - CROWN_CENTER[0]) * factor,
    CROWN_CENTER[1] + (y - CROWN_CENTER[1]) * factor]);
}

function cornice(ring, top, spread, rise) {
  return loft(scaledRing(ring,.982),top-rise,scaledRing(ring,spread),top);
}

function roofProfile(rings) {
  return rings.slice(1).map(([topRing, top], index) => {
    const [footRing, foot] = rings[index];
    return loft(footRing, foot, topRing, top);
  });
}

const parts = [
  belowRoof(CHURCH, NAVE_ROOF),
  belowRoof(CROSS, CROSS_ROOF),
  prism(TOWER, BASE, z(60.10)),
  cornice(TOWER, 49.52, 1.046, .24),
  cornice(TOWER, 54.45, 1.058, .26),
  cornice(TOWER, 60.20, 1.086, .40),
  // De brede voet van de leien koepel gaat over in een smallere helm.
  ...roofProfile([
    [scaledRing(TOWER, 1.044), 60.13],
    [octagon(1.64), 60.68],
    [octagon(1.51), 61.29],
    [octagon(1.26), 61.95],
    [octagon(.89), 62.68],
    [octagon(.84), 62.82],
    [octagon(.96), 63.05],
    [octagon(.94), 63.21],
    [octagon(.76), 63.73],
    [octagon(.74), 64.96],
    [octagon(.88), 65.27],
    [octagon(.83), 65.41],
    [octagon(.64), 65.74],
    [octagon(.44), 66.13],
    [octagon(.32), 66.49],
    [octagon(.24), CUPOLA_TOP],
  ]),
];

const faceSouth = (x) => [x, -5.043, 90];
const faceNorth = (x) => {
  const [a, b] = x <= -1.9494 ? [[-7.8458,3.7373],[-1.9494,4.2081]] : [[-1.9494,4.2081],[3.5332,4.4086]];
  return edge(a,b,[0,0],(x-a[0])/(b[0]-a[0]));
};
const faceFront = (y) => edge([6.0263,-5.0431],[6.0563,.4092],[4,-1],(y+5.0431)/5.4523);
const cuts = [
  window(faceFront(-.80),1.44,44.73,46.31,46.58,.26),
  window(faceFront(-1.25),.90,47.12,49.06,49.65,.18),
  window(faceFront(-3.86),.84,47.12,49.06,49.65,.18),
  window(faceFront(-2.56),.82,50.43,50.76,51.18,.13),
];

for (const x of [-4.06,-1.23]) {
  cuts.push(window(faceSouth(x),.87,46.92,47.70,47.99,.16));
}
for (const x of [3.42, 4.35]) {
  cuts.push(window(faceSouth(x),.72,49.32,50.23,50.59,.18));
  cuts.push(window(faceSouth(x),.79,46.78,47.89,48.21,.22));
}
// De twee laagste ramen hebben elk een open buitenluik.
for (const x of [2.59, 5.19]) {
  cuts.push(window(faceSouth(x),.69,46.83,47.86,48.13,.09));
}
cuts.push(window(faceSouth(4.24),.83,51.57,52.60,52.88,.18));

for (const x of [-6.25, -4.18, -2.13, -.09, 1.97]) {
  cuts.push(window(faceNorth(x),.65,48.63,49.34,49.57,.14));
  cuts.push(square(faceNorth(x - .55),.40,48.63,49.42,.067));
}

for (let index = 0; index < TOWER.length; index++) {
  const first = TOWER[index];
  const second = TOWER[(index + 1) % TOWER.length];
  const face = (fraction) => edge(first,second,CROWN_CENTER,fraction);
  const bands = index === 1 ? [.305,.695] : [.5];
  for (const fraction of bands) {
    cuts.push(window(face(fraction),.79,54.94,55.83,56.15,index === 1 ? .11 : .20));
    cuts.push(window(face(fraction),.86,57.44,58.74,59.15,index === 1 ? .10 : .18));
  }
  if (index === 1 || index === 2) cuts.push(window(face(.5),.69,51.22,52.15,52.41,.14));
  if (index === 1) cuts.push(square(face(.5),.81,59.20,60.04,.18));
  if (index === 1 || index === 2) cuts.push(window(face(.52),.60,47.04,48.05,48.23,.14));
}

const LANTERN = octagon(.75);
for (let index = 0; index < LANTERN.length; index++) {
  const face = edge(LANTERN[index],LANTERN[(index+1)%LANTERN.length],CROWN_CENTER);
  cuts.push(window(face,.37,63.89,64.64,64.86,.099));
}

const solid = union(parts).subtract(union(cuts)).simplify(.001);
const components = solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  const diagnostics = components.map(component => [component.volume(), component.boundingBox()]);
  throw new Error("De kerk moet één gesloten volume vormen. " + JSON.stringify([solid.status(), solid.genus(), diagnostics]));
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
    name: "Hervormde Kerk (Gruizenkerkje)",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[8.9,4.5],[7.8,-3],[0,-6.2],[-4.7,5.25]],
    replacesBuildings: ["NL.IMBAG.Pand.1883100000009611"],
    description: "Hervormde zaalkerk in Sittard, met een asymmetrische dwarskap en een vierkante traptoren die overgaat in een leien koepel en achtkantige lantaarn.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: 54.94,
      northEastGableTopNapM: 55.53,
      towerCorniceNapM: 60.20,
      cupolaTopNapM: CUPOLA_TOP,
      ahnTowerPeakNapM: 68.465,
    },
    sources: [
      "https://www.monumenten.nl/monument/33668",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/sittard/protestantse-kerk-sittard-gruizenkerkje",
      "https://www.historiesittard.nl/sittardintro/Nederlands%20Hervormde%20Kerk.html",
      "https://www.joostpennings.nl/Monumenten/1036/",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1883100000009611",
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
  const printSolid = solid.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const { buffer } = toStl(printSolid, "NederPrint " + SLUG + " 1:" + otherScale + " mm Z-up");
  await writeFile(path.join(dir, file), buffer);
  const manifestPath = path.join(dir, SLUG + ".json");
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  manifest.printFiles = STANDALONE_SCALES.map(target => SLUG + "-1-" + target + ".stl");
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2));
}
