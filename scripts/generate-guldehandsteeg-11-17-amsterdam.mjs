// Guldehandsteeg 11–17, Amsterdam. Maten in meters, lokale +Y wijst het pand in.
import { makeDamrak } from "./damrak-c-waterfront.mjs";

await makeDamrak({
  slug: "guldehandsteeg-11-17-amsterdam",
  name: "Guldehandsteeg 11–17",
  bag: "0363100012178889",
  origin: [121716.12, 487679.949],
  axis: [-0.6788905, -0.73423953],
  streetSamples: [[3.79, -1.35, 42.943], [2.31, -1.35, 42.944], [0.83, -1.35, 42.944]],
  groundNap: -0.032,
  description: "Het smalle eindvlak aan het Damrak heeft één verticale reeks grote ramen en een kleine tweede reeks langs de steeg. Het schilddak wordt aan de waterzijde onderbroken door een dakkapel.",
  expectedGenus: 0,
  imageSources: ["https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=11405", "https://www.flyingpig.nl/travel-blog/30-most-instagrammable-places-in-amsterdam-you-cant-miss/"],
  shell: measuredShell,
  buildFacade({ canal, street, wall, dormer }) {
    canal(0.12, 4.52, [2.82, 5.76, 8.41, 10.77, 13.09], { bays: 2, ratio: [0.41, 0.66], cellar: "gate" });
    dormer(2.58, 0.58, 1.95, 13.19, 15.12, 1.71);
    wall([-1.86, 13.34], [0, 0]).windows(5, [[1.92, 4.14], [5.08, 7.13], [7.91, 9.63], [10.44, 12.48]], 0.41);
    street([2.33, 14.03], [-1.86, 13.34], 2, [5.44, 8.16, 10.57], 13.02, 1);
  },
});

// Dak- en wandvlakken van 3DBAG LoD2.2, lokaal getrianguleerd en op de kaartbasis gezet.
// © 3DBAG by tudelft3d and 3DGI | https://docs.3dbag.nl/en/copyright/
// https://creativecommons.org/licenses/by/4.0/ | NL.IMBAG.Pand.0363100012178889
function measuredShell() {
  return {
    vertices: [
      [2.3288, 14.0256, -0.5], [4.6227, -0.0021, -0.5], [0.2884, -0.0014, -0.5],
      [0.4402, 0.1908, -0.5], [-0.0284, 0.1851, -0.5], [-1.8633, 13.3392, -0.5],
      [3.0242, 9.7737, -0.5], [4.4389, 1.1246, -0.5], [3.4516, -0.0008, -0.5],
      [0.1487, 13.6687, -0.5], [0.1487, 13.6687, 15.622], [-1.8633, 13.3392, 12.985],
      [2.3288, 14.0256, 12.922], [-0.0284, 0.1851, 12.752], [0.4402, 0.1908, 13.162],
      [0.4402, 0.1908, 13.351], [0.8052, 0.6563, 13.909], [3.4516, -0.0008, 13.074],
      [3.4516, -0.0008, 14.225], [3.3412, 0.7402, 14.218], [3.0242, 9.7737, 14.31],
      [3.0242, 9.7737, 12.888], [2.0739, 9.2356, 14.138], [2.0739, 9.2356, 14.323],
      [2.808, 4.3099, 14.184], [0.2884, -0.0014, 12.853], [4.6227, -0.0021, 12.81],
      [4.4389, 1.1246, 12.819], [4.4389, 1.1246, 14.063], [3.355, 1.2909, 14.096],
      [2.0025, 1.7211, 15.648],
    ],
    triangles: [
      [8, 7, 1], [8, 2, 3], [6, 4, 5], [6, 9, 0], [3, 7, 8], [7, 3, 6],
      [6, 5, 9], [4, 6, 3], [5, 11, 9], [10, 9, 11], [9, 10, 12], [12, 0, 9],
      [13, 4, 3], [14, 15, 13], [13, 3, 14], [14, 16, 15], [17, 18, 19], [13, 5, 4],
      [5, 13, 11], [22, 23, 20], [20, 21, 22], [23, 22, 24], [25, 3, 2], [3, 25, 14],
      [0, 12, 21], [21, 6, 0], [25, 2, 8], [8, 17, 25], [26, 8, 1], [17, 26, 18],
      [8, 26, 17], [7, 27, 26], [26, 1, 7], [21, 20, 28], [7, 6, 27], [21, 28, 27],
      [21, 27, 6], [27, 28, 29], [11, 30, 10], [16, 11, 13], [13, 15, 16], [30, 11, 16],
      [17, 16, 14], [14, 25, 17], [16, 19, 30], [19, 16, 17], [18, 26, 19], [10, 30, 22],
      [21, 12, 10], [27, 19, 26], [22, 21, 10], [29, 19, 27], [22, 30, 24], [19, 29, 30],
      [24, 30, 29], [23, 24, 20], [28, 20, 24], [29, 28, 24],
    ],
  };
}
