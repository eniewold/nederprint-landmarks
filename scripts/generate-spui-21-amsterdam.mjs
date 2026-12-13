// Maagdenhuis, Amsterdam. Maten in meters, voorgevel langs de lokale X-as.
// node scripts/generate-spui-21-amsterdam.mjs
import { writeLandmark } from "./efteling-kit.mjs";
import { building } from "./amsterdam-gevels.mjs";

const footprint = [
  [-20.2849, 15.9225],
  [-18.8773, -21.0412],
  [-11.6827, -21.0297],
  [-10.9213, -21.3513],
  [-2.1919, -21.3486],
  [-2.182, -21.0159],
  [-0.0669, -21.0178],
  [-0.0585, -21.3314],
  [8.6767, -21.3952],
  [8.6781, -21.1531],
  [9.7268, -21.0162],
  [16.6361, -21.1254],
  [16.9759, -10.5043],
  [17.2539, -10.4983],
  [18.0189, 3.2016],
  [17.8446, 7.1109],
  [17.5916, 7.114],
  [17.3299, 18.6311],
  [16.2382, 27.863],
  [6.5842, 27.1618],
  [6.713, 25.3921],
  [3.4366, 25.1546],
  [3.6305, 22.4762],
  [6.8787, 22.7126],
  [7.0381, 20.5174],
  [3.8183, 20.2831],
  [4.0094, 17.6632],
];
const { body, wing, block, roof, wall, finish } = building(footprint, -165.8);

// De vier zijden van de hofbebouwing hebben elk hun eigen goot en nok.
body(11.98);
roof(-20, -22, 18, -5.57, 22.72, 26.62, [-15.98, -15.86], [12.68, -15.86]);
roof(-21, -20.4, -10.65, 16.91, 22.97, 27.87, [-15.67, -15.92], [-15.67, 12.37]);
roof(7.85, -19.76, 18.55, 18.8, 23.12, 28.27, [12.78, -15.54], [12.78, 13.43]);
roof(-20.9, 8.52, 18.29, 18.41, 22.65, 26.45, [-15.72, 12.23], [12.95, 12.23]);
wing(3.2, 17.74, 17.39, 28, 14.01);
for (const [x, y, t] of [
  [-11.14, -16.78, 29.9],
  [7.98, -15.57, 29.94],
  [-14.99, 10.62, 28.52],
  [12.68, 10.16, 28.77],
]) {
  block(x, y, 1.41, 1.68, 22.1, t);
  block(x, y, 1.06, 1.23, t - 0.25, t + 0.31);
}
for (const y of [-3.61, -0.14, 3.33, 6.8]) {
  roof(-11.92, y - 1.71, 8.76, y + 1.71, 12.26, 13.57, [-11.92, y], [8.76, y]);
}
// Spui. Vijf centrale bogen tussen twee flanken van drie vensters.
const front = wall(-18.88, -21.04, 16.64, -21.13);
front.row(
  11,
  [
    [7.28, 11.31, 0, 1.67],
    [12.57, 16.11, 0, 1.67],
    [17.71, 21.19, 0, 1.63],
  ],
  { sill: 0.28 },
);
for (let i = 0; i < 11; i++) {
  const s = ((i + 0.5) * front.w) / 11;
  const mid = i >= 3 && i <= 7;
  front.bay(s, mid ? 2.16 : 1.55, i === 5 ? 0.12 : 1.38, 5.77, mid ? 1.26 : 0, i === 5 ? 1.34 : 0.68);
  if (mid) front.band(s - 1.52, s + 1.52, 1.27, 6.13, 0.37);
  front.band(s - 1.33, s + 1.33, 6.63, 16.54, 0.18);
}
front.course(6.51, 0.49);
front.course(16.95, 0.49);
front.course(22.64, 0.58);
front.pediment(17.79, 16.52, 22.73, 26.61, 4.27);
for (const f of [
  wall(16.64, -21.13, 18.02, 3.2),
  wall(17.94, 3.3, 17.84, 7.11),
  wall(17.83, 7.11, 17.36, 18.48),
  wall(-20.28, 15.92, -18.88, -21.04),
  wall(3.96, 17.66, -20.28, 15.92),
]) {
  f.row(
    Math.round(f.w / 3.42),
    [
      [1.54, 5.39],
      [7.16, 11.09],
      [12.54, 16.21],
      [17.59, 21.48],
    ],
    { pier: 1.58, sill: 0.22 },
  );
  for (const h of [6.45, 16.95, 22.57]) f.course(h);
}
const service = wall(16.24, 27.86, 6.58, 27.16);
service.row(
  3,
  [
    [0.88, 4.48],
    [6.02, 8.85],
    [10.13, 12.76],
  ],
  { door: 1 },
);
service.course(13.71);
wall(17.29, 18.71, 16.24, 27.78).row(
  3,
  [
    [1.83, 4.76],
    [6.02, 8.85],
    [10.13, 12.76],
  ],
  { sill: 0.22 },
);
for (const f of [
  wall(-10.65, -5.5, -10.65, 8.5),
  wall(7.85, 8.5, 7.85, -5.5),
  wall(-10.65, 8.52, 7.85, 8.52),
  wall(7.85, -5.57, -10.65, -5.57),
]) {
  f.row(
    Math.round(f.w / 3.54),
    [
      [14.87, 17.79],
      [18.91, 21.57],
    ],
    { pier: 1.41, sill: 0.21 },
  );
  f.course(22.63, 0.34, 0.92, f.w - 0.92);
}

const solid = finish(0);
await writeLandmark({
  slug: "spui-21-amsterdam",
  title: "Maagdenhuis",
  base: -0.55,
  nodes: [["building:Maagdenhuis", solid]],
  catalog: {
    name: "Maagdenhuis (Amsterdam)",
    origin: [121152.66, 486850.68],
    xAxis: [1, 0],
    groundHeight: 43.756,
    groundSamplePoints: [
      [22.258, -1.207],
      [20.658, 7.961],
      [23.266, -0.911],
      [18.05, 16.834],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0363100012167925"],
    description:
      "Vijf bogen omlijsten de entree. Een fronton, doorlopende vensternissen, afzonderlijke schilddaken, schoorstenen en vier lichtstraten geven de hofzijde en het Spui elk hun eigen profiel. Lokale oorsprong op maaiveld met RD-assen.",
    realWorld: { groundNapM: 0.766, highestPointM: Number(solid.boundingBox().max[2].toFixed(2)) },
    sources: [
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00981/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00985/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2023/01/13/TMX7316010203-002931/pano_0002_000014/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2019/01/11/TMX7316010203-001050/pano_0000_000434/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2019/01/11/TMX7316010203-001050/pano_0000_000440/equirectangular/panorama_4000.jpg",
      "https://docs.3dbag.nl/en/copyright/",
      "https://creativecommons.org/licenses/by/4.0/",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012167925",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/5555",
    ],
    attribution:
      "Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI (CC BY 4.0). Eigen reconstructie met BAG, PDOK, AHN en panoramafoto’s van de gemeente Amsterdam.",
  },
});
