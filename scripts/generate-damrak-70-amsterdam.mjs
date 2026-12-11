// Damrak 70. +X volgt het Damrak richting Centraal Station, +Y wijst
// naar de Nieuwendijk. Z = 0 ligt bij het maaiveld aan het Damrak.
import { box, ccw, CrossSection, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "damrak-70-amsterdam";
const BASE = -0.5;
const ORIGIN = [121439.59, 487494.63];
const AXIS = [31.73, 41.40].map((v) => v / Math.hypot(31.73, 41.40));
const GROUND_POINTS = [[5, -2.7], [18, -2.7], [37, -3.2], [38, 53]];
const BAG_ID = "NL.IMBAG.Pand.0363100012165746";
const FOOTPRINT = [
  [0, 0], [0.6, 0], [0.6, 1.16], [3.47, 1.15], [3.47, 0.30],
  [52.75, 0], [45.61, 48.08], [32.83, 50.74], [18.71, 51.82],
  [8.83, 52.18], [-8.92, 51.15], [-9.12, 54.75], [-11, 54.65],
  [-10.82, 51.49], [-11.55, 51.5], [-5.47, 39.14],
  [-12.16, 35.84], [-7.97, 27.33], [-8.07, 24.79], [-10.42, 23.76],
];
const TOP = 38.85;
const mass = [prism(FOOTPRINT, BASE, 23.35)];
const detail = [];
const cuts = [];
const column = (x0, y0, x1, y1, top) => box(x0, y0, BASE, x1, y1, top);

// Drie terugliggende dakniveaus, met een brede, lage rand rondom.
mass.push(
  column(-7.3, 0, 45.6, 47.15, 27.9),
  column(43, 0, 52.81, 11.8, 27.9),
  column(0.55, 4.70, 43.55, 44.82, 31.85),
  column(43.1, 4.70, 49.1, 11.8, 31.85),
  column(41.55, 11.6, 46.5, 35.1, 31.85),
  column(-8, 16, -5.3, 47.2, 27.9),
  column(0.7, 18.4, 9.02, 29.8, 35.85),
  column(2.15, 30, 8.52, 43.45, 34.05),
  column(26.65, 6.35, 33.65, 16.4, 34.02),
  column(27.1, 18.75, 33.25, 30.85, 35.87),
  column(26.6, 31.2, 33.4, 43.2, 34.10),
  column(49.25, 0, 52.7, 3.52, 36.52),
  column(49.5, 0, 52.7, 3.31, TOP - 0.55),
);
for (const [x, y, width, length, top] of [
  [6.8, 7.3, 2.35, 3.05, 33.5], [14.2, 33.2, 6, 8.8, 33.76],
  [18.5, 16.7, 4.1, 2.3, 33.59], [33.3, 20.25, 2.5, 5.2, 33.03],
  [25.75, 20.75, 5.12, 7.48, TOP], [47.55, 7.15, 2.45, 2.45, 29.2],
]) mass.push(column(x, y, x + width, y + length, top));

function face(a, b) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const x = (b[0] - a[0]) / length;
  const y = (b[1] - a[1]) / length;
  return { length, at: (s, z, depth) => [a[0] + x * s - y * depth, a[1] + y * s + x * depth, z] };
}

function recess(f, outline, depth, reach = 0.65) {
  const bottom = Math.min(...outline.map(([, z]) => z));
  cuts.push(hull([
    ...outline.map(([s, z]) => f.at(s, z === bottom ? z : z + reach * 1.2, -reach)),
    ...outline.map(([s, z]) => f.at(s, Math.max(bottom, z - depth * 1.2), depth)),
  ]));
}

function window(f, x, width, bottom, top, depth = 0.42) {
  recess(f, rect(x - width / 2, bottom, x + width / 2, top), depth);
}

function band(f, left, right, bottom, top, projection, seat = 0.38) {
  detail.push(hull([
    ...rect(left, bottom, right, top).map(([s, z]) => f.at(s, z, seat)),
    ...rect(left, bottom + 1.16 * (projection + seat), right, top).map(([s, z]) => f.at(s, z, -projection)),
  ]));
}

// Damrak: hoge puien, afgeschuinde erkers en doorgetrokken hoekpilasters.
const damrak = face([0, 0.16], [52.75, 0.16]);
for (const [left, right] of [[0.35, 7.75], [8.45, 15.26], [16, 23.10], [23.84, 31.30], [42.18, 48.3]]) {
  const mid = (left + right) / 2;
  for (const [start, end] of [[left, mid - 0.20], [mid + 0.20, right]]) {
    window(damrak, (start + end) / 2, end - start, 0.46, 3.64, 0.52);
    window(damrak, (start + end) / 2, end - start - 0.14, 4.05, 7.18, 0.48);
  }
  band(damrak, left - 0.18, right + 0.18, 7.12, 8.03, 0.28);
}

for (const [x, width, depth, top] of [
  [2.7, 2.8, 0.72, 26.8], [6.2, 2.9, 0.95, 29.5], [10.33, 2.7, 0.72, 28.95],
  [14.1, 2.65, 0.62, 27.6], [18.2, 2.84, 0.76, 29.7],
  [22.05, 2.85, 0.78, 28.65], [26.18, 2.84, 0.86, 30.4],
  [29.68, 2.84, 0.94, 30.25], [34.35, 2.88, 0.73, 28.7],
  [38.28, 2.93, 0.81, 28.3], [43.12, 2.82, 0.78, 28.95], [46.70, 3.05, 0.82, 28.3],
]) {
  const left = x - width / 2, right = x + width / 2;
  const chamfer = Math.min(0.7, depth * 0.85);
  const section = [[left, 0.55], [left, -0.08], [left + chamfer, -depth], [right - chamfer, -depth], [right, -0.08], [right, 0.55]];
  detail.push(hull([
    ...section.map(([s, d]) => damrak.at(s, 7.9 + (0.55 - d) * 1.2, d)),
    ...section.map(([s, d]) => damrak.at(s, top, d)),
  ]));
  const front = face([left + chamfer, 0.16 - depth], [right - chamfer, 0.16 - depth]);
  for (const [lo, hi] of [[9.55, 12.98], [14.05, 17.45], [18.42, 21.79], [22.8, 26.54]]) {
    window(front, front.length / 2, front.length * 0.83, lo, Math.min(hi, top - 0.3), 0.30);
  }
  for (const z of [13, 17.5, 22.1]) band(front, 0.1, front.length - 0.1, z, z + 0.52, 0.12, 0.24);
}

const tower = face([49.24, 0.16], [52.68, 0.16]);
for (const [lo, hi] of [[9.7, 13.1], [15.1, 18.3], [20.4, 24.25], [26.2, 29.7], [30.75, 35.66], [36.75, 38.0]]) {
  window(tower, 1.73, 1.96, lo, hi, 0.43);
}
band(tower, -0.24, tower.length + 0.2, 37.94, TOP, 0.38);
for (const x of [6.2, 10.33, 26.18, 29.68]) {
  for (const z of [27.05, 27.55, 28.05]) band(damrak, x - 1.44, x + 1.44, z, z + 0.48, 0.28, 0.11);
}

// Achtergevel, met langgerekte winkelramen en een boog naar de Nieuwendijk.
for (const [a, b, count] of [
  [[45.61, 48.08], [32.83, 50.74], 3], [[32.83, 50.74], [18.71, 51.82], 5],
  [[18.71, 51.82], [8.83, 52.18], 3], [[8.83, 52.18], [-8.92, 51.15], 5],
]) {
  const rear = face(a, b);
  const step = rear.length / count;
  for (let i = 0; i < count; i++) {
    const s = (i + 0.5) * step;
    const x = rear.at(s, 0, 0)[0];
    if (x < 34.3 || x > 41.7) window(rear, s, step * 0.79, 0.6, 5.25, 0.55);
    for (const [lo, hi] of [[6.37, 10.42], [11.34, 15.42], [16.4, 20.55]]) {
      if (x >= 34.3 && x <= 41.7 && lo < 10) continue;
      const r = step * 0.39;
      const profile = [[s - r, lo], [s + r, lo], [s + r, hi - 0.58], [s, hi], [s - r, hi - 0.58]];
      recess(rear, profile, 0.51);
    }
  }
  band(rear, 0.15, rear.length - 0.15, 21.09, 22.08, 0.28);
}
for (const [a, b] of [[[-10.42, 23.76], [0, 0]], [[52.75, 0], [45.61, 48.08]]]) {
  const side = face(a, b);
  for (let s = 2.52; s < side.length - 1.4; s += 4.2) {
    for (const [lo, hi] of [[4.82, 7.19], [9.56, 12.84], [14.1, 17.29], [18.65, 21.7]]) {
      window(side, s, 2.10, lo, hi, 0.40);
    }
  }
}

// BGT legt de as en de dagmaten aan de uiteinden vast. De ronde
// aanzetten lopen steiler door naar de nok zodat de 4,5 m brede hal
// op schaal 1:1000 open blijft. Het maaiveld is bij Nieuwendijk hoger.
function vault(radius, spring, base) {
  const angle = 39 * Math.PI / 180;
  const shoulder = Array.from({ length: 7 }, (_, i) => {
    const a = i * angle / 6;
    return [radius * Math.cos(a), spring + radius * Math.sin(a)];
  });
  const [dx, z] = shoulder.at(-1);
  return [[-radius, base], [radius, base], ...shoulder, [0, z + dx * 1.18],
    ...shoulder.toReversed().map(([x, h]) => [-x, h])];
}

const start = [36.78, -1.6];
const end = [38.05, 52.4];
const length = Math.hypot(end[0] - start[0], end[1] - start[1]);
const sin = (end[0] - start[0]) / length;
const cos = (end[1] - start[1]) / length;
const along = (solid) => solid.transform([
  cos, -sin, 0, 0, sin, cos, 0, 0, 0, 0, 1, 0, start[0], start[1], 0, 1,
]);

function passageSection(radius, spring, base, lo, hi, offset = 0) {
  return along(new CrossSection([ccw(vault(radius, spring, base))]).extrude(hi - lo)
    .transform([1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, offset, hi, 0, 1]));
}

const corridor = passageSection(2.25, 4.56, BASE - 0.5, 0, length);
cuts.push(corridor);
detail.push(passageSection(2.76, 4.73, BASE, 1.20, 2.18));

// Zeven medaillons aan de gewelfkruin volgen het ritme van de
// kroonluchters. De verdiepte spiegellijsten zitten boven de plint.
const passagePoint = (x, y) => [start[0] + cos * x + sin * y, start[1] - sin * x + cos * y];
const wallA = face(passagePoint(-2.25, 4.9), passagePoint(-2.25, 49.1));
const wallB = face(passagePoint(2.25, 49.1), passagePoint(2.25, 4.9));
for (let i = 0; i < 7; i++) {
  for (const f of [wallA, wallB]) {
    const s = 2.9 + i * 6.2;
    recess(f, [[s - 0.91, 1.2], [s + 0.91, 1.2], [s + 0.91, 3.05],
      [s, 3.67], [s - 0.91, 3.05]], 0.49, 1.08);
  }
  const station = 5.7 + i * 6.65;
  const rosette = Array.from({ length: 16 }, (_, j) => {
    const theta = j * Math.PI / 8;
    const r = j % 2 === 0 ? 1.10 : 0.83;
    return [r * Math.cos(theta), station + r * Math.sin(theta)];
  });
  cuts.push(along(hull([
    ...ring3(rosette, 6.15),
    [0, station, 8.70],
  ])));
}

const outline = prism(FOOTPRINT, BASE, TOP + 1);
const body = union(mass).intersect(outline);
const solid = union([body, ...detail]).subtract(union(cuts));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.volume() <= 0) {
  throw new Error("Damrak 70 en de Beurspassage moeten één gesloten printvolume vormen");
}

await writeLandmark({
  slug: SLUG,
  title: "Damrak 70 en de Beurspassage",
  nodes: [["building:Warenhuis Damrak 70", solid]],
  base: BASE,
  catalog: {
    name: "Damrak 70 – Beurspassage",
    origin: ORIGIN,
    xAxis: AXIS,
    groundHeight: 44.19,
    groundSamplePoints: GROUND_POINTS,
    replacesBuildings: [BAG_ID],
    description: "Damrak 70 met de open Beurspassage naar de Nieuwendijk. Het gewelf van Amsterdam Oersoep heeft zeven vereenvoudigde medaillons.",
    realWorld: { groundNapM: 1.32, damrakFrontM: 52.75, roofHeightM: TOP, passageWidthM: 4.5, passageHeightM: 8 },
    sources: [
      "https://rijnboutt.nl/project/beurspassage-amsterdam",
      "https://www.ramsa.com/projects/project/damrak-70",
      "https://arcam.nl/architectuur-gids/de-beurspassage-nowadays/",
      "https://pojedime.com/amsterdam-oersoep",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand",
      "https://api.pdok.nl/lv/bgt/ogc/v1/collections/wegdeel",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012165746",
    ],
  },
});
