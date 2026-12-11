// DAM3 (Royal Dam Centre). +X loopt langs de Dam van de Bijenkorf
// naar de Warmoesstraat. Z = 0 ligt circa op NAP +2,02 m.
import { box, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "dam3-amsterdam";
const BASE = -0.5;
const ORIGIN = [121407.589, 487367.057];
const AXIS = [33.251, -25.713].map((v) => v / Math.hypot(33.251, 25.713));
const GROUND_POINTS = [[4, -3.2], [15, -3.2], [28, -3.2], [39, -3.2]];
const BAG_IDS = ["NL.IMBAG.Pand.0363100012168116", "NL.IMBAG.Pand.0363100012179183"];
const WIDTH = 42.03;
const TERRACE = 30.02;
const ROOF = 34.62;
const TOP = 36.20;
const PLINTH = 7.61;
const FOOTPRINT = [
  [0, 0], [42.03, 0], [42.99, 17.17], [43.90, 17.17], [43.89, 17.76],
  [12.13, 12.38], [-0.27, 12.81], [-0.70, 0.32], [0, 0.32],
];
const mass = [prism(FOOTPRINT, BASE, 21.64)];
const details = [];
const cuts = [];

// De natuurstenen gevel staat voor de twee terugliggende kroonlagen.
// Aan de achterzijde volgt het blok een schuine rooilijn.
mass.push(
  prism([[-0.48, -0.16], [42.15, -0.16], [42.92, 12.14], [21.45, 11.29], [12.1, 11.0], [-0.29, 11.46]], BASE, 24.62),
  prism([[1.82, 0.91], [40.47, 0.91], [41.38, 15.26], [13.51, 10.77], [2.26, 11.53]], BASE, TERRACE),
  prism([[4.72, 1.98], [37.92, 1.98], [38.50, 15.18], [13.06, 11.61], [5.06, 11.73]], BASE, ROOF),
  prism([[12.96, 7.42], [37.99, 10.84], [38.14, 15.21], [13.72, 11.82]], BASE, 35.13),
  prism([[13.15, 10.8], [17.71, 11.69], [18.0, 13.31], [13.0, 12.52]], BASE, 34.94),
  box(24.77, 5.57, BASE, 26.82, 8.53, TOP),
);
for (const [x0, y0, x1, y1, top] of [
  [7.6, 8.82, 9.84, 10.5, 35.14], [12.09, 2.45, 13.36, 3.71, 35.52],
  [29.47, 7.12, 31.52, 8.58, 35.34], [32.03, 6.43, 34.16, 9.26, 35.39],
  [34.55, 6.48, 36.39, 9.04, 35.14], [40.27, 12.62, 42.3, 14.66, 29.90],
]) mass.push(box(x0, y0, BASE, x1, y1, top));

function face(a, b) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const x = (b[0] - a[0]) / length, y = (b[1] - a[1]) / length;
  return { length, at: (s, z, depth) => [a[0] + x * s - y * depth, a[1] + y * s + x * depth, z] };
}

function recess(f, x, width, lo, hi, depth, reach = 0.64) {
  const left = x - width / 2, right = x + width / 2;
  cuts.push(hull([
    ...rect(left, lo, right, hi + reach * 1.22).map(([s, z]) => f.at(s, z, -reach)),
    ...rect(left, lo, right, hi - depth * 1.22).map(([s, z]) => f.at(s, z, depth)),
  ]));
}

function band(f, left, right, low, high, projection, seat = 0.35) {
  const rise = (projection + seat) * 1.24;
  const inside = Math.min(low, high - rise - 0.12);
  details.push(hull([
    ...rect(left, inside, right, high).map(([s, z]) => f.at(s, z, seat)),
    ...rect(left, inside + rise, right, high).map(([s, z]) => f.at(s, z, -projection)),
  ]));
}

const dam = face([0, 0], [WIDTH, 0]);
const seams = [2.04, 5.56, 9.07, 12.67, 16.23, 19.99, 23.54, 27.16, 30.74, 34.46, 38.40, 41.49];
band(dam, -0.14, 42.03, 2.77, 3.49, 0.30);
band(dam, -0.14, 42.05, 6.78, PLINTH, 0.34);
for (let i = 0; i < seams.length - 1; i++) {
  const s = (seams[i] + seams[i + 1]) / 2;
  const width = seams[i + 1] - seams[i] - 0.46;
  if (i === 8) {
    recess(dam, s, width - 0.27, 0.13, 6.83, 1.29);
  } else {
    recess(dam, s, width, 0.24, 2.97, 0.76);
    recess(dam, s, width - 0.13, 4.12, 6.55, 0.54);
  }
}

// Drie hoge erkers en een doorlopende glazen insnijding. Brede ramen
// in de erkers worden van de slanke staande vensters onderscheiden.
const storeys = [[7.95, 10.03], [10.94, 13.03], [14.05, 16.22], [17.20, 19.33], [20.29, 22.42]];
for (const [x, width, projection] of [[6.05, 3.30, 0.85], [15.36, 3.43, 0.84], [36.75, 3.54, 0.87]]) {
  const left = x - width / 2, right = x + width / 2;
  const bevel = 0.42;
  const profile = [[left, 0.55], [left, -0.13], [left + bevel, -projection], [right - bevel, -projection], [right, -0.13], [right, 0.55]];
  details.push(hull([
    ...profile.map(([s, d]) => dam.at(s, PLINTH - 0.37 + (0.55 - d) * 1.27, d)),
    ...profile.map(([s, d]) => dam.at(s, 22.65, d)),
  ]));
  const front = face([left + bevel, -projection], [right - bevel, -projection]);
  for (const [lo, hi] of storeys) recess(front, front.length / 2, front.length - 0.24, lo + 0.31, hi - 0.34, 0.32);
}
for (const x of [1.71, 3.22, 10.47, 12.03, 18.33, 19.87, 25.73, 27.31, 29.59, 31.02, 32.65, 34.08, 40.55]) {
  for (const [lo, hi] of storeys) recess(dam, x, 1.08, lo, hi, 0.54);
}
for (const x of [2.02, 5.51, 9.13, 12.82, 16.53, 20.15, 26.13, 29.99, 33.85, 37.72, 40.49]) {
  recess(dam, x, x > 39 ? 1.89 : 2.83, 23.29, 24.81, 0.62);
}
mass.push(
  prism([[0, -0.01], [22.96, -0.01], [22.96, 1.10], [0, 1.10]], BASE, 25.12),
  prism([[24.37, -0.01], [42.03, -0.01], [42.10, 1.10], [24.37, 1.10]], BASE, 25.12),
);
recess(dam, 23.64, 1.56, PLINTH, 24.58, 0.95);
const lowerCrown = face([1.82, 0.91], [40.47, 0.91]);
band(lowerCrown, -0.10, lowerCrown.length + 0.14, 28.88, 30.15, 0.50);
for (let x = 0.64; x < lowerCrown.length - 0.44; x += 0.91) {
  if (Math.abs(x + 1.82 - 23.64) > 1.18) recess(lowerCrown, x, 0.64, 25.25, 29.12, 0.25, 0.39);
}
recess(lowerCrown, 23.64 - 1.82, 1.46, 24.60, 29.23, 0.53, 0.49);
const upperCrown = face([4.72, 1.98], [37.92, 1.98]);
band(upperCrown, -0.10, upperCrown.length + 0.09, 33.98, 34.79, 0.19);
for (let x = 0.55; x < upperCrown.length - 0.45; x += 0.94) {
  recess(upperCrown, x, 0.69, 30.59, 34.18, 0.23, 0.35);
}

// De kop aan de Warmoesstraat en de knik aan de achterkant volgen
// de BAG. De smalle terugliggende aansluiting naast de Bijenkorf
// blijft binnen dit gebouw en de twee BAG-delen vormen één volume.
const warmoes = face([42.03, 0], [42.99, 17.17]);
const rearWing = face([43.89, 17.76], [12.13, 12.38]);
const rearWest = face([12.13, 12.38], [-0.27, 12.81]);
for (const [f, count] of [[warmoes, 5], [rearWing, 10], [rearWest, 4]]) {
  for (let i = 0; i < count; i++) {
    if (f === rearWing && i === 0) continue;
    const s = (i + 0.5) * f.length / count;
    if (f === warmoes) recess(f, s, 2.21, 0.42, 3.52, 0.67);
    recess(f, s, 1.87, 4.35, 6.82, 0.48);
    for (const [lo, hi] of storeys.slice(0, 4)) {
      recess(f, s - 0.45, 0.67, lo, hi, 0.45);
      recess(f, s + 0.45, 0.67, lo, hi, 0.45);
    }
  }
}

const outline = prism(FOOTPRINT, BASE, TOP + 1);
const solid = union([union(mass).intersect(outline), ...details]).subtract(union(cuts));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.volume() <= 0) {
  throw new Error("DAM3 moet één gesloten printvolume vormen");
}

await writeLandmark({
  slug: SLUG,
  title: "DAM3 Amsterdam",
  nodes: [["building:Dam 3–7", solid]],
  base: BASE,
  catalog: {
    name: "DAM3 (Royal Dam Centre)",
    origin: ORIGIN,
    xAxis: AXIS,
    groundHeight: 44.86,
    groundSamplePoints: GROUND_POINTS,
    replacesBuildings: BAG_IDS,
    description: "Dam 3–7 tussen de Bijenkorf en het Krasnapolsky. De natuurstenen gevel met drie erkers en twee terugliggende kroonlagen volgt de renovatie door Dam & Partners.",
    realWorld: { groundNapM: 2.02, damFrontM: WIDTH, terraceHeightM: TERRACE, penthouseRoofM: ROOF },
    sources: [
      "https://damenpartners.com/projecten/dam-3/",
      "https://amsterdamopdekaart.nl/1850-1940/Dam/3-7",
      "https://commons.wikimedia.org/wiki/Category:Dam_5-7,_Amsterdam",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012168116",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012179183",
    ],
  },
});
