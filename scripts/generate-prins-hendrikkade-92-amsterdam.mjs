// Prins Hendrikkade 92, Amsterdam. Lokale X-as langs de straatgevel.
import { buildRokin } from "./rokin-b-gevels.mjs";

await buildRokin({
  slug: "prins-hendrikkade-92-amsterdam",
  name: "Prins Hendrikkade 92",
  label: "drieassige lijstgevel",
  description: "Vier opeenvolgende raamlagen in drie assen. De bovenste reeks ligt dicht onder de uitstekende kroonlijst, met een smalle cordonlijst tussen de lagere verdiepingen.",
  bag: "0363100012170906",
  origin: [121966.269, 487750.67],
  axis: [-0.535123601, 0.844773775],
  nap: 2.75,
  groundHeight: 45.723,
  samples: [[0.72, -1.35], [2.0, -1.35], [3.27, -1.35]],
  simplifyM: 0.001,
  reference: "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03746/equirectangular/panorama_2000.jpg",
}, measuredShell(), ({ facade, band }) => {
  facade(0, 3.99, 13.67, 3.92, [[4.45, 7.08], [7.76, 9.86], [10.46, 11.74], [12.17, 13.09]], 3, { shop: 2 });
  band(0.12, 3.86, 7.11, 7.53, 0.25);
  band(0.22, 3.75, 3.12, 3.94, 0.62);
});

// Gevel- en dakvlakken uit 3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0.
// https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012170906
// Per vlak getrianguleerd in het eigen vlak en op lokale RD-assen gezet.
// De onderzijde is afgevlakt op 0,50 m onder het plaatselijke straatpeil.
function measuredShell() {
  return {
    vertices: [
      [0.0023,-0.0005,-2.75], [3.9942,-0.0019,-2.75], [3.8069,9.73,-2.75],
      [-0.1851,9.7125,-2.75], [-0.1851,9.7125,-0.5], [3.8069,9.73,-0.5],
      [3.9942,-0.0019,-0.5], [0.0023,-0.0005,-0.5], [3.8069,9.73,13.905],
      [-0.1851,9.7125,13.905], [0.0023,-0.0005,13.905], [3.9942,-0.0019,13.905],
      [-0.093,4.9618,-0.5], [0.8515,9.7176,-0.5], [-0.0099,0.6323,-0.5],
      [0.0023,-0.0005,14.211], [3.9942,-0.0019,13.546], [3.8069,9.73,13.532],
      [-0.1851,9.7125,10.111], [-0.093,4.9618,10.691], [0.8515,9.7176,11.771],
      [1.5171,4.4071,13.938], [1.5171,4.4071,13.32], [1.4364,1.3047,13.474],
      [1.4364,1.3047,13.966], [-0.093,4.9618,13.86], [-0.0099,0.6323,14.21],
      [-0.0099,0.6323,14.006], [0.8515,9.7176,14.023], [1.5895,4.5849,13.42],
      [1.5895,4.5849,13.925], [1.5198,4.5048,13.316], [1.5198,4.5048,13.937]
    ],
    triangles: [
      [12,4,13], [12,6,14], [6,7,14], [5,12,13], [6,12,5], [7,6,16], [16,15,7],
      [6,5,17], [17,16,6], [18,4,12], [12,19,18], [18,13,4], [13,18,20], [21,22,23],
      [23,24,21], [19,25,22], [27,14,7], [27,15,26], [15,27,7], [19,12,14], [19,27,25],
      [27,19,14], [24,23,27], [27,26,24], [28,20,29], [29,30,28], [32,29,31], [29,32,30],
      [32,31,22], [22,21,32], [20,5,13], [20,28,17], [5,20,17], [23,22,25], [25,27,23],
      [19,29,20], [20,18,19], [19,22,31], [29,19,31], [24,26,15], [30,32,21], [30,17,28],
      [15,16,24], [16,30,21], [30,16,17], [21,24,16]
    ],
  };
}
