// Lewenstein, Dam 17–21. De modelassen en het peil zijn gedeeld met
// Industria. De drie BAG-delen worden bij de bouwkundige grens gescheiden.
import { box, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";
import { AXIS, GROUND_HEIGHT, GROUND_NAP, GROUND_POINTS, ORIGIN, PARTY_WALL_X } from "./beurspoortje-placement.mjs";

const SLUG = "lewenstein-amsterdam";
const BASE = -0.5;
const EAVE = 18.94;
const TOP = 24.62;
const FOOTPRINT = [
  [-14.91, 0], [PARTY_WALL_X, 0], [PARTY_WALL_X, 5.81], [7.79, 16.93],
  [7.58, 22.35], [-16.04, 20.11],
];
const BAG_IDS = ["NL.IMBAG.Pand.0363100012179174", "NL.IMBAG.Pand.0363100012179181"];
const mass = [prism(FOOTPRINT, BASE, EAVE)];
const details = [];
const cuts = [];

function wall(points, top) {
  return prism(points, BASE, top);
}

// Vier schuine dakvlakken rond de terugliggende centrale lichtkap.
const rim = [[-14.91, 0.02], [PARTY_WALL_X, 0.02], [7.59, 22.36], [-16.05, 20.13]];
const ridge = [[-9.83, 4.77], [3.65, 4.77], [2.67, 16.77], [-11.06, 15.70]];
mass.push(hull([...ring3(rim, BASE), ...ring3(rim, EAVE), ...ring3(ridge, 22.60)]));
const roofWell = hull([
  ...ring3([[-9.31, 5.3], [3.13, 5.3], [2.26, 16.26], [-10.49, 15.25]], 19.23),
  ...ring3([[-10.05, 4.53], [3.84, 4.53], [3.05, 17.02], [-11.29, 15.82]], 23.17),
]);
const skylight = union([
  prism([[-8.73, 7.18], [1.73, 7.18], [1.39, 13.88], [-8.98, 13.03]], 18.94, 19.95),
  hull([[-8.76, 7.33, 19.08], [1.73, 7.33, 19.08], [1.36, 12.77, 19.08], [-9.04, 12.76, 19.08],
    [-8.82, 9.81, 20.72], [1.52, 9.81, 20.72]]),
]);

// Voor- en zijgevels eindigen in gemetselde puntgevels met een dunne
// afdekking. De rechter top bevat de bestaande maatvoering bij de poort.
function gableY(x0, x1, y0, y1, eave, x, height) {
  return hull([...ring3(rect(x0, y0, x1, y1), BASE), ...ring3(rect(x0, y0, x1, y1), eave),
    [x, y0, height], [x, y1, height - 0.52]]);
}

for (const [left, right, center, top, depth] of [
  [-13.69, -8.67, -11.18, 23.67, 3.42],
  [-7.90, 0.18, -3.86, 23.93, 4.02],
  [0.30, 6.36, 3.34, 23.35, 5.55],
]) mass.push(gableY(left, right, -0.09, depth, EAVE - 0.15, center, top));

function sideGable(a, b, eave, top, inside) {
  const centre = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return hull([
    ...ring3([a, b, [b[0] + inside, b[1]], [a[0] + inside, a[1]]], BASE),
    ...ring3([a, b, [b[0] + inside, b[1]], [a[0] + inside, a[1]]], eave),
    [...centre, top], [centre[0] + inside, centre[1], top - 0.30],
  ]);
}
mass.push(
  sideGable([-15.05, 2.63], [-15.33, 7.54], 19.03, 23.22, 4.45),
  sideGable([-15.42, 9.14], [-15.69, 13.85], 18.92, 23.05, 4.43),

  box(6.88, 4.65, BASE, PARTY_WALL_X, 5.45, 20.35),
);
// De schoorstenen staan op de dakvloer, ook waar het daklicht verdiept is.
details.push(box(-10.79, 4.8, 18.94, -9.98, 5.52, TOP));
details.push(box(2.42, 16.1, 18.94, 3.20, 16.9, 23.72));

function face(a, b) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const dx = (b[0] - a[0]) / length, dy = (b[1] - a[1]) / length;
  return { length, at: (s, z, depth) => [a[0] + dx * s - dy * depth, a[1] + dy * s + dx * depth, z] };
}

function recess(f, x, width, lo, hi, depth, rise = 0, reach = 0.76) {
  const r = width / 2;
  const outline = [[x - r, lo], [x + r, lo], ...Array.from({ length: 9 }, (_, i) => {
    const a = i * Math.PI / 8;
    return [x + r * Math.cos(a), hi - rise + rise * Math.sin(a)];
  })];
  const rim = rise ? outline : rect(x - r, lo, x + r, hi);
  cuts.push(hull([
    ...rim.map(([s, z]) => f.at(s, z === lo ? z : z + reach * 1.24, -reach)),
    ...rim.map(([s, z]) => f.at(s, Math.max(lo, z - depth * 1.24), depth)),
  ]));
}

function band(f, a, b, low, high, projection, seat = 0.38) {
  const lift = (projection + seat) * 1.23;
  const inside = Math.min(low, high - lift - 0.10);
  details.push(hull([
    ...rect(a, inside, b, high).map(([s, z]) => f.at(s, z, seat)),
    ...rect(a, inside + lift, b, high).map(([s, z]) => f.at(s, z, -projection)),
  ]));
}

function bay(f, s, w) {
  recess(f, s, w, 0.18, 4.52, 0.50, 0.91);
  band(f, s - w / 2 - 0.18, s + w / 2 + 0.18, 4.15, 5.02, 0.21);
  band(f, s - w * 0.52, s + w * 0.52, 5.13, 8.44, 0.47, 0.54);
  band(f, s - w * 0.51, s + w * 0.51, 8.10, 9.25, 0.36, 0.36);
  for (const dx of [-w * 0.30, 0, w * 0.30]) {
    recess(f, s + dx, w * 0.24, 5.56, 8.25, 0.43, 0.46, 1.10);
    recess(f, s + dx, w * 0.24, 9.49, 12.29, 0.43);
    recess(f, s + dx, w * 0.24, 13.31, 16.25, 0.42);
  }
}

// De bestaande oostelijke travee loopt door in hetzelfde ritme
// over de volledige Damgevel, met drie brede winkelbogen en erkers.
const dam = face([-14.91, 0], [PARTY_WALL_X, 0]);
for (const [s, w, top] of [[3.71, 4.56, 23.67], [11.05, 5.1, 23.93], [18.34, 4.40, 23.35]]) {
  bay(dam, s, w);
  band(dam, s - 2.09, s + 2.09, 17.85, 19.16, 0.22, 0.43);
  recess(dam, s, 1.23, 19.28, top - 1.33, 0.45);
}
for (const s of [0.91, 7.64, 14.78, 21.76]) {
  recess(dam, s, 0.95, 0.55, 3.62, 0.47);
  for (const [lo, hi] of [[5.26, 8.23], [9.42, 12.1], [13.32, 16.2]]) {
    recess(dam, s, 1.14, lo, hi, 0.39);
  }
}
band(dam, 0.10, dam.length - 0.10, 17.98, 19.16, 0.28);
for (const s of [0.56, 7.41, 14.31, 22.61]) {
  band(dam, s - 0.28, s + 0.28, 17.13, 19.12, 0.37);
}

// Hermietenstraat, Nes en de gevel aan de steeg achter het poortje.
const west = face([-16.04, 20.11], [-14.91, 0]);
for (const s of [11.47, 15.08]) bay(west, s, 2.53);
for (const s of [1.42, 3.32, 5.22, 7.12, 8.95, 18.15]) {
  recess(west, s, 1.08, 0.31, 3.68, 0.35, 0.53);
  for (const [lo, hi] of [[5.12, 8.20], [9.39, 12.19], [13.28, 16.15]]) recess(west, s, 1.07, lo, hi, 0.42);
}
for (const s of [8.58, 15.10]) recess(west, s, 1.07, 19.37, 21.62, 0.39);
band(west, 0.20, west.length - 0.20, 18.05, 19.02, 0.29);
for (const [f, count] of [[face([7.58, 22.35], [-16.04, 20.11]), 9], [face([7.83, 5.85], [7.58, 22.35]), 6]]) {
  const step = f.length / count;
  for (let i = 0; i < count; i++) {
    const s = (i + 0.5) * step;
    recess(f, s, step * 0.62, 0.38, 4.22, 0.40, 0.52);
    for (const [lo, hi] of [[5.35, 8.02], [9.26, 12.20], [13.38, 16.46]]) recess(f, s, step * 0.60, lo, hi, 0.42);
  }
  band(f, 0.25, f.length - 0.30, 17.99, 19.05, 0.27);
}

const outline = prism(FOOTPRINT, BASE, 26);
const solid = union([union(mass).subtract(roofWell).intersect(outline), skylight, ...details]).subtract(union(cuts));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.volume() <= 0) {
  throw new Error("Lewenstein moet één gesloten printvolume vormen");
}

await writeLandmark({
  slug: SLUG,
  title: "Gebouw Lewenstein Amsterdam",
  nodes: [["building:Winkelpand Dam 17–21", solid]],
  base: BASE,
  catalog: {
    name: "Lewenstein",
    origin: ORIGIN,
    xAxis: AXIS,
    groundHeight: GROUND_HEIGHT,
    groundSamplePoints: GROUND_POINTS,
    replacesBuildings: BAG_IDS,
    description: "Geheel winkelpand aan Dam 17–21, met de gevels aan de Hermietenstraat, Nes en het Beurspoortje. Het sluit aan op de linker poortpijler van Industria.",
    realWorld: { groundNapM: GROUND_NAP, damFrontM: PARTY_WALL_X + 14.91, eaveHeightM: EAVE, chimneyHeightM: TOP },
    sources: [
      "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=7041",
      "https://amsterdamopdekaart.nl/1850-1940/Dam/17-21",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    ],
  },
});
