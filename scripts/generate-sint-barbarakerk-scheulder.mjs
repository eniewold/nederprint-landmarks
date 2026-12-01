// Sint-Barbarakerk, Scheulder. De mergelstenen zaalkerk uit 1850
// is in 1903-1904 uitgebreid met de neogotische toren. BAG, 3D BAG
// (CC BY 4.0), AHN, de opmetingstekening en foto's vormen de bron.

import { Manifold, CrossSection, ccw, circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "sint-barbarakerk-scheulder";
const ORIGIN = [187021, 315619];
const ROTATION = -108.53 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -0.5;
const GROUND = 157.12;
const z = nap => nap - GROUND;

// +X loopt vanaf de straat (NNO) naar het koor (ZZW). +Y wijst OZO.
const HALL_FRONT = -10.43;
const HALL_END = 2.81;
const CHOIR_END = 6.31;
const RIDGE_Y = -1.51;
const RIDGE_NAP = 169.86;
const SPIRE_TIP_NAP = 187.60;

function belowRoof(plan, planes) {
  return planes.reduce((solid, [a, b, intercept]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(intercept) / n);
  }, prism(plan, BASE, z(192)));
}

const loft = (lower, z0, upper, z1) => hull([...ring3(lower, z0), ...ring3(upper, z1)]);
const hallRoof = [[0.0038, -0.8635, 168.5553], [0.0047, 0.8516, 171.1612]];
const hall = [
  [HALL_FRONT, -6.19], [HALL_END, -6.21], [HALL_END, 3.06], [-1.40, 3.06],
  [-1.40, 3.70], [-6.25, 3.70], [-6.25, 3.07], [HALL_FRONT, 3.04],
];
const choirBay = rect(HALL_END - 0.12, -5.22, CHOIR_END, 2.04);
const sacristy = [[9.13, -3.64], [13.60, -3.64], [13.53, 1.73], [9.07, 1.68]];
const annex = [[9.04, 1.63], [13.54, 1.68], [13.47, 4.92], [9.83, 4.92], [9.83, 5.73], [9.04, 5.73]];
const parts = [
  belowRoof(hall, hallRoof),
  belowRoof(choirBay, hallRoof),
  belowRoof(sacristy, [[0.0180, 0.8096, 165.987], [0.0064, -0.8014, 163.6476]]),
  belowRoof(annex, [[-0.0030, 0.0200, 162.355]]),
];

// Blinde halfronde koorsluiting, met een doorlopende ronde goot.
const apseCentre = [6.2034, -1.5805];
const apseRadius = 3.6244;
function apsePlan(radius) {
  const arc = Array.from({ length: 41 }, (_, i) => {
    const a = (-90 + i * 4.5) * Math.PI / 180;
    return [apseCentre[0] + radius * Math.cos(a), apseCentre[1] + radius * Math.sin(a)];
  });
  return [[5.97, arc[0][1]], ...arc, [5.97, arc.at(-1)[1]]];
}
const apse = apsePlan(apseRadius);
const apseEave = z(166.77);
parts.push(
  prism(apse, BASE, apseEave),
  loft(apsePlan(apseRadius - 0.019), apseEave - 0.34, apsePlan(apseRadius + 0.148), apseEave + 0.01),
  hull([...ring3(apse, apseEave - 0.022), [6.04, RIDGE_Y, z(RIDGE_NAP)]]),
);

// De hoge gemetselde schoorsteen blijft verbonden met de lage
// sacristie-uitbouw.
const chimney = rect(9.03, 4.85, 9.95, 5.77);
parts.push(
  prism(chimney, BASE, z(164.98)),
  loft(chimney, z(164.78), rect(8.99, 4.81, 9.99, 5.81), z(165.12)),
);

// De beren hebben twee bouwkundige schachten met zadeldakvormige
// stenen afdekkingen. De bovenste schacht ligt terug aan de gevel.
function buttress(x, y, angle, reach, width, lowerNap, upperNap) {
  const slope = 0.94;
  const cap = (widthAtStage, depth, peak) => belowRoof(rect(-0.19, -widthAtStage / 2, depth, widthAtStage / 2), [
    [-0.10, slope, peak], [-0.10, -slope, peak],
  ]);
  return union([
    cap(width, reach, lowerNap),
    cap(width * 0.84, reach * 0.57, upperNap),
  ]).rotate([0, 0, angle]).translate([x, y, 0]);
}
for (const [x, y, a, reach, width] of [
  [-10.39, -6.02, -135, 1.05, 0.71], [-10.39, 2.94, 135, 1.05, 0.71],
  [-5.89, -6.20, -90, 0.79, 0.70], [-5.89, 3.68, 90, 0.22, 0.70],
  [-1.72, -6.21, -90, 0.79, 0.70], [-1.72, 3.69, 90, 0.22, 0.70],
  [2.78, -6.07, -45, 1.04, 0.72], [2.78, 2.97, 45, 1.04, 0.72],
  [6.25, -5.20, -90, 0.80, 0.69], [6.22, 2.04, 90, 0.80, 0.69],
]) {
  parts.push(buttress(x, y, a, reach, width, 161.21 + (x + 10) * 0.046, x > 4 ? 165.24 : 165.10));
}

const tower = { front: -14.73, rear: -10.37, west: -3.73, east: 0.58 };
const towerPlan = rect(tower.front, tower.west, tower.rear, tower.east);
const tx = (tower.front + tower.rear) / 2;
const ty = (tower.west + tower.east) / 2;
parts.push(prism(towerPlan, BASE, z(174.86)));
for (const [y, a] of [[tower.west + 0.08, -136], [tower.east - 0.14, 135]]) {
  parts.push(buttress(tower.front + 0.06, y, a, 1.21, 0.78, 162.94, 169.10));
}

// Vier geledingen met cordons. De licht uitspringende stenen
// lijsten sluiten omhoog schuin aan op de dragende vierkante muur.
for (const [level, reach, rise] of [[163.57, 0.095, 0.24], [168.76, 0.12, 0.29],
  [170.65, 0.105, 0.25], [174.96, 0.185, 0.43]]) {
  const rim = rect(tower.front - reach, tower.west - reach, tower.rear + reach, tower.east + reach);
  parts.push(loft(towerPlan, z(level - rise), rim, z(level)));
}

// Aangesloten polygonale traptoren aan de oostzijde, met laag
// leien tentdak en een cordon onder de smalle lichtspleten.
const stairTower = [[-13.65, 0.48], [-11.54, 0.48], [-11.54, 1.36], [-12.15, 2.00],
  [-13.03, 2.01], [-13.64, 1.38]];
const stairCap = [[-13.76, 0.48], [-11.43, 0.48], [-11.43, 1.41], [-12.11, 2.10],
  [-13.08, 2.11], [-13.76, 1.42]];
parts.push(
  prism(stairTower, BASE, z(170.44)),
  loft(stairTower, z(168.02), stairCap, z(168.28)),
  loft(stairTower, z(170.17), stairCap, z(170.47)),
  loft(stairCap, z(170.47), rect(-13.04, 0.87, -12.09, 1.82), z(171.32)),
);

// De leien spits heeft een brede voet die naar het octagon knikt.
// Na het gemeten spitsvlak versmalt het einde geleidelijk tot 0,9 mm.
const oct = apothem => circle([-12.54, -1.60], apothem / Math.cos(Math.PI / 8), 8, Math.PI / 8);
const spireSlope = 6.86;
const spireRadiusAt = nap => (SPIRE_TIP_NAP - nap) / spireSlope;
const spireProfile = [
  [176.38, 1.69],
  [177.54, spireRadiusAt(177.54)],
  [182.35, spireRadiusAt(182.35)],
  [183.38, 0.632], [184.52, 0.538], [185.57, 0.488],
  [186.63, 0.462], [SPIRE_TIP_NAP, 0.450],
];
parts.push(loft(towerPlan, z(174.91), oct(spireProfile[0][1]), z(spireProfile[0][0])));
for (let i = 1; i < spireProfile.length; i++) {
  const [lowerNap, lowerApothem] = spireProfile[i - 1];
  const [upperNap, upperApothem] = spireProfile[i];
  parts.push(loft(oct(lowerApothem), z(lowerNap), oct(upperApothem), z(upperNap)));
}

// Het hoge bordes staat boven de stenen keermuur. De trapvluchten
// lopen aan weerszijden van het portaal omlaag in brede afdrukbare treden.
const landing = rect(-17.00, -3.94, tower.front + 0.24, 0.84);
parts.push(prism(landing, BASE, z(158.53)));
for (const [edge, direction] of [[-3.94, -1], [0.84, 1]]) {
  for (let step = 0; step < 4; step++) {
    const a = edge + direction * (step * 0.44 - 0.028);
    const b = edge + direction * ((step + 1) * 0.44);
    const tread = rect(-16.98, Math.min(a, b), -14.68, Math.max(a, b));
    parts.push(prism(tread, BASE, z(158.23 - 0.34 * step)));
  }
}

function pointed(width, bottom, spring, tip) {
  const w = width / 2;
  const profile = [[-w, bottom], [w, bottom], [w, spring]];
  for (let i = 1; i <= 8; i++) profile.push([w * Math.cos(i * Math.PI / 16), spring + (tip - spring) * i / 8]);
  for (let i = 7; i >= 0; i--) profile.push([-w * Math.cos(i * Math.PI / 16), spring + (tip - spring) * i / 8]);
  return profile;
}

function recess(profile, depth, floor, x, y, inward) {
  const overlap = 0.012;
  const incline = 2.12;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, -incline, 0, -overlap, 0, incline * overlap, 1])
    .trimByPlane([0, 0, 1], floor)
    .rotate([0, 0, inward]).translate([x, y, 0]);
}
const lancet = (x, y, inward, width, bottom, spring, tip, depth) =>
  recess(pointed(width, z(bottom), z(spring), z(tip)), depth, z(bottom + 0.017), x, y, inward);
const oculus = (x, y, inward, height, radius, depth) =>
  recess(circle([0, z(height)], radius, 24), depth, z(height - radius + 0.015), x, y, inward);
const cuts = [
  lancet(tower.front - 0.113, ty, 0, 2.22, 158.63, 162.37, 164.55, 0.303),
  recess(rect(-0.86, z(158.63), 0.86, z(162.25)), 0.37, z(158.65), tower.front, ty, 0),
  lancet(tower.front, ty, 0, 1.98, 164.58, 167.05, 168.49, 0.25),
  oculus(tower.front + 0.24, ty, 0, 167.43, 0.53, 0.24),
];
for (const offset of [-0.59, 0, 0.59]) {
  cuts.push(lancet(tower.front + 0.24, ty + offset, 0, 0.43, 164.63, 166.52, 166.91, 0.19));
}
for (const offset of [-0.43, 0.43]) {
  cuts.push(lancet(tower.front, ty + offset, 0, 0.54, 168.93, 169.76, 170.31, 0.24));
}

for (const [x, y, inward] of [[tower.front, ty, 0], [tower.rear, ty, 180],
  [tx, tower.west, 90], [tx, tower.east, -90]]) {
  const a = inward * Math.PI / 180;
  for (const offset of [-0.90, 0.90]) {
    const wx = x - offset * Math.sin(a);
    const wy = y + offset * Math.cos(a);
    cuts.push(lancet(wx, wy, inward, 1.00, 170.83, 172.64, 173.43, 0.38));
  }
  cuts.push(oculus(x, y, inward, 174.02, 0.56, 0.24));
}
// Spleten blijven ondiepe uitsparingen in het metselwerk.
for (const [x, y, angle] of [[-12.61, 2.008, -90], [-11.86, 1.68, -137], [-13.33, 1.69, -44]]) {
  cuts.push(recess(rect(-0.17, z(168.53), 0.17, z(169.91)), 0.135, z(168.55), x, y, angle));
}

for (const [x, wall, inward, width, sill, spring, tip] of [
  [-8.05, -6.20, 90, 1.60, 159.77, 163.02, 164.75],
  [-3.80, -6.20, 90, 1.62, 159.98, 163.17, 164.89],
  [0.38, -6.21, 90, 1.62, 160.15, 163.28, 165.00],
  [-8.05, 3.06, -90, 1.61, 159.80, 163.02, 164.75],
  [-3.82, 3.70, -90, 1.58, 160.00, 163.17, 164.79],
  [0.38, 3.06, -90, 1.63, 160.13, 163.26, 164.96],
  [4.49, -5.22, 90, 1.74, 160.38, 163.77, 165.27],
  [4.49, 2.04, -90, 1.74, 160.38, 163.77, 165.29],
]) {
  cuts.push(lancet(x, wall, inward, width, sill, spring, tip, 0.44));
}
const lunette = [[-0.58, z(163.22)], [0.58, z(163.22)]];
for (let i = 0; i <= 12; i++) {
  const a = i * Math.PI / 12;
  lunette.push([0.58 * Math.cos(a), z(163.25 + 0.58 * Math.sin(a))]);
}
cuts.push(
  recess(lunette, 0.22, z(163.23), 13.58, -1.56, 180),
  recess(rect(-0.57, z(160.13), 0.57, z(161.58)), 0.19, z(160.15), 13.58, -1.56, 180),
);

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
    name: "Sint-Barbarakerk",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-17.90, -1.40], [-10, -7], [0, -7], [0, 5], [15, 0]],
    replacesBuildings: ["NL.IMBAG.Pand.0936100000002243"],
    description: "Mergelstenen zaalkerk met blinde halfronde koorsluiting, sacristie, steunberen en een neogotische noordtoren met polygonaal traptorentje en dubbel trapbordes.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: RIDGE_NAP,
      spireRoofTipNapM: SPIRE_TIP_NAP,
      ahnTowerPeakNapM: 187.01,
    },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/18232",
      "https://www.dbnl.org/tekst/schu211marg01_01/schu211marg01_01_0010.php",
      "https://commons.wikimedia.org/wiki/File:Scheulder-Kerk_(2).JPG",
      "https://commons.wikimedia.org/wiki/File:Scheulder-Kerk_(8).jpg",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0936100000002243",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
    ],
  },
});
