// Damrak 12, Amsterdam. +X volgt de voorgevel naar het noordoosten.
import { face, rokinHouse } from "./rokin-a-gevels.mjs";

const { band, window, row, shop, pediment, write } = rokinHouse(4.4129, buildingGeometry());

// Hoekhuis aan de Haringpakkerssteeg met puntgevel, omlijste toognis in de zolder en drie lagen dubbele vensters.
shop([[1.08, 1.52, 0.13], [3.12, 1.91, 0.35]], 4.05);
for (const low of [4.46, 7.84, 11.07]) row(0.18, 4.19, 2, low, low + 2.48, 0.67, 0.13);
pediment(2.17, 4.16, 13.99, 17.11, 0.57, -0.11, 1.32);
window(2.16, 1.28, 14.29, 16.19, 0.66);
band(1.32, 3.04, 14.30, 0.24, 0.16);
const alley = face([1.87, 14.23], [0, 0]);
for (const low of [4.26, 7.71, 10.99]) row(0.71, 13.35, 5, low, low + 2.16, 0.54, 0, alley);

await write({
  slug: "damrak-12-amsterdam",
  name: "Damrak 12",
  origin: [121654.43, 487762.579],
  xAxis: [0.645606955, 0.763669863],
  groundHeight: 44.222,
  groundSamplePoints: [[0.794, -1.35], [2.206, -1.35], [3.619, -1.35]],
  groundNapM: 1.232,
  id: "0363100012170963",
  description: "Hoekhuis aan de Haringpakkerssteeg met puntgevel, omlijste toognis in de zolder en drie lagen dubbele vensters. De oorsprong ligt links aan de voorgevel aan Damrak, de lokale X-as wijst naar het noordoosten. Fijne ornamenten zijn vereenvoudigd.",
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
      [3.9937, 13.9998, -0.5], [6.0042, 13.7824, -0.5], [1.2857, 10.3041, -0.5],
      [1.8678, 14.2283, -0.5], [2.2413, 0.001, -0.5], [0.0026, 0.002, -0.5],
      [4.4162, 0.0012, -0.5], [1.2857, 10.3041, 13.182], [1.8678, 14.2283, 13.294],
      [3.9937, 13.9998, 16.135], [6.0042, 13.7824, 16.285], [0.0026, 0.002, 13.212],
      [4.4162, 0.0012, 16.323], [2.2413, 0.001, 16.163],
    ],
    triangles: [
      [0, 1, 2], [2, 3, 0], [4, 5, 2], [6, 2, 1], [4, 2, 6],
      [2, 7, 3], [8, 3, 7], [0, 9, 1], [10, 1, 9], [5, 11, 7],
      [7, 2, 5], [1, 10, 6], [12, 6, 10], [3, 8, 0], [9, 0, 8],
      [4, 13, 11], [11, 5, 4], [6, 12, 13], [13, 4, 6], [7, 11, 13],
      [9, 8, 7], [7, 13, 9], [12, 10, 9], [9, 13, 12],
    ],
  };
}
