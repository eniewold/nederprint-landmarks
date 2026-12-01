// Minderbroederskerk, Roermond. De laatmiddeleeuwse hallenkerk
// heeft drie aparte zadeldaken, een natuurstenen westbouw en een
// driezijdig koor met dakruiter. Plaats, contour en dakvlakken
// komen uit BAG, 3D BAG (CC BY 4.0) en AHN. Foto's en een bewaarde
// zijgeveltekening tonen de in het hoogtebestand ontbrekende spits.

import { Manifold, CrossSection, ccw, circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "minderbroederskerk-roermond";
const ORIGIN = [196876, 355961];
const ROTATION = -4.42 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -0.5;
const GROUND = 24.88;
const z = nap => nap - GROUND;

// +X loopt vanaf de Minderbroederssingel naar het koor.
const WEST = -22.96;
const NORTH_WALL = 9.91;
const SOUTH_WALL = -12.22;
const OUTER_SOUTH_WALL = -13.95;
const NORTH_END = 11.42;
const SOUTH_END = 10.49;
const CHOIR_Y = -1.64;
const SPIRE_TIP_NAP = 56.80;

function belowRoof(plan, planes) {
  return planes.reduce((solid, [a, b, intercept]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(intercept) / n);
  }, prism(plan, BASE, z(65)));
}

const loft = (lower, z0, upper, z1) => hull([...ring3(lower, z0), ...ring3(upper, z1)]);
const naveRoof = [[0.0055, 1.2530, 46.8522], [0.0046, -1.2377, 42.7684]];
const northRoof = [[0.007, 1.203, 35.568], [0.003, -1.179, 50.514]];
const southRoof = [[0.004, 1.255, 54.424], [-0.002, -1.464, 30.092]];
const choir = [[11.19, -6.49], [19.43, -6.49], [20.16, -6.17], [22.30, -4.02], [22.67, -3.14],
  [22.66, -0.06], [22.29, 0.81], [20.13, 2.92], [19.25, 3.30], [11.19, 3.30]];
const westStone = [[WEST, -5.63], [-20.47, -5.70], [-19.91, -5.62], [-19.91, 3.07], [WEST - 0.02, 3.04]];
const northAisle = [[-20.07, 2.94], [NORTH_END, 2.94], [NORTH_END + 0.04, 9.12],
  [10.63, NORTH_WALL], [-20.11, NORTH_WALL], [-20.04, 8.76]];
const southAisle = [[-20.54, -5.70], [SOUTH_END, -5.86], [SOUTH_END + 0.02, SOUTH_WALL],
  [9.44, SOUTH_WALL], [-19.92, SOUTH_WALL]];
const southStrip = [[-19.92, SOUTH_WALL + 0.15], [SOUTH_END + 0.03, SOUTH_WALL + 0.15],
  [SOUTH_END + 0.03, OUTER_SOUTH_WALL + 0.20], [-19.83, OUTER_SOUTH_WALL]];
const parts = [
  belowRoof(rect(-20.32, -6.25, 11.48, 3.32), naveRoof),
  belowRoof(choir, [...naveRoof, [-0.858, -0.777, 58.615], [-1.131, -0.019, 64.674], [-0.923, 0.739, 62.347]]),
  belowRoof(northAisle, northRoof),
  belowRoof(southAisle, southRoof),
  belowRoof(southStrip, [[0.0008, 0.7416, 42.3466]]),
  belowRoof(westStone, [[0.198, 1.169, 51.684], [-0.756, -1.194, 26.775]]),
  belowRoof(rect(-21.61, 8.79, -19.74, 9.88), [[1.108, -0.252, 61.957], [0.003, -1.179, 50.514]]),
];

// Licht verhoogde dakrand boven de natuurstenen kop en de twee
// rechte zijkoren. De drie eindgevels houden hun eigen kapprofiel.
parts.push(
  belowRoof(rect(WEST, -5.63, WEST + 0.34, 3.04), [[0.198, 1.169, 51.86], [-0.756, -1.194, 26.93]]),
  belowRoof(rect(NORTH_END - 0.40, 3.34, NORTH_END, 9.12), northRoof.map(([a, b, c]) => [a, b, c + 0.24])),
  belowRoof(rect(SOUTH_END - 0.36, SOUTH_WALL, SOUTH_END, -7.74), southRoof.map(([a, b, c]) => [a, b, c + 0.23])),
);

// Gemetselde beren met geschuinde versnijdingen, op de noordzijde,
// langs de zuidgevel en tegen de hoeken van de koorsluiting.
function buttress(x, y, angle, reach, width, top, start = BASE) {
  const shape = [
    [-0.21, start], [reach, start], [reach, top - 4.67],
    [reach * 0.71, top - 4.13], [reach * 0.71, top - 0.94],
    [reach * 0.35, top - 0.39], [0.06, top], [-0.21, top],
  ];
  return Manifold.extrude(new CrossSection([ccw(shape)]), width)
    .transform([1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, width / 2, 0, 1])
    .rotate([0, 0, angle]).translate([x, y, 0]);
}
for (const [x, reach, top] of [
  [-19.55, 1.59, 12.52], [-14.04, 1.59, 12.53], [-9.16, 1.59, 12.54],
  [-4.18, 1.59, 12.55], [0.76, 1.59, 12.56], [5.66, 1.59, 12.57],
]) {
  parts.push(buttress(x, NORTH_WALL, 90, reach, 1.06, top));
}
parts.push(buttress(11.45, 9.10, 48, 2.01, 1.10, 12.70));

for (const x of [-19.33, -14.37, -9.49, -4.66, 0.24, 5.18, 9.72]) {
  parts.push(buttress(x, SOUTH_WALL, -90, 1.62, 0.96, 12.88));
}
for (const [x, y, direction, width, reach] of [
  [11.47, -6.55, -85, 0.98, 1.17], [15.92, -6.51, -90, 0.92, 1.30],
  [19.46, -6.48, -68, 0.96, 1.31], [22.34, -4.02, -28, 1.03, 1.60],
  [22.33, 0.78, 20, 1.02, 1.50], [19.26, 3.30, 65, 0.90, 1.33],
  [15.78, 3.29, 90, 0.94, 1.28], [11.56, 3.27, 90, 0.96, 0.91],
]) {
  parts.push(buttress(x, y, direction, reach, width, 13.10));
}

// Metselplint en de horizontale lijsten van de zuidelijke voorzet.
parts.push(
  prism(rect(-20.04, NORTH_WALL - 0.19, 10.62, NORTH_WALL + 0.08), BASE, 0.55),
  prism(rect(-19.81, OUTER_SOUTH_WALL - 0.065, SOUTH_END + 0.06, OUTER_SOUTH_WALL + 0.22), BASE, 0.62),
  prism(rect(WEST - 0.06, -5.63, WEST + 0.20, 3.04), BASE, 0.52),
);
const outerSouthAt = x => OUTER_SOUTH_WALL + 0.20 * (x + 19.83) / (SOUTH_END + 0.03 + 19.83);
const outerBand = (x0, x1, outward) => [
  [x0, outerSouthAt(x0) + outward], [x1, outerSouthAt(x1) + outward],
  [x1, outerSouthAt(x1) + 0.18], [x0, outerSouthAt(x0) + 0.18],
];
const skirt = outerBand(-19.67, SOUTH_END, 0.014);
const skirtRim = outerBand(-19.67, SOUTH_END, -0.10);
parts.push(loft(skirt, 5.19, skirtRim, 5.46));

// De buitenste gootlijn is in AHN zichtbaar tot lokaal −12,75 m.
// Een schuine onderkant verbindt de dakrand met de gemetselde wand.
parts.push(loft(
  rect(-19.30, -12.20, 10.37, -11.77), z(38.37),
  rect(-19.30, -12.75, 10.37, -11.77), z(39.24),
));

// Enkel de van straatniveau onderscheiden dakkapellen zijn
// ingevoegd, met een zadelkap op het gemeten leien dakvlak.
for (const [x, y, roofNap, outward] of [
  [-9.35, -11.15, 41.98, -1], [4.67, -11.10, 42.03, -1],
  [-14.9, 8.91, 41.80, 1],
]) {
  const inner = y - outward * 0.64;
  const outer = y + outward * 0.65;
  parts.push(belowRoof(rect(x - 0.51, Math.min(inner, outer), x + 0.51, Math.max(inner, outer)),
    [[1.18, 0, roofNap - 1.18 * x], [-1.18, 0, roofNap + 1.18 * x]]));
}

// De achtkantige dakruiter staat op de middelnok. Een breed
// afgeschuind voetstuk draagt de open galerij, als blind reliëf
// uitgevoerd. De leien naald eindigt in een printbaar achtkant.
const riderX = 6.62;
const riderCentre = [riderX, CHOIR_Y];
const oct = apothem => circle(riderCentre, apothem / Math.cos(Math.PI / 8), 8, Math.PI / 8);
const stem = oct(1.02);
const gallery = oct(1.14);
parts.push(
  prism(stem, z(42.15), z(46.43)),
  loft(stem, z(45.92), gallery, z(46.45)),
  prism(gallery, z(46.45), z(48.08)),
  loft(gallery, z(47.81), oct(1.64), z(48.51)),
  loft(oct(1.64), z(48.51), oct(0.94), z(49.27)),
  loft(oct(0.94), z(49.27), oct(0.50), z(52.79)),
  loft(oct(0.50), z(52.77), oct(0.45), z(SPIRE_TIP_NAP)),
);

function pointed(width, bottom, spring, tip) {
  const w = width / 2;
  const profile = [[-w, bottom], [w, bottom], [w, spring]];
  for (let i = 1; i <= 8; i++) profile.push([w * Math.cos(i * Math.PI / 16), spring + (tip - spring) * i / 8]);
  for (let i = 7; i >= 0; i--) profile.push([-w * Math.cos(i * Math.PI / 16), spring + (tip - spring) * i / 8]);
  return profile;
}

function roundArch(width, bottom, spring) {
  const w = width / 2;
  const profile = [[-w, bottom], [w, bottom]];
  for (let i = 0; i <= 12; i++) {
    const a = i * Math.PI / 12;
    profile.push([w * Math.cos(a), spring + w * Math.sin(a)]);
  }
  return profile;
}

function recess(profile, depth, floor, x, y, inward) {
  const overlap = 0.014;
  const incline = 2.10;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, -incline, 0, -overlap, 0, incline * overlap, 1])
    .trimByPlane([0, 0, 1], floor)
    .rotate([0, 0, inward]).translate([x, y, 0]);
}
const lancet = (x, y, inward, width, bottom, spring, top, depth) =>
  recess(pointed(width, bottom, spring, top), depth, bottom + 0.02, x, y, inward);
const cuts = [
  lancet(WEST - 0.02, -1.30, 0, 4.45, 4.79, 10.95, 14.40, 0.62),
  recess(roundArch(1.74, 0.07, 2.08), 0.41, 0.10, WEST - 0.04, -1.30, 0),
  lancet(-20.13, 6.34, 0, 3.15, 3.55, 9.85, 12.57, 0.43),
  lancet(-20.50, -9.02, 0, 2.98, 4.07, 9.40, 12.41, 0.44),
  lancet(NORTH_END + 0.033, 6.32, 180, 3.27, 4.18, 10.04, 12.75, 0.45),
  lancet(SOUTH_END + 0.024, -9.97, 180, 2.59, 6.27, 10.63, 12.66, 0.46),
  recess(roundArch(1.19, 0.47, 2.20), 0.20, 0.50, SOUTH_END + 0.026, -11.12, 180),
  recess(roundArch(1.19, 0.47, 2.20), 0.20, 0.50, SOUTH_END + 0.026, -9.65, 180),
];

for (const x of [-16.82, -11.60, -6.70, -1.70, 3.22, 8.23]) {
  cuts.push(lancet(x, NORTH_WALL, -90, 3.12, 3.92, 10.08, 12.97, 0.52));
}
for (const x of [-16.80, -11.90, -7.02, -2.22, 2.73, 7.48]) {
  cuts.push(lancet(x, SOUTH_WALL, 90, 3.05, 8.75, 12.04, 13.48, 0.50));
}
cuts.push(
  lancet(-15.53, OUTER_SOUTH_WALL + 0.04, 90, 1.33, 0.88, 3.86, 5.01, 0.39),
  lancet(8.35, OUTER_SOUTH_WALL + 0.16, 90, 2.47, 0.06, 3.34, 4.58, 0.57),
  lancet(5.74, OUTER_SOUTH_WALL + 0.14, 90, 1.02, 1.41, 3.46, 4.07, 0.26),
  lancet(4.09, OUTER_SOUTH_WALL + 0.13, 90, 1.61, 0.23, 3.14, 4.26, 0.16),
);

for (const x of [13.42, 17.73]) {
  cuts.push(
    lancet(x, -6.49, 90, 2.59, 3.33, 11.12, 13.22, 0.56),
    lancet(x, 3.30, -90, 2.52, 3.45, 11.17, 13.21, 0.55),
  );
}
for (const [x, y, angle, width] of [
  [21.22, -5.095, 135, 2.06], [22.666, -1.61, 180, 2.22], [21.211, 1.865, -135, 2.11],
]) {
  cuts.push(lancet(x, y, angle, width, 3.43, 10.91, 13.30, 0.54));
}
for (let side = 0; side < 8; side++) {
  const direction = side * 45;
  const a = direction * Math.PI / 180;
  const x = riderX + 1.14 * Math.cos(a);
  const y = CHOIR_Y + 1.14 * Math.sin(a);
  cuts.push(recess(roundArch(0.70, z(46.55), z(47.38)), 0.18, z(46.57), x, y, direction + 180));
}

const solid = union(parts).subtract(union(cuts)).simplify(0.001);
const components = solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  const diagnostics = components.map(component => [component.volume(), component.boundingBox()]);
  throw new Error("De kerk moet één gesloten volume vormen. " + JSON.stringify(diagnostics));
}
components.forEach(component => component.delete());

await writeLandmark({
  slug: SLUG,
  base: BASE,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Minderbroederskerk",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-24, 0], [0, -14.8], [0, 14], [26, 0], [14, 7]],
    replacesBuildings: ["NL.IMBAG.Pand.0957100000260675"],
    description: "Driebeukige gotische hallenkerk met natuurstenen westbouw, drie zadeldaken, zuidelijke muur, driezijdig koor en achtkantige dakruiter met leien naaldspits.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: 44.80,
      spireRoofTipNapM: SPIRE_TIP_NAP,
    },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/32579",
      "https://pg-roermond.nl/historie-minderbroederskerk/",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/roermond/minderbroederskerk-voormaligeprotestantse-kerk",
      "https://commons.wikimedia.org/wiki/File:NH_kerk_Roermond_1.jpg",
      "https://commons.wikimedia.org/wiki/File:Roermond_Minderbroederskerk_5666.jpg",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0957100000260675",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
    ],
  },
});
