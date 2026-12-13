// Voormalige school Westerstraat, Amsterdam. Maten in meters, voorgevel langs de lokale X-as.
// node scripts/generate-westerstraat-187-amsterdam.mjs
import { writeLandmark } from "./efteling-kit.mjs";
import { building } from "./amsterdam-gevels.mjs";

const footprint = [
  [26.9434, -11.4783],
  [26.9385, -2.4881],
  [24.5989, -2.4896],
  [24.5977, 0.0105],
  [22.1676, 0.0096],
  [22.161, 19.6443],
  [20.7282, 19.5927],
  [20.6405, 22.0255],
  [17.2164, 21.9022],
  [17.1384, 24.0705],
  [13.1126, 23.9252],
  [13.091, 8.1828],
  [9.6908, 8.187],
  [9.6914, 8.6778],
  [-26.456, 8.7319],
  [-26.4709, -1.3845],
  [-31.0992, -1.3774],
  [-30.682, -11.4177],
  [-6.2338, -11.455],
  [-6.2334, -10.9151],
  [-3.1331, -10.9145],
  [-3.134, -11.4594],
  [9.5541, -11.4775],
  [9.5418, -11.8523],
  [14.2659, -11.8458],
  [14.2739, -11.4854],
];
const { body, wing, block, roof, wall, finish } = building(footprint, -163.6);

// Twee schoolgevels met een terugliggend verbindingsstuk en de haakse
// vleugel achter de hoge ingang.
body(13.71);
wing(-32, -12, -6.23, 0.43, 19.71);
wing(-26.84, -1.47, 13.22, 9.12, 22.49);
wing(-6.31, -12.1, 27.15, 0.42, 20.86);
wing(13.05, -2.61, 22.31, 24.13, 18.17);
roof(-25.68, -0.93, 11.73, 6.21, 22.49, 23.64, [-23.66, 2.12], [9.32, 2.12]);
block(-22.15, 5.13, 4.32, 4.15, 21.71, 25.93);
block(10.59, 3.07, 3.41, 4.77, 21.48, 25.12);
for (let k = 0; k < 5; k++) block(-16.13 + k * 4.74, 2.26, 3.5, 2.9, 22.46, 23.97);
const school = wall(-30.68, -11.42, -6.23, -11.45);
school.row(
  6,
  [
    [0.97, 4.29],
    [5.86, 8.95],
    [10.23, 13.47],
    [14.72, 17.78],
  ],
  { pier: 1.06, sill: 0.22, door: 0 },
);
school.course(4.97, 0.41);
school.course(19.62, 0.76);
wall(-6.23, -10.92, -3.13, -10.91).row(1, [
  [1.67, 4.31],
  [5.91, 8.78],
  [10.12, 13.46],
  [14.73, 17.94],
]);
for (const f of [wall(-3.13, -11.46, 9.55, -11.48), wall(14.27, -11.49, 26.94, -11.48)]) {
  f.row(
    5,
    [
      [1.31, 4.16],
      [5.79, 8.44],
      [10.27, 12.63],
      [14.42, 16.88],
    ],
    { pier: 1.04, sill: 0.25 },
  );
  for (const z of [4.89, 9.61, 13.87, 18.73, 19.82]) f.course(z, z > 18 ? 0.61 : 0.3);
  for (let k = 0; k < 6; k++) f.band(0.51 + 2.14 * k, 1.45 + 2.14 * k, 17.04, 19.29, 0.46);
}
const gate = wall(9.54, -11.85, 14.27, -11.85);
gate.row(
  1,
  [
    [0.07, 4.18, 0, 1.97],
    [5.61, 8.37, 0, 1.45],
    [10.07, 12.52, 0, 1.45],
    [14.49, 17.28, 0, 1.45],
  ],
  { sill: 0.37, door: 0 },
);
gate.pediment(2.36, 3.56, 4.51, 5.46, 1.29);
gate.course(19.84, 0.77);
const crown = Array.from({ length: 17 }, (_, k) => [
  2.36 + 2.31 * Math.cos((k * Math.PI) / 16),
  20.01 + 2.79 * Math.sin((k * Math.PI) / 16),
]);
gate.panel([[0.05, 19.33], [4.67, 19.33], ...crown], 0.04, 2.43);
gate.bay(2.34, 2.32, 20.83, 22.07, 1.08, 0.42);
// De vensters aan weerszijden van het achterplein liggen lager.
for (const [f, n] of [
  [wall(9.69, 8.68, -26.46, 8.73), 12],
  [wall(13.11, 23.93, 13.09, 8.18), 5],
  [wall(22.17, 0.01, 22.16, 19.64), 6],
  [wall(-31.1, -1.38, -30.68, -11.42), 3],
  [wall(26.94, -11.48, 26.94, -2.49), 3],
]) {
  f.row(
    n,
    [
      [1.24, 4.29],
      [5.83, 8.56],
      [10.14, 12.71],
      [14.21, 16.61],
    ],
    { sill: 0.21 },
  );
  f.course(17.65, 0.39, 0.78, f.w - 0.78);
}
wall(9.69, 8.68, -26.46, 8.73).row(12, [[18.88, 21.48]], { sill: 0.24 });
wall(-26.46, 7.63, -26.47, -1.38).row(
  3,
  [
    [1.27, 4.14],
    [5.87, 8.92],
    [10.23, 13.07],
    [14.74, 17.42],
    [18.88, 21.48],
  ],
  { sill: 0.21 },
);
wall(17.14, 24.07, 13.11, 23.93).row(
  1,
  [
    [1.23, 4.21],
    [5.97, 8.46],
    [10.38, 12.95],
    [14.35, 16.53],
  ],
  { sill: 0.21 },
);

const solid = finish(0);
await writeLandmark({
  slug: "westerstraat-187-amsterdam",
  title: "Voormalige school Westerstraat",
  base: -0.55,
  nodes: [["building:Voormalige school Westerstraat", solid]],
  catalog: {
    name: "Voormalige school Westerstraat (Amsterdam)",
    origin: [120597.01, 487901.7],
    xAxis: [1, 0],
    groundHeight: 43.857,
    groundSamplePoints: [
      [10.878, -7.28],
      [19.551, -4.741],
      [2.205, -9.818],
      [11.173, -8.287],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0363100012253827"],
    description:
      "Aan de Westerstraat staan de brede schoolramen naast een reeks smallere vensters en een verhoogde entree met ronde bekroning. De achtervleugel, het dwarsdak en de lichtstraten volgen de binnenplaats. Lokale oorsprong op maaiveld met RD-assen.",
    realWorld: { groundNapM: 0.867, highestPointM: Number(solid.boundingBox().max[2].toFixed(2)) },
    sources: [
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00389/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00384/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00381/equirectangular/panorama_4000.jpg",
      "https://docs.3dbag.nl/en/copyright/",
      "https://creativecommons.org/licenses/by/4.0/",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012253827",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01946/equirectangular/panorama_4000.jpg",
      "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=8017",
    ],
    attribution:
      "Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI (CC BY 4.0). Eigen reconstructie met BAG, PDOK, AHN en panoramafoto’s van de gemeente Amsterdam.",
  },
});
