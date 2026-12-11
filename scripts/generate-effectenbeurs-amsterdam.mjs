// Effectenbeurs, Amsterdam. Lokaal +X langs het Beursplein naar de
// Papenbrugsteeg, +Y naar de Warmoesstraat. Alle hoogtes boven NAP +1,30 m.
import { box, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "effectenbeurs-amsterdam";
const BASE = -0.5;
const GROUND_NAP = 1.3;
const ORIGIN = [121558.207, 487519.102];
const AXIS = [-0.6877, -0.726];
const BAG_ID = "NL.IMBAG.Pand.0363100012165051";
const GROUND_POINTS = [[5, -2.7], [32, -2.7], [55, -2.7], [77, -2.7]];
const FOOTPRINT = [
  [0, 0], [12.04, 0.1], [25.49, 1.07], [38.53, 0.71], [38.52, -0.15],
  [40.28, -0.16], [40.28, -0.5], [51.92, -0.58], [51.92, -0.24],
  [53.68, -0.25], [53.69, 0.49], [83.46, 0.01], [83.48, 2.55],
  [84.78, 4.61], [84.81, 7.08], [83.61, 9.17], [83.59, 11.75],
  [83.18, 11.78], [82.07, 15.36], [78.01, 31.88], [76.81, 32.98],
  [76.89, 40.26], [26.8, 40.72], [26.08, 41.13], [16.6, 40.94],
  [16.6, 41.49], [8.91, 41.57], [8.91, 41.02], [3.1, 41.34],
  [-9.6, 40.92], [-5.98, 26.32], [-6.6, 26.16], [-4.4, 17.51],
  [-3.65, 17.7],
];

const wall = (x0, x1, y0, y1, top) => box(x0, y0, BASE, x1, y1, top);
const level = ([x0, x1, y0, y1], z) => ring3(rect(x0, y0, x1, y1), z);
const loft = (lower, z0, upper, z1) => hull([...level(lower, z0), ...level(upper, z1)]);
const EAVE = 21.1;
const TURRET_TOP = 39;

function pitchedAlongX(rectangle, eaves, ridgeY, ridgeZ, hip = 0) {
  const [x0, x1, y0, y1] = rectangle;
  return hull([
    ...level(rectangle, BASE),
    ...ring3([[x0, y0], [x1, y0]], eaves[0]),
    ...ring3([[x0, y1], [x1, y1]], eaves[1]),
    [x0 + hip, ridgeY, ridgeZ], [x1 - hip, ridgeY, ridgeZ],
  ]);
}

function pitchedAlongY(rectangle, eave, ridgeZ) {
  const [x0, x1, y0, y1] = rectangle;
  const centre = (x0 + x1) / 2;
  return hull([...level(rectangle, BASE), ...level(rectangle, eave),
    [centre, y0, ridgeZ], [centre, y1, ridgeZ]]);
}

// De gevelvleugels langs het Beursplein met doorgaande nok en
// afzonderlijke schild- en tentdaken op de uitspringende paviljoens.
const frontWing = [
  pitchedAlongX([-1, 17.6, -0.6, 12.0], [19.9, 20.9], 5.35, 25.35, 2.7),
  pitchedAlongX([12.2, 83.3, -0.8, 12.65], [EAVE, 22.35], 5.77, 28.12, 3.75),
  pitchedAlongX([10.95, 22.1, 0.05, 12.05], [20.8, 21.2], 5.17, 27.1, 4.55),
  pitchedAlongX([70.45, 85.1, -0.2, 13.55], [21.75, 21.5], 5.92, 29.0, 6.05),
];

// De glazen beurszaal, de lagere achtervleugel en de overdekte
// lichthoven aan de noordzijde. Rechts volgen de daken de schuine steeg.
const tradingHall = [
  wall(24.6, 68.2, 11.7, 18.85, 24.15),
  pitchedAlongX([25.9, 68.0, 17.85, 36.6], [24.42, 22.38], 25.15, 31.35),
  wall(24.15, 74.4, 35.6, 41.2, 16.15),
  pitchedAlongX([23.55, 74.8, 34.0, 39.0], [22.25, 16.2], 35.0, 22.45, 0.7),
  wall(66.9, 78.9, 10.1, 38.8, 18.0),
  wall(67.65, 75.24, 11.0, 34.7, 24.1),
  pitchedAlongY([73.2, 80.9, 10.45, 31.85], 18.9, 24.4),
  wall(74.0, 79.0, 32.45, 40.6, 17.95),
];
const northWing = [
  wall(-4.4, 24.9, 9.0, 33.65, 19.7),
  wall(-0.2, 18.1, 9.7, 19.35, 23.8),
  pitchedAlongY([4.75, 10.1, 15.5, 28.8], 19.9, 21.6),
  wall(16.2, 26.2, 17.35, 33.8, 22.85),
  wall(-8.9, 27.2, 32.2, 41.8, 14.72),
  pitchedAlongX([-10.1, 27.1, 28.8, 41.7], [18.65, 14.72], 33.2, 23.52, 1.7),
  pitchedAlongX([-10.15, 4.1, 36.0, 41.45], [19.6, 17.8], 38.15, 21.65, 1.1),
  wall(-7.6, 4.28, 26.15, 36.3, 21.2),
];
for (const x of [-7.3, 1.28]) {
  northWing.push(wall(x - 0.48, x + 0.48, 37.6, 38.83, 23.33));
}
for (const [x0, x1, y0, y1, top] of [
  [2.4, 8.6, 17.9, 20.5, 22.6], [20.3, 25.3, 13.8, 17.5, 26.2],
  [22.5, 28.0, 10.8, 13.7, 26.45], [34.5, 39.3, 14.8, 17.4, 25.45],
  [44.8, 49.05, 13.75, 17.35, 25.55], [53.9, 57.15, 14.0, 17.75, 25.6],
  [62.5, 66.7, 14.15, 17.65, 25.7], [70.55, 72.65, 12.4, 25.4, 27.15],
]) {
  tradingHall.push(wall(x0, x1, y0, y1, top));
}
for (const x of [30.5, 34.6, 39.0, 43.4, 47.8, 52.15, 56.55, 61.0, 65.2]) {
  tradingHall.push(pitchedAlongY([x - 1.13, x + 1.13, 11.8, 15.5], 24.15, 25.05));
}

// Plaats een gevelprofiel langs een lijn, met het gebouw links van de gevel.
function face(a, b) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const dx = (b[0] - a[0]) / length;
  const dy = (b[1] - a[1]) / length;
  return {
    length,
    at: (s, z, depth) => [a[0] + dx * s - dy * depth, a[1] + dy * s + dx * depth, z],
  };
}

const details = [];
const cuts = [];
function relief(f, s0, s1, bottom, top, depth, seat = 0.48) {
  const profile = [[s0, bottom], [s1, bottom], [s0, top], [s1, top]];
  details.push(hull([
    ...profile.map(([s, z]) => f.at(s, z, seat)),
    ...profile.map(([s, z]) => f.at(s, z === bottom ? z + depth + seat + 0.12 : z, -depth)),
  ]));
}

function niche(f, centre, width, lo, hi, arched = false, depth = 0.36) {
  const r = width / 2;
  const points = [[centre - r, lo], [centre + r, lo]];
  if (arched) {
    const rise = Math.min(r, (hi - lo) * 0.48);
    for (let i = 0; i <= 8; i++) {
      const t = i * Math.PI / 8;
      points.push([centre + r * Math.cos(t), hi - rise + rise * Math.sin(t)]);
    }
  } else {
    points.push([centre + r, hi], [centre - r, hi]);
  }
  cuts.push(hull([
    ...points.map(([s, z]) => f.at(s, z === lo ? z : z + 1.17, -1.05)),
    ...points.map(([s, z]) => f.at(s, Math.max(lo, z - depth * 1.12), depth)),
  ]));
}

const frontage = [
  { a: [0, 0], b: [12.04, 0.1], bays: 3, z: 19.9 },
  { a: [12.04, 0.1], b: [25.49, 1.07], bays: 3, z: 20.4, door: 0 },
  { a: [25.49, 1.07], b: [38.53, 0.71], bays: 4, z: EAVE },
  { a: [38.52, -0.15], b: [53.68, -0.25], bays: 3, z: EAVE, centre: true },
  { a: [53.69, 0.49], b: [72.1, 0.19], bays: 6, z: EAVE, door: 3 },
  { a: [72.1, 0.19], b: [83.46, 0.01], bays: 3, z: 21.75 },
];
for (const row of frontage) {
  const f = face(row.a, row.b);
  const step = f.length / row.bays;
  const rise = row.z - EAVE;
  for (let i = 0; i < row.bays; i++) {
    const s = (i + 0.5) * step;
    const door = row.centre || row.door === i;
    niche(f, s, step * (door ? 0.59 : 0.60), door ? 0.1 : 0.85, door ? 3.95 : 3.15, door, door ? 0.56 : 0.37);
    for (const [lo, hi] of [[4.8, 9.15], [10.26, 14.67]]) {
      niche(f, s, step * 0.61, lo + rise * 0.26, (row.centre && hi === 9.15 ? 8.15 : hi) + rise * 0.36, false, 0.47);
      relief(f, s - step * 0.36, s + step * 0.36, lo - 0.68, lo + 0.25, 0.21);
    }
    for (const d of [-0.17, 0.17]) niche(f, s + step * d, step * 0.26, 16.25 + rise, 19.2 + rise);
    relief(f, i * step - 0.35, i * step + 0.35, 3.55, row.z - 0.55, row.centre ? 0.42 : 0.21);
  }
  relief(f, 0.04, f.length - 0.04, 3.11, 4.05, 0.25);
  relief(f, 0.04, f.length - 0.04, 14.9 + rise, 15.85 + rise, 0.29);
  relief(f, 0.04, f.length - 0.04, row.z - 1.25, row.z + 0.05, 0.41);
}

const centralFace = face([39.12, -0.39], [53.42, -0.49]);
const half = centralFace.length / 2;
const pediment = [[0, 20.25], [centralFace.length, 20.25], [half, 25.95]];
details.push(hull(pediment.flatMap(([s, z]) => [centralFace.at(s, z, z === 20.25 ? 0.55 : 0.2), centralFace.at(s, z, 5.15)])));
for (const [offset, height] of [[-4.45, 0.96], [-2.7, 1.43], [-0.6, 2.1], [1.32, 1.65], [3.55, 1.35]]) {
  relief(centralFace, half + offset - 0.45, half + offset + 0.45, 21.22, 21.22 + height, 0.1, 0.22);
}
relief(centralFace, 1.15, centralFace.length - 1.2, 8.62, 9.89, 0.56);
for (const s of [2.0, 5.6, 9.2, 12.8]) {
  relief(centralFace, s - 0.33, s + 0.33, 7.25, 9.89, 0.52);
}

// Dakkapellen aan het plein staan in herkenbare rijen, aan beide kanten
// van het fronton. Het dak van iedere kapel blijft met de hoofdkap verbonden.
for (const [x, y, top] of [
  [4.1, 3.2, 24.2], [8.8, 3.2, 24.6], [13.3, 3.4, 25.25], [21.6, 3.8, 26.5],
  [26.4, 3.2, 26.5], [30.95, 3.1, 26.6], [35.55, 3.0, 26.8],
  [54.25, 3.0, 26.8], [59.3, 3.0, 26.7], [64.65, 3.1, 26.7], [69.55, 3.15, 27.1],
  [74.9, 3.1, 27.5], [81.0, 3.15, 26.65], [25.85, 7.85, 28.65], [34.85, 7.5, 28.85],
  [54.15, 7.65, 28.7], [64.3, 7.6, 28.45],
]) {
  frontWing.push(pitchedAlongY([x - 0.79, x + 0.79, y, y + 2.2], top - 1.05, top));
  relief(face([x - 0.79, y], [x + 0.79, y]), 0.35, 1.24, top - 1.98, top - 1.23, 0.14, 0.28);
}

function towerRoof(x, y, z, peak, width) {
  const crown = (w, c) => [
    [x - w + c, y - w], [x + w - c, y - w], [x + w, y - w + c],
    [x + w, y + w - c], [x + w - c, y + w], [x - w + c, y + w],
    [x - w, y + w - c], [x - w, y - w + c],
  ];
  const rings = [
    [width, 0.32 * width, z], [width * 0.89, 0.34 * width, z + (peak - z) * 0.36],
    [width * 0.62, 0.27 * width, z + (peak - z) * 0.7],
    [width * 0.28, 0.12 * width, z + (peak - z) * 0.91],
    [0.12, 0.05, peak],
  ];
  return union(rings.slice(1).map(([r1, c1, z1], i) => {
    const [r0, c0, z0] = rings[i];
    return hull([...ring3(crown(r0, c0), z0), ...ring3(crown(r1, c1), z1)]);
  }));
}

function turret({ x, y, baseWidth, belt, eave, top, main = false }) {
  const square = (w) => [x - w, x + w, y - w, y + w];
  const r = baseWidth / 2;
  frontWing.push(
    wall(...square(r), belt + 0.02),
    loft(square(r), belt - 0.82, square(r + 0.22), belt - 0.51),
    loft(square(r + 0.22), belt - 0.51, square(r * 0.89), belt + 0.6),
    wall(...square(r * 0.88), eave),
    towerRoof(x, y, eave - 0.04, top, r * 0.87),
  );
  if (baseWidth < 2.1) return;
  for (const [size, low, high, count] of main
    ? [[r * 0.88, 34.05, 35.75, 3], [r, 29.45, 31.23, 3]]
    : [[r * 0.88, eave - 1.62, eave - 0.40, 2]]) {
    const corners = rect(x - size, y - size, x + size, y + size);
    for (let i = 0; i < corners.length; i++) {
      if (main && size === r && i % 2 !== 0) continue;
      const f = face(corners[i], corners[(i + 1) % corners.length]);
      for (let k = 1; k <= count; k++) niche(f, f.length * k / (count + 1), main ? 0.92 : 0.67, low, high, main, 0.28);
    }
  }
}

for (const [x, y, w, belt, eave, top] of [
  [1.23, 4.72, 2.02, 24.0, 26.01, 27.64],
  [16.5, 5.26, 2.55, 27.05, 28.47, 30.27],
  [60.67, 5.89, 2.63, 28.7, 30.42, 32.55],
  [76.92, 5.95, 3.07, 29.55, 31.75, 33.92],
]) turret({ x, y, baseWidth: w, belt, eave, top });
turret({ x: 45.98, y: 7.12, baseWidth: 5.75, belt: 32.82, eave: 36.43, top: TURRET_TOP, main: true });
for (const x of [42.21, 49.75]) {
  // Twee lagere hoekpaviljoentjes bij de grote koperen opbouw.
  frontWing.push(wall(x - 0.83, x + 0.83, 6.2, 8.47, 31.45),
    towerRoof(x, 7.33, 31.41, 32.53, 0.82));
}

// Warmoesstraat: erkers op consoles en doorgaande ramen op de begane grond.
// Papenbrugsteeg: teruglopende rooilijn, brede puien en gemetselde lisenen.
const rear = face([76.86, 40.27], [26.59, 40.84]);
for (const s of [4.7, 10.1, 15.3, 20.6, 25.8, 31.0, 36.3, 41.55, 46.8]) {
  niche(rear, s, 3.12, 0.72, 4.34);
  relief(rear, s - 1.48, s + 1.48, 5.32, 14.55, 0.64);
  for (const z of [6.8, 10.7]) {
    for (const offset of [-0.62, 0.62]) niche(rear, s + offset, 0.94, z, z + 2.72, false, 0.44);
  }
}
relief(rear, 0.2, rear.length - 0.2, 13.9, 16.02, 0.42);

for (const [a, b, count, high, stringcourse = true] of [
  [[83.62, 9.19], [82.06, 15.36], 2, 19.0],
  [[82.06, 15.36], [78.04, 31.9], 4, 16.9],
  [[76.82, 33.3], [76.91, 40.26], 2, 16.9],
  [[26.59, 40.84], [9.18, 41.25], 4, 15.32],
  [[8.81, 41.22], [-9.35, 40.89], 4, 16.15],
  [[-9.36, 40.75], [-6.0, 26.26], 3, 18.2],
  [[-6.15, 25.98], [-4.20, 17.74], 2, 16.4],
  [[-3.52, 17.55], [0.02, 0.25], 4, 17.75, false],
]) {
  const f = face(a, b);
  const spacing = f.length / count;
  for (let i = 0; i < count; i++) {
    const centre = (i + 0.5) * spacing;
    niche(f, centre, spacing * 0.66, 0.85, 4.2, false, 0.4);
    for (const [lo, hi] of [[5.15, 8.38], [9.45, 12.7], [13.7, high - 0.55]]) {
      for (const k of [-0.19, 0.19]) niche(f, centre + k * spacing, spacing * 0.29, lo, hi);
    }
  }
  if (stringcourse) relief(f, 0.25, f.length - 0.25, 3.95, 5.05, 0.22);
}

// De gebogen hoek aan Papenbrugsteeg met vlakke kroonlijst en hoge erker.
const corner = face([83.45, 2.6], [83.52, 9.22]);
details.push(hull([
  corner.at(1.35, 4.65, 0.48), corner.at(5.25, 4.65, 0.48),
  corner.at(3.35, 7.30, -1.64), corner.at(3.35, 15.5, -1.64),
  corner.at(1.35, 15.5, 0.48), corner.at(5.25, 15.5, 0.48),
]));

const outline = prism(FOOTPRINT, BASE, 40);
const body = union([prism(FOOTPRINT, BASE, 14.6), ...frontWing, ...tradingHall, ...northWing]).intersect(outline);
const solid = union([body, ...details]).subtract(union(cuts));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.volume() <= 0) {
  throw new Error("De Effectenbeurs moet één gesloten printvolume vormen");
}

await writeLandmark({
  slug: SLUG,
  title: "Effectenbeurs Amsterdam",
  nodes: [["building:Beursgebouw", solid]],
  base: BASE,
  catalog: {
    name: "Effectenbeurs",
    origin: ORIGIN,
    xAxis: AXIS,
    groundHeight: 44.10, // Laagste PDOK-sample, ellipsoïdische hoogte.
    groundSamplePoints: GROUND_POINTS,
    replacesBuildings: [BAG_ID],
    description: "Oorsprong op straatniveau aan het noordelijke uiteinde van de Beurspleingevel. +X loopt langs de gevel naar de Papenbrugsteeg en +Y naar de Warmoesstraat.",
    realWorld: { groundNapM: GROUND_NAP, frontLengthM: 83.46, lanternTopM: TURRET_TOP, hallRidgeM: 31.35 },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/518417",
      "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6840",
      "https://amsterdamopdekaart.nl/1850-1940/Beursplein/Effectenbeurs",
      "https://commons.wikimedia.org/wiki/Category:Beursplein_5,_Amsterdam",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012165051",
    ],
  },
});
