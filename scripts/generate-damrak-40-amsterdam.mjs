// Damrak 40, Amsterdam. De X-as volgt het Damrak richting het Centraal Station.
import { buildRokin } from "./rokin-b-gevels.mjs";

await buildRokin({
  slug: "damrak-40-amsterdam",
  name: "Damrak 40",
  label: "Hotel Continental, hoek Oudebrugsteeg",
  description: "Drie vensterassen en vier verdiepingen onder de kroonlijst, een brede boogpui en een lange zijgevel aan de steeg. De X-as volgt het Damrak richting het Centraal Station. De oorsprong ligt bij de zuidhoek op straatpeil.",
  bag: "0363100012178316",
  origin: [121564.699, 487656.9],
  axis: [0.616494281, 0.787359385],
  nap: 1.35,
  groundHeight: 44.319,
  samples: [[0.89, -1.35], [2.46, -1.35], [4.04, -1.35]],
  simplifyM: 0.001,
  reference: "https://mforamsterdam.com/nl/damrak/",
}, measuredShell(), ({ facade, band, side }) => {
  facade(0, 4.93, 14.14, 3.87, [[4.26, 6.52], [6.96, 9.04], [9.55, 11.38], [11.91, 13.62]], 3, { shop: 1, shopArch: 0.67 });
  band(3.78, 4.82, 2.71, 4.22, 0.26);
  side([4.93, 0], [4.54, 10.14], 3, [[0.51, 3.39], [4.37, 6.48], [7.06, 8.92], [9.53, 11.31]]);
});

// Gevel- en dakvlakken uit 3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0.
// https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012178316
// Per vlak getrianguleerd in het eigen vlak en op lokale RD-assen gezet.
// De onderzijde is afgevlakt op 0,50 m onder het plaatselijke straatpeil.
function measuredShell() {
  return {
    vertices: [
      [4.5324,10.1329,-1.35], [-1.5766,8.5692,-1.35], [-0.0115,-0.0089,-1.35],
      [4.917,-0.0097,-1.35], [-1.5766,8.5692,-0.5], [4.5324,10.1329,-0.5],
      [4.917,-0.0097,-0.5], [-0.0115,-0.0089,-0.5], [4.5324,10.1329,15.378],
      [-1.5766,8.5692,15.378], [4.917,-0.0097,15.378], [-0.0115,-0.0089,15.378],
      [1.983,-0.0094,-0.5], [0.4893,-0.0093,-0.5], [-0.2496,8.9085,-0.5],
      [1.5811,9.3766,-0.5], [0.4893,-0.0093,14.209], [1.983,-0.0094,16.157],
      [-0.0115,-0.0089,14.583], [4.917,-0.0097,12.921], [4.5324,10.1329,13.348],
      [-1.5766,8.5692,15.184], [1.5811,9.3766,16.604], [-0.2496,8.9085,14.168]
    ],
    triangles: [
      [7,14,13], [14,7,4], [15,5,6], [13,14,12], [12,15,6], [15,12,14], [16,12,17],
      [12,16,13], [7,13,16], [16,18,7], [19,5,20], [5,19,6], [18,4,7], [4,18,21],
      [20,5,15], [15,22,20], [23,15,14], [15,23,22], [23,14,4], [4,21,23], [12,6,19],
      [19,17,12], [17,23,16], [23,17,22], [23,18,16], [18,23,21], [19,20,22], [22,17,19]
    ],
  };
}
