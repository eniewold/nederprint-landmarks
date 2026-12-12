// Singel 33, Amsterdam. Lokale X-as langs de straatgevel.
import { buildRokin } from "./rokin-b-gevels.mjs";

await buildRokin({
  slug: "singel-33-amsterdam",
  name: "Singel 33",
  label: "smal huis met boogvenster",
  description: "Hoge vlak beëindigde gevel met doorgetrokken zijpenanten, een glasstrook boven de pui, een licht gebogen balkon en een groot rondboogvenster bovenin.",
  bag: "0363100012175243",
  origin: [121333.243, 487825.715],
  axis: [-0.586910347, -0.809651928],
  nap: 0.899,
  groundHeight: 43.889,
  samples: [[2.005, -1.35], [1.002, -1.35], [3.007, -1.35], [2.004, -2.401]],
  simplifyM: 0.001,
  reference: "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01137/equirectangular/panorama_4000.jpg",
}, measuredShell(), ({ window, band, row }) => {
  row(0.48, 3.72, 3, 0.28, 3.88, { fill: 0.75, depth: 0.42 });
  band(0.37, 3.78, 2.28, 2.78, 0.26);
  band(0.35, 3.73, 3.97, 4.61, 0.31);
  window(2.08, 2.77, 4.86, 7.04, 0.12, 0.36);
  window(2.08, 2.41, 7.71, 9.81, 0.33, 0.36);
  window(2.08, 2.51, 10.55, 12.89, 0.98, 0.38);
  band(0.47, 3.71, 6.83, 7.53, 0.47);
  for (const x of [0.48, 3.7]) band(x - 0.22, x + 0.22, 2.97, 13.75, 0.24);
  band(0.43, 3.82, 12.77, 13.34, 0.18);
});

// Gevel- en dakvlakken uit 3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0.
// https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175243
// Per vlak getrianguleerd in het eigen vlak en op lokale RD-assen gezet.
// De onderzijde is afgevlakt op 0,50 m onder het plaatselijke straatpeil.
function measuredShell() {
  return {
    vertices: [
      [4.0207,0.0096,-0.5], [0.0116,0.0096,-0.5], [8.0513,12.5799,-0.5],
      [10.8291,10.6561,-0.5], [9.5038,8.5826,-0.5], [6.6416,10.3774,-0.5],
      [4.0207,0.0096,13.163], [9.5038,8.5826,8.202], [9.5038,8.5826,13.025],
      [6.6416,10.3774,8.209], [6.6416,10.3774,13.097], [10.8291,10.6561,7.909],
      [0.0116,0.0096,13.264], [8.0513,12.5799,7.899]
    ],
    triangles: [
      [5,0,1], [3,5,2], [5,3,4], [0,5,4], [7,0,4], [7,8,6], [0,7,6],
      [8,7,9], [9,10,8], [11,4,3], [4,11,7], [6,1,0], [1,6,12], [13,3,2],
      [3,13,11], [5,9,13], [13,2,5], [1,12,9], [9,5,1], [10,9,12], [7,11,9],
      [13,9,11], [6,8,10], [10,12,6]
    ],
  };
}
