// Warmoesstraat 18, Amsterdam. Maten in meters, lokale +Y wijst het pand in.
import { makeDamrak } from "./damrak-c-waterfront.mjs";

await makeDamrak({
  slug: "warmoesstraat-18-amsterdam",
  name: "Warmoesstraat 18",
  bag: "0363100012165094",
  origin: [121733.109, 487700.109],
  axis: [-0.66960707, -0.74271554],
  streetSamples: [[4.94, -1.35, 42.938], [3.01, -1.35, 42.939], [1.08, -1.35, 42.939]],
  groundNap: -0.037,
  description: "De achtergevel aan het Damrak heeft drie vensterassen, een dubbele laaddeur en een verhoogde sierlijst. De herplaatste geveltop is vereenvoudigd tot een gebogen kuif met een stenen middenstuk.",
  expectedGenus: 0,
  imageSources: ["https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=2123", "https://www.amsterdamsebinnenstad.nl/binnenstad/216/warmoesstraat18.php", "https://www.flyingpig.nl/travel-blog/30-most-instagrammable-places-in-amsterdam-you-cant-miss/"],
  shell: measuredShell,
  buildFacade({ canal, street, front }) {
    canal(0.12, 5.91, [3.58, 7.34, 10.83, 13.76, 16.22], { crown: "ornate", cellar: "gate", ratio: 0.68 });
    front.gable(3, 5.75, 16.39, 2.23, "arch");
    front.panel(2.56, 3.44, 17.29, 18.84, 0.31);
    for (const x of [0.18, 5.08]) front.panel(x, x + 0.77, 16.05, 17.38, 0.36);
    street([4.9, 29.94], [-0.38, 29.52], 3, [6.07, 9.49, 12.74], 15.85, 2);

  },
});

// Dak- en wandvlakken van 3DBAG LoD2.2, lokaal getrianguleerd en op de kaartbasis gezet.
// © 3DBAG by tudelft3d and 3DGI | https://docs.3dbag.nl/en/copyright/
// https://creativecommons.org/licenses/by/4.0/ | NL.IMBAG.Pand.0363100012165094
function measuredShell() {
  return {
    vertices: [
      [6.0152, -0.0013, -0.5], [-0.0032, -0.0013, -0.5], [-0.3798, 29.5185, -0.5],
      [4.896, 29.9436, -0.5], [-0.2088, 16.1615, -0.5], [5.5371, 12.7975, -0.5],
      [-0.0032, -0.0013, 16.206], [6.0152, -0.0013, 16.181], [5.5371, 12.7975, 15.941],
      [5.5371, 12.7975, 16.365], [1.0952, 10.9323, 17.017], [1.0952, 10.9323, 16.357],
      [4.2927, 10.8205, 16.342], [4.2927, 10.8205, 19.42], [4.896, 29.9436, 15.817],
      [-0.3798, 29.5185, 15.854], [1.9766, 17.017, 15.933], [1.9766, 17.017, 16.44],
      [1.5237, 12.3715, 17.429], [1.5237, 12.3715, 16.376], [-0.2088, 16.1615, 15.954],
      [-0.2088, 16.1615, 16.437], [4.2004, 12.0743, 16.36], [4.2004, 12.0743, 19.429],
    ],
    triangles: [
      [5, 1, 4], [4, 2, 3], [1, 5, 0], [5, 4, 3], [7, 1, 0], [1, 7, 6],
      [8, 9, 7], [0, 5, 8], [8, 7, 0], [10, 11, 12], [12, 13, 10], [3, 14, 5],
      [8, 5, 14], [2, 15, 14], [14, 3, 2], [16, 17, 9], [9, 8, 16], [10, 19, 11],
      [19, 10, 18], [20, 21, 17], [17, 16, 20], [15, 2, 4], [4, 20, 15], [20, 4, 1],
      [20, 6, 21], [6, 20, 1], [22, 23, 13], [13, 12, 22], [19, 18, 22], [23, 22, 18],
      [8, 14, 16], [15, 20, 16], [15, 16, 14], [9, 17, 22], [6, 7, 12], [12, 11, 6],
      [21, 6, 11], [9, 12, 7], [21, 11, 19], [22, 12, 9], [21, 19, 17], [22, 17, 19],
      [10, 13, 18], [23, 18, 13],
    ],
  };
}
