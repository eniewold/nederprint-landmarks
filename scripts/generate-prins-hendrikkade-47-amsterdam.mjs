// Prins Hendrikkade 47, Amsterdam. +X volgt de voorgevel naar het noordwesten.
import { rokinHouse } from "./rokin-a-gevels.mjs";

const { band, window, shop, write } = rokinHouse(6.1407, buildingGeometry());

// Het lage ingesloten huis bij het Victoria Hotel. Twee winkelpuien, een verhoogde entree en drie diepe ramen in de houten bovenpui. De hotelwand erachter is afzonderlijk gemodelleerd.
shop([[1.28, 1.82, 0.38], [3.03, 1.01, 0.09], [4.86, 2.02, 0.44]], 2.45);
band(0.16, 5.94, 4.79, 0.29, 2.03);
for (const x of [1.13, 3.07, 5.02]) {
  window(x, 1.49, 2.82, 4.33);
  band(x - 0.87, x + 0.87, 2.83, 0.43, 0.25);
}
band(0.09, 6.05, 4.91, 0.53, 0.32);

await write({
  slug: "prins-hendrikkade-47-amsterdam",
  name: "Prins Hendrikkade 47",
  origin: [121685.93, 487818.42],
  xAxis: [-0.73346594, 0.679726206],
  groundHeight: 45.214,
  groundSamplePoints: [[1.532, -1.35], [3.618, -1.35], [4.603, -1.35]],
  groundNapM: 2.224,
  id: "0363100012177705",
  description: "Het lage ingesloten huis bij het Victoria Hotel. Twee winkelpuien, een verhoogde entree en drie diepe ramen in de houten bovenpui. De hotelwand erachter is afzonderlijk gemodelleerd. De oorsprong ligt links aan de voorgevel aan Prins Hendrikkade, de lokale X-as wijst naar het noordwesten. Fijne ornamenten zijn vereenvoudigd.",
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
      [0.0, 0.0, -0.5], [6.1407, -0.0, -0.5], [6.1457, 3.8712, -0.5],
      [-0.064, 3.8073, -0.5], [0.0, 0.0, 4.96], [6.1407, -0.0, 4.96],
      [6.1457, 3.8712, 4.96], [-0.064, 3.8073, 4.96],
    ],
    triangles: [
      [2, 1, 0], [3, 2, 0], [4, 5, 6], [4, 6, 7], [0, 1, 5],
      [0, 5, 4], [1, 2, 6], [1, 6, 5], [2, 3, 7], [2, 7, 6],
      [3, 0, 4], [3, 4, 7],
    ],
  };
}
