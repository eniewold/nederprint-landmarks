// Ronde Lutherse Kerk, Singel 11. De lokale assen volgen RD
// en de oorsprong ligt onder het hart van de lantaarn.
import { dome, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "ronde-lutherse-kerk-amsterdam";
const ORIGIN = [121399.28, 487900.00];
const BASE = -0.5;
const GROUND_NAP = 1.05;
const EAVE = 23.88;
const DOME_TOP = 35.78;
const FINIAL_TOP = 48.32;
const DRUM_RADIUS = 13.14;
const BAG_ID = "NL.IMBAG.Pand.0363100012179368";
const GROUND_POINTS = [[-15, 7], [-13, 11], [-16, 2], [-16, -3]];
const CENTER = [0, 0];
const REAR_CENTER = [0.064, 0.515];
const SEGMENTS = 120;

function polar(radius, degrees, [x, y] = CENTER) {
  const angle = degrees * Math.PI / 180;
  return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
}

const rearArc = Array.from({ length: 60 }, (_, i) => polar(23.683, -115.9 + i * 114.3 / 59, REAR_CENTER));
const WING = [
  [0, 0], [-7.65, -10.55], [-12.16, -19.29], [-10.32, -20.21], ...rearArc,
  [23.31, 0.14], [24.20, 7.76], [25.31, 7.62], [25.74, 10.99], [24.62, 11.13],
  [26.12, 23.08], [25.85, 23.12], [13.62, 18.46], [12.09, 17.28], [7.55, 12.42], [6.89, 11.37],
];
const wingOutline = prism(WING, BASE, 22.75);
const rearHips = prism([[-16, -25], [28, -25], [26.75, 4.63], [23.10, 8.53], [17.71, 15.26],
  [14.62, 18.26], [13.58, 18.57], [6.82, 12.01], [0, 0], [-9.0, -11.59]], BASE, 22.60);
const wingRoof = dome(REAR_CENTER, [
  [0.15, BASE], [23.93, BASE], [23.93, 17.55], [22.62, 17.72], [20.4, 18.33],
  [18.40, 19.46], [17.47, 19.90], [16.28, 19.35], [14.10, 18.27], [11.80, 17.32], [0.15, 17.31],
], SEGMENTS);
const mass = [
  wingRoof.intersect(wingOutline).intersect(rearHips),
  // De lage doorgang en de twee hellingen van het Kattengat-dak.
  prism([[12.07, 15.14], [21.21, 7.13], [27.29, 6.05], [28.13, 24.23], [12.69, 22.30]], BASE, 5.94)
    .intersect(wingOutline),
  hull([
    ...ring3([[13.96, 17.36], [19.63, 13.94], [26.42, 15.56], [26.97, 23.88], [23.02, 23.95], [13.19, 20.25]], BASE),
    ...ring3([[13.96, 17.36], [19.63, 13.94], [26.42, 15.56], [26.97, 23.88], [23.02, 23.95], [13.19, 20.25]], 6.02),
    [15.92, 18.15, 10.67], [20.29, 18.66, 11.46], [23.12, 19.63, 11.39],
  ]).intersect(wingOutline),
  dome(CENTER, [
    [DRUM_RADIUS, BASE], [DRUM_RADIUS, 0.02], [13.24, 0.34], [13.24, 0.79],
    [DRUM_RADIUS, 1.02],
    ...[1.87, 2.96, 4.05, 5.14].flatMap((z) => [
      [DRUM_RADIUS, z], [13.28, z + 0.21], [13.28, z + 0.30], [DRUM_RADIUS, z + 0.34],
    ]),
    [DRUM_RADIUS, 6.40], [13.34, 6.67], [13.34, 7.05],
    [DRUM_RADIUS, 7.14], [DRUM_RADIUS, 17.08], [13.38, 17.43], [13.42, 17.88],
    [13.77, 18.39], [13.77, 18.75], [13.06, 18.87], [13.06, 23.13],
    [13.23, 23.39], [13.42, 23.70], [13.42, EAVE], [12.70, 24.04],
  ], SEGMENTS),
];

// Het omwentelingsprofiel volgt de AHN-dakdoorsnede en sluit aan op de lantaarn.
const COPPER_PROFILE = [
  [13.05, 23.67], [12.61, 24.02], [12.17, 24.13], [11.75, 24.52], [11.31, 26.22],
  [10.76, 27.54], [10.24, 28.50], [9.72, 29.39], [9.20, 30.12], [8.68, 30.79],
  [8.17, 31.37], [7.61, 31.93], [7.04, 32.48], [6.36, 32.96], [5.66, 33.47],
  [4.99, 33.88], [4.23, 34.37], [3.64, 34.93], [3.39, 35.50], [3.08, DOME_TOP],
];
mass.push(dome(CENTER, COPPER_PROFILE, SEGMENTS));
// De roeven zijn als smalle, doorlopende ribben in het kopervlak opgenomen.
const ribs = dome(CENTER, COPPER_PROFILE.map(([r, z]) => [r, z + 0.15]), SEGMENTS);
for (let a = 0; a < 360; a += 45) {
  mass.push(ribs.intersect(prism([[0, 0], polar(16, a - 0.9), polar(16, a + 0.9)], 23.75, 35.27)));
}

mass.push(dome(CENTER, [
  [3.48, 34.83], [3.48, 35.24], [3.07, 35.78], [2.78, 36.22], [2.66, 36.86],
  [2.54, 37.08], [2.54, 41.06], [2.69, 41.42], [2.94, 41.83], [2.98, 42.24],
  [2.89, 42.61], [2.53, 43.02], [2.31, 43.53], [1.95, 44.06], [1.48, 44.50],
  [0.99, 44.88], [0.61, 45.20], [0.43, 45.56], [0.43, 46.63], [0.48, 46.80],
], SEGMENTS));

// De windvaan krijgt een verdikte silhouetvorm die op de stang blijft steunen.
mass.push(hull([
  [-0.23, -0.21, 46.62], [0.23, -0.21, 46.62], [0.23, 0.21, 46.62], [-0.23, 0.21, 46.62],
  [-1.09, -0.36, 47.58], [0.75, -0.36, 47.58], [0.75, 0.36, 47.58], [-1.09, 0.36, 47.58],
  [-1.07, 0, 47.79], [-0.30, 0, 47.72],
]), hull([
  [0.15, -0.23, 47.48], [0.55, -0.23, 47.48], [0.55, 0.23, 47.48], [0.15, 0.23, 47.48],
  [0.31, -0.30, 48.16], [1.11, -0.30, 48.16], [1.11, 0.30, 48.16], [0.31, 0.30, 48.16],
  [0.44, -0.16, FINIAL_TOP], [0.90, 0.16, FINIAL_TOP],
]));

function radial(angle, distance) {
  const [x, y] = polar(1, angle);
  return (s, z, depth) => [(distance - depth) * x - s * y, (distance - depth) * y + s * x, z];
}

function tangent(a, b) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const x = (b[0] - a[0]) / length, y = (b[1] - a[1]) / length;
  return (s, z, depth) => [a[0] + x * s - y * depth, a[1] + y * s + x * depth, z];
}

const cuts = [];
function recess(at, s, w, low, high, depth, reach = 0.98) {
  cuts.push(hull([
    ...rect(s - w / 2, low, s + w / 2, high + reach * 1.30).map(([x, z]) => at(x, z, -reach)),
    ...rect(s - w / 2, low, s + w / 2, high - depth * 1.30).map(([x, z]) => at(x, z, depth)),
  ]));
}

function band(at, a, b, low, high, projection, seat = 0.35) {
  const lift = (projection + seat) * 1.30;
  const inside = Math.min(low, high - lift - 0.08);
  mass.push(hull([
    ...rect(a, inside, b, high).map(([s, z]) => at(s, z, seat)),
    ...rect(a, inside + lift, b, high).map(([s, z]) => at(s, z, -projection)),
  ]));
}

function window(at, s, width, lo, hi, depth, frame) {
  band(at, s - width / 2 - 0.30, s + width / 2 + 0.30, lo - 0.24, hi + 0.34, frame, 0.63);
  recess(at, s, width, lo, hi, depth);
}

function portal(at, s, width) {
  band(at, s - width / 2 - 0.47, s + width / 2 + 0.47, 0.40, 5.57, 0.52, 0.66);
  recess(at, s, width, 0.25, 4.93, 0.62);
  for (const [top, depth, side] of [[0.25, 1.38, 0.99], [0.45, 0.95, 0.78], [0.66, 0.66, 0.64]]) {
    mass.push(hull([
      ...rect(s - width / 2 - side, BASE, s + width / 2 + side, top).map(([x, z]) => at(x, z, -depth)),
      ...rect(s - width / 2 - side, BASE, s + width / 2 + side, top).map(([x, z]) => at(x, z, 0.54)),
    ]));
  }
}

// Rechthoekige vensters met Dorische pilasters en een doorlopende kroonlijst.
for (let i = 0; i < 10; i++) {
  const angle = 144 + i * 36;
  const facade = radial(angle, DRUM_RADIUS);
  const drum = radial(angle, 13.06);
  const pilaster = radial(angle + 18, DRUM_RADIUS);
  if (i <= 2 || i >= 8) {
    window(facade, 0, 3.35, 7.45, 16.02, 0.82, 0.34);
    band(facade, -2.03, 2.03, 16.12, 16.77, 0.55, 0.63);
    band(facade, -2.02, 2.02, 7.18, 7.74, 0.46, 0.58);
    band(pilaster, -0.46, 0.46, 6.74, 17.73, 0.27);
    band(pilaster, -0.58, 0.58, 16.94, 17.73, 0.47);
  }
  window(drum, 0, 3.0, 19.42, 22.44, 0.61, 0.24);
  band(radial(angle + 18, 13.06), -0.37, 0.37, 18.79, 23.53, 0.19);
}
portal(radial(144, DRUM_RADIUS), 0, 2.48);

const southWing = tangent([-7.65, -10.55], [-12.13, -19.24]);
const northWing = tangent([13.62, 18.46], [6.89, 11.37]);
for (const [at, s] of [[southWing, 4.83], [northWing, 5.3]]) {
  window(at, s, 2.95, 6.89, 15.12, 0.66, 0.33);
  band(at, s - 2.08, s + 2.08, 15.28, 15.90, 0.49, 0.51);
  portal(at, s, 2.05);
}
for (const [angle, r] of [[-98, 23.18], [-79, 23.56], [-60, 23.79], [-41, 23.93], [-22, 24.03]]) {
  const exterior = radial(angle, r);
  window(exterior, 0, 2.45, 6.61, 14.51, 0.56, 0.28);
  band(exterior, -1.73, 1.73, 14.55, 15.13, 0.41, 0.55);
}
for (let a = 0; a < 360; a += 45) {
  const lantern = radial(a, 2.54);
  recess(lantern, 0, 1.20, 37.18, 41.05, 0.35, 0.64);
  band(radial(a + 22.5, 2.54), -0.14, 0.14, 36.99, 41.33, 0.26, 0.30);
}

const solid = union(mass).subtract(union(cuts));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error("De Ronde Lutherse Kerk moet één gesloten printvolume vormen");
}

await writeLandmark({
  slug: SLUG,
  title: "Ronde Lutherse Kerk, Amsterdam",
  nodes: [["building:Koepelkerk", solid]],
  base: BASE,
  catalog: {
    name: "Ronde Lutherse Kerk",
    origin: ORIGIN,
    xAxis: [1, 0],
    groundHeight: 43.81,
    groundSamplePoints: GROUND_POINTS,
    replacesBuildings: [BAG_ID],
    description: "Classicistische koepelkerk aan het Singel van Adriaan Dortsman. Met koperen koepel, lantaarn met zwaan en gebogen zijbeuk. Rijksmonument 2207.",
    realWorld: { groundNapM: GROUND_NAP, roofSpringHeightM: EAVE, domeTopHeightM: DOME_TOP, highestPointM: FINIAL_TOP },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/2207",
      "https://arcam.nl/architectuur-gids/ronde-lutherse-kerk/",
      "https://commons.wikimedia.org/wiki/Category:Ronde_Lutherse_Kerk",
      "https://api.3dbag.nl/collections/pand/items/" + BAG_ID,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    ],
  },
});
