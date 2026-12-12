// Rokin 28, Amsterdam. +X volgt de voorgevel naar het noorden.
import { rokinHouse } from "./rokin-a-gevels.mjs";

const { wall, band, row, shop, write } = rokinHouse(6.0507, buildingGeometry());

// Winkelpand met brede etalage, een rustige gevel van vier verdiepingen en drie vaste vensterassen. BAG-adres Kalverstraat 33.
wall(0.11, 5.93, 19.74);
shop([[1.29, 1.84, 0.34], [3.19, 1.33, 0.15], [4.97, 1.46, 0.41]], 4.37);
for (const low of [4.87, 8.67, 12.47, 16.27]) {
  row(0.24, 5.81, 3, low, low + 2.93, 0.68);
  band(0.15, 5.91, low, 0.17, 0.15);
}
band(0.08, 5.96, 20.05, 0.27, 0.34);

await write({
  slug: "rokin-28-amsterdam",
  name: "Rokin 28",
  origin: [121319.11, 487196.16],
  xAxis: [0.102301442, 0.994753444],
  groundHeight: 43.44,
  groundSamplePoints: [[1.289, -1.349], [3.068, -1.35], [4.832, -1.35]],
  groundNapM: 0.57,
  id: "0363100012253866",
  description: "Winkelpand met brede etalage, een rustige gevel van vier verdiepingen en drie vaste vensterassen. BAG-adres Kalverstraat 33.",
  sources: [
    "https://mforamsterdam.com/nl/de-westkant-van-het-rokin-deel-1/",
    "https://amsterdamopdekaart.nl/1850-1940/Rokin",
    "https://onsamsterdam.nl/artikelen/rokin-extra-8-tussen-spaarpotsteeg-en-gapersteeg",
  ],
});

// © 3DBAG by tudelft3d and 3DGI, LoD 2.2, CC BY 4.0.
// https://docs.3dbag.nl/en/copyright/ — https://creativecommons.org/licenses/by/4.0/
// Getrianguleerde dak- en wandvlakken in lokale meters met afgevlakte voet.
function buildingGeometry() {
  return {
    vertices: [
      [-0.292, 9.1031, -0.5], [-0.5476, 17.4045, -0.5], [5.1149, 17.4651, -0.5],
      [1.8141, 0.0018, -0.5], [-0.0125, 0.002, -0.5], [5.5658, 8.9556, -0.5],
      [6.0383, 0.001, -0.5], [3.8729, 0.0015, -0.5], [1.8141, 0.0018, 20.695],
      [-0.0125, 0.002, 19.673], [1.8141, 0.0018, 20.818], [1.0616, 9.0684, 20.586],
      [1.0616, 9.0684, 20.518], [-0.292, 9.1031, 19.761], [-0.292, 9.1031, 19.964],
      [-0.5476, 17.4045, 19.609], [0.0749, 9.0936, 19.966], [1.0616, 9.0684, 19.971],
      [5.5658, 8.9556, 19.992], [4.9813, 8.9699, 19.99], [5.5658, 8.9556, 19.703],
      [3.8866, 8.9981, 20.527], [3.8866, 8.9981, 19.984], [3.8866, 8.9981, 20.679],
      [3.8729, 0.0015, 20.753], [3.8729, 0.0015, 20.885], [5.1149, 17.4651, 19.628],
      [6.0383, 0.001, 19.689],
    ],
    triangles: [
      [0, 1, 2], [3, 4, 0], [5, 6, 7], [0, 2, 5], [7, 3, 5],
      [0, 5, 3], [3, 8, 9], [9, 4, 3], [8, 10, 11], [11, 12, 8],
      [13, 14, 15], [1, 0, 15], [13, 15, 0], [13, 16, 14], [17, 16, 12],
      [18, 19, 20], [21, 19, 22], [21, 23, 24], [25, 24, 23], [1, 15, 2],
      [26, 2, 15], [5, 20, 27], [27, 6, 5], [4, 9, 0], [13, 0, 9],
      [24, 25, 10], [3, 7, 8], [24, 10, 8], [24, 8, 7], [2, 26, 5],
      [20, 5, 26], [18, 20, 26], [12, 11, 21], [22, 17, 12], [23, 21, 11],
      [22, 12, 21], [6, 27, 7], [24, 7, 27], [8, 12, 9], [13, 9, 16],
      [16, 9, 12], [14, 16, 15], [22, 26, 17], [19, 18, 26], [17, 15, 16],
      [22, 19, 26], [15, 17, 26], [10, 25, 23], [23, 11, 10], [19, 21, 24],
      [27, 20, 19], [19, 24, 27],
    ],
  };
}
