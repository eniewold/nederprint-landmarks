// Dam 9. Lokale X volgt de Dam richting Damstraat; Y wijst het complex in.
// Z = 0 ligt circa op NAP +2,08 m.
import { box, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "hotel-krasnapolsky-amsterdam";
const BASE = -0.5;
const ORIGIN = [121443.07, 487331.52];
const AXIS = [-15.16, -20.34].map((v) => v / Math.hypot(15.16, 20.34));
const BAG = "NL.IMBAG.Pand.0363100012165293";
const FRONT = 25.37;
const GROUND_POINTS = [[4, -4], [12, -4], [21, -4], [29, 13]];
const FOOTPRINT = [
  [0, 0], [25.37, 0], [22.75, 34.47], [22.11, 34.78], [21.88, 35.95],
  [22.32, 36.62], [19.27, 56.52], [22.81, 57.19], [23.23, 54.54], [37.23, 56.66],
  [27.83, 119.49], [25.33, 121.89], [13.03, 122.27], [12.65, 121.79],
  [19.67, 76.96], [10.25, 74.9], [8.54, 86.01], [2.01, 84.6], [3.72, 75.85],
  [8.06, 76.56], [8.64, 72.76], [-9.30, 70.03], [-9.56, 71.59],
  [-12.81, 71.02], [-13.14, 70.37], [-11.83, 61.83], [-14.31, 61.49],
  [-15.44, 69], [-27.83, 66.85], [-33.25, 98.17], [-37.1, 97.62], [-35.85, 89.01],
  [-50.65, 87.11], [-52.03, 96.12], [-74.79, 92.31], [-67.03, 43.62], [-66.18, 43.76],
  [-61.47, 14.90], [-62.34, 14.77], [-60.93, 7.25], [-43.42, 4.28], [-38.27, 3.62],
  [-38.20, 4.12], [-35.82, 3.81], [-35.89, 3.31], [-35.28, 3.74], [-33.34, 3.49],
  [-33.41, 3.00], [-30.81, 3.17], [-30.33, 2.60], [-30.27, 3.10], [-27.89, 2.79],
  [-27.92, 2.23], [-27.31, 2.17], [-26.72, 2.65], [-24.53, 2.44], [-24.57, 2.01], [-23.48, 1.80],
];

const mass = [prism(FOOTPRINT, BASE, 0.83)];
const details = [];
const cuts = [];
const wall = (points, top) => prism(points, BASE, top);
const block = (x0, y0, x1, y1, top) => box(x0, y0, BASE, x1, y1, top);

function pentRoof(a, b, width, eave, ridge, ridgeFraction = 0.5) {
  const offset = (t) => [[a[0] + width * t, a[1]], [b[0] + width * t, b[1]]];
  const exterior = [...offset(0), ...offset(1).reverse()];
  return hull([...ring3(exterior, BASE), ...ring3(exterior, eave), ...ring3(offset(ridgeFraction), ridge)]);
}

// Damvleugel en Warmoesstraat. De rechtervleugel loopt naast het
// verzonken binnenhof door tot de dwarsvleugel aan de Servetsteeg.
mass.push(
  wall([[0, -0.14], [25.5, -0.14], [24.05, 24.7], [15.2, 24.7], [13.3, 25.1], [1.4, 25.1]], 20.83),
  wall([[15.7, 18], [25.5, 18], [19.15, 73.86], [11.95, 74.40], [13.27, 55.1]], 20.48),
  wall([[-13.06, 68.3], [18.1, 74.30], [20.11, 56.6], [15.75, 53.0], [-9.66, 53.85]], 20.48),
  wall([[-9.65, 24.65], [-6.4, 26.4], [-7.93, 46.5], [-10.2, 54.6], [-17.15, 58.2], [-14.11, 37.85]], 15.58),
  wall([[-14.8, 24.2], [15.33, 24.2], [14.2, 45.4], [4.1, 45.4], [3.3, 53.2], [-10.7, 53.8]], 5.72),
  wall([[-46, 4.1], [0.2, -0.22], [3.1, 21.3], [-9.1, 22.8], [-15.6, 24.4],
    [-24.1, 20.2], [-32.2, 23.7], [-42.75, 25.58], [-47.0, 24]], 19.35),
  wall([[-63.5, 7.4], [-44, 3.85], [-43.87, 47.15], [-48.9, 51.0], [-67.9, 49.4]], 17.55),
  wall([[-51.0, 49.1], [-41.0, 47.3], [-41.3, 64.35], [-45.0, 76.35], [-47.8, 88.4],
    [-53.85, 87.7], [-52.5, 75.6]], 10.02),
  wall([[-46.7, 21.9], [-29.0, 19.2], [-23.8, 53.0], [-28.3, 65.85], [-38.6, 69.37],
    [-43.2, 89.4], [-50.4, 87.75]], 10.02),
  wall([[-32.5, 54.76], [-16, 57.09], [-18.35, 75.9], [-22.55, 87.1], [-24.68, 96.2],
    [-37.18, 99.02]], 9.82),
  wall([[-75.2, 92.4], [-51.85, 96.22], [-46.2, 52.15], [-67.8, 48.8]], 6.87),
  wall([[23.22, 53.9], [37.3, 55.85], [31.68, 93.79], [17.36, 92.07]], 19.58),
  wall([[17.36, 91.7], [31.68, 93.69], [29.99, 105.3], [15.54, 104.1]], 19.56),
  wall([[15.59, 104], [30.07, 104.93], [27.4, 122.18], [12.4, 122.76]], 17.07),
  wall([[2.15, 76.2], [10.63, 76.9], [8.62, 86.6], [0.49, 85.6]], 7.72),
);

// Drie schuine kappen rond de historische vleugel en een lage lichthal.
// De lengterichting van de Wintertuin is uit de luchtfoto afgeleid.
mass.push(
  pentRoof([-31.27, 24.55], [-37.13, 57.56], 13.95, 10.55, 14.40, 0.51),
  pentRoof([-39.5, 5.08], [-36.5, 22.4], 13.1, 15.62, 19.58, 0.48),
  pentRoof([-27.8, 56.25], [-34.17, 91.2], 8.5, 7.80, 11.50),
  pentRoof([-47.89, 49.58], [-53.43, 87.18], 5.79, 10.91, 13.41),
  pentRoof([-66.44, 53.64], [-72.14, 91.33], 15.54, 18.62, 23.45, 0.57),
  pentRoof([24.11, 99.98], [20.79, 120.68], 5.63, 17.06, 19.27),
  pentRoof([16.60, 115.61], [15.98, 120.45], 6.60, 17.46, 22.72),
);

// De hoge hotelvleugel langs de Sint Jansstraat heeft een eigen
// terugliggende dakrand. De dakopbouwen bij het binnenhof zijn afgerond.
mass.push(
  wall([[-66.7, 52.4], [-48.1, 54.9], [-54.72, 94.7], [-73.18, 92.2]], 20.48),
  wall([[-63.5, 53.0], [-48.1, 55.0], [-54.39, 93.8], [-70.51, 91.9]], 23.42),
);
function roundedTop(points, eave, top) {
  const [a, b, c, d] = points;
  const at = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const arc = [0, 19, 38, 57, 75, 90].flatMap((degree) => {
    const t = degree * Math.PI / 180;
    return ring3([at(a, b, 0.74 + 0.26 * Math.cos(t)), at(d, c, 0.74 + 0.26 * Math.cos(t))],
      eave + (top - eave) * Math.sin(t));
  });
  return hull([...ring3(points, BASE), ...ring3([a, d], top), ...arc]);
}
mass.push(
  roundedTop([[12.07, 48.8], [19.1, 49.65], [16.54, 63.53], [9.56, 62.73]], 19.43, 24.29),
  roundedTop([[-12.0, 53.2], [-5.95, 54.4], [-8.65, 70.77], [-14.15, 69.18]], 19.25, 24.14),
);
for (const [x0, y0, x1, y1, z] of [
  [-13.48, 7.7, -9.1, 13.38, 23.18], [-13.5, 13.72, -11.71, 16.65, 21.46],
  [0.13, 8.0, 4.35, 12.93, 24.32], [11.04, 13.55, 15.84, 18.35, 22.86],
  [8.32, 19.8, 11.14, 23.52, 23.22], [-7.45, 17.04, -2.05, 18.75, 20.67],
  [-32.09, 21.75, -25.34, 25.94, 21.73], [-43.91, 13.65, -38.42, 17.97, 21.34],
  [-61.66, 52.65, -50.2, 55.89, 26.73], [24.65, 59.4, 29.61, 64.2, 22.90],
  [19.3, 83.12, 24.1, 88.3, 21.27],
]) mass.push(block(x0, y0, x1, y1, z));

// Roeden in reliëf op de kap. Iedere dwarsroede overlapt het dak
// aan weerszijden van de nok.
for (let i = 0; i <= 14; i++) {
  const y = 24.76 + 2.29 * i;
  const x = -31.27 - (y - 24.55) * 5.86 / 33.01;
  const rib = pentRoof([x + 0.16, y], [x + 0.079, y + 0.46], 13.55, 10.77, 14.66, 0.51);
  const slab = box(x - 0.1, y - 0.02, 10.1, x + 14.3, y + 0.48, 14.67);
  details.push(rib.intersect(slab));
}

function face(a, b) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const dx = (b[0] - a[0]) / length, dy = (b[1] - a[1]) / length;
  return { length, at: (s, z, depth) => [a[0] + dx * s - dy * depth, a[1] + dy * s + dx * depth, z] };
}

function recess(f, points, depth, reach = 0.8) {
  const bottom = Math.min(...points.map(([, z]) => z));
  cuts.push(hull([
    ...points.map(([s, z]) => f.at(s, z === bottom ? z : z + reach * 1.17, -reach)),
    ...points.map(([s, z]) => f.at(s, Math.max(bottom, z - depth * 1.17), depth)),
  ]));
}

function opening(f, s, w, lo, hi, depth = 0.43, rise = 0, reach = 0.80) {
  const r = w / 2;
  const points = rise ? [[s - r, lo], [s + r, lo], ...Array.from({ length: 9 }, (_, i) => {
    const t = Math.PI * i / 8;
    return [s + r * Math.cos(t), hi - rise + rise * Math.sin(t)];
  })] : rect(s - r, lo, s + r, hi);
  recess(f, points, depth, reach);
}

function band(f, a, b, lo, hi, projection, seat = 0.38) {
  details.push(hull([
    ...rect(a, lo, b, hi).map(([s, z]) => f.at(s, z, seat)),
    ...rect(a, lo + (projection + seat) * 1.16, b, hi).map(([s, z]) => f.at(s, z, -projection)),
  ]));
}

const dam = face([0, 0], [FRONT, 0]);
band(dam, -0.27, FRONT + 0.26, 19.88, 21.14, 0.58);
band(dam, -0.1, FRONT, 9.05, 9.94, 0.26);
band(dam, 0.3, FRONT - 0.25, 0.22, 0.91, 0.15);
for (const [i, s] of [2.42, 7.48, 12.53, 17.56, 22.58].entries()) {
  const entry = i === 3;
  opening(dam, s, entry ? 3.39 : 3.28, entry ? 0.08 : 0.90, entry ? 4.68 : 4.12, entry ? 0.97 : 0.64, entry ? 0.82 : 0, entry ? 0.32 : 0.80);
  for (const [lo, hi] of [[5.47, 8.62], [10.56, 13.13], [14.24, 16.83], [17.86, 20.18]]) {
    for (const d of [-1.12, 0, 1.12]) opening(dam, s + d, 0.86, lo, hi, 0.53);
  }
  band(dam, s - 1.64, s + 1.64, 4.48, 5.96, 0.65);
  band(dam, s - 1.63, s + 1.63, 13.18, 13.93, 0.23);
  band(dam, s - 1.66, s + 1.66, 17.18, 17.88, 0.22);
}
for (const s of [0.16, 4.92, 10.02, 15.05, 20.1, 24.95]) {
  band(dam, s - 0.33, s + 0.33, 9.65, 20.36, 0.325);
  band(dam, s - 0.53, s + 0.53, 17.29, 18.37, 0.48);
}
band(dam, 15.61, 19.57, 2.52, 5.27, 1.90, 0.36);

// De linkervleugel langs de Warmoesstraat wisselt eenvoudige hotelramen
// af met de neorenaissancegevel rond de historische Wintertuiningang.
for (const [a, b, count, kind] of [
  [[-23.48, 1.80], [0, 0], 5, "hotel"],
  [[-43.42, 4.28], [-23.48, 1.80], 6, "historisch"],
  [[-60.93, 7.25], [-43.42, 4.28], 5, "hotel"],
  [[25.37, 0], [22.75, 34.47], 8, "zij"],
  [[22.32, 36.62], [19.27, 56.52], 5, "zij"],
  [[37.23, 56.66], [27.83, 119.49], 14, "zij"],
  [[-74.79, 92.31], [-67.03, 43.62], 10, "zij"],
  [[-61.47, 14.9], [-60.93, 7.25], 2, "zij"],
]) {
  const f = face(a, b);
  const step = f.length / count;
  const historic = kind === "historisch";
  for (let i = 0; i < count; i++) {
    const s = (i + 0.5) * step;
    const w = step * (historic ? 0.67 : 0.63);
    opening(f, s, w, 0.65, historic ? 4.67 : 4.18, 0.58, historic ? 0.83 : 0);
    for (const [lo, hi] of [[5.65, 8.22], [9.58, 12.44], [13.39, 16.18]]) {
      opening(f, s, w, lo, hi, 0.55, historic && lo < 14 ? 0.39 : 0);
    }
    if (historic) {
      band(f, s - w / 2 - 0.23, s + w / 2 + 0.23, 3.91, 5.65, 0.44, 0.95);
      band(f, s - 0.29, s + 0.29, 15.54, 17.07, 0.24, 0.95);
    }
  }
  if (historic) band(f, 0.1, f.length - 0.1, 15.77, 17.52, 0.42, 0.98);
}

const outline = prism(FOOTPRINT, BASE, 30);
const solid = union([union(mass).intersect(outline), ...details]).subtract(union(cuts));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.volume() <= 0) {
  throw new Error("Hotel Krasnapolsky moet één gesloten printvolume vormen");
}

await writeLandmark({
  slug: SLUG,
  title: "Hotel Krasnapolsky Amsterdam",
  nodes: [["building:Hotelcomplex Dam 9", solid]],
  base: BASE,
  catalog: {
    name: "Hotel Krasnapolsky",
    origin: ORIGIN,
    xAxis: AXIS,
    groundHeight: 44.91,
    groundSamplePoints: GROUND_POINTS,
    replacesBuildings: [BAG],
    description: "Hotelcomplex aan Dam 9 met de monumentale Warmoesstraatvleugel en de kap van de Wintertuin. +X volgt de Dam naar de Damstraat.",
    realWorld: { groundNapM: 2.08, damFrontM: FRONT, corniceHeightM: 21.14, winterGardenRidgeM: 14.40 },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/518313",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/518312",
      "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=10334",
      "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6787",
      "https://commons.wikimedia.org/wiki/File:Hotel_Krasnapolsky_Amsterdam_2018.jpg",
      "https://www.travoh.com/stays/anantara-grand-hotel-krasnapolsky-amsterdam-netherlands/attachment/109-anantara-grand-hotel-krasnapolsky-amsterdam-netherlands-aerial-view/",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012165293",
    ],
  },
});
