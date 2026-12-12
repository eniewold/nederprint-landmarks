// Prins Hendrikkade 89, Amsterdam. Lokale X-as langs de straatgevel.
import { buildRokin } from "./rokin-b-gevels.mjs";

await buildRokin({
  slug: "prins-hendrikkade-89-amsterdam",
  name: "Prins Hendrikkade 89",
  label: "koffiezaak",
  description: "Smalle gevel met twee assen, drie verdiepingen en een lage zolderverdieping. De uitstekende kap van de winkelpui loopt bijna over de gehele breedte.",
  bag: "0363100012170909",
  origin: [121959.699, 487760.759],
  axis: [-0.534683143, 0.845052623],
  nap: 2.72,
  groundHeight: 45.644,
  samples: [[0.7, -1.35], [1.93, -1.35], [3.17, -1.35]],
  simplifyM: 0.001,
  reference: "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03748/equirectangular/panorama_2000.jpg",
}, measuredShell(), ({ facade, band }) => {
  facade(0, 3.87, 14.48, 3.75, [[4.3, 7.25], [7.93, 10.25], [10.89, 12.34], [12.81, 13.87]], 2, { shop: 2 });
  band(0.09, 3.76, 2.19, 3.64, 0.91);
});

// Gevel- en dakvlakken uit 3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0.
// https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012170909
// Per vlak getrianguleerd in het eigen vlak en op lokale RD-assen gezet.
// De onderzijde is afgevlakt op 0,50 m onder het plaatselijke straatpeil.
function measuredShell() {
  return {
    vertices: [
      [0.0018,-0.0014,-2.72], [3.8722,-0.0019,-2.72], [3.6968,5.7786,-2.72],
      [3.6365,9.6259,-2.72], [-0.1674,9.6081,-2.72], [3.6365,9.6259,-0.5],
      [3.6968,5.7786,-0.5], [3.8722,-0.0019,-0.5], [0.0018,-0.0014,-0.5],
      [-0.1674,9.6081,-0.5], [3.6968,5.7786,14.586], [3.6365,9.6259,14.586],
      [-0.1674,9.6081,14.586], [3.8722,-0.0019,14.586], [0.0018,-0.0014,14.586],
      [-0.1308,7.4833,-0.5], [2.0684,9.6182,-0.5], [3.6785,6.9262,-0.5],
      [3.6365,9.6259,12.825], [2.0684,9.6182,12.665], [3.6785,6.9262,12.53],
      [3.8722,-0.0019,14.618], [3.6968,5.7786,14.56], [0.0018,-0.0014,14.626],
      [-0.1308,7.4833,14.551], [-0.1308,7.4833,13.047], [-0.1674,9.6081,13.284],
      [3.6785,6.9262,14.548], [1.4288,7.255,14.55], [1.4288,7.255,13.046],
      [1.4288,7.255,12.338], [2.0684,9.6182,13.321]
    ],
    triangles: [
      [6,7,8], [16,15,9], [16,5,17], [15,6,8], [17,15,16], [15,17,6], [19,5,16],
      [5,19,18], [20,5,18], [5,20,17], [7,6,22], [22,21,7], [8,7,21], [21,23,8],
      [25,15,8], [25,23,24], [23,25,8], [25,9,15], [9,25,26], [22,20,27], [20,6,17],
      [6,20,22], [28,29,25], [25,24,28], [29,19,31], [19,29,30], [29,20,30], [29,28,27],
      [20,29,27], [19,16,9], [19,26,31], [26,19,9], [20,18,19], [19,30,20], [22,23,21],
      [23,28,24], [28,22,27], [22,28,23], [26,25,29], [29,31,26]
    ],
  };
}
