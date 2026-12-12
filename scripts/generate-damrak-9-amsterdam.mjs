// Damrak 9, Amsterdam. +X volgt de voorgevel naar het noordoosten.
import { rokinHouse } from "./rokin-a-gevels.mjs";

const { band, row, shop, cornice, dormer, write } = rokinHouse(4.8268, buildingGeometry());

// Smalle winkel met een lage luifel, twee verdiepingen met brede vensters en een doorlopende daklijst voor de kap.
shop([[0.89, 1.09, 0.12], [2.94, 2.52, 0.53]], 3.84);
band(0.09, 4.71, 3.94, 0.66, 0.36);
for (const low of [4.21, 6.98]) {
  row(0.13, 4.69, 3, low, low + 1.98, 0.70);
  band(0.17, 4.67, low + 0.03, 0.19, 0.17);
}
cornice(0.08, 4.75, 9.68);
dormer(2.44, 2.64, 9.51, 11.59, 0.41, 2.42);

await write({
  slug: "damrak-9-amsterdam",
  name: "Damrak 9",
  origin: [121663.08, 487772.324],
  xAxis: [0.598739624, 0.800943732],
  groundHeight: 44.358,
  groundSamplePoints: [[0.869, -1.35], [2.413, -1.35], [3.958, -1.35]],
  groundNapM: 1.368,
  id: "0363100012170965",
  description: "Smalle winkel met een lage luifel, twee verdiepingen met brede vensters en een doorlopende daklijst voor de kap. De oorsprong ligt links aan de voorgevel aan Damrak, de lokale X-as wijst naar het noordoosten. Fijne ornamenten zijn vereenvoudigd.",
  sources: [
    "https://www.straatfoto-amsterdam.nl/d/damrak.htm",
    "https://mforamsterdam.com/nl/damrak/",
  ],
});

// © 3DBAG by tudelft3d and 3DGI, LoD 2.2, CC BY 4.0.
// https://docs.3dbag.nl/en/copyright/ — https://creativecommons.org/licenses/by/4.0/
// Getrianguleerde dak- en wandvlakken in lokale meters met afgevlakte voet.
function buildingGeometry() {
  return {
    vertices: [
      [7.6671, 18.7684, -0.5], [5.6594, 5.4889, -0.5], [6.7613, 18.9378, -0.5],
      [3.1913, 19.5264, -0.5], [5.199, 19.2306, -0.5], [1.1243, 6.8706, -0.5],
      [0.0027, 0.0018, -0.5], [2.6539, 0.001, -0.5], [4.8287, 0.0012, -0.5],
      [3.1913, 19.5264, 6.909], [5.199, 19.2306, 6.901], [1.1243, 6.8706, 7.009],
      [6.7613, 18.9378, 6.895], [0.0027, 0.0018, 8.878], [1.1243, 6.8706, 9.342],
      [5.6594, 5.4889, 8.925], [5.6594, 5.4889, 12.877], [5.3329, 5.5882, 9.295],
      [5.3329, 5.5882, 12.672], [7.6671, 18.7684, 13.076], [3.2527, 6.2231, 7.003],
      [3.2527, 6.2231, 11.657], [6.7613, 18.9378, 12.513], [5.3329, 5.5882, 6.997],
      [4.8287, 0.0012, 8.993], [2.6539, 0.001, 11.363], [2.6539, 0.001, 11.678],
      [2.6087, 0.8549, 11.541],
    ],
    triangles: [
      [0, 1, 2], [3, 4, 5], [6, 5, 7], [8, 7, 1], [2, 1, 5],
      [4, 2, 5], [1, 7, 5], [3, 9, 10], [10, 4, 3], [5, 11, 9],
      [9, 3, 5], [4, 10, 12], [12, 2, 4], [6, 13, 11], [11, 5, 6],
      [14, 11, 13], [15, 16, 17], [18, 17, 16], [0, 19, 15], [15, 1, 0],
      [16, 15, 19], [11, 14, 20], [21, 20, 14], [12, 22, 19], [0, 2, 12],
      [12, 19, 0], [20, 21, 17], [17, 23, 20], [1, 15, 8], [24, 8, 15],
      [25, 26, 13], [6, 7, 13], [25, 13, 7], [25, 27, 26], [8, 24, 7],
      [25, 7, 24], [17, 18, 22], [12, 23, 17], [17, 22, 12], [9, 11, 10],
      [12, 10, 20], [20, 23, 12], [11, 20, 10], [14, 13, 27], [27, 21, 14],
      [26, 27, 13], [21, 27, 17], [24, 15, 17], [25, 24, 27], [24, 17, 27],
      [16, 19, 18], [22, 18, 19],
    ],
  };
}
