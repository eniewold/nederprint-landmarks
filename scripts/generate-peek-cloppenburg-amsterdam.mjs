// Peek & Cloppenburg aan Dam 20. +X loopt langs de Dam van Rokin
// naar Kalverstraat en +Y naar de Kromelleboogsteeg. Z boven NAP +2,06 m.
import { box, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "peek-cloppenburg-amsterdam";
const BASE = -0.5;
const GROUND_NAP = 2.06;
const ORIGIN = [121327.313, 487311.285];
const AXIS = [-0.997, 0.0774];
const GROUND_POINTS = [[4, -2.7], [14, -2.7], [24, -2.7], [37, -2.7]];
const BAG_ID = "NL.IMBAG.Pand.0363100012175378";
const EAVE = 23.64;
const RIDGE = 31.27;
const VENT_TOP = 33.30;
const FRONT_WIDTH = 43.09;
const FOOTPRINT = [
  [-0.51, 18.58], [0, 0], [1.38, -0.26], [15.07, 0], [15.43, -0.51],
  [27.64, -0.52], [27.94, -0.01], [43.09, -0.01], [43.36, 16.46],
  [23.07, 16.62], [21.89, 20.95], [20.59, 23.54], [19.02, 25.5],
  [16.04, 27.79], [12.56, 29.14], [6.0, 30.17], [-0.52, 30.18],
  [-0.51, 25.82], [-0.01, 25.82], [-0.01, 24.25], [-0.51, 24.24],
];

const wall = (x0, x1, y0, y1, top) => box(x0, y0, BASE, x1, y1, top);
const level = ([x0, x1, y0, y1], z) => ring3(rect(x0, y0, x1, y1), z);
const loft = (lower, z0, upper, z1) => hull([...level(lower, z0), ...level(upper, z1)]);

function hipAlongX(rectangle, eave, ridgeY, ridge, ridgeX0, ridgeX1) {
  return hull([...level(rectangle, BASE), ...level(rectangle, eave),
    [ridgeX0, ridgeY, ridge], [ridgeX1, ridgeY, ridge]]);
}

function hipAlongY(rectangle, eave, ridgeX, ridge, ridgeY0, ridgeY1) {
  return hull([...level(rectangle, BASE), ...level(rectangle, eave),
    [ridgeX, ridgeY0, ridge], [ridgeX, ridgeY1, ridge]]);
}

// Twee lange schildkappen met een kilgoot in de hoek van het L-vormige dak.
// De lage zone achter de nok heeft een plat dak en afzonderlijke opstanden.
const mass = [
  prism(FOOTPRINT, BASE, 14.45),
  wall(15.05, 27.97, -0.56, 1.65, EAVE),
  hipAlongX([-0.65, 43.43, -0.05, 16.71], EAVE - 0.02, 7.99, RIDGE, 7.47, 35.05),
  hipAlongY([-0.58, 15.18, 0, 30.22], EAVE - 0.02, 7.68, RIDGE, 7.45, 22.09),
  wall(10.3, 27.1, 8.53, 16.61, 30.37),
  wall(9.3, 14.6, 9.0, 18.85, 27.99),
  wall(13.13, 16.15, 11.12, 16.65, 28.8),
  wall(10.25, 14.75, 18.8, 24.88, 25.45),
  wall(13.2, 23.25, 16.45, 28.95, 17.28),
  loft([12.7, 17.0, 17.0, 29.5], 17.25, [12.7, 13.45, 17.25, 28.1], 23.32),
  wall(4.0, 13.42, 26.64, 30.22, 23.42),
];

for (const [x0, x1, y0, y1, z] of [
  [11.05, 12.62, 9.68, 15.38, 30.3], [11.17, 12.93, 16.1, 19.62, 30.13],
  [18.4, 21.1, 14.87, 16.3, 30.94], [22.12, 24.9, 14.88, 16.28, 30.89],
  [13.28, 15.21, 16.20, 17.35, 28.0], [15.85, 18.08, 20.52, 22.3, 19.25],
  [8.78, 11.67, 24.35, 26.19, 28.72], [30.59, 33.25, 13.33, 15.64, 25.01],
]) mass.push(wall(x0, x1, y0, y1, z));

function vent(x, y, top) {
  const boxAt = (r) => [x - r, x + r, y - r, y + r];
  return [
    wall(...boxAt(0.82), top - 0.58),
    loft(boxAt(0.82), top - 0.86, boxAt(1.0), top - 0.61),
    loft(boxAt(1.0), top - 0.61, boxAt(0.17), top),
  ];
}
mass.push(...vent(7.68, 21.5, VENT_TOP), ...vent(34.85, 8.10, 33.16));

// Gevelstelsel is positief naar binnen. Cordonlijsten en balustrades
// zijn verankerd met schuine ondervlakken, ook langs de gebogen achtergevel.
function face(a, b) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const dx = (b[0] - a[0]) / length;
  const dy = (b[1] - a[1]) / length;
  return { length, at: (s, z, depth) => [a[0] + dx * s - dy * depth, a[1] + dy * s + dx * depth, z] };
}
const details = [];
const cuts = [];

function corbel(f, s0, s1, lo, hi, out, seat = 0.45) {
  const profile = [[s0, lo], [s1, lo], [s0, hi], [s1, hi]];
  details.push(hull([
    ...profile.map(([s, z]) => f.at(s, z, seat)),
    ...profile.map(([s, z]) => f.at(s, z === lo ? z + out + seat + 0.15 : z, -out)),
  ]));
}

function recess(f, points, depth, reach = 0.84) {
  const bottom = Math.min(...points.map(([, z]) => z));
  cuts.push(hull([
    ...points.map(([s, z]) => f.at(s, z === bottom ? z : z + reach * 1.15, -reach)),
    ...points.map(([s, z]) => f.at(s, Math.max(bottom, z - depth * 1.15), depth)),
  ]));
}

function window(f, centre, width, lo, hi, arch = false, depth = 0.37) {
  const r = width / 2;
  const shape = [[centre - r, lo], [centre + r, lo]];
  if (arch) {
    const rise = Math.min(r, (hi - lo) * 0.5);
    for (let i = 0; i <= 8; i++) {
      const t = i * Math.PI / 8;
      shape.push([centre + r * Math.cos(t), hi - rise + rise * Math.sin(t)]);
    }
  } else {
    shape.push([centre + r, hi], [centre - r, hi]);
  }
  recess(f, shape, depth);
}

function oculus(f, centre, z, radius) {
  recess(f, Array.from({ length: 28 }, (_, i) => {
    const angle = i * Math.PI / 14;
    return [centre + radius * Math.cos(angle), z + radius * Math.sin(angle)];
  }), 0.51);
}

function bays(f, count, { entrance = -1, paired = true, capitals = false, plinth = true, seat = 0.45 } = {}) {
  const step = f.length / count;
  for (let i = 0; i < count; i++) {
    const s = (i + 0.5) * step;
    const door = i === entrance;
    window(f, s, step * (door ? 0.87 : 0.75), door ? 0.16 : 0.62, door ? 4.68 : 4.18, door, door ? 0.66 : 0.46);
    for (const [lo, hi] of [[6.05, 9.7], [11.85, 14.65], [16.22, 18.9], [20.19, 22.48]]) {
      if (paired) {
        for (const d of [-0.163, 0.163]) window(f, s + d * step, step * 0.26, lo, hi, false, 0.45);
      } else {
        window(f, s, step * 0.51, lo, hi);
      }
    }
    if (i !== 0) corbel(f, i * step - 0.36, i * step + 0.36, 5.29, 23.47, capitals ? 0.30 : 0.16);
    if (capitals) {
      corbel(f, s - step * 0.38, s + step * 0.38, 10.22 - seat, 11.0, 0.31, seat);
      // Drie blind uitgewerkte velden suggereren de balusters zonder losse spijlen.
      for (const d of [-0.22, 0, 0.22]) window(f, s + d * step, step * 0.112, 10.1, 10.67, false, 0.08);
    }
  }
  if (plinth) corbel(f, 0.13, f.length - 0.13, 5.13 - seat, 5.65, 0.24, seat);
  corbel(f, 0.08, f.length - 0.08, 23.13 - seat, EAVE + 0.12, 0.33, seat);
}

// Dam. Elf traveeën, waaronder de drie van het centrale risaliet.
const damEast = face([0.3, -0.063], [15.23, -0.028]);
const damCentre = face([15.20, -0.508], [27.83, -0.516]);
const damWest = face([27.82, -0.026], [43.06, -0.027]);
bays(damEast, 4, { capitals: true });
bays(damCentre, 3, { entrance: 1 });
bays(damWest, 4, { capitals: true });
for (const [x, span] of [[1.52, 0.79], [14.93, 0.97], [27.95, 0.97], [41.44, 0.79]]) {
  corbel(face([x - span / 2, -0.075], [x + span / 2, -0.075]), 0, span, 5.55, 23.28, 0.23);
}
const centre = damCentre.length / 2;
const fronton = [[0.38, EAVE - 1.4], [damCentre.length - 0.4, EAVE - 1.4],
  [damCentre.length - 0.4, 26.55], [centre, 28.66], [0.38, 26.55]];
details.push(hull(fronton.flatMap(([s, z]) => [damCentre.at(s, z, 0.20), damCentre.at(s, z, 3.05)])));
oculus(damCentre, centre, 24.46, 1.53);
for (const s of [centre - 3.74, centre + 3.74]) window(damCentre, s, 1.42, 23.90, 25.37);
corbel(damCentre, centre - 2.95, centre + 2.95, 26.05, 26.98, 0.22);
for (const [centreOffset, height] of [[-1.68, 0.54], [-0.58, 0.76], [0.55, 0.76], [1.64, 0.54]]) {
  corbel(damCentre, centre + centreOffset - 0.34, centre + centreOffset + 0.34,
    26.7, 26.7 + height, 0.10, 0.19);
}
for (const s of [2.4, centre, damCentre.length - 2.4]) {
  corbel(damCentre, s - 0.96, s + 0.96, 10.13, 11.26, 0.24);
}

// Rokin. Het drie traveeën brede risaliet eindigt aan de steeg in een tuitgevel.
const rokinFront = face([-0.54, 19.55], [-0.035, 0.2]);
const rokinRear = face([-0.5, 30.12], [-0.52, 19.46]);
bays(rokinFront, 6, { entrance: 4, capitals: true });
bays(rokinRear, 3, { entrance: 1, capitals: true, seat: 0.72 });
const gableCentre = 3.42;
const rokinGable = [[0.31, EAVE - 1.38], [6.52, EAVE - 1.38], [6.52, 24.44],
  [gableCentre, 28.33], [0.31, 24.44]];
details.push(hull(rokinGable.flatMap(([s, z]) => [rokinRear.at(s, z, z === EAVE - 1.38 ? 0.86 : 0.16), rokinRear.at(s, z, 3.1)])));
corbel(rokinRear, gableCentre - 0.34, gableCentre + 0.34, 27.92, 28.74, 0.11, 0.22);
window(rokinRear, gableCentre, 1.44, 24.78, 26.25);
for (const s of [1.74, 5.10]) window(rokinRear, s, 0.70, 24.72, 25.51);

// Kalverstraat en Kromelleboogsteeg. De winkelpuien lopen de hoek om;
// de achtergevel volgt de kromme rooilijn en heeft een onregelmatig ritme.
const kalverstraat = face([43.08, 0.06], [43.32, 16.38]);
bays(kalverstraat, 5, { entrance: 2, capitals: true });
const rear = [
  [[43.31, 16.42], [31.3, 16.54], 4], [[31.3, 16.54], [23.07, 16.62], 3],
  [[23.07, 16.62], [21.89, 20.95], 1, 17.28], [[21.89, 20.95], [19.02, 25.50], 2, 17.28],
  [[19.02, 25.50], [12.56, 29.14], 2, 17.55], [[12.56, 29.14], [6, 30.17], 2],
  [[6, 30.17], [-0.52, 30.18], 2],
];
for (const [a, b, count, eave = EAVE] of rear) {
  const f = face(a, b);
  for (let i = 0; i < count; i++) {
    const s = (i + 0.5) / count * f.length;
    window(f, s, f.length / count * 0.67, 0.68, 3.95, i === 1);
    for (const [lo, hi] of [[6.1, 9.45], [11.68, 14.36], [16.01, 18.55], [20.22, 22.15]]) {
      if (hi < eave - 0.35) window(f, s + (i % 2 - 0.5) * 0.2, f.length / count * 0.61, lo, hi);
    }
  }
  if (count > 1) corbel(f, 0.20, f.length - 0.20, eave - 0.98, eave + 0.01, 0.26);
}

function dormer(rectangle, eave, top, direction) {
  const [x0, x1, y0, y1] = rectangle;
  const ridge = direction === "dam"
    ? [[(x0 + x1) / 2, y0, top], [(x0 + x1) / 2, y1, top]]
    : [[x0, (y0 + y1) / 2, top], [x1, (y0 + y1) / 2, top]];
  mass.push(hull([...level(rectangle, BASE), ...level(rectangle, eave), ...ridge]));
  const f = direction === "dam" ? face([x0, y0], [x1, y0])
    : direction === "rokin" ? face([x0, y1], [x0, y0]) : face([x1, y0], [x1, y1]);
  corbel(f, f.length * 0.18, f.length * 0.82, eave - 1.35, eave - 0.34, 0.15, 0.31);
}
for (const [x, y, z] of [[2.85, 2.3, 26.6], [7.85, 3.06, 28.35], [11.80, 4.20, 29.1],
  [29.85, 4.08, 28.94], [33.62, 3.15, 28.05], [38.25, 2.25, 26.5]]) {
  dormer([x - 0.86, x + 0.86, y, y + 2.32], z - 0.79, z, "dam");
}
for (const [y, z] of [[2.56, 26.6], [6.95, 28.25], [11.61, 29.4], [16.12, 29.32], [20.58, 28.85], [24.12, 26.55]]) {
  dormer([2.6, 4.77, y - 0.88, y + 0.88], z - 0.99, z, "rokin");
}
for (const [y, z] of [[3.09, 26.51], [7.63, 26.89], [12.32, 26.03]]) {
  dormer([39.0, 42.39, y - 0.83, y + 0.83], z - 0.82, z, "kalverstraat");
}

// De afgeschuinde winkelruiten laten onder elke hoek een korte galerij.
// Eén doorlopende hoekpijler draagt de bovenbouw; de plafonds lopen vanaf
// de afschuining steil op en houden beide galerijzijden open op 1:1000.
function gallery(toX) {
  const plan = [[-0.8, -0.75], [4.1, -0.75], [-0.8, 4.0]].map(([x, y]) => [toX(x), y]);
  const crown = [toX(0.78), 0.72, 6.85];
  const cavity = hull([...ring3(plan, BASE - 0.30), ...ring3(plan, 3.86), crown]);
  const [x0, x1] = [toX(-0.2), toX(1.10)].sort((a, b) => a - b);
  const pier = box(x0, -0.28, BASE - 0.32, x1, 1.13, 7.15);
  return cavity.subtract(pier);
}
const galleries = [gallery((x) => x), gallery((x) => FRONT_WIDTH - x)];

const outline = prism(FOOTPRINT, BASE, 35);
const body = union(mass).intersect(outline);
const solid = union([body, ...details]).subtract(union([...cuts, ...galleries]));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.volume() <= 0) {
  throw new Error("Dam 20 moet één gesloten printvolume vormen");
}

await writeLandmark({
  slug: SLUG,
  title: "Peek & Cloppenburg Amsterdam",
  nodes: [["building:Warenhuis Dam 20", solid]],
  base: BASE,
  catalog: {
    name: "Peek & Cloppenburg (Dam 20)",
    origin: ORIGIN,
    xAxis: AXIS,
    groundHeight: 44.93, // Laagste PDOK-sample, ellipsoïdische hoogte.
    groundSamplePoints: GROUND_POINTS,
    replacesBuildings: [BAG_ID],
    description: "Oorsprong bij de hoek Dam–Rokin, op straatniveau. +X volgt de Dam richting Kalverstraat en +Y wijst naar de Kromelleboogsteeg.",
    realWorld: { groundNapM: GROUND_NAP, damFrontM: FRONT_WIDTH, ridgeHeightM: RIDGE, ventilationCrownM: VENT_TOP },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/518421",
      "https://amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6842",
      "https://amsterdamopdekaart.nl/1850-1940/Dam/Peek_Cloppenburg",
      "https://manchesterhistory.net/architecture/1920/peekcloppenburg.html",
      "https://commons.wikimedia.org/wiki/Category:Peek_%26_Cloppenburg,_Amsterdam",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175378",
    ],
  },
});
