// Joods Museum, Amsterdam. Maten in meters, voorgevel langs de lokale X-as.
// node scripts/generate-jonas-daniel-meijerplein-24-amsterdam.mjs
import { writeLandmark } from "./efteling-kit.mjs";
import { building } from "./amsterdam-gevels.mjs";

const footprint = [
  [1.7231, -17.6348],
  [2.198, -17.4849],
  [2.2501, -16.8379],
  [6.1973, -16.7963],
  [6.2054, -17.6136],
  [7.0029, -17.6049],
  [6.9944, -16.7885],
  [14.3308, -16.7107],
  [14.3386, -17.5078],
  [15.136, -17.4991],
  [15.1282, -16.702],
  [19.0447, -16.6603],
  [19.0531, -17.4374],
  [19.8439, -17.4296],
  [19.7556, -11.334],
  [25.7181, -11.0987],
  [23.5991, -4.7403],
  [23.8328, -4.6714],
  [23.6366, -4.0045],
  [23.1031, -4.1615],
  [21.5675, 1.0739],
  [19.7072, 1.0665],
  [17.6327, 10.284],
  [13.7604, 23.7427],
  [-1.3569, 19.2577],
  [-6.8774, 19.582],
  [-6.9797, 17.8351],
  [-17.0167, 14.9388],
  [-18.2186, 13.6499],
  [-18.4676, 12.1534],
  [-17.6205, 10.4109],
  [-15.8537, 9.6163],
  [-15.422, 3.582],
  [-23.7891, 3.3672],
  [-23.7018, -5.5231],
  [-24.1359, -5.7624],
  [-24.1128, -8.0572],
  [-23.6743, -8.3331],
  [-23.4641, -17.3934],
  [-16.0439, -17.1574],
  [-15.3965, -17.5179],
  [-15.3825, -17.8691],
  [-14.6189, -17.8571],
  [-14.6228, -17.5072],
  [-12.0607, -17.4768],
  [-12.0571, -17.8276],
  [-11.2869, -17.8179],
  [-11.2908, -17.468],
  [-10.6541, -17.1003],
  [1.2418, -16.8016],
];
const { body, wing, roof, cap, wall, lantern, finish } = building(footprint, 109.24);

// De Nieuwe en de Grote Synagoge, met een smalle lichtstraat ertussen.
body(5.72);
roof(-25, -18.5, -6.69, 3.54, 14.61, 18.79, [-13.49, -10.78], [-13.49, -3.27]);
roof(1.44, -17.9, 19.84, 1.52, 14.15, 16.91, [6.01, -7.95], [15.14, -7.95]);
wing(-6.87, -17.41, 1.59, 3.44, 11.02);
for (let k = 0; k < 6; k++) {
  const y = -15.53 + 3.36 * k;
  roof(-6.84, y - 1.6, 1.52, y + 1.6, 11.03, 11.97, [-6.84, y], [1.52, y]);
}
wing(19.73, -11.33, 26, 1.39, 9.43);
wing(16.74, 1.03, 22, 10.48, 14.58);
roof(-11.73, 2.77, 17.79, 12.11, 13.43, 17.94, [-6.64, 7.27], [13.17, 7.27]);
wing(10.27, 10.33, 17.62, 24.08, 14.21);
wing(-2.01, 10.65, 11.22, 17.17, 8.26);
const newHall = wall(-23.46, -17.39, -6.71, -16.97);
const greatHall = wall(1.65, -16.84, 19.83, -16.64);
for (const [f, n] of [
  [newHall, 5],
  [greatHall, 5],
  [wall(-23.79, 3.37, -23.46, -17.39), 5],
  [wall(-12.15, 3.37, -23.79, 3.37), 3],
  [wall(19.82, -16.61, 19.77, -11.36), 1],
  [wall(19.76, -11.33, 25.72, -11.1), 2],
  [wall(17.59, 10.38, 13.76, 23.74), 4],
]) {
  const lower = f.w < 7;
  f.row(
    n,
    lower
      ? [
          [1.14, 3.77, 0.35],
          [5.01, 8.36, 0.74],
        ]
      : [
          [1.53, 4.41, 0.4],
          [6.68, 12.27, 1.21],
        ],
    { sill: 0.28, pier: 1.28, pilaster: 0.26 },
  );
  f.course(5.07, 0.36, 0.63, f.w - 0.63);
  if (!lower) f.course(13.71, 0.55, 0.49, f.w - 0.49);
}
wall(-16.04, -17.59, -10.65, -17.53).pediment(2.66, 5.25, 14.53, 16.02);
greatHall.pediment(9.03, 7.42, 13.96, 15.46);
const entry = wall(-6.68, -17.03, 1.24, -16.79);
entry.row(
  3,
  [
    [0.75, 4.86],
    [6.17, 10.18],
  ],
  { door: 1, pilaster: 0.31 },
);
entry.course(5.57, 0.52);
const rear = wall(10.21, 12.11, -11.62, 12.11);
rear.row(6, [[9.49, 11.63, 0.93]], { sill: 0.25 });
rear.course(12.81);
// Achtkante trommel met vier open zijden boven de westelijke zaal.
const x = -13.49,
  y = -7.08;
cap(
  x,
  y,
  [
    [2.71, 16.42],
    [2.71, 19.16],
    [2.26, 19.46],
    [2.26, 21.64],
    [2.59, 22.17],
    [2.59, 22.54],
    [1.55, 23.16],
    [0.54, 24.18],
  ],
  8,
);
lantern(x, y, 0.76, 19.43, 21.98);
for (let k = 0; k < 4; k++) {
  const a = Math.PI * (0.25 + 0.5 * k);
  cap(
    x + 1.93 * Math.cos(a),
    y + 1.93 * Math.sin(a),
    [
      [0.51, 18.43],
      [0.51, 22.27],
    ],
    8,
  );
}
// Lage achterbouw en geknikte zijstraat.
for (const [f, n] of [
  [wall(25.21, -9.6, 21.57, 1.07), 3],
  [wall(19.71, 1.07, 17.63, 10.28), 3],
  [wall(13.76, 23.74, -1.36, 19.26), 4],
  [wall(-1.36, 19.26, -6.88, 19.58), 2],
  [wall(-6.98, 17.84, -17.02, 14.94), 3],
]) {
  f.row(n, [[0.98, 4.35, 0.61]], { pier: 1.28 });
  f.course(5.06, 0.31, 0.51, f.w - 0.51);
}
wall(13.76, 23.74, 10.26, 22.69).row(1, [[7.26, 12.41, 1.21]], { sill: 0.28 });
wall(19.71, 1.07, 17.63, 10.28).row(3, [[6.36, 12.45, 1.03]], { sill: 0.27 });
wall(10.27, 22.6, 10.27, 12.37).row(3, [[9.49, 12.64, 0.72]], { sill: 0.27 });

const solid = finish(3);
await writeLandmark({
  slug: "jonas-daniel-meijerplein-24-amsterdam",
  title: "Joods Museum",
  base: -0.55,
  nodes: [["building:Joods Museum", solid]],
  catalog: {
    name: "Joods Museum (Amsterdam)",
    origin: [122078.62, 486692.67],
    xAxis: [1, 0],
    groundHeight: 44.203,
    groundSamplePoints: [
      [-22.015, 10.315],
      [-24.873, 8.293],
      [-19.158, 12.338],
      [-22.622, 11.172],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0363100012182037"],
    description:
      "De twee hoge synagogezalen hebben elk een eigen kap en boogvensters. Een lage glazen verbinding, de achterzalen en de open achtkantige lantaarn maken de verschillende bouwdelen zichtbaar. Lokale oorsprong op maaiveld met RD-assen.",
    realWorld: { groundNapM: 1.213, highestPointM: Number(solid.boundingBox().max[2].toFixed(2)) },
    sources: [
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_00350/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_00346/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03048/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_04385/equirectangular/panorama_4000.jpg",
      "https://docs.3dbag.nl/en/copyright/",
      "https://creativecommons.org/licenses/by/4.0/",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012182037",
      "https://jck.nl/verhalen-en-verdieping/de-nieuwe-synagoge",
    ],
    attribution:
      "Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI (CC BY 4.0). Eigen reconstructie met BAG, PDOK, AHN en panoramafoto’s van de gemeente Amsterdam.",
  },
});
