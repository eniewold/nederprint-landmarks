// Prins Hendrikkade 46, Amsterdam. +X volgt de voorgevel naar het noordwesten.
import { rokinHouse } from "./rokin-a-gevels.mjs";

const { wall, band, window, row, pediment, write } = rokinHouse(3.1227, buildingGeometry());

// Het smalle hoge huis dat door het Victoria Hotel is ingesloten, met een oplopende top, gestapelde erker en twee zolderramen.
wall(0.08, 3.04, 13.42);
window(1.54, 2.24, 0.19, 3.71);
band(0.07, 3.01, 4.12, 0.47, 0.34);
band(0.15, 2.90, 12.63, 0.45, 8.51);
for (const low of [4.28, 7.09, 9.91]) {
  row(0.24, 2.81, 2, low, low + 2.12, 0.69);
  band(0.14, 2.91, low + 2.58, 0.54, 0.19);
}
pediment(1.56, 2.98, 13.02, 15.71, 0.43, -0.07, 1.59);
row(0.34, 2.77, 2, 12.89, 14.08, 0.63, 0.27);
band(0.10, 3.01, 12.88, 0.42, 0.19);

await write({
  slug: "prins-hendrikkade-46-amsterdam",
  name: "Prins Hendrikkade 46",
  origin: [121681.426, 487822.594],
  xAxis: [-0.733648323, 0.67952935],
  groundHeight: 45.184,
  groundSamplePoints: [[0.97, -1.35], [1.592, -1.35], [2.532, -1.35]],
  groundNapM: 2.194,
  id: "0363100012177707",
  description: "Het smalle hoge huis dat door het Victoria Hotel is ingesloten, met een oplopende top, gestapelde erker en twee zolderramen. De oorsprong ligt links aan de voorgevel van het pand, de lokale X-as wijst naar het noordwesten. Fijne ornamenten zijn vereenvoudigd.",
  sources: [
    "https://www.straatfoto-amsterdam.nl/d/damrak.htm",
    "https://mforamsterdam.com/nl/damrak/",
    "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6844",
  ],
});

// © 3DBAG by tudelft3d and 3DGI, LoD 2.2, CC BY 4.0.
// https://docs.3dbag.nl/en/copyright/ — https://creativecommons.org/licenses/by/4.0/
// Getrianguleerde dak- en wandvlakken in lokale meters met afgevlakte voet.
function buildingGeometry() {
  return {
    vertices: [
      [0.0, 0.0, -0.5], [3.1227, 0.0, -0.5], [2.9974, 5.9849, -0.5],
      [0.0192, 6.007, -0.5], [0.0, 0.0, 14.44], [3.1227, 0.0, 14.44],
      [2.9974, 5.9849, 14.44], [0.0192, 6.007, 14.44],
    ],
    triangles: [
      [2, 1, 0], [3, 2, 0], [4, 5, 6], [4, 6, 7], [0, 1, 5],
      [0, 5, 4], [1, 2, 6], [1, 6, 5], [2, 3, 7], [2, 7, 6],
      [3, 0, 4], [3, 4, 7],
    ],
  };
}
