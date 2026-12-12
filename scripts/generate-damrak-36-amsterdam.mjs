// Damrak 36, Amsterdam. De X-as volgt het Damrak richting het Centraal Station.
import { buildRokin } from "./rokin-b-gevels.mjs";

await buildRokin({
  slug: "damrak-36-amsterdam",
  name: "Damrak 36",
  label: "Koopmanshuis met halsgevel",
  description: "Smalle, hoge drieassige gevel met een middenbalkon, doorlopende schouders en een afgeronde top boven de hals. De X-as volgt het Damrak richting het Centraal Station. De oorsprong ligt bij de zuidhoek op straatpeil.",
  bag: "0363100012178318",
  origin: [121576.6, 487670.769],
  axis: [0.676967037, 0.736013336],
  nap: 1.41,
  groundHeight: 44.318,
  samples: [[0.74, -1.35], [2.06, -1.35], [3.37, -1.35]],
  simplifyM: 0.001,
  reference: "https://mforamsterdam.com/nl/damrak/",
}, measuredShell(), ({ facade, gable, window, band }) => {
  facade(0, 4.12, 13.31, 4.02, [[4.63, 7.26], [7.97, 10.24], [10.99, 12.93]], 3, { shop: 2 });
  band(1.14, 2.99, 3.69, 4.71, 0.64);
  gable(2.06, 3.87, 13.26, 15.36, { flat: 0.42 });
  band(1.01, 3.11, 13.91, 16.16, 0.22);
  window(2.06, 1.12, 13.68, 15.80);
  gable(2.06, 2.01, 16.01, 17.13, { round: true, depth: 0.46 });
});

// Gevel- en dakvlakken uit 3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0.
// https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012178318
// Per vlak getrianguleerd in het eigen vlak en op lokale RD-assen gezet.
// De onderzijde is afgevlakt op 0,50 m onder het plaatselijke straatpeil.
function measuredShell() {
  return {
    vertices: [
      [-1.902,15.1594,-1.41], [-0.0107,-0.0098,-1.41], [4.1046,-0.0112,-1.41],
      [2.1573,15.5941,-1.41], [-0.0107,-0.0098,-0.5], [-1.902,15.1594,-0.5],
      [2.1573,15.5941,-0.5], [4.1046,-0.0112,-0.5], [-0.0107,-0.0098,16.185],
      [4.1046,-0.0112,16.185], [2.1573,15.5941,16.185], [-1.902,15.1594,16.185],
      [0.454,15.4119,-0.5], [2.145,-0.0107,-0.5], [2.1573,15.5941,14.148],
      [0.454,15.4119,17.084], [-1.902,15.1594,12.833], [-0.0107,-0.0098,13.256],
      [4.1046,-0.0112,13.764], [2.145,-0.0107,17.1]
    ],
    triangles: [
      [4,5,12], [13,6,7], [12,13,4], [6,13,12], [14,6,12], [12,15,14], [16,5,4],
      [4,17,16], [16,12,5], [12,16,15], [18,6,14], [6,18,7], [17,13,19], [13,17,4],
      [13,7,18], [18,19,13], [16,19,15], [19,16,17], [18,14,15], [15,19,18]
    ],
  };
}
