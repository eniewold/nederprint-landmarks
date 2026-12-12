// Damrak 34, Amsterdam. De X-as volgt het Damrak richting het Centraal Station.
import { buildRokin } from "./rokin-b-gevels.mjs";

await buildRokin({
  slug: "damrak-34-amsterdam",
  name: "Damrak 34",
  label: "Den Gulden Salm",
  description: "Hotel met brede erker, doorlopende balkonrand en dakkapel in het korte voordak boven de lijstgevel. De X-as volgt het Damrak richting het Centraal Station. De oorsprong ligt bij de zuidhoek op straatpeil.",
  bag: "0363100012178309",
  origin: [121583.739, 487678.469],
  axis: [0.636007882, 0.771682561],
  nap: 1.29,
  groundHeight: 44.281,
  samples: [[1.03, -1.35], [2.86, -1.35], [4.68, -1.35]],
  simplifyM: 0.001,
  reference: "https://mforamsterdam.com/nl/damrak/",
}, measuredShell(), ({ facade, gable, band }) => {
  facade(0, 5.71, 14.49, 4.99, [[5.43, 8.01], [8.74, 11.09], [11.77, 13.89]], 3, { shop: 3 });
  band(0.43, 5.28, 4.24, 8.27, 0.74);
  band(0.29, 5.43, 7.62, 8.69, 0.92);
  gable(2.87, 1.97, 14.58, 16.98, { flat: 0.74, panes: 1 });
  band(2.00, 3.75, 16.27, 17.12, 0.22);
});

// Gevel- en dakvlakken uit 3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0.
// https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012178309
// Per vlak getrianguleerd in het eigen vlak en op lokale RD-assen gezet.
// De onderzijde is afgevlakt op 0,50 m onder het plaatselijke straatpeil.
function measuredShell() {
  return {
    vertices: [
      [3.3873,23.3261,-1.29], [-2.9409,22.5736,-1.29], [-0.0112,-0.0092,-1.29],
      [5.701,-0.0092,-1.29], [5.701,-0.0092,-0.5], [-0.0112,-0.0092,-0.5],
      [-2.9409,22.5736,-0.5], [3.3873,23.3261,-0.5], [-0.0112,-0.0092,16.403],
      [5.701,-0.0092,16.403], [3.3873,23.3261,16.403], [-2.9409,22.5736,16.403],
      [-0.0112,-0.0092,16.35], [5.701,-0.0092,16.378], [3.3873,23.3261,16.41],
      [-2.9409,22.5736,16.378]
    ],
    triangles: [
      [7,5,6], [5,7,4], [12,4,13], [4,12,5], [13,7,14], [7,13,4], [12,6,5],
      [6,12,15], [15,7,6], [7,15,14], [14,12,13], [12,14,15]
    ],
  };
}
