// Gerzon, Amsterdam. Maten in meters, voorgevel langs de lokale X-as.
// node scripts/generate-kalverstraat-6672-amsterdam.mjs
import { box, prism, writeLandmark } from "./efteling-kit.mjs";
import { building } from "./amsterdam-gevels.mjs";

const footprint = [
  [-0.5695, -22.4542],
  [31.2537, -22.4055],
  [31.2497, -22.1606],
  [-4.5578, 27.6641],
  [-9.9291, 25.7314],
  [-11.1522, 25.583],
  [-11.7847, 25.0613],
  [-11.6564, 24.8478],
  [-14.198, 23.323],
  [-14.6051, 23.369],
  [-15.1164, 24.2205],
  [-16.378, 23.4453],
  [-17.0167, 23.7271],
  [-23.4797, 21.6512],
  [-23.8743, 21.0549],
  [-27.6379, 19.0217],
  [-16.619, 0.6158],
  [-16.2835, 0.8166],
  [-13.9684, -3.0519],
  [-14.3038, -3.2527],
  [-3.9689, -20.5185],
];
const { body, roof, inside, wall, add, finish } = building(footprint, 72.7);

// Het voormalige warenhuis beslaat de scherpe hoek tussen twee
// winkelstraten. Boven de vierde laag wijkt het dak terug.
body(16.08);
inside(
  prism(
    [
      [-16.85, 11.21],
      [1.23, -22.6],
      [33.5, -22.57],
      [-5.36, 30],
      [-23.92, 21.18],
    ],
    -0.55,
    18.61,
  ),
);
inside(
  prism(
    [
      [-13.65, 7.31],
      [5.3, -16.71],
      [23.74, -16.45],
      [-5.37, 26.21],
      [-19.85, 16.04],
    ],
    -0.55,
    23.28,
  ),
);
inside(
  prism(
    [
      [-0.7, 9.52],
      [7.09, 0.39],
      [12.33, 4.17],
      [5.78, 13.4],
    ],
    -0.55,
    25.72,
  ),
);
for (let k = 0; k < 4; k++) {
  const x = 4.01 + 1.69 * k,
    y = 10.72 - 2.23 * k;
  add(box(-2.42, -0.48, 24.27, 2.44, 0.48, 26.51).rotate([0, 0, 35]).translate([x, y, 0]));
}
roof(-23.54, 11.66, -11.35, 22.43, 16.1, 19.78, [-19.45, 17.01], [-14.28, 17.01]);
function shop(f, n) {
  const pitch = f.w / n;
  for (let k = 0; k < n; k++) {
    const s = (k + 0.5) * pitch;
    f.bay(s, pitch - 1.11, 0.22, 5.06, 0.35, 0.92);
    f.bay(s, pitch - 1.06, 6.29, 9.74);
    f.bay(s, pitch - 1.06, 10.83, 13.61);
    f.bay(s, pitch - 1.06, 14.78, 17.65, 1.33, 0.68);
    f.course(14.78, 0.44, s - pitch * 0.42, s + pitch * 0.42);
    if (k) f.band(k * pitch - 0.51, k * pitch + 0.51, 1.48, 18.36, 0.41);
  }
  for (const [h, t] of [
    [5.86, 0.8],
    [10.49, 0.34],
    [18.39, 0.53],
  ])
    f.course(h, t, 0.72, f.w - 0.72);
}
shop(wall(-0.57, -22.45, 28.96, -22.41), 7);
shop(wall(29.79, -20.14, -4.56, 27.66), 12);
const angle = wall(-3.97, -20.52, -0.57, -22.45);
angle.row(
  1,
  [
    [0.21, 4.82],
    [6.36, 9.54],
    [10.87, 14.96, 0.97],
  ],
  { door: 0, sill: 0.37 },
);
angle.course(5.72, 0.76);
angle.course(15.86, 0.4);
for (const f of [
  wall(-27.64, 19.02, -16.62, 0.62),
  wall(-14.3, -3.25, -3.97, -20.52),
  wall(-4.56, 27.66, -9.93, 25.73),
  wall(-17.02, 23.73, -23.48, 21.65),
]) {
  f.row(
    Math.round(f.w / 3.69),
    [
      [1.32, 4.89],
      [6.27, 9.59],
      [11.19, 14.83, 0.56],
    ],
    { sill: 0.29 },
  );
  f.course(15.81, 0.38, 0.72, f.w - 0.72);
}
const attic = wall(23.74, -16.45, -5.37, 26.21);
attic.row(5, [[19.84, 22.09]], { r: 17.41, sill: 0.25 });
attic.row(4, [[19.84, 22.09]], { l: 34.59, sill: 0.25 });
// Bovenlichten rond de terugliggende technische opbouw.
wall(-19.85, 16.04, -13.65, 7.31).row(3, [[19.84, 22.07]], { sill: 0.23 });
wall(-13.65, 7.31, 5.3, -16.71).row(8, [[19.84, 22.07]], { sill: 0.23 });
wall(5.83, -16.7, 22.14, -16.47).row(4, [[19.84, 22.07]], { sill: 0.23 });

const solid = finish(0);
await writeLandmark({
  slug: "kalverstraat-6672-amsterdam",
  title: "Gerzon",
  base: -0.55,
  nodes: [["building:Gerzon", solid]],
  catalog: {
    name: "Gerzon (Amsterdam)",
    origin: [121232.76, 487115.66],
    xAxis: [1, 0],
    groundHeight: 44.456,
    groundSamplePoints: [
      [27.267, 7.579],
      [29.621, 15.178],
      [24.913, -0.021],
      [28.27, 7.268],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0363100012165121"],
    description:
      "De scherpe winkelhoek verbindt twee reeksen etalages en hoge boogramen. De achterbouw volgt de schuine perceelsrand en heeft een lager dak met een eigen lichtkap. Lokale oorsprong op maaiveld met RD-assen.",
    realWorld: { groundNapM: 1.466, highestPointM: Number(solid.boundingBox().max[2].toFixed(2)) },
    sources: [
      "https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track02_Sphere_00111/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01037/equirectangular/panorama_4000.jpg",
      "https://docs.3dbag.nl/en/copyright/",
      "https://creativecommons.org/licenses/by/4.0/",
      "https://t1.data.amsterdam.nl/panorama/2021/03/11/TMX7316010203-002037/pano_0000_000651/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01034/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00898/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00803/equirectangular/panorama_4000.jpg",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012165121",
      "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6262",
    ],
    attribution:
      "Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI (CC BY 4.0). Eigen reconstructie met BAG, PDOK, AHN en panoramafoto’s van de gemeente Amsterdam.",
  },
});
