// Singel 45, Amsterdam. Lokale X-as langs de straatgevel.
import { buildRokin } from "./rokin-b-gevels.mjs";

await buildRokin({
  slug: "singel-45-amsterdam",
  name: "Singel 45",
  label: "hoekhuis met kuif",
  description: "Hoekgevel met middeningang en witte onderpui, vier verdiepingen met drie vensterassen en een hoge, gebogen kuif met twee zijstukken. Het panorama van maart 2023 geeft een helder beeld van het silhouet. Klein beeldhouwwerk is in reliëf samengevat.",
  bag: "0363100012175249",
  origin: [121307.809, 487788.759],
  axis: [-0.553780466, -0.832662714],
  nap: 1.329,
  groundHeight: 44.319,
  samples: [[2.51, -1.35], [1.255, -1.35], [3.765, -1.35], [2.51, -2.4]],
  simplifyM: 0.001,
  reference: "https://t1.data.amsterdam.nl/panorama/2023/03/06/TMX7316010203-002988/pano_0022_000419/equirectangular/panorama_4000.jpg",
}, measuredShell(), ({ facade, gable, window, band, side }) => {
  facade(0, 5.02, 14.61, 3.94, [[4.39, 6.23], [6.94, 8.8], [9.57, 11.51], [12.49, 13.92]], 3,
    { arch: 0.09, cornice: 0.41 });
  band(0.13, 4.92, 13.66, 15.09, 0.27);
  gable(2.47, 3.79, 14.97, 16.39, { round: true, depth: 0.5 });
  gable(2.47, 1.71, 16.03, 17.27, { round: true, depth: 0.49 });
  for (const x of [0.46, 4.51]) band(x - 0.29, x + 0.29, 13.64, 15.46, 0.38);
  window(2.47, 0.73, 14.94, 15.92, 0.23, 0.32);
  side([-1.85, 6.48], [-0.19, 0.68], 3, [[0.59, 3.46], [4.47, 6.17], [7, 8.74], [9.61, 11.49], [12.55, 13.78]]);
});

// Gevel- en dakvlakken uit 3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0.
// https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175249
// Per vlak getrianguleerd in het eigen vlak en op lokale RD-assen gezet.
// De onderzijde is afgevlakt op 0,50 m onder het plaatselijke straatpeil.
function measuredShell() {
  return {
    vertices: [
      [0.0458,0.0088,-0.5], [0.0075,0.0266,-0.5], [-1.9931,6.9984,-0.5],
      [-1.9991,7.0868,-0.5], [6.4229,7.8097,-0.5], [5.032,0.0091,-0.5],
      [0.2915,7.2832,-0.5], [4.7218,7.6643,-0.5], [3.5881,0.0096,-0.5],
      [2.1326,0.0096,-0.5], [0.0165,0.1287,-0.5], [-1.9991,7.0868,13.181],
      [-1.9931,6.9984,13.154], [0.2915,7.2832,16.916], [2.1326,0.0096,16.988],
      [3.5881,0.0096,14.764], [5.032,0.0091,14.839], [6.4229,7.8097,14.601],
      [0.0458,0.0088,13.658], [4.7218,7.6643,14.519], [4.7218,7.6643,9.994],
      [2.5098,4.7821,14.519], [0.0075,0.0266,13.601], [0.0165,0.1287,13.656]
    ],
    triangles: [
      [2,3,6], [5,7,4], [7,5,8], [10,0,1], [10,2,6], [9,7,8], [0,10,9],
      [7,9,6], [6,9,10], [2,12,3], [11,3,12], [3,11,6], [13,6,11], [15,9,8],
      [9,15,14], [17,5,4], [5,17,16], [18,0,9], [9,14,18], [15,8,5], [5,16,15],
      [20,21,19], [20,19,17], [4,7,20], [20,17,4], [6,13,20], [20,7,6], [0,18,22],
      [22,1,0], [10,23,12], [12,2,10], [1,22,10], [23,10,22], [15,16,21], [19,21,17],
      [16,17,21], [21,14,15], [21,20,13], [14,21,13], [22,18,23], [11,12,13], [14,13,23],
      [14,23,18], [12,23,13]
    ],
  };
}
