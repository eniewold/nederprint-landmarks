// Rokin 26, Amsterdam. +X volgt de voorgevel naar het noorden.
import { rokinHouse } from "./rokin-a-gevels.mjs";

const { wall, band, pier, window, arcade, cornice, write } = rokinHouse(6.0234, buildingGeometry());

// Eclectische winkelgevel met een rond bovenlicht boven de linkerdeur, omlijste vensters en geprofileerde verdiepingsbanden.
wall(0.12, 5.91, 18.46);
window(1.06, 1.39, 0.15, 3.24, 0.23, 0.63);
window(1.06, 1.43, 3.56, 5.39, 0.75, 0.42);
for (const x of [3.00, 4.89]) {
  window(x, 1.27, 1.55, 5.24, 0.15, 0.57);
  window(x, 1.04, 0.21, 1.26, 0, 0.35);
}
for (const low of [5.97, 9.77, 13.17, 16.26]) {
  const high = Math.min(low + 2.72, 18.23);
  arcade(0.14, 5.89, 3, low, high, 0.67, 0.16);
}
for (const x of [0.20, 2.03, 3.97, 5.80]) pier(x, 0.28, 1.93, 18.66);
band(0.15, 1.94, 3.43, 0.38, 0.21);
cornice(0.05, 5.96, 18.96);

await write({
  slug: "rokin-26-amsterdam",
  name: "Rokin 26",
  origin: [121319.729, 487202.179],
  xAxis: [0.087990714, 0.996121295],
  groundHeight: 43.456,
  groundSamplePoints: [[1.084, -1.35], [3.012, -1.35], [4.939, -1.35]],
  groundNapM: 0.586,
  id: "0363100012253931",
  description: "Eclectische winkelgevel met een rond bovenlicht boven de linkerdeur, omlijste vensters en geprofileerde verdiepingsbanden.",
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
      [1.6953, 18.4118, -0.5], [1.9433, 18.4217, -0.5], [1.9915, 17.16, -0.5],
      [-0.6455, 16.4874, -0.5], [-0.7166, 18.3152, -0.5], [-0.0124, 0.0012, -0.5],
      [-0.5576, 14.1963, -0.5], [4.5562, 0.0022, -0.5], [4.9902, 15.7735, -0.5],
      [6.0119, 0.0022, -0.5], [2.05, 15.6574, -0.5], [2.6623, 15.6813, -0.5],
      [2.6623, 15.6813, 16.943], [2.6623, 15.6813, 20.872], [4.9902, 15.7735, 15.03],
      [1.9915, 17.16, 5.946], [1.9915, 17.16, 17.115], [2.05, 15.6574, 17.122],
      [1.7382, 17.0955, 10.957], [1.7382, 17.0955, 17.19], [1.7382, 17.0955, 5.945],
      [-0.6455, 16.4874, 10.949], [-0.6455, 16.4874, 17.894], [-0.7166, 18.3152, 10.876],
      [-0.5576, 14.1963, 17.904], [-0.5576, 14.1963, 18.502], [2.8419, 13.9775, 18.473],
      [2.8419, 13.9775, 16.918], [1.9433, 18.4217, 6.027], [6.0119, 0.0022, 14.45],
      [4.5562, 0.0022, 18.095], [2.8419, 13.9775, 20.637], [-0.0124, 0.0012, 18.126],
      [3.7122, 13.9219, 18.465], [1.6953, 18.4118, 6.029], [1.6953, 18.4118, 10.904],
    ],
    triangles: [
      [0, 1, 2], [3, 4, 2], [5, 6, 7], [8, 9, 7], [0, 2, 4],
      [6, 3, 10], [11, 8, 6], [10, 3, 2], [10, 11, 6], [7, 6, 8],
      [12, 13, 14], [8, 11, 14], [12, 14, 11], [15, 16, 17], [10, 2, 15],
      [15, 17, 10], [18, 19, 16], [15, 20, 18], [18, 16, 15], [21, 22, 19],
      [19, 18, 21], [3, 21, 23], [23, 4, 3], [24, 25, 26], [26, 27, 24],
      [1, 28, 15], [15, 2, 1], [8, 14, 29], [29, 9, 8], [9, 29, 7],
      [30, 7, 29], [26, 31, 13], [12, 27, 26], [26, 13, 12], [10, 17, 12],
      [12, 11, 10], [7, 30, 5], [32, 5, 30], [5, 32, 24], [24, 6, 5],
      [25, 24, 32], [26, 33, 31], [0, 34, 28], [28, 1, 0], [6, 24, 21],
      [21, 3, 6], [22, 21, 24], [4, 23, 34], [34, 0, 4], [35, 34, 23],
      [34, 35, 18], [18, 20, 34], [14, 13, 33], [30, 29, 33], [31, 33, 13],
      [14, 33, 29], [32, 30, 26], [26, 25, 32], [33, 26, 30], [16, 19, 17],
      [27, 12, 17], [22, 24, 17], [22, 17, 19], [27, 17, 24], [23, 21, 18],
      [18, 35, 23], [15, 28, 34], [34, 20, 15],
    ],
  };
}
