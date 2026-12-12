// Prins Hendrikkade 8, Amsterdam. +X volgt de voorgevel naar het westen.
import { rokinHouse } from "./rokin-a-gevels.mjs";

const { band, row, shop, cornice, dormer, write } = rokinHouse(3.8442, buildingGeometry());

// Licht hoekpand met brede vensterstroken, geprofileerde borstweringen, uitkragende kroonlijst en middenkapel.
shop([[0.81,1.03,0.05],[2.62,1.71,0.69]],4.28);
for (const [low,high] of [[4.8,7.31],[8.09,10.52],[11.41,13.73]]) {
  row(0.17,3.66,3,low,high,0.76);
  band(0.16,3.69,low-0.09,0.34,0.35);
  band(0.13,3.71,high+0.27,0.24,0.17);
}
cornice(0.09,3.75,14.77);
dormer(1.92,2.28,14.8,17.31,0.17,1.54);

await write({
  slug: "prins-hendrikkade-8-amsterdam",
  name: "Prins Hendrikkade 8",
  origin: [121506.789, 488017.029],
  xAxis: [-0.998915308, -0.046564021],
  groundHeight: 45.176,
  groundSamplePoints: [[0.692, -1.35], [1.922, -1.35], [3.152, -1.35]],
  groundNapM: 2.186,
  id: "0363100012179616",
  description: "Licht hoekpand met brede vensterstroken, geprofileerde borstweringen, uitkragende kroonlijst en middenkapel.",
  sources: [
    "https://api.data.amsterdam.nl/panorama/panoramas/recording_2025-06-16_03-46-32_02753/?format=json",
  ],
});

// © 3DBAG by tudelft3d and 3DGI, LoD 2.2, CC BY 4.0.
// https://docs.3dbag.nl/en/copyright/ — https://creativecommons.org/licenses/by/4.0/
// Getrianguleerde dak- en wandvlakken in lokale meters met afgevlakte voet.
function buildingGeometry() {
  return {
    vertices: [
      [-0.04, 0.2574, -0.5], [-1.978, 4.6844, -0.5], [1.3056, 6.0801, -0.5],
      [3.8445, 0.0052, -0.5], [0.0003, 0.0052, -0.5], [1.3056, 6.0801, 15.077],
      [3.8445, 0.0052, 14.75], [0.0003, 0.0052, 15.241], [-0.04, 0.2574, 15.246],
      [-1.978, 4.6844, 15.496],
    ],
    triangles: [
      [0, 1, 2], [3, 4, 0], [0, 2, 3], [2, 5, 6], [6, 3, 2],
      [3, 6, 4], [7, 4, 6], [4, 7, 0], [8, 0, 7], [1, 9, 5],
      [5, 2, 1], [0, 8, 1], [9, 1, 8], [6, 5, 8], [8, 7, 6],
      [9, 8, 5],
    ],
  };
}
