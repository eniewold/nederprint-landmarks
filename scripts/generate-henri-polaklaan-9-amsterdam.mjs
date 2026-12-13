// De Burcht, Amsterdam. Maten in meters, voorgevel langs de lokale X-as.
// node scripts/generate-henri-polaklaan-9-amsterdam.mjs
import { hull, writeLandmark } from "./efteling-kit.mjs";
import { building, slab } from "./amsterdam-gevels.mjs";

const footprint = [
  [-0.2296, 13.5882],
  [-10.6743, 13.521],
  [-10.517, -10.8297],
  [12.24, -10.7166],
  [12.1206, 7.7404],
  [-0.191, 7.6613],
];
const { body, wing, block, wall, add, finish } = building(footprint, -30.1);

// Achter de zaal ligt een lage binnenplaats. Alleen het linkerdeel
// van de voorgevel loopt door in de toren.
body(1.38);
wing(-12, -12, 14, 7.89, 15.71);
wing(-11, -11, -4.16, 7.91, 16.79);
wing(-8.98, -11, -4.43, -6.27, 23.72);
const hall = wall(-4.22, -10.8, 12.21, -10.72);
hall.row(
  4,
  [
    [1.04, 3.8],
    [5.06, 8.94],
    [10.23, 13.54],
  ],
  { pilaster: 0.39, sill: 0.25 },
);
for (const h of [4.57, 9.69, 14.43, 15.74]) hall.course(h, 0.46);
for (let k = 0; k < 8; k++) {
  const x = -3.51 + 2.1 * k;
  block(x, -10, 1.12, 1.23, 15.17, 17.13);
}
const gate = wall(-10.51, -10.82, -4.22, -10.8);
gate.bay(3.21, 3.85, 0.19, 9.51, 2.38, 1.24);
gate.bay(3.21, 1.09, 10.94, 12.32, 0.42);
gate.band(0.77, 5.63, 1.55, 9.85, 0.43);
gate.course(16.57, 0.37);
for (let k = 0; k < 3; k++) gate.bay(1.11 + k * 2.03, 1.02, 13.57, 15.74, 0, 0.39);
const tower = wall(-8.97, -10.82, -4.46, -10.8);
tower.row(2, [[18.65, 22.64, 0.52]], { pier: 1.04, sill: 0.26 });
tower.course(23.61, 0.42);
for (const x of [-8.32, -5.09]) {
  for (const y of [-10.12, -6.95]) block(x, y, 1.19, 1.21, 23.5, 24.82);
}
block(-6.73, -8.51, 2.41, 2.47, 23.36, 25.19);
add(hull([...slab(-6.73, -8.51, 2.35, 2.4, 25.05), ...slab(-6.73, -8.51, 1.03, 1.01, 26.39)]));
for (const f of [
  wall(-4.43, -10.71, -4.43, -6.36),
  wall(-4.51, -6.27, -8.93, -6.27),
  wall(-8.98, -6.3, -8.98, -10.7),
]) {
  f.row(2, [[18.74, 22.55, 0.56]], { pier: 1.04 });
  f.course(23.62);
}
// Lichtkap op de vergaderzaal, met verhoogde rand.
for (const x of [1.71, 4.76]) {
  block(x, -0.94, 2.94, 5.42, 15.22, 16.15);
  for (let k = 0; k < 3; k++) block(x, -2.62 + 1.68 * k, 2.76, 0.94, 16, 16.73);
}
const east = wall(12.24, -10.72, 12.12, 7.74);
const back = wall(12.12, 7.74, -10.54, 7.6);
for (const f of [east, back]) {
  f.row(
    f === east ? 5 : 6,
    [
      [1.16, 4.09],
      [5.45, 8.76],
      [10.27, 13.67, 0.6],
    ],
    { pilaster: 0.28, sill: 0.26 },
  );
  f.course(14.69);
  f.course(15.68);
}
const west = wall(-10.64, 7.8, -10.52, -10.8);
west.row(
  5,
  [
    [2.1, 4.76],
    [6.17, 9.66],
    [11.3, 14.55, 0.6],
  ],
  { sill: 0.26 },
);
west.course(16.77);
for (const y of [-4.56, 6.51]) block(-9.83, y, 1.35, 1.43, 16.23, 18.96);

const solid = finish(0);
await writeLandmark({
  slug: "henri-polaklaan-9-amsterdam",
  title: "De Burcht",
  base: -0.55,
  nodes: [["building:De Burcht", solid]],
  catalog: {
    name: "De Burcht (Amsterdam)",
    origin: [122560.95, 486794.88],
    xAxis: [1, 0],
    groundHeight: 43.327,
    groundSamplePoints: [
      [-5.329, -10.924],
      [-0.393, -13.753],
      [-10.265, -8.095],
      [-5.851, -11.835],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0363100012170603"],
    description:
      "De poort staat naast vier brede venstervakken. De kantelen, de vensters in de toren, het trappenhuis en de lage uitbouw aan de achterzijde zijn apart opgebouwd. Lokale oorsprong op maaiveld met RD-assen.",
    realWorld: { groundNapM: 0.337, highestPointM: Number(solid.boundingBox().max[2].toFixed(2)) },
    sources: [
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01064/equirectangular/panorama_4000.jpg",
      "https://docs.3dbag.nl/en/copyright/",
      "https://creativecommons.org/licenses/by/4.0/",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012170603",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/1509",
    ],
    attribution:
      "Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI (CC BY 4.0). Eigen reconstructie met BAG, PDOK, AHN en panoramafoto’s van de gemeente Amsterdam.",
  },
});
