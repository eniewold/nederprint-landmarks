// Hirschgebouw, Amsterdam. Maten in meters, voorgevel langs de lokale X-as.
// node scripts/generate-leidseplein-2331-amsterdam.mjs
import { hull, writeLandmark } from "./efteling-kit.mjs";
import { building, slab } from "./amsterdam-gevels.mjs";

const footprint = [
  [-28.2689, 18.0734],
  [-28.8177, 18.0727],
  [-28.8141, 16.5229],
  [-28.2653, 16.5235],
  [-28.2551, 12.2244],
  [-28.8053, 12.2236],
  [-28.8015, 10.6724],
  [-28.2513, 10.6732],
  [-28.2411, 6.3741],
  [-29.3413, 5.972],
  [-29.3119, -6.4187],
  [-28.21, -6.8059],
  [-28.1998, -11.115],
  [-28.7491, -11.1178],
  [-28.7461, -12.6684],
  [-28.1967, -12.667],
  [-28.1865, -16.9661],
  [-28.7359, -16.9675],
  [-28.7293, -19.0166],
  [-27.2028, -21.7357],
  [-25.9738, -23.129],
  [-22.8548, -24.8744],
  [-20.8006, -24.8692],
  [-20.8028, -24.3192],
  [-16.5209, -24.3085],
  [-16.5195, -24.8579],
  [-14.969, -24.8535],
  [-14.9718, -24.3043],
  [-10.6535, -24.2936],
  [-10.6507, -24.8428],
  [-9.1167, -24.8386],
  [-9.1187, -24.2899],
  [-4.8098, -24.2784],
  [-4.807, -24.8276],
  [-3.2507, -24.8239],
  [-3.2521, -24.2744],
  [1.0568, -24.2629],
  [1.059, -24.8129],
  [2.6052, -24.8091],
  [2.6038, -24.2597],
  [6.9135, -24.2487],
  [6.9163, -24.7979],
  [8.4598, -24.7946],
  [8.4576, -24.2445],
  [12.7537, -24.2333],
  [12.7551, -24.7827],
  [14.2877, -24.7787],
  [14.2863, -24.2292],
  [18.6018, -24.2189],
  [18.6038, -24.7675],
  [20.1523, -24.7642],
  [20.1501, -24.2141],
  [24.4526, -24.2027],
  [24.4548, -24.7527],
  [26.4284, -24.7479],
  [26.2698, -4.6855],
  [30.649, -4.6556],
  [30.5852, 14.1379],
  [31.1002, 14.1403],
  [31.0938, 16.0374],
  [30.5796, 16.0344],
  [30.554, 23.654],
  [18.5052, 21.7994],
  [8.7355, 21.801],
  [8.7366, 24.4729],
  [6.7466, 24.468],
  [6.7482, 23.9171],
  [2.4475, 23.9081],
  [2.4459, 24.4589],
  [0.886, 24.4554],
  [0.8876, 23.9046],
  [-3.4223, 23.895],
  [-3.4239, 24.4458],
  [-4.9737, 24.4423],
  [-4.9721, 23.8915],
  [-9.272, 23.8819],
  [-9.2736, 24.4327],
  [-10.8234, 24.4291],
  [-10.8218, 23.8783],
  [-15.1317, 23.8687],
  [-15.1334, 24.4195],
  [-16.6832, 24.416],
  [-16.6816, 23.8652],
  [-20.9821, 23.8547],
  [-20.9837, 24.4056],
  [-22.5435, 24.4021],
  [-22.5427, 23.8518],
  [-26.8326, 23.8422],
  [-26.8334, 24.3924],
  [-28.8315, 24.3885],
  [-28.8286, 22.3825],
  [-28.2792, 22.3839],
];
const { body, wing, block, roof, cap, wall, lantern, add, finish } = building(footprint, -142.84);

// Rondom het lichthof. De lage vleugel en de verspringing aan de
// Hirschpassage volgen afzonderlijk de hoogte van het luchtbeeld.
body(6.41);
wing(-31, -26, 26.8, -7.52, 26.19);
wing(-31, -11, -13.21, 26, 26.33);
wing(-19, 3.54, 8.74, 26, 26.18);
wing(3.12, -12, 11.63, 10.45, 25.72);
wing(8.52, 10.44, 32, 25, 17.64);
wing(-13.54, -8.8, 3.54, 3.92, 12.76);
wing(-11.82, -6.14, 3.14, 3.57, 10.13);
for (const x of [-10.05, -6.85, -3.65, -0.45]) {
  roof(x - 1.57, -6.88, x + 1.57, 2.1, 13.13, 14.61, [x, -6.88], [x, 2.1]);
}
for (const x of [-11.9, -6.39, -0.88]) {
  block(x, 8.75, 4.76, 8.63, 25.61, 26.94);
  for (let k = 0; k < 3; k++) block(x, 6.17 + 2.55 * k, 4.35, 1.35, 26.56, 27.56);
}
block(-0.95, 18.43, 4.17, 4.26, 25.73, 28.95);

// Acht grote vakken aan het Leidseplein. De diepe bogen onder de
// etalages hebben een schuin gewelf en rusten op de BAG-penanten.
const levels = [
  [7.42, 11.16],
  [12.32, 15.77],
  [16.95, 20.56],
];
function gallery(f, n) {
  const pitch = f.w / n;
  for (let i = 0; i < n; i++) {
    const s = (i + 0.5) * pitch;
    f.bay(s, 4.15, 0.12, 6.03, 1.59, i === 0 || i === n - 1 ? 1.26 : 2.48);
    for (const [z, h] of levels) {
      for (const d of [-1.12, 1.12]) f.bay(s + d, 1.34, z, h, 0, 0.61);
      f.course(z, 0.34, s - 2.03, s + 2.03);
    }
    for (const d of [-1.24, 1.24]) f.bay(s + d, 1.47, 23.24, 25.02, 0, 0.46);
  }
  for (let k = 0; k <= n; k++) {
    const c = k * pitch;
    f.band(c - 0.69, c + 0.69, 1.62, 21.33, 0.81);
    f.band(c - 0.86, c + 0.86, 19.65, 21.68, 1.06);
    f.band(c - 0.6, c + 0.6, 22.43, 26.61, 0.69);
  }
  for (const [z, t] of [
    [6.68, 0.82],
    [21.69, 0.83],
    [22.51, 1.12],
    [25.98, 0.66],
  ])
    f.course(z, t);
}
gallery(wall(-21.82, -24.32, 25.4, -24.2), 8);
gallery(wall(-28.28, 23.26, -28.19, -17.98), 7);
gallery(wall(7.75, 23.91, -27.72, 23.84), 6);
// De lage pui aan de passage sluit de rij aan de oostzijde af.
wall(30.65, -4.66, 30.6, 10.42).row(4, [[0.71, 5.23, 0.86]], { door: 2, pilaster: 0.28 });
wall(26.27, -4.69, 30.65, -4.66).row(1, [[0.78, 5.29, 0.5]]);
const upper = wall(26.42, -24.73, 26.27, -4.69);
upper.row(
  5,
  [
    [18.62, 21.12],
    [22.33, 24.57],
  ],
  { sill: 0.28 },
);
upper.course(25.89, 0.4, 0.61, upper.w - 0.61);
const corner = wall(-28.45, -20.18, -24.64, -23.87);
corner.bay(2.52, 3.36, 0.09, 6.17, 1.56, 1.97, 2.14);
corner.row(2, levels, { pier: 1.04, sill: 0.46 });
corner.course(6.86, 1.22);
corner.course(21.83, 1.31);
for (const f of [
  wall(26.42, -24.73, 26.27, -4.69),
  wall(30.6, 10.48, 30.55, 23.53),
  wall(30.55, 23.65, 18.51, 21.8),
  wall(18.5, 21.8, 8.75, 21.8),
  wall(24.4, -7.52, 11.62, -7.52),
  wall(11.63, -7.24, 11.63, 10.33),
  wall(11.72, 10.44, 30.49, 10.44),
]) {
  f.row(
    Math.round(f.w / 3.82),
    [
      [1.27, 5.08, 0.67],
      [7.49, 10.73],
      [12.31, 15.49],
    ],
    { sill: 0.28 },
  );
  f.course(6.12, 0.34, 0.85, f.w - 0.85);
  f.course(16.71, 0.34, 0.85, f.w - 0.85);
}
// De binnenwanden kijken naar de lagere overkapping.
for (const f of [
  wall(-13.21, -6.99, -13.21, 3.54),
  wall(3.12, 3.53, 3.12, -7.51),
  wall(3.12, -7.52, -13.21, -7.52),
  wall(-13.21, 3.54, 3.12, 3.54),
]) {
  f.row(
    Math.round(f.w / 3.57),
    [
      [15.57, 18.99],
      [20.33, 23.88],
    ],
    { sill: 0.27 },
  );
}

// Hoekkoepel. De ribben volgen hetzelfde gebogen profiel als de kap.
const x = -21.91,
  y = -18.22;
cap(
  x,
  y,
  [
    [5.44, 25.73],
    [5.44, 27.16],
    [5.86, 27.78],
    [5.86, 28.51],
    [5.27, 29.03],
    [4.89, 30.67],
    [3.95, 32.28],
    [2.65, 33.68],
    [1.68, 34.35],
    [1.65, 36.98],
    [2.03, 37.58],
    [1.89, 38.17],
    [0.53, 39.22],
  ],
  24,
);
for (let k = 0; k < 12; k++) {
  const a = (k * Math.PI) / 6;
  add(
    hull(
      [
        [5.12, 28.32],
        [4.74, 30.66],
        [3.91, 32.21],
        [2.54, 33.55],
        [1.56, 34.12],
      ].flatMap(([r, z]) => slab(x + r * Math.cos(a), y + r * Math.sin(a), 0.97, 0.94, z)),
    ),
  );
}
lantern(x, y, 0.58, 34.74, 36.88);

const solid = finish(3);
await writeLandmark({
  slug: "leidseplein-2331-amsterdam",
  title: "Hirschgebouw",
  base: -0.55,
  nodes: [["building:Hirschgebouw", solid]],
  catalog: {
    name: "Hirschgebouw (Amsterdam)",
    origin: [120619.32, 486278.55],
    xAxis: [1, 0],
    groundHeight: 44.753,
    groundSamplePoints: [
      [-28.556, 10.446],
      [-29.414, 9.793],
      [-27.697, 11.1],
      [-29.192, 11.282],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0363100012165488"],
    description:
      "De acht bogen aan het plein volgen de gemeten penanten. De afgeronde hoek draagt een geribde koepel met open lantaarn. Achter de kroonlijst liggen het lichthof en de lagere achtervleugel. Lokale oorsprong op maaiveld met RD-assen.",
    realWorld: { groundNapM: 1.763, highestPointM: Number(solid.boundingBox().max[2].toFixed(2)) },
    sources: [
      "https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250129_0912_Track04_Sphere_00045/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01998/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01962/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250129_0912_Track04_Sphere_00049/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01988/equirectangular/panorama_4000.jpg",
      "https://docs.3dbag.nl/en/copyright/",
      "https://creativecommons.org/licenses/by/4.0/",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012165488",
      "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6868",
    ],
    attribution:
      "Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI (CC BY 4.0). Eigen reconstructie met BAG, PDOK, AHN en panoramafoto’s van de gemeente Amsterdam.",
  },
});
