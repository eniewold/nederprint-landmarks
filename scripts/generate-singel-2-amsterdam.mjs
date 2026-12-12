// Singel 2, Amsterdam. +X volgt de voorgevel naar het noordoosten.
import { face, rokinHouse } from "./rokin-a-gevels.mjs";

const { wall, band, pier, window, row, write } = rokinHouse(11.1598, buildingGeometry());

// Breed hoekpakhuis met trapgevel, centrale hijsas, luiken, vensters in de zijgevel en een hoge kap.
for (let j=0;j<10;j++) {
  const x = 0.13+0.52*j;
  const h = 10.74+0.93*j;
  wall(x,11.06-0.51*j,h,-0.075,0.82);
  band(x-0.05,11.12-0.51*j,h+0.05,0.23,0.13);
}
for (const x of [1.32,3.54,5.63,7.79,9.86]) {
  window(x,1.53,x===5.63?0.05:0.72,2.77);
}
band(0.23,11.03,3.32,0.65,0.26);
row(0.36,10.82,7,3.56,4.81,0.68);
band(0.15,10.98,5.11,0.28,0.17);
for (const [lo,hi] of [[5.47,7.08],[8.33,9.65],[10.95,12.43],[13.46,14.73]]) {
  for (const x of [2.91,8.31]) window(x,1.37,lo,hi);
  if (lo<10) for (const x of [1.04,10.13]) window(x,1.01,lo,hi);
}
for (const [lo,hi] of [[5.28,7.49],[7.87,10.02],[10.48,12.42],[13.02,14.95],[15.51,17.35]]) {
  window(5.65,1.43,lo,hi,lo>15?0.62:0);
  band(4.77,6.53,hi+0.18,0.34,0.17);
  if (lo>10) for (const x of [4.57,6.73]) pier(x,0.58,lo+0.13,hi,0.31);
}
const north = face([11.16,0],[12.9,12.25]);
for (const [lo,hi] of [[0.56,2.62],[3.57,4.71],[5.41,7.11],[8.12,9.53]]) {
  row(0.32,12.03,5,lo,hi,0.55,0,north);
}
for (const z of [3.25,5.06,10.19]) band(0.16,12.18,z,0.28,0.2,north);

await write({
  slug: "singel-2-amsterdam",
  name: "Singel 2",
  origin: [121441.38, 488071.8],
  xAxis: [0.578862342, 0.815425281],
  groundHeight: 45.538,
  groundSamplePoints: [[5.5796, -1.3505], [8.3703, -1.3499], [2.7904, -1.3499], [5.5801, -2.3998]],
  groundNapM: 2.548,
  id: "0363100012178170",
  description: "Breed hoekpakhuis met trapgevel, centrale hijsas, luiken, vensters in de zijgevel en een hoge kap.",
  sources: [
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01223/equirectangular/panorama_4000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02736/equirectangular/panorama_4000.jpg",
  ],
});

// © 3DBAG by tudelft3d and 3DGI, LoD 2.2, CC BY 4.0.
// https://docs.3dbag.nl/en/copyright/ — https://creativecommons.org/licenses/by/4.0/
// Getrianguleerde dak- en wandvlakken in lokale meters met afgevlakte voet.
function buildingGeometry() {
  return {
    vertices: [
      [11.2004, 0.0534, -0.5], [11.1563, -0.0037, -0.5], [0.097, 0.0431, -0.5],
      [-0.0049, -0.0035, -0.5], [1.5889, 12.0744, -0.5], [12.8981, 12.2491, -0.5],
      [12.8771, 12.1336, -0.5], [12.7934, 12.1478, -0.5], [6.0142, 0.0188, -0.5],
      [7.5243, 12.1661, -0.5], [1.5889, 12.0744, 9.688], [-0.0049, -0.0035, 9.543],
      [0.097, 0.0431, 9.675], [7.5243, 12.1661, 17.93], [12.8981, 12.2491, 10.089],
      [11.1563, -0.0037, 10.391], [11.2004, 0.0534, 10.336], [6.0142, 0.0188, 17.911],
      [12.7934, 12.1478, 10.224], [12.8771, 12.1336, 10.1],
    ],
    triangles: [
      [0, 1, 8], [2, 3, 4], [7, 9, 5], [5, 6, 7], [9, 0, 8],
      [8, 2, 4], [0, 9, 7], [9, 8, 4], [11, 4, 3], [4, 11, 10],
      [2, 12, 11], [11, 3, 2], [10, 9, 4], [9, 10, 13], [14, 5, 9],
      [9, 13, 14], [0, 16, 1], [15, 1, 16], [1, 15, 8], [17, 8, 15],
      [7, 18, 0], [16, 0, 18], [6, 19, 7], [18, 7, 19], [5, 14, 6],
      [19, 6, 14], [8, 17, 12], [12, 2, 8], [15, 16, 18], [13, 17, 18],
      [18, 19, 14], [15, 18, 17], [18, 14, 13], [12, 17, 13], [12, 10, 11],
      [10, 12, 13],
    ],
  };
}
