// Rokin 106, Amsterdam. De lokale X-as volgt het Rokin naar het noorden.
import { buildRokin } from "./rokin-b-gevels.mjs";

await buildRokin({
  slug: "rokin-106-amsterdam",
  name: "Rokin 106",
  label: "Hoekhuis Taksteeg",
  description: "Smalle lijstgevel met twee vensterassen, schilddak en dakkapel aan het Rokin.",
  bag: "0363100012175266",
  origin: [121261.76, 486924.48],
  axis: [0.127388271, 0.991852927],
  nap: 0.88,
  groundHeight: 43.82,
  samples: [[0.87, -1.35], [2.42, -1.35], [3.97, -1.35]],
  reference: "https://mforamsterdam.com/nl/de-westkant-van-het-rokin-deel-1/",
}, measuredShell(), ({ facade, gable, side }) => {
  facade(0, 4.84, 9.94, 3.52, [[3.95, 6.48], [7.03, 9.34]], 2, { shop: 2 });
  gable(2.37, 1.86, 9.84, 12.11, { flat: 0.69, panes: 1, setback: 0.58 });
  side([4.84, 0], [4.13, 8.94], 3, [[4.09, 6.35], [7.19, 9.19]]);
});

// Gevel- en dakvlakken uit 3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0.
// https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175266
// Per vlak getrianguleerd in het eigen vlak en op lokale RD-assen gezet.
// De onderzijde is afgevlakt op 0,50 m onder het plaatselijke straatpeil.
function measuredShell() {
  return {
    vertices: [
      [4.122,8.8807,-0.88], [-1.282,7.735,-0.88], [-0.0105,0.0009,-0.88],
      [4.8329,0.0019,-0.88], [4.8329,0.0019,-0.5], [-0.0105,0.0009,-0.5],
      [-1.282,7.735,-0.5], [4.122,8.8807,-0.5], [-1.282,7.735,11.962],
      [-0.0105,0.0009,11.962], [4.122,8.8807,11.962], [4.8329,0.0019,11.962],
      [3.5092,0.0013,-0.5], [1.5472,0.0014,-0.5], [1.8558,8.4001,-0.5],
      [-1.282,7.735,9.559], [-0.0105,0.0009,10.022], [4.8329,0.0019,10.494],
      [4.122,8.8807,10.438], [2.8658,1.7607,12.391], [2.8658,1.7607,11.789],
      [3.5092,0.0013,11.571], [3.5092,0.0013,11.877], [1.8558,8.4001,12.85],
      [2.5144,1.5371,11.772], [2.5144,1.5371,12.779], [1.5525,0.9256,11.726],
      [1.5472,0.0014,11.62]
    ],
    triangles: [
      [13,5,6], [12,7,4], [14,12,13], [13,6,14], [7,12,14], [15,6,5], [5,16,15],
      [4,7,18], [18,17,4], [22,20,21], [20,22,19], [12,4,17], [17,21,12], [17,22,21],
      [15,14,6], [14,15,23], [18,7,14], [14,23,18], [24,25,26], [16,13,27], [13,16,5],
      [24,20,19], [19,25,24], [13,12,21], [21,27,13], [25,23,15], [26,16,27], [26,25,15],
      [16,26,15], [27,24,26], [24,21,20], [21,24,27], [19,17,18], [17,19,22], [19,23,25],
      [18,23,19]
    ],
  };
}
