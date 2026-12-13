// Voormalig Telegraafgebouw, Amsterdam. Maten in meters, voorgevel langs de lokale X-as.
// node scripts/generate-nieuwezijds-voorburgwal-223225-amsterdam.mjs
import { hull, prism, writeLandmark } from "./efteling-kit.mjs";
import { building, slab } from "./amsterdam-gevels.mjs";

const footprint = [
  [30.172, -20.243],
  [30.172, -19.503],
  [31.928, -18.857],
  [31.769, -18.426],
  [32.659, -18.096],
  [26.331, 0.385],
  [25.891, 0.384],
  [25.682, 1.02],
  [25.519, 0.921],
  [23.733, 5.737],
  [23.938, 6.423],
  [22.897, 7.992],
  [20.15, 15.4],
  [21.171, 15.546],
  [19.298, 21.047],
  [3.153, 15.55],
  [-1.601, 26.796],
  [-9.571, 24.363],
  [-10.374, 27.476],
  [-14.552, 26.256],
  [-19.312, 25.294],
  [-16.793, 17.602],
  [-22.525, 15.725],
  [-17.244, -0.392],
  [-20.9, -1.602],
  [-17.894, -10.68],
  [-18.697, -10.945],
  [-15.68, -20.062],
  [-5.589, -20.041],
  [-1.68, -20.111],
  [-1.48, -20.31],
  [-0.439, -20.304],
  [-0.239, -20.104],
  [3.639, -20.082],
  [3.84, -20.279],
  [4.89, -20.273],
  [5.081, -20.073],
  [8.961, -20.052],
  [9.16, -20.242],
];
const { body, wing, block, roof, cap, inside, wall, add, finish } = building(footprint, -90);

// Een brede, naar de Spuistraat geknikte vleugel naast de pershal.
body(6.54);
wing(-24, -21, 31.87, 1.14, 31.96);
inside(
  prism(
    [
      [-23, 16],
      [-16, -12],
      [4, -9],
      [-4.45, 22],
    ],
    -0.55,
    32.62,
  ),
);
inside(
  prism(
    [
      [-5.48, 1],
      [27, 1],
      [22, 23],
      [0.08, 15.92],
    ],
    -0.55,
    14.61,
  ),
);
inside(
  prism(
    [
      [-17.01, 17.26],
      [-5.62, 20.72],
      [-6.94, 28],
      [-20, 26],
    ],
    -0.55,
    12.41,
  ),
);
wing(-15.53, -15.58, 28.61, -2.16, 34.27);
inside(
  prism(
    [
      [-15.46, -13.02],
      [-4.42, -11.18],
      [-7.95, 17.03],
      [-19.1, 13.16],
    ],
    -0.55,
    33.78,
  ),
);
// Daklicht boven de volle lengte van de werkvloer.
roof(-14.21, -11.83, 24.73, -8.12, 34.36, 35.28, [-14.21, -10.51], [24.73, -10.51]);
for (let k = 0; k < 11; k++) block(-12.15 + 3.46 * k, -10.11, 1.04, 3.55, 34.17, 35.43);
block(-8.21, -6.47, 4.54, 4.15, 33.51, 36.69);

// Zes lagen, een lage plint en hoge vensters op de drukkerijverdieping.
const press = wall(-15.68, -20.06, 24.18, -20.18);
const glass = [
  [0.61, 3.21],
  [4.29, 9.12],
  [10.49, 14.21],
  [15.48, 19.22],
  [20.56, 24.26],
  [25.56, 29.03],
];
press.row(8, glass, { door: 0, pier: 1.04, pilaster: 0.41 });
for (const h of [3.74, 9.84, 14.95, 19.96, 24.97, 29.74]) press.course(h, 0.24);
press.row(15, [[30.07, 31.67]], { pier: 0.94 });
const side = wall(32.66, -18.1, 20.15, 15.4);
side.row(6, glass, { l: 1.88, r: 19.61, pier: 1.19, sill: 0.2 });
side.row(
  5,
  [
    [1.04, 4.47],
    [5.87, 9.29],
    [10.73, 13.4],
  ],
  { l: 21.18, pier: 1.16 },
);
side.course(14.48, 0.41, 21.21, side.w - 0.34);
const north = wall(-20.9, -1.6, -17.89, -10.68);
north.row(3, glass, { pier: 1.03, sill: 0.23 });
const office = wall(-18.7, -10.94, -15.68, -20.06);
office.row(3, glass, { pier: 1.09, sill: 0.26 });
office.course(31.73);
wall(-22.52, 15.73, -17.24, -0.39).row(5, glass, { sill: 0.25 });
const rear = wall(19.3, 21.05, 3.15, 15.55);
rear.row(
  4,
  [
    [1.19, 3.92],
    [5.07, 8.05],
    [9.32, 12.98],
  ],
  { door: 2, sill: 0.31 },
);
rear.course(14.2);
wall(-10.37, 27.48, -14.55, 26.26).row(2, [[0.68, 4.73]], { door: 1 });
wall(-14.55, 26.26, -19.31, 25.29).row(2, [[0.68, 4.73]]);
wall(-1.6, 26.8, -9.57, 24.36).row(3, [[0.68, 4.73]]);

// De hoektoren loopt door in de spits, met smalle verticale ribben.
wing(24.07, -20.52, 30.18, -13.1, 45.28);
const shaft = wall(24.11, -20.22, 30.12, -20.24);
shaft.row(
  2,
  [
    [34.35, 39.02],
    [40.46, 43.53],
  ],
  { pier: 1.35 },
);
for (const f of [shaft, wall(30.17, -19.46, 30.17, -13.18), wall(30.1, -13.1, 24.12, -13.1)]) {
  f.course(44.94, 0.39);
  for (const s of [0.81, f.w - 0.81]) f.band(s - 0.47, s + 0.47, 32.72, 44.68, 0.37);
}
add(hull([...slab(27.1, -16.31, 5.83, 6.21, 45.13), ...slab(27.1, -16.02, 1.54, 1.56, 48.69)]));
cap(
  27.1,
  -16.02,
  [
    [0.76, 48.21],
    [0.76, 49.12],
    [0.51, 61.89],
  ],
  12,
);
// Vensterstroken aan de hoge binnenzijde boven het lagere dak.
const pressYard = wall(25.71, 1.14, 3.54, 1.14);
pressYard.row(
  6,
  [
    [16.58, 19.24],
    [20.71, 24.27],
    [25.67, 28.96],
  ],
  { sill: 0.27 },
);
pressYard.course(30.87, 0.36, 0.78, pressYard.w - 0.78);
const northYard = wall(0.73, 1.96, -4.14, 20.84);
northYard.row(
  5,
  [
    [16.71, 19.41],
    [20.74, 24.61],
    [25.76, 29.28],
  ],
  { sill: 0.29 },
);
const highBack = wall(-6.34, 21.39, -22.41, 16.18);
highBack.row(
  5,
  [
    [14.87, 18.86],
    [20.71, 24.27],
    [25.67, 28.96],
  ],
  { sill: 0.26 },
);
highBack.course(31.58, 0.33, 1.12, highBack.w - 1.09);

const solid = finish(0);
await writeLandmark({
  slug: "nieuwezijds-voorburgwal-223225-amsterdam",
  title: "Voormalig Telegraafgebouw",
  base: -0.55,
  nodes: [["building:Voormalig Telegraafgebouw", solid]],
  catalog: {
    name: "Voormalig Telegraafgebouw (Amsterdam)",
    origin: [121224.22, 487200.81],
    xAxis: [1, 0],
    groundHeight: 43.678,
    groundSamplePoints: [
      [-21.495, -19.542],
      [-21.543, -24.845],
      [-21.447, -14.24],
      [-21.591, -31.429],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0363100012253832"],
    description:
      "De drukkerij krijgt een eigen plint. Brede glasvelden liggen tussen betonnen stijlen. Het lange daklicht, de terugliggende bovenbouw en de smalle toren met spits volgen het hoogtebeeld. Lokale oorsprong op maaiveld met RD-assen.",
    realWorld: { groundNapM: 0.688, highestPointM: Number(solid.boundingBox().max[2].toFixed(2)) },
    sources: [
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00817/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00823/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00820/equirectangular/panorama_4000.jpg",
      "https://docs.3dbag.nl/en/copyright/",
      "https://creativecommons.org/licenses/by/4.0/",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00819/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250109_1300_Track09_Sphere_00066/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01056/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00826/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01061/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01059/equirectangular/panorama_4000.jpg",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012253832",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/518329",
    ],
    attribution:
      "Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI (CC BY 4.0). Eigen reconstructie met BAG, PDOK, AHN en panoramafoto’s van de gemeente Amsterdam.",
  },
});
