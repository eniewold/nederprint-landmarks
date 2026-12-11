// Dam 4, voormalig Magazijn Nederland. +X volgt de Dam richting
// De Bisschop en +Y wijst naar de achterkant. Z = 0 ligt op NAP +2,06 m.
import { box, circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "dam-4-amsterdam";
const BASE = -0.5;
const ORIGIN = [121319.491, 487404.480];
const AXIS = [18.70, -11.36].map((v) => v / Math.hypot(18.70, 11.36));
const GROUND_POINTS = [[2, -3], [8, -3], [14, -3], [20, -3]];
const BAG_ID = "NL.IMBAG.Pand.0363100012167972";
const EAVE = 18.02;
const TOP = 25.11;
const FOOTPRINT = [
  [-2.80, 2.27], [-0.74, 0.48], [-0.88, 0.34], [-0.54, 0], [0, 0], [0, 0.20],
  [4.09, 0], [4.09, 0.20], [7.68, 0.20], [7.68, 0], [9.69, 0.20], [9.69, 0],
  [11.70, 0.20], [11.70, 0], [15.49, 0.20], [15.49, 0], [15.99, 0], [15.99, 0.20],
  [19.28, 0.20], [19.28, 0], [21.34, 0.20], [21.34, 0], [21.88, 0],
  [21.99, 5.78], [18.63, 5.85], [18.75, 11.33], [20.06, 11.31], [20.22, 19.09],
  [12.0, 20.39], [11.81, 16.67], [-2.87, 16.76], [-2.87, 16.26], [-2.67, 16.26],
  [-2.64, 11.72], [-2.84, 11.71], [-2.62, 7.24], [-2.82, 7.24], [-2.82, 6.74],
  [-2.62, 6.74], [-2.60, 2.76], [-2.80, 2.76],
];
const mass = [prism(FOOTPRINT, BASE, EAVE)];
const details = [];
const cuts = [];

function roofSide(lower, upper, ridge) {
  return hull([...ring3(lower, BASE), ...ring3(lower, EAVE), ...ring3(upper, ridge)]);
}

// De bewaarde mansardekap loopt vanaf de Dam om de hoek naar de
// Nieuwendijk. Achter de kap liggen een lichtschacht en platte daken.
mass.push(
  roofSide([[-2.8, 2.27], [-0.6, -0.1], [21.97, -0.1], [22.12, 4.78], [0.10, 4.86]],
    [[-0.64, 2.03], [22.0, 2.03], [22.06, 4.38], [0.20, 4.48]], 22.23),
  roofSide([[-2.82, 2.23], [2.26, 2.07], [2.26, 16.81], [-2.88, 16.81]],
    [[-0.53, 2.53], [1.50, 2.53], [1.50, 16.74], [-0.53, 16.74]], 22.29),
  prism([[0.15, 2.05], [8.44, 2.12], [8.44, 6.98], [7.1, 8.19], [7.1, 16.72], [0.15, 16.79]], BASE, 22.24),
  prism([[10.36, 4.20], [22.1, 4.20], [18.66, 5.83], [18.76, 11.25],
    [20.05, 11.24], [20.14, 15.92], [12.26, 15.92], [12.18, 12.21], [10.36, 9.16]], BASE, 23.00),
  prism([[11.79, 15.62], [20.14, 15.62], [20.24, 19.22], [12.05, 20.42]], BASE, 20.45),
  box(7.06, 7.99, BASE, 12.68, 16.65, 17.56),
);
const well = hull([
  ...ring3(rect(7.6, 8.62, 10.83, 15.99), 17.51),
  ...ring3(rect(7.03, 7.65, 12.51, 16.65), 23.97),
]);
for (const [x0, y0, x1, y1, top] of [
  [14.10, 9.40, 15.82, 15.72, 23.08], [16.12, 6.15, 17.66, 9.86, 23.42],
  [11.48, 11.78, 12.69, 14.6, 22.96], [14.68, 16.52, 16.28, 18.12, 21.02],
]) mass.push(box(x0, y0, BASE, x1, y1, top));

function face(a, b) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const x = (b[0] - a[0]) / length, y = (b[1] - a[1]) / length;
  return { length, at: (s, z, depth) => [a[0] + x * s - y * depth, a[1] + y * s + x * depth, z] };
}

function recess(f, points, depth, reach = 0.90) {
  const bottom = Math.min(...points.map(([, z]) => z));
  cuts.push(hull([
    ...points.map(([s, z]) => f.at(s, z === bottom ? z : z + reach * 1.24, -reach)),
    ...points.map(([s, z]) => f.at(s, Math.max(bottom, z - depth * 1.24), depth)),
  ]));
}

function opening(f, s, w, low, high, depth = 0.47, rise = 0) {
  const r = w / 2;
  const outline = rise ? [[s - r, low], [s + r, low], ...Array.from({ length: 10 }, (_, i) => {
    const t = i * Math.PI / 9;
    return [s + r * Math.cos(t), high - rise + rise * Math.sin(t)];
  })] : rect(s - r, low, s + r, high);
  recess(f, outline, depth);
}

function band(f, a, b, low, high, projection, seat = 0.39) {
  const lift = (projection + seat) * 1.25;
  const inside = Math.min(low, high - lift - 0.11);
  details.push(hull([
    ...rect(a, inside, b, high).map(([s, z]) => f.at(s, z, seat)),
    ...rect(a, inside + lift, b, high).map(([s, z]) => f.at(s, z, -projection)),
  ]));
}

// Portalen en bovenvensters. De twee grote bogen horen bij het
// voormalige kledingmagazijn. De lagere rondboogvensters lopen om de hoek.
const dam = face([0.06, 0.08], [21.86, 0.08]);
const nieuwendijk = face([-2.78, 16.72], [-2.62, 2.46]);
const corner = face([-2.80, 2.27], [-0.53, 0.03]);
for (const [f, group, tall] of [
  [dam, [2.00, 5.72], true],
  [nieuwendijk, [7.0, 10.89], false],
  [corner, [corner.length / 2], true],
]) {
  for (const s of group) {
    const w = f === corner ? 1.93 : 3.12;
    opening(f, s, w, 0.22, 4.96, 0.80, tall && f === dam ? 0 : 0.86);
    opening(f, s, w, 5.68, 9.03, 0.74, 1.25);
    band(f, s - w / 2 - 0.08, s + w / 2 + 0.08, 4.34, 5.42, 0.42, 0.51);
    if (f !== corner) band(f, s - w / 2, s + w / 2, 8.70, 10.52, 0.67, 0.52);
  }
}
for (const [s, w] of [[8.64, 0.97], [10.11, 0.97], [12.58, 2.67], [16.18, 2.50], [19.64, 1.05], [21.1, 0.82]]) {
  opening(dam, s, w, 0.31, 4.83, 0.66, Math.min(1.05, w * 0.39));
}

for (const [f, centers] of [
  [dam, [0.94, 2.40, 4.56, 6.14, 8.66, 10.16, 11.67, 13.34, 14.89, 16.73, 18.36, 20.75]],
  [nieuwendijk, [1.12, 2.99, 4.85, 6.52, 8.09, 9.85, 11.49, 13.09]],
]) {
  for (const s of centers) {
    if (f === dam ? s > 7.4 : f === nieuwendijk && (s < 5.1 || s > 12.1)) {
      opening(f, s, 0.94, 5.82, 8.77, 0.48, 0.44);
    }
    opening(f, s, 0.95, 10.48, 12.93, 0.51, 0.45);
    opening(f, s, 0.99, 14.17, 16.65, 0.53);
    band(f, s - 0.66, s + 0.66, 12.78, 13.57, 0.20, 0.28);
    band(f, s - 0.69, s + 0.69, 16.40, 17.12, 0.26, 0.27);
  }
  for (const [lo, hi, depth] of [[4.83, 5.61, 0.22], [9.14, 9.96, 0.30],
    [13.14, 14.04, 0.25], [17.12, 18.25, 0.55]]) band(f, 0.04, f.length - 0.04, lo, hi, depth, 0.42);
  for (let s = 0.36; s < f.length - 0.21; s += 0.75) band(f, s - 0.13, s + 0.13, 17.09, 17.75, 0.43, 0.26);
}

for (const [f, positions] of [[dam, [0.24, 3.76, 7.5, 11.04, 14.15, 17.62, 19.60, 21.59]],
  [nieuwendijk, [0.34, 4.01, 7.73, 11.96, 13.89]]]) {
  for (const s of positions) {
    band(f, s - 0.16, s + 0.16, 5.42, 17.88, 0.26, 0.35);
    band(f, s - 0.31, s + 0.31, 9.62, 10.68, 0.39, 0.27);
    band(f, s - 0.31, s + 0.31, 13.38, 14.39, 0.39, 0.27);
  }
}

// Twee rijk omlijste dakkapellen aan de Dam, een derde om de hoek.
// Afgeronde frontons zijn opgezet als één reeks draagbare facetten.
function dormer(f, x, w, height, depth) {
  const top = Array.from({ length: 11 }, (_, i) => {
    const a = i * Math.PI / 10;
    return [x + 0.68 * w / 2 * Math.cos(a), height - 0.68 + 0.68 * Math.sin(a)];
  });
  const ends = [[x - w / 2, EAVE - 0.59], [x + w / 2, EAVE - 0.59],
    [x + w / 2, height - 0.77], ...top, [x - w / 2, height - 0.77]];
  details.push(hull([
    ...ends.map(([s, z]) => f.at(s, z === EAVE - 0.59 ? EAVE + 0.19 : z, -0.14)),
    f.at(x - w / 2, EAVE - 0.59, 0.46), f.at(x + w / 2, EAVE - 0.59, 0.46),
    ...rect(x - w / 2, EAVE - 0.59, x + w / 2, height - 0.87).map(([s, z]) => f.at(s, z, depth)),
  ]));
  for (const d of [-0.33, 0, 0.33]) opening(f, x + d * w, w * 0.23, EAVE + 0.24, height - 0.94, 0.43, 0.30);
  band(f, x - w / 2 - 0.14, x + w / 2 + 0.14, height - 1.01, height - 0.34, 0.22);
}
dormer(dam, 3.99, 3.87, 22.96, 2.28);
dormer(dam, 15.83, 3.70, 23.12, 2.36);
dormer(nieuwendijk, 9.69, 2.94, 22.69, 2.05);

// De hoekerker draagt een octagonale lantaarn met geknikt kapje.
const centre = [-1.25, 1.65];
const oct = (r) => circle(centre, r, 8, Math.PI / 8);
function loft(r0, z0, r1, z1) {
  return hull([...ring3(oct(r0), z0), ...ring3(oct(r1), z1)]);
}
details.push(loft(0.82, 7.32, 1.425, 9.69), prism(oct(1.41), 9.66, 18.05));
for (const [r0, z0, r1, z1] of [
  [1.39, 17.67, 1.51, 18.23], [1.51, 18.23, 1.17, 18.59],
  [1.17, 21.17, 1.29, 21.55], [1.29, 21.55, 1.02, 22.11],
  [1.02, 22.11, 0.79, 22.61], [0.79, 22.61, 0.49, 23.01],
  [0.49, 23.01, 0.46, 23.45], [0.46, 24.17, 0.52, 24.43],
  [0.52, 24.43, 0.19, 24.76],
]) details.push(loft(r0, z0, r1, z1));
details.push(prism(oct(1.17), 18.45, 21.43), prism(oct(0.46), 23.33, 24.43), prism(oct(0.18), 24.70, TOP));
const oriel = oct(1.41);
for (const i of [3, 4, 5]) {
  const f = face(oriel[i], oriel[(i + 1) % oriel.length]);
  opening(f, f.length / 2, 0.63, 10.37, 13.18, 0.37, 0.35);
  opening(f, f.length / 2, 0.66, 14.11, 16.77, 0.37);
}
const drum = oct(1.17);
for (const i of [3, 4, 5, 6]) {
  const f = face(drum[i], drum[(i + 1) % drum.length]);
  opening(f, f.length / 2, 0.56, 18.92, 20.91, 0.34, 0.27);
}

// De gesloten bouwmuren blijven binnen de BAG-contour. Aan de
// achterstraat is alleen het vensterritme in vereenvoudigd reliëf gezet.
for (const [a, b, count] of [[[20.22, 19.09], [12, 20.39], 4], [[11.81, 16.67], [-2.87, 16.76], 7]]) {
  const rear = face(a, b);
  for (let i = 0; i < count; i++) {
    const s = (i + 0.5) * rear.length / count;
    for (const [lo, hi] of [[0.56, 3.85], [5.26, 8.09], [9.59, 12.10], [13.48, 16.29]]) {
      opening(rear, s, 1.0, lo, hi, 0.36, 0.21);
    }
  }
}

const outline = prism(FOOTPRINT, BASE, TOP + 1);
const solid = union([union(mass).intersect(outline).subtract(well), ...details]).subtract(union(cuts));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.volume() <= 0) {
  throw new Error("Dam 4 moet één gesloten printvolume vormen");
}

await writeLandmark({
  slug: SLUG,
  title: "Dam 4, Magazijn Nederland",
  nodes: [["building:Winkelpand Dam 2B–4A", solid]],
  base: BASE,
  catalog: {
    name: "Dam 4 (Magazijn Nederland)",
    origin: ORIGIN,
    xAxis: AXIS,
    groundHeight: 44.89,
    groundSamplePoints: GROUND_POINTS,
    replacesBuildings: [BAG_ID],
    description: "Dam 2B–4A, het voormalige Magazijn Nederland. De hoek aan de Nieuwendijk draagt een lantaarn. Het model volgt de gerestaureerde winkelgevel.",
    realWorld: { groundNapM: 2.06, damFrontM: 21.88, corniceHeightM: EAVE, towerHeightM: TOP },
    sources: [
      "https://amsterdamopdekaart.nl/1850-1940/Dam/2B-4A",
      "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=7040",
      "https://www.rappange.nl/projecten/retail-dam-amsterdam/",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012167972",
    ],
  },
});
