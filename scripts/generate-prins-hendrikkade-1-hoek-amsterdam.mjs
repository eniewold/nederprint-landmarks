// Prins Hendrikkade 1 / Nieuwendijk 1, Amsterdam. +X volgt de voorgevel naar het zuidwesten.
import { face, rokinHouse } from "./rokin-a-gevels.mjs";

const { band, window, dormer, write } = rokinHouse(9.9898, buildingGeometry());

// Hoekhuis met dwarskap, asymmetrische kadegevel, ronde lichtopeningen, hoge winkelpui op de hoek en een dakkapel.
window(1.3,1.93,0.42,2.77);
window(3.43,1.62,0.21,1.98);
window(4.96,1.04,0.04,2.14);
window(5.52,0.91,2.62,4.76);
window(8.81,1.59,0.43,5.48);
band(7.85,9.75,6.12,0.42,0.31);
band(0.17,2.45,3.04);
for (const [low, high] of [[3.92,5.94],[6.79,8.85],[9.71,11.31]]) {
  for (const x of [1.29,3.26]) window(x,1.55,low,high);
  if (low > 6) {
    window(8.88,1.36,low,high);
    window(5.29,0.74,low+0.52,low+1.47,0.37,0.31);
  }
}
band(0.05,9.82,12.13,0.31);
dormer(4.94,1.98,12.12,14.01,0.11,1.62);
const side = face([9.95,0.67],[9.18,5.17]);
for (const x of [0.76,2.24,3.72]) {
  window(x,1.08,x===2.24?0.03:0.41,5.46,0,0.44,side);
  window(x,1.04,6.6,8.85,0,0.43,side);
  window(x,1.06,9.74,11.38,0,0.43,side);
}
band(0.06,4.27,6.07,0.4,0.24,side);
window(1.95,1.42,12.41,14.01,0,0.36,side);

await write({
  slug: "prins-hendrikkade-1-hoek-amsterdam",
  name: "Prins Hendrikkade 1 / Nieuwendijk 1",
  origin: [121475.863, 488010.646],
  xAxis: [-0.898119998, -0.439750463],
  groundHeight: 45.354,
  groundSamplePoints: [[2.845, -1.395], [4.815, -1.392], [7.159, -1.388]],
  groundNapM: 2.364,
  id: "0363100012179080",
  description: "Hoekhuis met dwarskap, asymmetrische kadegevel, ronde lichtopeningen, hoge winkelpui op de hoek en een dakkapel.",
  sources: [
    "https://api.data.amsterdam.nl/panorama/panoramas/recording_2025-06-16_03-46-32_01197/?format=json",
    "https://api.data.amsterdam.nl/panorama/panoramas/recording_2025-06-16_06-42-40_02586/?format=json",
  ],
});

// © 3DBAG by tudelft3d and 3DGI, LoD 2.2, CC BY 4.0.
// https://docs.3dbag.nl/en/copyright/ — https://creativecommons.org/licenses/by/4.0/
// Getrianguleerde dak- en wandvlakken in lokale meters met afgevlakte voet.
function buildingGeometry() {
  return {
    vertices: [
      [9.6992, 2.1534, -0.5], [8.005, 0.0123, -0.5], [9.1817, 5.1715, -0.5],
      [-0.0033, 5.0302, -0.5], [0.0006, 2.1478, -0.5], [0.0032, -0.0436, -0.5],
      [9.9636, 0.4807, -0.5], [9.4965, -0.041, -0.5], [9.9535, 0.6739, -0.5],
      [9.4965, -0.041, 11.956], [8.005, 0.0123, 12.043], [9.9535, 0.6739, 13.155],
      [9.9636, 0.4807, 12.832], [0.0032, -0.0436, 11.933], [0.0006, 2.1478, 15.608],
      [-0.0033, 5.0302, 10.915], [9.1817, 5.1715, 10.721], [9.6992, 2.1534, 15.635],
    ],
    triangles: [
      [0, 1, 2], [3, 2, 4], [1, 5, 4], [6, 7, 8], [8, 1, 0],
      [1, 4, 2], [1, 8, 7], [7, 9, 1], [10, 1, 9], [8, 11, 12],
      [12, 6, 8], [5, 13, 4], [14, 4, 13], [3, 15, 16], [16, 2, 3],
      [4, 14, 15], [15, 3, 4], [0, 17, 11], [11, 8, 0], [2, 16, 0],
      [17, 0, 16], [1, 10, 13], [13, 5, 1], [6, 12, 9], [9, 7, 6],
      [15, 14, 16], [17, 16, 14], [14, 13, 10], [11, 17, 10], [9, 12, 10],
      [14, 10, 17], [11, 10, 12],
    ],
  };
}
