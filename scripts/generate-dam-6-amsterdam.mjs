// Dam 6 (Amsterdam), hoek Nieuwendijk.
// node scripts/generate-dam-6-amsterdam.mjs --scale 100
// +X loopt langs de Dam naar de Nieuwendijk. Z = 0 ligt op circa NAP +2,4 m.
import { box, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "dam-6-amsterdam";
const BASE = -0.5;
const ORIGIN = [121302.355, 487413.815];
const AXIS = [6.768, -3.107].map((v) => v / Math.hypot(6.768, 3.107));
const GROUND_POINTS = [[1.5, -2.0], [4, -2.0], [6.8, -2.0], [11.1, 4]];
const BAG_ID = "NL.IMBAG.Pand.0363100012175387";
const EAVE = 13.85;
const RIDGE = 18.64;
const CORNER = [[7.44, 0.17], [7.82, 0.38], [8.16, 0.65], [8.45, 0.99], [8.68, 1.38], [8.83, 1.80]];
const FOOTPRINT = [
  [0, 0], [0.054, -0.059], [1.959, -0.042], [1.958, 0.129], [7.177, 0.17],
  [7.178, -0.001], [7.447, 0], ...CORNER, [8.957, 1.783], [8.98, 1.959],
  [8.853, 1.977], [8.889, 2.254], [8.73, 2.276], [9.373, 7.092],
  [9.532, 7.072], [9.568, 7.349], [9.697, 7.332], [9.727, 7.595], [-0.282, 6.84],
];

const mass = [prism(FOOTPRINT, BASE, EAVE)];
const details = [];
const cuts = [];
const mainEave = [[-0.18, 0.16], [7.86, 0.46], [8.64, 2.48], [9.52, 7.5], [-0.31, 6.87]];
const shoulder = [[-0.08, 1.63], [6.94, 1.65], [7.20, 2.70], [7.93, 6.85], [-0.24, 6.48]];
mass.push(
  hull([...ring3(mainEave, BASE), ...ring3(mainEave, EAVE), ...ring3(shoulder, 16.83),
    [-0.16, 4.06, RIDGE], [5.55, 4.20, RIDGE]]),
  box(0.52, 3.61, BASE, 1.17, 4.53, 18.84),
  box(4.81, 5.86, BASE, 5.78, 6.65, 16.74),
);

function face(a, b) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const x = (b[0] - a[0]) / length, y = (b[1] - a[1]) / length;
  return { length, at: (s, z, depth) => [a[0] + x * s - y * depth, a[1] + y * s + x * depth, z] };
}

function recess(f, points, depth, reach = 0.79) {
  const bottom = Math.min(...points.map(([, z]) => z));
  cuts.push(hull([
    ...points.map(([s, z]) => f.at(s, z === bottom ? z : z + reach * 1.33, -reach)),
    ...points.map(([s, z]) => f.at(s, Math.max(bottom, z - depth * 1.33), depth)),
  ]));
}

function opening(f, s, w, low, high, depth = 0.43, rise = 0, reach) {
  const r = w / 2;
  const outline = rise ? [[s - r, low], [s + r, low], ...Array.from({ length: 10 }, (_, i) => {
    const t = i * Math.PI / 9;
    return [s + r * Math.cos(t), high - rise + rise * Math.sin(t)];
  })] : rect(s - r, low, s + r, high);
  recess(f, outline, depth, reach);
}

function band(f, a, b, low, high, projection, seat = 0.40) {
  const lift = (projection + seat) * 1.27;
  const inside = Math.min(low, high - lift - 0.085);
  details.push(hull([
    ...rect(a, inside, b, high).map(([s, z]) => f.at(s, z, seat)),
    ...rect(a, inside + lift, b, high).map(([s, z]) => f.at(s, z, -projection)),
  ]));
}

const dam = face([0.06, 0.14], CORNER[0]);
const curved = CORNER.slice(1).map((b, i) => face(CORNER[i], b));
const corner = face(CORNER[0], CORNER.at(-1));
const side = face([8.74, 2.26], [9.44, 7.38]);

// Drie doorlopende gevelbanden en de uitkragende kroonlijst lopen
// in korte schuine segmenten om de afgeronde hoek.
for (const f of [dam, ...curved, side]) {
  const edge = f === dam ? 0.0 : -0.085;
  const end = f === side ? f.length : f.length + 0.085;
  for (const [lo, hi, depth] of [[4.31, 4.95, 0.23], [8.03, 8.86, 0.25],
    [11.00, 11.83, 0.24], [13.19, 14.10, 0.41]]) band(f, edge, end, lo, hi, depth);
  band(f, edge, end, 13.82, 14.53, 0.29);
}

// Gesloten attiek met verdiept paneelreliëf. De doorlopende voet
// draagt ook op stadskaartschaal de smalle afdekking.
for (const f of [dam, ...curved, side]) {
  band(f, -0.07, f.length + 0.07, 13.83, 15.03, 0.24, 0.75);
}
for (const [f, cells] of [[dam, [1.22, 3.65, 6.08]], [side, [1.03, 3.59]]]) {
  for (const s of cells) opening(f, s, 1.75, 14.27, 14.88, 0.15, 0, 0.53);
}
opening(corner, corner.length / 2, 1.23, 14.27, 14.85, 0.15, 0, 0.73);

// De winkelpui heeft aan de Dam een smalle deur, een grote etalage
// en op de gebogen hoek een ronde boog boven de entree.
opening(dam, 0.87, 0.91, 0.13, 3.43, 0.64);
opening(dam, 4.11, 4.54, 0.31, 4.04, 0.70);
opening(side, 2.56, 4.13, 0.36, 4.05, 0.64);
opening(corner, corner.length / 2, 1.31, 0.08, 4.04, 0.67, 0.57, 0.90);

const upper = [[5.15, 7.96], [9.10, 11.18], [12.13, 13.44]];
for (const [f, centres] of [[dam, [1.22, 3.62, 6.02]], [side, [1.15, 3.56]], [corner, [corner.length / 2]]]) {
  for (const s of centres) {
    for (const [i, [lo, hi]] of upper.entries()) {
      const w = f === corner ? 1.12 : 1.47;
      opening(f, s, w, lo, hi, f === corner ? 0.69 : 0.50);
      band(f, s - w / 2 - 0.12, s + w / 2 + 0.12, lo - 0.44, lo + 0.06, 0.16, 0.24);
      if (f !== corner && i === 2) {
        band(f, s - 0.15, s + 0.15, lo - 0.50, lo - 0.05, 0.21, 0.14);
      }
    }
  }
}

// Middenas aan de Dam met klassiek fronton, pilasters en een balkon.
for (const x of [2.77, 4.50]) {
  band(dam, x - 0.085, x + 0.085, 5.02, 8.45, 0.17, 0.27);
  band(dam, x - 0.10, x + 0.10, 8.85, 11.46, 0.23, 0.25);
  band(dam, x - 0.19, x + 0.19, 10.96, 11.55, 0.24, 0.24);
}
details.push(hull([
  dam.at(2.67, 7.83, 0.27), dam.at(4.60, 7.83, 0.27), dam.at(3.63, 8.96, 0.25),
  dam.at(2.73, 8.52, -0.26), dam.at(4.53, 8.52, -0.26), dam.at(3.63, 8.96, -0.24),
]));
band(dam, 2.69, 4.55, 11.31, 12.22, 0.52, 0.39);
for (const f of [dam, side]) {
  for (const x of [0.42, 2.10, 3.78, 5.41, 6.89].filter((s) => s < f.length - 0.18)) {
    band(f, x - 0.115, x + 0.115, 13.21, 13.97, 0.31, 0.23);
  }
}

// Sobere achtergevel en de gesloten bouwmuur naar Dam 8.
const rear = face([9.53, 7.58], [-0.28, 6.84]);
for (const s of [1.41, 4.37, 7.38]) {
  for (const [lo, hi] of [[5.11, 7.90], [9.16, 11.05], [12.23, 13.35]]) opening(rear, s, 1.07, lo, hi, 0.33);
}
const outline = prism(FOOTPRINT, BASE, 21);
const solid = union([union(mass).intersect(outline), ...details]).subtract(union(cuts));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.volume() <= 0) {
  throw new Error("Dam 6 moet één gesloten printvolume vormen");
}

await writeLandmark({
  slug: SLUG,
  title: "Dam 6 Amsterdam",
  nodes: [["building:Hoekpand Nieuwendijk", solid]],
  base: BASE,
  catalog: {
    name: "Dam 6",
    origin: ORIGIN,
    xAxis: AXIS,
    groundHeight: 45.26,
    groundSamplePoints: GROUND_POINTS,
    replacesBuildings: [BAG_ID],
    description: "Historisch winkelwoonhuis op de hoek van Dam en Nieuwendijk met een gebogen entree, omlijste middenas en mansardekap.",
    realWorld: { groundNapM: 2.40, corniceHeightM: EAVE, roofRidgeM: RIDGE },
    sources: [
      "https://data.amsterdam.nl/monumenten/ed3a00b6-0750-40fd-a0e4-96ac6b8dc53b",
      "https://www.amsterdamopdekaart.nl/1850-1940/Dam/6",
      "https://commons.wikimedia.org/wiki/Category:Dam_6,_Amsterdam",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175387",
    ],
  },
});
