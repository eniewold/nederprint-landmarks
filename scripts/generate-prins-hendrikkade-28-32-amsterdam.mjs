// Prins Hendrikkade 28–32 · De Karpershoek, Amsterdam. +X volgt de voorgevel naar het noordwesten.
import { face, rokinHouse } from "./rokin-a-gevels.mjs";

const { band, window, row, cornice, dormer, write } = rokinHouse(13.7122, buildingGeometry());

// Hoekhuis aan de Martelaarsgracht met tweelaagse cafépui, onregelmatige vensterverdeling aan de kade, ronde lichtopeningen, schilddak en dakkapellen aan beide straten.
for (const [x,w,sill] of [[1.21,1.06,0.62],[2.61,1.35,0.53],[4.33,1.21,0.09],[6.42,1.97,0.42],[8.56,1.37,0.47],[10.41,1.35,0.1],[12.5,1.51,0.58]]) {
  window(x,w,sill,2.91,0.11,0.58);
}
band(0.14,13.6,3.44,0.46,0.32);
for (const x of [1.41,3.22,7.25,9.22,11.19,12.87]) window(x,1.27,3.81,5.81);
window(5.28,1.17,3.46,4.32,0,0.36);
band(0.09,13.57,6.38,0.38,0.26);
for (const [lo,hi] of [[6.92,9.13],[9.85,11.89]]) {
  for (const x of [1.92,7.24,9.28,11.93]) window(x,1.27,lo,hi);
  for (const x of [4.71,10.64]) window(x,0.65,lo+0.71,lo+1.51,0.33,0.28);
}
cornice(0.1,13.61,13.11);
for (const x of [8.36,11.98]) dormer(x,1.79,13.19,15.48,0.19,1.58);
const quay = face([1.14,6.2],[0.01,0.04]);
for (const [lo,hi] of [[0.74,3.07],[3.92,5.76],[6.96,9.09],[9.77,11.89]]) {
  row(0.17,5.77,3,lo,hi,lo<6?0.69:0.61,0,quay);
}
window(3.12,1.23,0.04,3.06,0,0.58,quay);
for (const h of [3.47,6.39,12.57,13.07]) band(0.12,6.09,h,0.38,0.24,quay);
band(2.02,4.31,14.37,0.18,1.42,quay);
window(3.16,1.19,13.19,14.13,0,0.33,quay);

await write({
  slug: "prins-hendrikkade-28-32-amsterdam",
  name: "Prins Hendrikkade 28–32 · De Karpershoek",
  origin: [121609.29, 487918.214],
  xAxis: [-0.524349676, 0.851503034],
  groundHeight: 45.022,
  groundSamplePoints: [[3.948, -1.338], [6.471, -1.33], [10.794, -1.338]],
  groundNapM: 2.032,
  id: "0363100012178492",
  description: "Hoekhuis aan de Martelaarsgracht met tweelaagse cafépui, onregelmatige vensterverdeling aan de kade, ronde lichtopeningen, schilddak en dakkapellen aan beide straten.",
  sources: [
    "https://api.data.amsterdam.nl/panorama/panoramas/recording_2025-06-16_03-46-32_00545/?format=json",
    "https://api.data.amsterdam.nl/panorama/panoramas/recording_2025-06-16_03-46-32_00551/?format=json",
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/3684",
  ],
});

// © 3DBAG by tudelft3d and 3DGI, LoD 2.2, CC BY 4.0.
// https://docs.3dbag.nl/en/copyright/ — https://creativecommons.org/licenses/by/4.0/
// Getrianguleerde dak- en wandvlakken in lokale meters met afgevlakte voet.
function buildingGeometry() {
  return {
    vertices: [
      [14.7908, 6.5054, -0.5], [16.4305, 6.5421, -0.5], [13.7127, -0.0016, -0.5],
      [1.0215, 5.5623, -0.5], [1.1387, 6.2007, -0.5], [7.8879, 0.0234, -0.5],
      [0.296, -0.0003, -0.5], [0.001, -0.0007, -0.5], [12.1864, 0.0047, -0.5],
      [11.1124, 0.0096, -0.5], [13.7127, -0.0016, 12.088], [12.1864, 0.0047, 14.656],
      [1.1387, 6.2007, 11.782], [14.7908, 6.5054, 11.816], [16.4305, 6.5421, 11.695],
      [0.296, -0.0003, 12.923], [0.001, -0.0007, 12.33], [1.0215, 5.5623, 12.511],
      [11.1124, 0.0096, 12.913], [11.1124, 0.0096, 14.173], [12.557, 1.3408, 14.494],
      [12.557, 1.3408, 14.885], [15.0051, 5.2496, 13.265], [14.7908, 6.5054, 14.424],
      [7.8879, 0.0234, 12.936], [12.6641, 1.7246, 14.951], [2.2478, 2.5723, 15.979],
      [12.3427, 2.7035, 16.114],
    ],
    triangles: [
      [0, 1, 2], [3, 4, 5], [6, 7, 3], [2, 8, 0], [0, 5, 4],
      [5, 6, 3], [9, 0, 8], [5, 0, 9], [2, 10, 8], [11, 8, 10],
      [4, 12, 0], [13, 0, 12], [1, 14, 2], [10, 2, 14], [6, 15, 16],
      [16, 7, 6], [7, 16, 3], [17, 3, 16], [8, 11, 18], [18, 9, 8],
      [19, 18, 11], [3, 17, 12], [12, 4, 3], [18, 19, 20], [21, 20, 19],
      [13, 22, 23], [5, 24, 15], [15, 6, 5], [9, 18, 5], [24, 5, 18],
      [21, 25, 20], [13, 23, 14], [1, 0, 14], [13, 14, 0], [17, 16, 15],
      [15, 26, 17], [19, 11, 21], [13, 12, 27], [22, 13, 27], [26, 27, 17],
      [17, 27, 12], [18, 20, 24], [26, 15, 24], [25, 27, 20], [24, 20, 27],
      [26, 24, 27], [11, 10, 21], [25, 21, 10], [22, 27, 25], [14, 23, 22],
      [25, 10, 22], [14, 22, 10],
    ],
  };
}
