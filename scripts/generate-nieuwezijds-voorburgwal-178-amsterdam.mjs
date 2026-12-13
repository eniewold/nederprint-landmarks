// Die Port van Cleve, Amsterdam. Maten in meters, voorgevel langs de lokale X-as.
// node scripts/generate-nieuwezijds-voorburgwal-178-amsterdam.mjs
import { writeLandmark } from "./efteling-kit.mjs";
import { building } from "./amsterdam-gevels.mjs";

const footprint = [
  [10.9678, -17.9065],
  [9.1512, 1.6445],
  [11.738, 1.6267],
  [11.045, 8.6902],
  [14.7549, 8.784],
  [14.1733, 18.2654],
  [-14.0508, 13.3566],
  [-10.0097, -18.2708],
];
const { body, wing, block, roof, cap, wall, finish } = building(footprint, 61.6);

// De twee straatwanden zijn achter de gevels slechts op de begane
// grond en ter plaatse van het trappenhuis met elkaar verbonden.
body(5.96);
wing(-15, -19, 12, -3.22, 15.51);
wing(-15, -12.97, 12, -3.22, 19.71);
wing(-15, 2.1, 8.74, 19, 23.06);
wing(8.69, 2.12, 15, 19, 16.53);
wing(-3.13, -6.41, 1.81, 10.51, 23.24);
roof(-3.16, 2.68, 1.89, 9.3, 25.39, 26.98, [-1.02, 3.98], [-1.02, 8.16]);
block(-1.04, 6.17, 1.26, 1.29, 25.58, 28.56);
roof(-10.2, -18.14, 11.44, -12.63, 15.51, 19.98, [-8.37, -13.21], [9.14, -13.21]);

// Naast de smalle linkertravee staan vier poortbogen en twee erkers.
const f = wall(-5.41, -18.19, 10.97, -17.91);
for (let k = 0; k < 4; k++) {
  const c = ((k + 0.5) * f.w) / 4;
  f.bay(c, 3.03, 0.22, 7.44, 1.71, 0.89);
  const mid = k === 1 || k === 2;
  if (mid) {
    f.band(c - 1.74, c + 1.74, 6.59, 12.72, 1.03);
    f.course(8.09, 1.19, c - 1.83, c + 1.83);
  }
  for (const d of [-0.89, 0.89]) f.bay(c + d, 1.03, 8.65, 11.92, 0.59, mid ? -0.34 : 0.51, 1.56);
  f.bay(c, 2.85, 13.07, 15.37, 1.06);
  f.course(12.69, mid ? 1.18 : 0.5, c - 1.86, c + 1.86);
  const p = (k * f.w) / 4;
  f.band(p - 0.47, p + 0.47, 1.47, 16.27, 0.5);
}
for (const h of [7.85, 15.85]) f.course(h, 0.58);
const cx = f.w / 2;
for (const [w, h] of [
  [6.51, 17.4],
  [5.01, 18.79],
  [3.92, 20.12],
  [2.12, 21.21],
  [1.08, 22.07],
]) {
  f.panel(
    [
      [cx - w / 2, 15.3],
      [cx + w / 2, 15.3],
      [cx + w / 2, h],
      [cx - w / 2, h],
    ],
    0.05,
    2.63,
  );
}
for (const dx of [-1.14, 1.14]) f.bay(cx + dx, 1.33, 16.78, 19.02, 0.68);
f.course(16.46, 0.49, cx - 3.54, cx + 3.54);
for (const s of [0.58, 3.71, 12.67, 15.57]) {
  const [x, y] = f.at(s, 0.65, 0);
  cap(
    x,
    y,
    [
      [0.54, 14.4],
      [0.54, 16.21],
      [0.48, 17.38],
    ],
    8,
  );
}
const left = wall(-10, -18.27, -5.43, -18.19);
left.row(
  1,
  [
    [1.16, 5.73, 1.14],
    [6.79, 9.77, 0.67, 2.39],
    [11.03, 14.21, 0.63, 2.31],
  ],
  { sill: 0.32, door: 0 },
);
left.pediment(2.21, 4.14, 15.38, 18.27, 3.06);

// Spuistraat, getrapte top naast het hogere blok met rechte dorpels.
const back = wall(8.68, 17.32, -14.05, 13.36);
back.row(
  7,
  [
    [0.77, 4.56],
    [6.18, 8.94],
    [10.23, 12.78],
    [14.07, 16.59],
    [17.74, 20.68],
  ],
  { door: 4, pier: 1.26, sill: 0.2 },
);
back.course(5.41, 0.57);
back.course(21.86, 0.52);
const side = wall(14.17, 18.27, 8.68, 17.32);
side.row(
  2,
  [
    [0.67, 4.24],
    [5.51, 8.27],
    [9.26, 11.91],
    [13.17, 15.44],
  ],
  { sill: 0.22 },
);
side.course(16.35);
for (const [w, h] of [
  [4.43, 17.79],
  [3.12, 18.97],
  [1.61, 20.08],
]) {
  side.panel(
    [
      [2.79 - w / 2, 15.4],
      [2.79 + w / 2, 15.4],
      [2.79 + w / 2, h],
      [2.79 - w / 2, h],
    ],
    0.22,
    2.52,
  );
}
side.bay(2.79, 1.17, 16.89, 18.46, 0.41, 0.69);
for (const f of [
  wall(9.4, -3.22, 1.9, -3.22),
  wall(-3.2, -3.22, -11.63, -3.22),
  wall(-12.2, 2.1, -3.25, 2.1),
  wall(1.98, 2.1, 8.62, 2.1),
]) {
  f.row(
    2,
    [
      [7.61, 10.8],
      [12.15, 14.65],
      [15.94, 18.56],
    ],
    { sill: 0.22 },
  );
}

const solid = finish(0);
await writeLandmark({
  slug: "nieuwezijds-voorburgwal-178-amsterdam",
  title: "Die Port van Cleve",
  base: -0.55,
  nodes: [["building:Die Port van Cleve", solid]],
  catalog: {
    name: "Die Port van Cleve (Amsterdam)",
    origin: [121173.66, 487471.17],
    xAxis: [1, 0],
    groundHeight: 43.959,
    groundSamplePoints: [
      [-17.436, 1.213],
      [-15.159, 8.003],
      [-12.883, 14.794],
      [-16.155, 8.337],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0363100012175580"],
    description:
      "De gevel naast Magna Plaza heeft vier hoge bogen, twee erkers en een getrapte middentop. Aan de Spuistraat staan twee verschillende gevels met daartussen en achter de voorbouw terugliggende dakdelen. Lokale oorsprong op maaiveld met RD-assen.",
    realWorld: { groundNapM: 0.969, highestPointM: Number(solid.boundingBox().max[2].toFixed(2)) },
    sources: [
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00676/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00298/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00295/equirectangular/panorama_4000.jpg",
      "https://docs.3dbag.nl/en/copyright/",
      "https://creativecommons.org/licenses/by/4.0/",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175580",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/5988",
    ],
    attribution:
      "Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI (CC BY 4.0). Eigen reconstructie met BAG, PDOK, AHN en panoramafoto’s van de gemeente Amsterdam.",
  },
});
