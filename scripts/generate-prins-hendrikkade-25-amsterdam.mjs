// Prins Hendrikkade 25, Amsterdam. +X volgt de voorgevel naar het noordwesten.
import { rokinHouse } from "./rokin-a-gevels.mjs";

const { wall, band, row, shop, write } = rokinHouse(7.3269, buildingGeometry());

// Brede pui met zijportaal, drie iets afnemende vensterrijen, een klein middenreliëf in de gootlijst en een hoge langskap.
wall(0.33,7.21,12.87,-0.07,0.73);
shop([[1.36,1.81,0.09],[3.81,2.31,0.68],[6.26,1.25,0.11]],3.96);
for (const [lo,hi] of [[4.53,6.81],[7.55,9.52],[10.14,11.79]]) row(0.25,7.1,3,lo,hi,0.64);
band(0.2,7.18,12.78,0.29,0.72);
band(3.02,4.34,12.9,0.4,0.86);
band(0.12,7.24,13.12,0.52,0.27);

await write({
  slug: "prins-hendrikkade-25-amsterdam",
  name: "Prins Hendrikkade 25",
  origin: [121593.32, 487943.13],
  xAxis: [-0.62509443, 0.780549136],
  groundHeight: 44.892,
  groundSamplePoints: [[1.263, -1.35], [3.509, -1.35], [5.754, -1.349]],
  groundNapM: 1.902,
  id: "0363100012178493",
  description: "Brede pui met zijportaal, drie iets afnemende vensterrijen, een klein middenreliëf in de gootlijst en een hoge langskap.",
  sources: [
    "https://api.data.amsterdam.nl/panorama/panoramas/recording_2025-06-16_03-46-32_00539/?format=json",
  ],
});

// © 3DBAG by tudelft3d and 3DGI, LoD 2.2, CC BY 4.0.
// https://docs.3dbag.nl/en/copyright/ — https://creativecommons.org/licenses/by/4.0/
// Getrianguleerde dak- en wandvlakken in lokale meters met afgevlakte voet.
function buildingGeometry() {
  return {
    vertices: [
      [3.6057, 0.0027, -0.5], [-0.0048, 0.004, -0.5], [10.0066, 20.8879, -0.5],
      [13.5915, 27.2232, -0.5], [18.9322, 24.7655, -0.5], [10.5967, 21.3031, -0.5],
      [13.5802, 28.0842, -0.5], [19.3465, 25.6508, -0.5], [13.2332, 27.3885, -0.5],
      [7.3222, 0.0025, -0.5], [13.5915, 27.2232, 3.72], [13.5915, 27.2232, 11.044],
      [15.8349, 26.1915, 3.955], [15.8349, 26.1915, 15.293], [10.5967, 21.3031, 10.75],
      [19.3465, 25.6508, 3.382], [18.9322, 24.7655, 4.28], [18.9322, 24.7655, 10.258],
      [7.3222, 0.0025, 10.586], [3.6057, 0.0027, 15.574], [-0.0048, 0.004, 9.961],
      [13.5802, 28.0842, 2.969], [13.2332, 27.3885, 3.682], [10.0066, 20.8879, 10.139],
    ],
    triangles: [
      [0, 1, 2], [3, 4, 5], [6, 7, 3], [3, 8, 6], [0, 2, 9],
      [4, 3, 7], [5, 9, 2], [9, 5, 4], [10, 11, 12], [13, 12, 11],
      [5, 14, 10], [10, 3, 5], [11, 10, 14], [7, 15, 4], [16, 4, 15],
      [16, 17, 18], [9, 4, 16], [16, 18, 9], [9, 18, 0], [19, 0, 18],
      [0, 19, 20], [20, 1, 0], [6, 21, 7], [15, 7, 21], [3, 10, 22],
      [22, 8, 3], [8, 22, 21], [21, 6, 8], [1, 20, 2], [23, 2, 20],
      [12, 13, 17], [17, 16, 12], [2, 23, 5], [14, 5, 23], [22, 10, 21],
      [15, 21, 12], [12, 16, 15], [10, 12, 21], [18, 17, 13], [13, 19, 18],
      [23, 20, 19], [13, 11, 14], [14, 23, 19], [19, 13, 14],
    ],
  };
}
