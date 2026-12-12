// Prins Hendrikkade 9, Amsterdam. +X volgt de voorgevel naar het noordwesten.
import { face, rokinHouse } from "./rokin-a-gevels.mjs";

const { band, window, pediment, dormer, write } = rokinHouse(7.0965, buildingGeometry());

// Driehoekig hoekpand met geknikte gevel, rondbogen en een centraal fronton geflankeerd door twee dakkapellen. De boogvensters volgen het straatbeeld uit 2022 van vóór de steigerbouw.
const left = face([0,0],[2.98,-1.03]);
const center = face([2.98,-1.03],[4.13,-1]);
const right = face([4.13,-1],[7.1,0]);
for (const [at,x] of [[left,1.76],[right,1.39]]) {
  window(x,1.75,0.44,3.6,0,0.46,at);
  for (const [lo,hi] of [[4.93,7.59],[8.16,10.89],[11.46,13.94]]) {
    window(x,1.68,lo,hi,0.83,0.48,at);
    band(x-0.95,x+0.95,lo-0.05,0.23,0.17,at);
  }
  band(0.19,3.11,4.27,0.42,0.27,at);
  band(0.15,3.1,14.76,0.32,0.26,at);
}
window(0.57,1.11,0.05,3.53,0,0.51,center);
for (const [lo,hi] of [[4.94,7.72],[8.15,10.97],[11.44,14.05]]) {
  window(0.57,1.51,lo,hi,0.76,0.47,center);
  band(-0.15,1.28,lo-0.05,0.21,0.18,center);
}
band(-0.24,1.39,4.32,0.51,0.32,center);
band(-0.22,1.37,14.83,0.42,0.27,center);
pediment(3.55,2.24,15.24,16.35,0.36,-0.93,0.3);
window(0.57,1.16,14.89,15.89,0.38,0.32,center);
for (const x of [1.88,5.23]) dormer(x,1.34,14.74,16.48,-0.38,0.69);

await write({
  slug: "prins-hendrikkade-9-amsterdam",
  name: "Prins Hendrikkade 9",
  origin: [121513.665, 488014.835],
  xAxis: [-0.961746967, 0.273939356],
  groundHeight: 45.103,
  groundSamplePoints: [[1.742, -2.036], [3.598, -2.369], [5.094, -2.1]],
  groundNapM: 2.113,
  id: "0363100012179617",
  description: "Driehoekig hoekpand met geknikte gevel, rondbogen en een centraal fronton geflankeerd door twee dakkapellen. De boogvensters volgen het straatbeeld uit 2022 van vóór de steigerbouw.",
  sources: [
    "https://api.data.amsterdam.nl/panorama/panoramas/recording_2025-06-16_03-46-32_02754/?format=json",
    "https://api.data.amsterdam.nl/panorama/panoramas/TMX7316010203-002537_pano_0001_001044/?format=json",
  ],
});

// © 3DBAG by tudelft3d and 3DGI, LoD 2.2, CC BY 4.0.
// https://docs.3dbag.nl/en/copyright/ — https://creativecommons.org/licenses/by/4.0/
// Getrianguleerde dak- en wandvlakken in lokale meters met afgevlakte voet.
function buildingGeometry() {
  return {
    vertices: [
      [-0.0014, 0.0051, -0.5], [3.8474, 3.5843, -0.5], [2.9819, -1.0324, -0.5],
      [4.1259, -0.9966, -0.5], [7.0941, 0.0048, -0.5], [7.0941, 0.0048, 14.693],
      [4.1259, -0.9966, 14.727], [3.8474, 3.5843, 14.733], [2.9819, -1.0324, 14.741],
      [-0.0014, 0.0051, 14.776],
    ],
    triangles: [
      [0, 1, 2], [3, 2, 1], [4, 3, 1], [4, 5, 3], [6, 3, 5],
      [1, 7, 5], [5, 4, 1], [3, 6, 2], [8, 2, 6], [2, 8, 0],
      [9, 0, 8], [0, 9, 7], [7, 1, 0], [6, 5, 7], [9, 8, 7],
      [6, 7, 8],
    ],
  };
}
