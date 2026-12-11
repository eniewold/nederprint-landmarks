// De Bisschop (Dam 2–2A). +X volgt de Dam richting het Damrak,
// +Y wijst naar de Valkensteeg. Z = 0 ligt circa op NAP +1,80 m.
import { box, ccw, CrossSection, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "de-bisschop-amsterdam";
const BASE = -0.5;
const ORIGIN = [121338.396, 487393.463];
const AXIS = [8.833, -5.071].map((v) => v / Math.hypot(8.833, 5.071));
const GROUND_POINTS = [[2.6, -2.5], [6.9, -3.0], [11.5, 0.8], [14.5, 8.6]];
const BAG_ID = "NL.IMBAG.Pand.0363100012253910";
const FOOTPRINT = [
  [0, 0], [2.03, -0.04], [2.02, -0.44], [8.83, -0.57], [9.34, -0.52],
  [9.80, -0.33], [10.19, 0], [10.48, 0.40], [10.64, 0.89], [12.63, 11.54],
  [12.95, 11.47], [13.92, 16.69], [-1.19, 18.73], [-1.54, 10.95],
  [-2.86, 11.01], [-3.11, 5.53], [0.24, 5.38],
];
const EAVE = 21.43;
const RIDGE = 27.83;
const TOP = 29.0;
const SIDE_EAVE = 14.36;

function roof(perimeter, eave, ridge) {
  return hull([...ring3(perimeter, BASE), ...ring3(perimeter, eave), ...ridge]);
}

const mass = [
  prism(FOOTPRINT, BASE, SIDE_EAVE),
  // Het hoge zadeldak ligt evenwijdig aan het Damrak. De westelijke
  // dwarskap sluit erop aan en eindigt boven de lager liggende uitbouw.
  roof([[2.26, -0.68], [10.49, -0.68], [12.76, 11.78], [4.23, 12.22]], EAVE,
    [[6.61, -0.68, RIDGE], [8.76, 11.84, RIDGE]]),
  roof([[-3.38, 5.32], [7.73, 4.65], [9.19, 10.18], [-3.38, 11.27]], 22.56,
    [[-3.31, 8.36, RIDGE], [7.54, 7.24, RIDGE]]),
  prism([[-0.22, -0.15], [2.75, -0.16], [4.74, 2.56], [4.98, 5.52], [-0.12, 5.62]], BASE, EAVE),
  roof([[0.08, 0.09], [2.92, -0.26], [5.06, 3.79], [0.19, 5.43]], EAVE,
    [[0.59, 2.90, 23.89], [4.05, 2.56, 23.91]]),
  roof([[-1.60, 10.47], [12.92, 10.98], [14.04, 17.12], [-1.40, 18.92]], SIDE_EAVE,
    [[-1.17, 15.58, 18.04], [13.39, 13.87, 18.26]]),
  prism([[-3.04, 10.35], [0.38, 10.19], [0.55, 16.41], [-1.35, 16.63]], BASE, 23.32),
  prism([[-1.36, 16.33], [-0.05, 16.04], [-0.03, 18.53], [-1.32, 18.82]], BASE, 20.48),
];

const details = [];
const cuts = [];
function face(a, b) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const x = (b[0] - a[0]) / length, y = (b[1] - a[1]) / length;
  return { length, at: (s, z, depth) => [a[0] + x * s - y * depth, a[1] + y * s + x * depth, z] };
}

function recess(f, points, depth, reach = 0.72) {
  const bottom = Math.min(...points.map(([, z]) => z));
  cuts.push(hull([
    ...points.map(([s, z]) => f.at(s, z === bottom ? z : z + reach * 1.16, -reach)),
    ...points.map(([s, z]) => f.at(s, Math.max(bottom, z - depth * 1.16), depth)),
  ]));
}

function window(f, mid, width, lo, hi, depth = 0.41) {
  recess(f, rect(mid - width / 2, lo, mid + width / 2, hi), depth);
}

function band(f, left, right, low, high, projection, seat = 0.35) {
  const rise = (projection + seat) * 1.24;
  const inside = Math.min(low, high - rise - 0.11);
  details.push(hull([
    ...rect(left, inside, right, high).map(([s, z]) => f.at(s, z, seat)),
    ...rect(left, inside + rise, right, high).map(([s, z]) => f.at(s, z, -projection)),
  ]));
}

function gable(f, points, front, back) {
  const a = f.at(0, 0, back);
  const x = f.at(1, 0, back);
  const panel = new CrossSection([ccw(points)]).extrude(back - front).transform([
    x[0] - a[0], x[1] - a[1], 0, 0, 0, 0, 1, 0, x[1] - a[1], a[0] - x[0], 0, 0, a[0], a[1], 0, 1,
  ]);
  const left = Math.min(...points.map(([s]) => s)) - 0.15;
  const right = Math.max(...points.map(([s]) => s)) + 0.15;
  const low = Math.min(...points.map(([, z]) => z));
  const bevel = hull([
    ...rect(left, low - 0.05, right, TOP + 1).map(([s, z]) => f.at(s, z, back)),
    ...rect(left, low + (back - front) * 1.20, right, TOP + 1).map(([s, z]) => f.at(s, z, front)),
  ]);
  return panel.intersect(bevel);
}

const dam = face([0.11, -0.38], [9.76, -0.38]);
const damrak = face([10.65, 0.89], [12.63, 11.54]);
const small = face([12.95, 11.47], [13.92, 16.69]);
const corner = face([9.34, -0.53], [10.64, 0.89]);
const valleySide = face([13.92, 16.69], [-1.20, 18.73]);

// De tuitgevel op de Dam en de lagere tuit tegen de Valkensteeg.
details.push(gable(dam, [
  [2.17, 20.42], [9.42, 20.42], [9.42, 22.06], [8.77, 22.06],
  [6.81, 27.54], [6.81, 28.18], [6.95, 28.35], [6.95, TOP], [6.04, TOP],
  [6.04, 28.35], [6.15, 28.18], [6.15, 27.60], [2.80, 22.04], [2.17, 22.04],
], -0.18, 0.60));
details.push(gable(small, [
  [0.22, 13.08], [5.04, 13.08], [5.04, 14.38], [4.62, 14.57],
  [2.83, 18.36], [2.83, 19.12], [2.38, 19.12], [2.38, 18.37],
  [0.54, 14.52], [0.22, 14.39],
], -0.13, 0.80));
details.push(gable(valleySide, [
  [3.15, 13.54], [7.91, 13.54], [7.91, 14.45], [5.60, 17.50], [3.15, 14.47],
], -0.08, 0.70));

for (const [f, bayOffsets] of [
  [dam, [0.93, 2.66, 4.42, 6.05, 7.73, 9.02]],
  [damrak, [0.87, 2.52, 4.36, 6.10, 7.87, 9.75]],
]) {
  const end = f === dam ? f.length - 0.35 : f.length - 0.22;
  band(f, f === dam ? 0.27 : 0.04, end, 3.53, 4.49, 0.23, 0.63);
  band(f, f === dam ? 0.25 : 0.03, end, 20.61, 21.73, 0.31, 0.48);
  for (const [i, s] of bayOffsets.entries()) {
    for (const [lo, hi] of [[4.83, 7.13], [8.10, 10.52], [11.55, 14.04], [15.12, 17.63], [18.64, 20.81]]) {
      if (f === dam && i === 0 && lo < 7) continue;
      const w = i === 0 || (f === dam && i === 5) ? 0.83 : 1.15;
      const recessedDamBay = f === dam && i === 0;
      const facade = recessedDamBay ? face([0.11, 0], [2.03, 0]) : f;
      window(facade, s, w, lo, hi, 0.43);
      band(facade, s - w / 2 - 0.07, s + w / 2 + 0.07, lo - 0.35, lo + 0.17, 0.14, 0.24);
    }
  }
}

for (const [f, centers] of [[dam, [1.50, 3.49, 5.47, 7.68]], [damrak, [1.31, 3.76, 6.31, 8.92]], [small, [2.60]]]) {
  for (const s of centers) {
    const w = f === small ? 3.25 : 1.45;
    window(f, s, w, 0.36, 3.52, 0.59);
    band(f, s - w / 2, s + w / 2, -0.37, 0.33, 0.17);
  }
}
window(corner, corner.length / 2, 0.96, 0.04, 3.44, 0.72);

for (const s of [4.37, 5.76, 7.15]) window(dam, s, 0.94, 22.34, 24.44, 0.42);
const roundel = Array.from({ length: 16 }, (_, i) => {
  const a = i * Math.PI / 8;
  return [6.12 + Math.cos(a) * 0.39, 26.38 + Math.sin(a) * 0.39];
});
recess(dam, roundel, 0.40, 0.44);

for (const s of [1.21, 2.60, 3.99]) {
  for (const [lo, hi] of [[4.65, 7.01], [7.95, 10.33], [11.37, 13.70]]) window(small, s, 0.94, lo, hi);
}
window(small, 2.58, 0.77, 15.23, 17.02);
for (const z of [3.63, 10.61, 13.74]) band(small, 0.17, 4.99, z, z + 0.83, 0.25, 0.39);

for (const [f, count] of [[valleySide, 6], [face([-1.19, 18.73], [-1.54, 10.95]), 3]]) {
  for (let i = 0; i < count; i++) {
    const s = (i + 0.5) * f.length / count;
    for (const [lo, hi] of [[0.75, 3.31], [5.04, 7.20], [8.46, 10.78], [12.0, 13.71]]) window(f, s, 1.04, lo, hi, 0.37);
  }
}

// Drie topdakkapellen aan het Damrak, met oplopende leien wangen.
for (const s of [2.33, 5.34, 8.39]) {
  const profile = [[s - 0.61, 21.22], [s + 0.61, 21.22], [s + 0.61, 23.54], [s, 24.24], [s - 0.61, 23.54]];
  details.push(hull([
    ...profile.map(([u, z]) => damrak.at(u, z, 0.07)),
    ...profile.map(([u, z]) => damrak.at(u, z + 0.31, 1.68)),
  ]));
  window(damrak, s, 0.61, 21.98, 23.35, 0.42);
}
mass.push(box(8.42, 10.44, BASE, 9.08, 11.40, 28.63));
mass.push(box(-1.88, 7.53, BASE, -0.98, 8.24, 28.58));

// Sint-Nicolaassteen bij de aansluiting op het buurpand. De figuur
// is samengevat in een omlijste mijter, mantel en staf in reliëf.
band(dam, 0.61, 1.54, 5.37, 6.90, 0.22, 0.70);
band(dam, 0.86, 1.18, 5.59, 6.51, 0.38, 0.12);
band(dam, 0.94, 1.12, 6.37, 6.80, 0.44, 0.13);
band(dam, 1.32, 1.46, 5.62, 6.62, 0.36, 0.17);

const outline = prism(FOOTPRINT, BASE, TOP + 1);
const solid = union([union(mass).intersect(outline), ...details]).subtract(union(cuts));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.volume() <= 0) {
  throw new Error("De Bisschop moet één gesloten printvolume vormen");
}

await writeLandmark({
  slug: SLUG,
  title: "De Bisschop Amsterdam",
  nodes: [["building:Voormalige Incassobank", solid]],
  base: BASE,
  catalog: {
    name: "De Bisschop",
    origin: ORIGIN,
    xAxis: AXIS,
    groundHeight: 44.63,
    groundSamplePoints: GROUND_POINTS,
    replacesBuildings: [BAG_ID],
    description: "Dam 2–2A met de twee tuitgevels aan de Dam en het Damrak, de lagere vleugel aan de Valkensteeg en de Sint-Nicolaassteen.",
    realWorld: { groundNapM: 1.80, mainRidgeHeightM: RIDGE, damGableHeightM: TOP },
    sources: [
      "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=7039",
      "https://amsterdamopdekaart.nl/1850-1940/Dam/2-2A",
      "https://commons.wikimedia.org/wiki/Category:De_Bisschop_(Amsterdam)",
      "https://www.sinterklaasmijnhobby.nl/sint-nicolaas-amsterdam/cafe-de-bisschop",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012253910",
    ],
  },
});
