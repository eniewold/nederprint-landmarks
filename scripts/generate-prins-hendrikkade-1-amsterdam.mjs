// Prins Hendrikkade 1, Amsterdam. +X volgt de voorgevel naar het zuidwesten.
import { rokinHouse } from "./rokin-a-gevels.mjs";

const { band, row, shop, cornice, dormer, write } = rokinHouse(5.3931, buildingGeometry());

// Smal buurpand van het hoekhuis aan de Nieuwendijk, met vierdelige onderpui, drie vensterassen, zware kroonlijst en een dakvenster.
shop([[0.75,0.92,0.36],[1.98,0.98,0.07],[3.32,0.95,0.05],[4.58,0.97,0.39]],4.63);
for (const [lo,hi] of [[5.21,7.88],[8.49,10.6],[11.27,12.88]]) {
  row(0.1,5.29,3,lo,hi,0.68);
}
cornice(0.07,5.34,13.85);
band(0.14,5.28,13.53,0.38,0.46);
dormer(2.69,1.89,13.86,15.92,0.22,1.48);

await write({
  slug: "prins-hendrikkade-1-amsterdam",
  name: "Prins Hendrikkade 1",
  origin: [121480.65, 488013.13],
  xAxis: [-0.887614171, -0.460587759],
  groundHeight: 45.305,
  groundSamplePoints: [[0.971, -1.35], [2.697, -1.35], [4.422, -1.35]],
  groundNapM: 2.315,
  id: "0363100012179079",
  description: "Smal buurpand van het hoekhuis aan de Nieuwendijk, met vierdelige onderpui, drie vensterassen, zware kroonlijst en een dakvenster.",
  sources: [
    "https://api.data.amsterdam.nl/panorama/panoramas/recording_2025-06-16_03-46-32_01198/?format=json",
  ],
});

// © 3DBAG by tudelft3d and 3DGI, LoD 2.2, CC BY 4.0.
// https://docs.3dbag.nl/en/copyright/ — https://creativecommons.org/licenses/by/4.0/
// Getrianguleerde dak- en wandvlakken in lokale meters met afgevlakte voet.
function buildingGeometry() {
  return {
    vertices: [
      [0.0649, 5.149, -0.5], [5.5072, 5.0289, -0.5], [5.3956, 0.0046, -0.5],
      [0.002, 0.006, -0.5], [5.3956, 0.0046, 14.405], [0.002, 0.006, 14.316],
      [0.0649, 5.149, 14.351], [5.5072, 5.0289, 14.44],
    ],
    triangles: [
      [0, 1, 2], [2, 3, 0], [2, 4, 5], [5, 3, 2], [3, 5, 0],
      [6, 0, 5], [1, 7, 4], [4, 2, 1], [0, 6, 1], [7, 1, 6],
      [5, 4, 6], [7, 6, 4],
    ],
  };
}
