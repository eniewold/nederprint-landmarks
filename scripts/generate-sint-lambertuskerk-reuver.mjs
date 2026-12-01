// Sint-Lambertuskerk, Reuver. De huidige kruisbasiliek bestaat uit
// het gebouw van 1878-1880 en de uitbreidingen van 1907 en 1923.
// BAG, 3D BAG (CC BY 4.0) en AHN bepalen plaatsing en dakvlakken.
// De trapgevels, torenspits en nissen zijn naar foto's gemodelleerd.

import { Manifold, CrossSection, box, ccw, circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "sint-lambertuskerk-reuver";
const BASE = -0.5;
const GROUND = 25.20;
const ORIGIN = [203188, 366386];
const ANGLE = 47.47 * Math.PI / 180;
const AXIS = [Math.cos(ANGLE), Math.sin(ANGLE)];
const z = nap => nap - GROUND;

// Lokale +X loopt van het marktfront naar de rechte koorsluitingen.
// De dwarse zadeldaken sluiten aan op de lagere zijbeuken.
const FRONT = -17.32;
const REAR = 16.86;
const SOUTH_WALL = -14.46;
const NORTH_WALL = 14.28;
const NAVE_Y = -0.50;
const AISLE_SOUTH_Y = -9.80;
const AISLE_NORTH_Y = 8.96;
const TOWER = { front: -17.30, rear: -12.27, south: -18.96, north: -13.49, centre: [-14.785, -16.225] };
const parts = [];
const cuts = [];

function belowRoof(plan, planes) {
  return planes.reduce((solid, [a, b, intercept]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(intercept) / n);
  }, prism(plan, BASE, z(85)));
}

const alongX = (plan, y, apex, low, high = low) =>
  belowRoof(plan, [[0, low, apex - low * y], [0, -high, apex + high * y]]);
const alongY = (plan, x, apex, low, high = low) =>
  belowRoof(plan, [[low, 0, apex - low * x], [-high, 0, apex + high * x]]);
const loft = (lower, z0, upper, z1) => hull([...ring3(lower, z0), ...ring3(upper, z1)]);

parts.push(
  alongX(rect(FRONT, -6.12, REAR, 5.10), NAVE_Y, 49.50, 1.207, 1.214),
  alongX(rect(-17.29, 5.04, REAR, NORTH_WALL), AISLE_NORTH_Y, 41.74, 1.219, 1.234),
  alongX(rect(-17.31, SOUTH_WALL, REAR, -6.07), AISLE_SOUTH_Y, 42.09, 1.264, 1.265),
);

const northGable = [[0.27, 8.98], [9.18, 8.98], [9.30, 18.62], [7.46, 18.62], [7.37, 18.87],
  [1.50, 18.87], [1.50, 17.82], [0.24, 17.82], [0.24, 14.28]];
const southGable = [[0.24, -18.66], [9.18, -18.66], [9.18, -14.83], [9.11, -11.10],
  [9.15, -10.52], [0.26, -10.52]];
parts.push(
  alongY(northGable, 4.59, 41.81, 1.355, 1.356),
  alongY(southGable, 4.52, 42.13, 1.442, 1.409),
  belowRoof([[8.16, 17.76], [9.16, 13.47], [17.51, 13.47], [17.49, 18.66], [8.16, 18.61]], [[0.002, -0.433, 37.911]]),
  belowRoof([[9.13, -18.64], [12.73, -18.52], [13.47, -18.52], [13.47, -18.02], [12.71, -18.02],
    [12.71, -14.47], [9.13, -14.45]], [[0.014, 0.462, 38.738]]),
  box(1.56, 17.22, BASE, 7.46, 20.25, z(28.14)),
  alongX([[-17.18, -13.38], [-17.52, -13.38], [-18.14, -14.01], [-18.14, -14.93],
    [-17.50, -15.56], [-16.96, -15.56], [-16.96, -13.38]], -14.46, 32.57, 0.92),
);

// Het profiel ligt dwars op de gevel. De losse tredevlakken volgen de
// oplopende daklijn en krijgen samen een doorlopende gemetselde wand.
function profileAlongX(profile, x0, x1) {
  return Manifold.extrude(new CrossSection([ccw(profile)]), x1 - x0)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, x0, 0, 0, 1]);
}

function steppedGable(face, thickness, centre, halfWidth, eave, peak, stepCount, angle = 0) {
  const edge = z(eave);
  const height = z(peak) - edge;
  const step = halfWidth / (stepCount + 0.5);
  const rise = height / stepCount;
  const profile = [[-halfWidth, edge - 1.05], [halfWidth, edge - 1.05], [halfWidth, edge]];
  for (let i = 1; i <= stepCount; i++) {
    const width = Math.max(step / 2, halfWidth - i * step);
    profile.push([width, edge + (i - 1) * rise], [width, edge + i * rise]);
  }
  for (let i = stepCount; i >= 1; i--) {
    const width = Math.max(step / 2, halfWidth - i * step);
    profile.push([-width, edge + i * rise], [-width, edge + (i - 1) * rise]);
  }
  profile.push([-halfWidth, edge]);
  return profileAlongX(profile, -thickness / 2, thickness / 2)
    .rotate([0, 0, angle]).translate([face[0], face[1], 0])
    .translate(angle === 0 ? [0, centre, 0] : [centre, 0, 0]);
}

const wallGables = [
  { front: FRONT, rear: REAR, centre: NAVE_Y, half: 5.55, frontEave: 43.56, rearEave: 43.43, peak: 51.05, steps: 7 },
  { front: -17.29, rear: REAR, centre: AISLE_NORTH_Y, half: 3.79, frontEave: 37.45, rearEave: 37.45, peak: 42.72, steps: 4 },
  { front: -17.31, rear: REAR, centre: AISLE_SOUTH_Y, half: 3.70, frontEave: 37.70, rearEave: 37.65, peak: 43.02, steps: 4 },
];
for (const g of wallGables) {
  parts.push(
    steppedGable([g.front + 0.31, 0], 0.62, g.centre, g.half, g.frontEave, g.peak, g.steps),
    steppedGable([g.rear - 0.29, 0], 0.58, g.centre, g.half, g.rearEave, g.peak - 0.16, g.steps),
  );
}
parts.push(
  steppedGable([0, -18.32], 0.68, 4.52, 4.27, 36.20, 43.16, 5, 90),
  steppedGable([0, 18.53], 0.60, 4.59, 4.20, 36.05, 42.88, 5, 90),
  // Het uitstekende deel van de noordwestelijke kopgevel staat op
  // afgeschuind metselwerk boven de gemeten inspringingen in de voet.
  loft(rect(0.39, 17.72, 8.79, 17.79), z(33.07), rect(0.39, 17.72, 8.79, 18.86), z(35.03)),
);

// Haakse beren eindigen in een gemetselde afschuining. Alle breedtes
// waar een beer vrij uitsteekt zijn minstens 0,9 m op schaal 1:1000.
function buttress(x, y, angle, reach, width, topNap, springNap) {
  const points = [
    [-0.20, BASE], [reach, BASE], [reach, z(springNap)], [0.23, z(topNap) - 0.38],
    [0.03, z(topNap)], [-0.20, z(topNap)],
  ];
  return Manifold.extrude(new CrossSection([ccw(points)]), width)
    .transform([1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, width / 2, 0, 1])
    .rotate([0, 0, angle]).translate([x, y, 0]);
}

for (const [x, outward] of [[-16.89, 0.53], [-12.18, 0.32], [-8.03, 0.54], [-3.84, 0.33]]) {
  parts.push(buttress(x, NORTH_WALL, 90, outward, 0.90, 34.93, 33.48));
}
for (const x of [-8.19, -3.94]) parts.push(buttress(x, SOUTH_WALL, -90, 1.10, 0.90, 36.09, 34.07));
for (const [y, reach, top] of [[-4.92, 1.40, 43.8], [4.32, 1.40, 43.4], [13.42, 0.78, 35.9]]) {
  parts.push(buttress(FRONT, y, 180, reach, 0.94, top, top - 1.70));
}
for (const [y, top] of [[-14.14, 36.35], [-5.10, 43.83], [4.32, 43.56], [13.37, 36.36]]) {
  parts.push(buttress(REAR, y, 0, 0.85, 0.90, top, top - 1.60));
}
for (const [x, y, direction, top] of [[0.56, -18.65, -90, 36.16], [8.44, -18.65, -90, 36.26],
  [0.31, 17.49, 180, 34.80], [0.56, 17.76, 90, 35.90], [8.49, 17.75, 90, 36.26]]) {
  parts.push(buttress(x, y, direction, 0.84, 0.90, top, top - 1.73));
}

function pointed(width, bottom, spring, tip) {
  const w = width / 2;
  const profile = [[-w, bottom], [w, bottom], [w, spring]];
  for (let i = 1; i <= 8; i++) profile.push([w * Math.cos(i * Math.PI / 16), spring + (tip - spring) * i / 8]);
  for (let i = 7; i >= 0; i--) profile.push([-w * Math.cos(i * Math.PI / 16), spring + (tip - spring) * i / 8]);
  return profile;
}

function niche(profile, depth, floor, x, y, inward) {
  const overlap = 0.012;
  const incline = 2.10;
  return Manifold.extrude(new CrossSection([ccw(profile)]), depth + overlap)
    .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, -incline, 0, -overlap, 0, incline * overlap, 1])
    .trimByPlane([0, 0, 1], floor)
    .rotate([0, 0, inward]).translate([x, y, 0]);
}

function lancet(x, y, angle, width, floor, spring, tip, depth) {
  cuts.push(niche(pointed(width, floor, spring, tip), depth, floor + 0.015, x, y, angle));
}

function rose(x, y, inward, height, radius, depth) {
  cuts.push(niche(circle([0, height], radius, 24), depth, height - radius + 0.024, x, y, inward));
}

// Marktgevel: drie echte portalen, groot roosvenster met blinde
// lancetten eronder, spitsvensters en uitgewerkte nissen in de toppen.
lancet(FRONT, NAVE_Y, 0, 4.33, 0.05, 3.39, 5.23, 0.46);
lancet(FRONT, NAVE_Y, 0, 7.26, 6.84, 15.30, 18.60, 0.23);
// De roos ligt in het vlak achter de eerste brede spitsboog.
rose(FRONT + 0.222, NAVE_Y, 0, 13.97, 2.64, 0.56);
for (const offset of [-1.76, -0.60, 0.60, 1.76]) {
  lancet(FRONT, NAVE_Y + offset, 0, 0.87, 7.88, 10.96, 11.6, 0.39);
}
for (const g of wallGables.slice(1)) {
  lancet(g.front, g.centre, 0, 3.28, 0.08, 3.05, 4.43, 0.55);
  lancet(g.front, g.centre, 0, 3.86, 5.42, 8.99, 10.92, 0.42);
  lancet(g.rear, g.centre, 180, 4.18, 3.76, 8.99, 12.35, 0.45);
}
lancet(REAR, NAVE_Y, 180, 6.68, 5.67, 13.55, 17.93, 0.54);

for (const g of wallGables) {
  const tall = g.half > 5;
  const offsets = tall ? [-3.94, -2.63, -1.32, 0, 1.32, 2.63, 3.94] : [-2.64, -1.32, 0, 1.32, 2.64];
  for (const offset of offsets) {
    for (const [face, angle] of [[g.front, 0], [g.rear, 180]]) {
      const bottom = z(tall ? 44.28 : 37.82);
      const top = z(g.peak) - Math.abs(offset) * (tall ? 1.22 : 1.16) - 1.11;
      lancet(face, g.centre + offset, angle, tall ? 0.96 : 0.88, bottom, Math.max(bottom + 0.21, top - 0.64), top, 0.27);
    }
  }
}

for (const [wall, angle] of [[-18.66, 90], [18.83, -90]]) {
  const xc = wall < 0 ? 4.52 : 4.59;
  lancet(xc, wall, angle, 4.55, wall < 0 ? 3.34 : 3.55, 9.18, 11.96, 0.21);
  for (const [offset, top] of [[-1.42, 10.37], [0, 11.64], [1.42, 10.37]]) {
    lancet(xc + offset, wall, angle, 1.13, 3.59, top - 1.33, top, 0.47);
  }
  for (const offset of [-2.60, -1.30, 0, 1.30, 2.60]) {
    const top = 16.72 - 1.25 * Math.abs(offset);
    lancet(xc + offset, wall, angle, 0.92, 11.78, top - 0.60, top, 0.21);
  }
  // Dwarsvensters op de vlakke flanken naast de lage aanbouwen.
  for (const x of [0.24, 9.18]) {
    const flank = wall < 0 ? -16.67 : 16.05;
    if (wall < 0 || x < 4) lancet(x, flank, x < 4 ? 0 : 180, 1.46, 4.91, 7.60, 8.82, 0.34);
  }
}
for (const x of [-14.31, -10.18, -5.95, -1.82]) {
  lancet(x, NORTH_WALL, -90, 1.64, 2.74, 7.91, 9.38, 0.41);
}
for (const x of [-10.30, -6.13, -2.00]) {
  lancet(x, SOUTH_WALL, 90, 1.56, 2.86, 8.14, 9.64, 0.37);
}
for (const y of [-6.12, 5.10]) {
  for (const x of [-13.05, -8.67, -4.28, 0.12, 4.53, 8.94, 13.35]) {
    lancet(x, y, y < 0 ? 90 : -90, 1.42, 15.18, 16.13, 17.02, 0.23);
  }
}
for (const x of [10.55, 12.13]) lancet(x, -18.58, 90, 0.92, 1.24, 3.00, 3.52, 0.28);
for (const x of [10.82, 13.05]) rose(x, SOUTH_WALL, 90, 8.41, 0.89, 0.38);
for (const x of [10.18, 12.68, 15.02, 16.60]) lancet(x, 18.65, -90, 0.92, 1.06, 3.00, 3.55, 0.24);

// De kleine dakkapellen zijn als eigen zadeldaken met maatvaste
// silhouetten in de hellende dakvlakken opgenomen.
for (const [x, y, apex] of [
  [-3.50, 3.47, 46.49], [3.33, 3.40, 46.42], [10.40, 3.09, 46.47], [-1.61, -4.40, 45.61],
  [-5.46, 12.73, 37.96], [10.14, 12.56, 38.14], [-5.88, -12.87, 39.22], [10.74, -13.27, 38.65],
]) {
  const centre = y + (y < 0 ? 0.30 : -0.30);
  parts.push(alongY(rect(x - 0.53, centre - 0.79, x + 0.53, centre + 0.79), x, apex, 1.22));
}
for (const [x, y, apex] of [[1.36, 15.16, 38.58], [1.07, -16.32, 39.55]]) {
  parts.push(alongX(rect(x - 0.53, y - 0.59, x + 1.17, y + 0.59), y, apex, 1.33));
}

// Vier geledingen van de zijdelings geplaatste toren. De lichte
// uitkraging van de kroonlijst bouwt diagonaal op vanuit de muur.
const t = TOWER;
const corePlan = rect(t.front, t.south, t.rear, t.north);
parts.push(prism(corePlan, BASE, z(55.39)));
for (const [x, y, angle] of [
  [-17.11, -18.23, 180], [-12.43, -18.22, 0],
  [-17.12, -14.18, 180], [-12.43, -14.18, 0],
  [-17.02, -18.80, -90], [-12.52, -18.81, -90],
  [-16.99, -13.65, 90], [-12.53, -13.65, 90],
]) {
  parts.push(buttress(x, y, angle, 0.65, 0.97, 54.41, 52.15));
}
for (const [height, reach] of [[31.54, 0.13], [37.94, 0.16], [44.69, 0.18], [55.49, 0.36]]) {
  const rim = rect(t.front - reach, t.south - reach, t.rear + reach, t.north + reach);
  parts.push(loft(corePlan, z(height - 0.83), rim, z(height)));
}
const [tx, ty] = t.centre;
function octagon(apothem) {
  return circle(t.centre, apothem / Math.cos(Math.PI / 8), 8, Math.PI / 8);
}
const foot = octagon(2.49);
const needleBaseNap = 58.95;
const needleTopNap = 71.20;
const needleBaseApothem = 1.77;
const neckline = octagon(needleBaseApothem);

// De oorspronkelijke flanken lopen door tot het achtkant 1 m breed
// is. Vanaf daar versmalt het uiteinde tot 0,9 mm op schaal 1:1000.
const transitionApothem = 0.50;
const tipApothem = 0.45;
const needleTransitionNap = needleTopNap - (needleTopNap - needleBaseNap) * transitionApothem / needleBaseApothem;
const overlap = 0.04;
const upperSlope = (transitionApothem - tipApothem) / (needleTopNap - needleTransitionNap);
parts.push(
  loft(corePlan, z(55.28), foot, z(56.24)),
  loft(foot, z(56.19), neckline, z(59.02)),
  loft(neckline, z(needleBaseNap), octagon(transitionApothem), z(needleTransitionNap)),
  loft(octagon(transitionApothem + overlap * upperSlope), z(needleTransitionNap - overlap), octagon(tipApothem), z(needleTopNap)),
);
// In elk hoofdvlak van de onderste spits zit een klein dakhuis met
// wijzerplaat. Het bouwdeel rust via de voet in het hoofddak.
for (const dir of [0, 90, 180, 270]) {
  const radians = dir * Math.PI / 180;
  const [cosine, sine] = [Math.cos(radians), Math.sin(radians)];
  const face = 2.21;
  parts.push(alongX(rect(1.28, -0.66, face, 0.66), 0, 59.55, 1.13)
    .rotate([0, 0, dir]).translate([tx, ty, 0]));
  rose(tx + face * cosine, ty + face * sine, dir + 180, z(57.92), 0.62, 0.22);
}

const towerFaces = [[t.front, ty, 0], [t.rear, ty, 180], [tx, t.south, 90], [tx, t.north, -90]];
for (const [x, y, dir] of towerFaces) {
  const along = [Math.sin(dir * Math.PI / 180), Math.cos(dir * Math.PI / 180)];
  for (const r of [-1.03, 1.03]) {
    const [wx, wy] = [x + r * along[0], y + r * along[1]];
    lancet(wx, wy, dir, 1.27, z(45.65), z(51.24), z(52.46), 0.50);
    lancet(wx, wy, dir, 1.04, z(38.56), z(42.32), z(43.83), 0.30);
    if (dir !== -90) lancet(wx, wy, dir, 1.01, z(32.24), z(35.56), z(37.09), 0.27);
  }
  rose(x, y, dir, z(53.26), 0.93, 0.27);
}
lancet(tx, t.south, 90, 1.82, 0.09, 3.46, 4.84, 0.48);
lancet(t.front, ty, 0, 1.34, 0.11, 3.43, 4.79, 0.38);

const solid = union(parts).subtract(union(cuts)).simplify(0.001);
const components = solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  const diagnostics = components.map(component => [component.volume(), component.boundingBox()]);
  throw new Error("De kerk moet één gesloten volume zijn. " + JSON.stringify(diagnostics));
}
components.forEach(component => component.delete());

await writeLandmark({
  slug: SLUG,
  base: BASE,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Sint-Lambertuskerk",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-20, 0], [-19.8, -10], [18.7, 0.5], [18.7, 8], [-4, 15.2], [5, -20.3]],
    replacesBuildings: ["NL.IMBAG.Pand.0889100000259143"],
    description: "Driebeukige bakstenen kruisbasiliek met drie parallelle zadeldaken, rechte koorsluitingen, trapgevels, een roosvenster en een zijdelingse toren met ingesnoerde naaldspits.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: 49.50,
      towerCorniceNapM: 55.49,
      spireRoofTipNapM: needleTopNap,
      ahnTowerPeakNapM: 72.93,
    },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/8884",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/reuver/lambertus",
      "https://commons.wikimedia.org/wiki/Category:Sint-Lambertuskerk_(Reuver)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0889100000259143",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
    ],
  },
});
