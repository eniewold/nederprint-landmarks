// De Groote Club, Amsterdam. +X volgt de Paleisstraat vanaf de hoek;
// +Y loopt het bouwblok in. Hoogten zijn relatief aan straatpeil (NAP +2 m).
import { box, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "de-groote-club-amsterdam";
const BASE = -0.5;
const EAVE = 18.2;
const TENT_TOP = 32.15;
const ORIGIN = [121269.209, 487314.59];
const AXIS = [-28.13, -1.23].map((v) => v / Math.hypot(28.13, 1.23));
const GROUND_POINTS = [[7, -3], [15, -3], [24, -3], [-7, 13]];
const BAG_IDS = ["0363100012175382", "0363100012175383", "0363100012165128"];
// Aaneengesloten straatwanden, trappenhuizen en achtervleugels uit de BAG-unie.
const FOOTPRINT = [
  [0, 0], [5.83, 0.01], [7.19, 0.51], [19.21, 0.28], [19.21, 0],
  [26.49, 0.01], [26.58, 0.46], [30.98, 0.46], [31.07, 0.01], [32.47, 0.01],
  [32.46, 1.13], [35.32, 1.11], [30.92, 17.35], [30.91, 18.94],
  [34.82, 19.3], [34.81, 21.45], [33.67, 22.58], [33.66, 24.7],
  [32.73, 24.7], [32.70, 33.81], [43.25, 36.74], [40.30, 47.34],
  [41.54, 47.69], [39.57, 53.76], [35.21, 52.34], [31.92, 62.51],
  [27.85, 61.30], [32.60, 45.06], [24.39, 42.62], [-3.28, 37.29], [-3.86, 21.81],
  [-3.97, 21.81], [-4.05, 14.79], [-3.61, 13.95], [-3.63, 11.19],
  [-4.09, 9.99], [-4.12, 4.11],
];
const LIGHTWELL = [[8.9, 21.76], [11.4, 21.11], [19.12, 21.86], [19.46, 22.31], [17.12, 22.65], [9.56, 22.49]];
const mass = [prism(FOOTPRINT, BASE, 7.7)];
const details = [];
const cuts = [prism(LIGHTWELL, BASE - 1, 34)];

function roof(lower, eave, upper, top) {
  return hull([...ring3(lower, BASE), ...ring3(lower, eave), ...ring3(upper, top)]);
}

// Doorlopende schildkap langs de Paleisstraat en de hogere afgeknotte hoekkap.
mass.push(
  box(-4.4, -0.4, BASE, 35.6, 9.32, EAVE),
  roof(rect(-0.2, -0.35, 35.65, 9.63), EAVE, rect(4.5, 4.35, 30.15, 6.29), 26.65),
  box(-4.45, 3.96, BASE, 7.58, 21.82, EAVE),
  roof(rect(-4.39, 6.6, 7.68, 21.83), EAVE,
    [[0.10, 9.9], [5.48, 10.3], [4.62, 20.86], [0.20, 20.84]], 26.1),
);
const tent = [[-4.24, 4.08], [-0.06, -0.13], [5.62, 0.02], [7.82, 3.5],
  [7.74, 8.86], [5.06, 11.30], [-0.23, 11.32], [-4.24, 9.83]];
const crown = tent.map(([x, y]) => [2 + (x - 2) * 0.23, 6 + (y - 6) * 0.23]);
mass.push(roof(tent, EAVE, crown, TENT_TOP));

// Binnenzijde van de hoofdkap, beglaasde lichtstraat en lagere binnenplaats.
mass.push(
  box(7.23, 8.3, BASE, 17.61, 21.68, 13.48),
  roof(rect(8.7, 10.8, 15.58, 20.37), 13.46, rect(11.02, 11.52, 13.26, 19.73), 14.79),
  box(17.42, 8.3, BASE, 35.6, 24.75, 21.86),
  roof(rect(17.44, 9.38, 24.6, 21.8), 21.8, rect(19.2, 10.6, 22.43, 20.95), 25.23),
  roof(rect(28.42, 18.62, 35, 24.5), 21.8, rect(29.79, 19.69, 33.38, 23.2), 25.4),
  box(31.3, 24.65, BASE, 34, 34.18, 15.76),
);

// Uitbreiding richting Kalverstraat 4–8, met terras en lagere dienstdaken.
mass.push(
  box(-4.15, 21.45, BASE, 10.46, 42.5, 14.97),
  roof(rect(-4.15, 21.48, 10.62, 43), 14.89, rect(-0.63, 23.23, 8.78, 40.3), 18.08),
  box(8.12, 33.31, BASE, 43.55, 45.49, 15.84),
  prism([[26.15, 42.83], [42.6, 42.14], [41.59, 49.03], [36.65, 47.83], [35.72, 50.72], [30.85, 49.27]],
    BASE, 16.65),
  prism([[36.65, 47.83], [41.65, 49.06], [39.71, 54.41], [35.04, 52.78]], BASE, 14.11),
  box(24.5, 46.93, BASE, 36.1, 59.55, 11.92),
  box(25.83, 56.15, BASE, 33.62, 62.62, 8.84),
);

function face(a, b) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const dx = (b[0] - a[0]) / length, dy = (b[1] - a[1]) / length;
  return { length, at: (s, z, depth) => [a[0] + dx * s - dy * depth, a[1] + dy * s + dx * depth, z] };
}

function opening(f, s, w, low, high, depth, rise = 0) {
  const r = w / 2;
  const outline = rise ? [[s - r, low], [s + r, low], ...Array.from({ length: 11 }, (_, i) => {
    const t = i * Math.PI / 10;
    return [s + r * Math.cos(t), high - rise + rise * Math.sin(t)];
  })] : rect(s - r, low, s + r, high);
  const reach = 0.93;
  cuts.push(hull([
    ...outline.map(([x, z]) => f.at(x, z === low ? z : z + reach * 1.29, -reach)),
    ...outline.map(([x, z]) => f.at(x, Math.max(low, z - depth * 1.29), depth)),
  ]));
}

function band(f, a, b, low, high, projection, seat = 0.31) {
  const lift = (projection + seat) * 1.29;
  const inside = Math.min(low, high - lift - 0.10);
  details.push(hull([
    ...rect(a, inside, b, high).map(([s, z]) => f.at(s, z, seat)),
    ...rect(a, inside + lift, b, high).map(([s, z]) => f.at(s, z, -projection)),
  ]));
}

const corner = face([-4.12, 4.11], [0, 0]);
const dam = face([0, 0], [5.83, 0.01]);
const paleis = face([7.19, 0.51], [19.21, 0.28]);
const entrance = face([19.21, 0], [26.49, 0.01]);
const west = face([26.58, 0.46], [30.98, 0.46]);
const kalver = face([-4.09, 9.99], [-4.12, 4.11]);
const kalverMid = face([-3.61, 13.95], [-3.63, 11.19]);
const kalverNorth = face([-3.97, 21.81], [-4.05, 14.79]);
const extension = face([-3.28, 37.29], [-3.86, 21.81]);

// Geblokte plint, hoge vensters van de sociëteitszalen en borstweringen.
for (const [f, bays, width, portal] of [
  [corner, [2.91], 3.01, false], [dam, [1.50, 4.17], 1.88, false],
  [paleis, [1.59, 4.52, 7.48, 10.30], 2.03, false],
  [entrance, [1.72, 5.37], 2.25, true], [west, [2.19], 2.46, false],
  [kalver, [1.55, 4.28], 1.88, false], [kalverMid, [1.33], 1.84, false],
  [kalverNorth, [1.78, 5.08], 2.19, false],
]) {
  const end = f.length - 0.11;
  for (const [lo, hi, projection] of [
    [0.2, 0.58, 0.24], [5.42, 6.01, 0.34], [6.63, 7.44, 0.58],
    [12.42, 13.00, 0.41], [17.32, 18.24, 0.60],
  ]) band(f, 0.09, end, lo, hi, projection);
  for (const s of bays) {
    opening(f, s, width, portal ? 0.30 : 0.65, 5.20, 0.54, portal ? 0.49 : width * 0.49);
    opening(f, s, width * 0.82, 7.37, 11.95, 0.55, 0.48);
    opening(f, s, width * 0.78, 13.08, 16.78, 0.49, 0.26);
    band(f, s - width * 0.52, s + width * 0.52, 11.90, 12.64, 0.46);
    band(f, s - width * 0.35, s + width * 0.35, 16.67, 17.25, 0.33);
    band(f, s - 0.14, s + 0.14, 7.20, 11.38, 0.10, 0.70);
    band(f, s - 0.17, s + 0.17, 7.08, 7.96, 0.64);
  }
  for (let s = 0.4; s < end - 0.12; s += 0.80) band(f, s - 0.14, s + 0.14, 17.04, 18.10, 0.62);
  for (const [z, projection] of [[1.86, 0.10], [3.23, 0.12], [4.60, 0.10]]) {
    band(f, 0.11, end, z, z + 0.24, projection, 0.18);
  }
}

// De hoofdentree in de Paleisstraat, met zwaar kader en een bescheiden fronton.
for (const s of [0.39, 3.13]) band(entrance, s - 0.16, s + 0.16, 0.43, 5.75, 0.48);
band(entrance, 0.25, 3.29, 5.27, 6.03, 0.62);

// Dakkapellen steken door het dakvlak en zijn op schaal verbonden met de kap.
function dormer(f, s, w, start, spring, top, setback, reach) {
  const outline = [[s - w / 2, start], [s + w / 2, start], [s + w / 2, spring],
    [s + w * 0.28, spring + 0.43], [s, top], [s - w * 0.28, spring + 0.43], [s - w / 2, spring]];
  details.push(hull([
    ...outline.map(([x, z]) => f.at(x, z, setback)),
    ...outline.map(([x, z]) => f.at(x, z + 0.14, reach)),
  ]));
  const front = face(f.at(0, 0, setback).slice(0, 2), f.at(f.length, 0, setback).slice(0, 2));
  opening(front, s, w * 0.55, start + 0.40, spring + 0.12, 0.35, 0.49);
  band(front, s - w * 0.50, s + w * 0.50, start + 0.13, start + 0.67, 0.25);
}
dormer(corner, 2.90, 2.75, 17.9, 22.24, 24.24, 0.36, 3.12);
dormer(dam, 2.85, 2.31, 18.10, 21.66, 23.02, 0.36, 3.03);
dormer(kalver, 3.02, 2.31, 18.10, 21.56, 23.05, 0.34, 3.17);
for (const [f, locations] of [[paleis, [1.68, 4.52, 7.50, 10.45]], [entrance, [1.65, 5.40]], [west, [2.2]]]) {
  for (const s of locations) dormer(f, s, 1.58, 18.06, 20.64, 21.77, 0.59, 3.09);
}
for (const s of [1.76, 5.03]) dormer(kalverNorth, s, 1.49, 18.07, 20.50, 21.70, 0.56, 3.0);

for (const [lo, hi, projection] of [[4.83, 5.44, 0.24], [9.10, 9.59, 0.22], [14.03, 15.13, 0.43]]) {
  band(extension, 0.14, extension.length - 0.15, lo, hi, projection);
}
for (const [s, w] of [[1.57, 1.92], [4.18, 1.79], [6.53, 1.66], [9.04, 1.89], [11.69, 1.93], [14.02, 1.66]]) {
  opening(extension, s, w, 0.31, 4.45, 0.52, 0.40);
  opening(extension, s, w * 0.73, 5.58, 8.91, 0.44, 0.20);
  opening(extension, s, w * 0.74, 9.64, 13.53, 0.43, 0.31);
}
for (const [x0, y0, x1, y1, top] of [
  [10.26, 7.4, 11.21, 8.75, 26.65], [23.84, 7.97, 24.67, 9.32, 27.01],
  [28.85, 7.36, 29.56, 8.54, 26.12], [1.52, 19.08, 2.31, 20.01, 27.42],
  [7.46, 35.15, 8.3, 36.48, 18.98], [30.57, 39.83, 31.7, 41.07, 17.69],
]) mass.push(box(x0, y0, BASE, x1, y1, top));

const outline = prism(FOOTPRINT, BASE, 34);
const solid = union([union(mass).intersect(outline), ...details]).subtract(union(cuts));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.volume() <= 0) {
  throw new Error("De Groote Club moet één gesloten printvolume vormen");
}

await writeLandmark({
  slug: SLUG,
  title: "De Groote Club, Dam 16, Amsterdam",
  nodes: [["building:Sociëteit Dam 16", solid]],
  base: BASE,
  catalog: {
    name: "De Groote Club",
    origin: ORIGIN,
    xAxis: AXIS,
    groundHeight: 44.77,
    groundSamplePoints: GROUND_POINTS,
    replacesBuildings: BAG_IDS.map((id) => `NL.IMBAG.Pand.${id}`),
    description: "Sociëteitsgebouw van De Groote Club (1912–1914) en de verbonden vleugel aan de Kalverstraat. Rijksmonument 518419.",
    realWorld: { groundNapM: 2, corniceHeightM: EAVE, cornerRoofHeightM: TENT_TOP },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/518419",
      "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6841",
      "https://amsterdamopdekaart.nl/1850-1940/Dam/De_Groote_Club",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      ...BAG_IDS.map((id) => `https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.${id}`),
    ],
  },
});
