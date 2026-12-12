// Rokin 42, Amsterdam. +X volgt de voorgevel naar het noorden.
import { rokinHouse } from "./rokin-a-gevels.mjs";

const { wall, band, row, shop, cornice, write } = rokinHouse(3.5056, buildingGeometry());

// Tweevensterhuis met een rechte gevel, een smalle winkelentree en een geprofileerde kroonlijst.
wall(0.09, 3.38, 13.14);
shop([[0.89, 1.12, 0.21], [2.42, 1.35, 0.37]], 3.66);
for (const [low, high] of [[4.13, 6.83], [7.42, 9.84], [10.47, 12.66]]) {
  row(0.13, 3.37, 2, low, high, 0.65);
  for (const x of [0.94, 2.56]) band(x - 0.59, x + 0.59, low, 0.19, 0.13);
}
cornice(0.11, 3.42, 13.69);

await write({
  slug: "rokin-42-amsterdam",
  name: "Rokin 42",
  origin: [121312.769, 487154.219],
  xAxis: [0.191121611, 0.981566365],
  groundHeight: 43.378,
  groundSamplePoints: [[1.151, -0.712], [2.04, -0.52], [2.928, -0.328]],
  groundNapM: 0.508,
  id: "0363100012253738",
  description: "Tweevensterhuis met een rechte gevel, een smalle winkelentree en een geprofileerde kroonlijst.",
  sources: [
    "https://mforamsterdam.com/nl/de-westkant-van-het-rokin-deel-1/",
    "https://amsterdamopdekaart.nl/1850-1940/Rokin",
  ],
});

// © 3DBAG by tudelft3d and 3DGI, LoD 2.2, CC BY 4.0.
// https://docs.3dbag.nl/en/copyright/ — https://creativecommons.org/licenses/by/4.0/
// Getrianguleerde dak- en wandvlakken in lokale meters met afgevlakte voet.
function buildingGeometry() {
  return {
    vertices: [
      [0.3553, 0.0002, -0.5], [-0.0105, 0.0002, -0.5], [0.3559, 0.4995, -0.5],
      [3.4949, 0.0012, -0.5], [3.1302, 0.0015, -0.5], [3.1311, 1.101, -0.5],
      [2.1233, 16.6887, -0.5], [2.2831, 14.7485, -0.5], [-1.363, 16.4693, -0.5],
      [-1.184, 14.2995, -0.5], [3.1311, 1.101, 13.378], [0.3559, 0.4995, 13.408],
      [3.1302, 0.0015, 13.383], [3.4949, 0.0012, 13.38], [-1.184, 14.2995, 4.841],
      [-1.184, 14.2995, 13.358], [2.2831, 14.7485, 4.878], [2.2831, 14.7485, 13.322],
      [-1.363, 16.4693, 4.818], [2.1233, 16.6887, 4.858], [0.3553, 0.0002, 13.41],
      [-0.0105, 0.0002, 13.414],
    ],
    triangles: [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], [9, 8, 7], [9, 2, 1],
      [3, 5, 7], [2, 9, 5], [5, 9, 7], [5, 10, 2], [11, 2, 10],
      [4, 12, 10], [10, 5, 4], [3, 13, 4], [12, 4, 13], [14, 15, 16],
      [17, 16, 15], [8, 18, 6], [19, 6, 18], [0, 20, 1], [21, 1, 20],
      [2, 11, 0], [20, 0, 11], [9, 14, 18], [18, 8, 9], [1, 21, 14],
      [14, 9, 1], [15, 14, 21], [16, 17, 13], [3, 7, 16], [16, 13, 3],
      [6, 19, 7], [16, 7, 19], [10, 12, 13], [21, 20, 11], [17, 15, 10],
      [10, 13, 17], [21, 11, 15], [11, 10, 15], [18, 14, 16], [16, 19, 18],
    ],
  };
}
