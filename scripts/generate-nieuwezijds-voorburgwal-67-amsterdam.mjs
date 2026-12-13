// Voormalige drukkerij De Tijd, Amsterdam. Maten in meters, voorgevel langs de lokale X-as.
// node scripts/generate-nieuwezijds-voorburgwal-67-amsterdam.mjs
import { prism, writeLandmark } from "./efteling-kit.mjs";
import { building } from "./amsterdam-gevels.mjs";

const footprint = [
  [-3.0534, -16.95],
  [1.1407, -18.0884],
  [24.9658, -18.3268],
  [25.2221, -7.1779],
  [14.5663, 4.0981],
  [-7.4335, 26.3982],
  [-25.896, 5.6307],
  [-24.5013, 1.641],
];
const { body, block, roof, inside, wall, cut, finish } = building(footprint, -133);

// Een drukkerij rond een open lichthof, met de oudere kantoorvleugel
// aan de Nieuwezijds Voorburgwal en een terugliggend installatieblok.
body(13.71);
inside(
  prism(
    [
      [-8, -17],
      [0, -18],
      [29, -19],
      [26, -4],
      [-5, 27],
      [-14, 20],
      [9, -4],
    ],
    -0.55,
    16.51,
  ),
);
inside(
  prism(
    [
      [-8, -6.27],
      [9.23, 1.14],
      [-1.81, 12.43],
      [-12.21, 1.58],
    ],
    -0.55,
    20.72,
  ),
);
roof(1.11, -19, 26, -8.4, 15.92, 19.71, [1.11, -14.75], [26, -14.75]);
inside(
  prism(
    [
      [-12, -1],
      [-6.2, -4],
      [-1.58, 2.11],
      [-7.85, 5.51],
    ],
    -0.55,
    21.21,
  ),
);
block(-8.97, -0.59, 1.61, 1.91, 17.38, 22.94);
cut(
  prism(
    [
      [-5.863, 10.071],
      [-8.868, 12.712],
      [-12.535, 8.538],
      [-9.53, 5.898],
    ],
    -1,
    31,
  ),
);

// 't Kasteel van Aemstel. Acht assen met de ingang uiterst rechts.
// De eerste meters van het BAG-pand omvatten ook het smalle buurpand.
const narrow = wall(1.14, -18.09, 7.44, -18.16);
narrow.row(
  2,
  [
    [0.54, 4.22],
    [5.3, 7.82],
    [8.95, 11.43],
    [12.52, 14.98],
    [16.18, 18.16],
  ],
  { sill: 0.28, pier: 1.26 },
);
narrow.course(18.91, 0.51);
const front = wall(7.44, -18.16, 24.97, -18.33);
front.row(
  8,
  [
    [0.46, 2.11, 0, 1.16],
    [3.33, 6.45, 0.42],
    [7.78, 10.61],
    [11.74, 14.09, 0.38],
  ],
  { pier: 0.95, sill: 0.21 },
);
front.bay(16.34, 1.35, 0.14, 5.95, 1.08, 0.94);
for (const h of [2.77, 7.08, 11.18, 14.83]) front.course(h, 0.38);
const c = 8.77;
front.band(c - 2.18, c + 2.18, 2.73, 15.56, 0.74);
front.course(15.15, 0.93, c - 2.32, c + 2.32);
front.panel(
  [
    [c - 4.1, 14.24],
    [c + 4.1, 14.24],
    [c + 4.1, 15.87],
    [c, 22.16],
    [c - 4.1, 15.87],
  ],
  0.04,
  3.54,
);
front.bay(c, 3.43, 16.01, 19.33, 1.74, 0.61);
for (const dx of [-3.61, 3.61]) front.band(c + dx - 0.49, c + dx + 0.49, 3.32, 16.56, 0.46);
for (const x of [10.63, 21.83]) {
  block(x, -17.32, 2.12, 2.01, 14.36, 16.88);
  front.bay(x - 7.44, 1.03, 15.44, 16.66, 0.35);
}
block(16.21, -17.29, 1.07, 1.54, 19.28, 22.79);

// Brede stroken langs de steeg, smalle vensters aan het achterhuis.
for (const f of [wall(25.22, -7.18, 14.57, 4.1), wall(14.57, 4.1, -7.43, 26.4)]) {
  f.row(
    Math.round(f.w / 6.39),
    [
      [1.54, 3.83],
      [5.42, 7.79],
      [9.24, 11.47],
      [12.83, 15.47],
    ],
    { pier: 1.29, sill: 0.29 },
  );
  f.course(16.31, 0.48, 0.75, f.w - 0.75);
}
for (const f of [
  wall(-7.43, 26.4, -25.9, 5.63),
  wall(-24.5, 1.64, -3.05, -16.95),
  wall(25.02, -15.71, 25.22, -7.18),
]) {
  f.row(
    Math.round(f.w / 4.2),
    [
      [1.24, 3.82],
      [5.32, 8.02],
      [9.39, 12.29],
    ],
    { sill: 0.29 },
  );
  f.course(13.46, 0.39, 0.71, f.w - 0.71);
}

const solid = finish(1);
await writeLandmark({
  slug: "nieuwezijds-voorburgwal-67-amsterdam",
  title: "Voormalige drukkerij De Tijd",
  base: -0.55,
  nodes: [["building:Voormalige drukkerij De Tijd", solid]],
  catalog: {
    name: "Voormalige drukkerij De Tijd (Amsterdam)",
    origin: [121356.73, 487624.12],
    xAxis: [1, 0],
    groundHeight: 43.899,
    groundSamplePoints: [
      [-23.197, 3.802],
      [-19.091, 8.117],
      [-27.302, -0.514],
      [-23.957, 4.525],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0363100012168268"],
    description:
      "De acht vensterassen, de erker, de entree rechts en de hoge geveltop markeren de krantengevel. De drukkerij heeft lange vensterstroken en een open lichthof. Lokale oorsprong op maaiveld met RD-assen.",
    realWorld: { groundNapM: 0.909, highestPointM: Number(solid.boundingBox().max[2].toFixed(2)) },
    sources: [
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02490/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track01_Sphere_00086/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track01_Sphere_00091/equirectangular/panorama_4000.jpg",
      "https://docs.3dbag.nl/en/copyright/",
      "https://creativecommons.org/licenses/by/4.0/",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012168268",
      "https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250109_1300_Track02_Sphere_00226/equirectangular/panorama_4000.jpg",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/518330",
    ],
    attribution:
      "Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI (CC BY 4.0). Eigen reconstructie met BAG, PDOK, AHN en panoramafoto’s van de gemeente Amsterdam.",
  },
});
