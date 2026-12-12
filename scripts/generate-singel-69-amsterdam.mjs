// Singel 69, Amsterdam. Lokale X-as langs de straatgevel.
import { buildRokin } from "./rokin-b-gevels.mjs";

await buildRokin({
  slug: "singel-69-amsterdam",
  name: "Singel 69",
  label: "lijstgevel met dakkapel",
  description: "Dubbele deur rechts en een gedeeld venster links in de onderpui. Twee brede assen onder een uitkragende kroonlijst. De dakkapel heeft een eigen fronton en is iets teruggelegd op het dak.",
  bag: "0363100012175236",
  origin: [121277.855, 487744.19],
  axis: [-0.577627738, -0.81630031],
  nap: 0.741,
  groundHeight: 43.731,
  samples: [[2.493, -1.35], [3.74, -1.35], [1.247, -1.35], [2.493, -2.4]],
  simplifyM: 0.001,
  reference: "https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track07_Sphere_00008/equirectangular/panorama_4000.jpg",
}, measuredShell(), ({ gable, band, row }) => {
  row(0.34, 4.75, 4, 0.27, 2.93, { fill: 0.74 });
  for (const [lo, hi] of [[3.91, 6.71], [7.73, 10.42]]) {
    row(0.29, 4.76, 2, lo, hi, { fill: 0.63, arch: 0.14 });
  }
  band(0.13, 4.81, 2.85, 3.49, 0.27);
  band(0.09, 4.87, 10.83, 11.93, 0.38);
  band(0.07, 4.92, 11.38, 12.28, 0.52);
  gable(2.5, 1.66, 12.16, 13.91, { flat: 0.76, panes: 1, setback: 0.26, depth: 0.76 });
  gable(2.5, 1.19, 13.87, 14.39, { flat: 0.06, depth: 0.61, setback: 0.26 });
});

// Gevel- en dakvlakken uit 3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0.
// https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175236
// Per vlak getrianguleerd in het eigen vlak en op lokale RD-assen gezet.
// De onderzijde is afgevlakt op 0,50 m onder het plaatselijke straatpeil.
function measuredShell() {
  return {
    vertices: [
      [4.9976,0.0095,-0.5], [4.921,-0.0018,-0.5], [0.0111,0.0103,-0.5],
      [1.9611,16.3724,-0.5], [6.7377,15.9792,-0.5], [6.3184,12.1312,-0.5],
      [1.5237,12.7075,-0.5], [3.2157,0.0018,-0.5], [4.5432,16.1598,-0.5],
      [6.3184,12.1312,12.348], [6.3184,12.1312,4.322], [4.5172,12.2789,4.183],
      [4.5172,12.2789,13.034], [4.9976,0.0095,12.217], [1.5237,12.7075,12.75],
      [1.5237,12.7075,3.05], [0.0111,0.0103,12.583], [1.9611,16.3724,3.168],
      [4.921,-0.0018,12.245], [3.2157,0.0018,12.888], [4.5432,16.1598,2.909],
      [6.7377,15.9792,4.327], [4.5432,16.1598,4.158], [4.0658,12.316,4.148],
      [4.0658,12.316,12.991], [3.9725,13.0989,4.135], [3.9725,13.0989,2.83],
      [4.0144,12.7488,2.81], [4.0144,12.7488,4.141], [4.0144,12.7488,12.987]
    ],
    triangles: [
      [7,5,0], [0,1,7], [7,2,6], [6,3,8], [5,8,4], [5,7,6], [5,6,8],
      [11,12,9], [9,10,11], [10,0,5], [10,9,13], [0,10,13], [2,16,15], [15,6,2],
      [14,15,16], [6,15,3], [17,3,15], [13,1,0], [1,13,18], [16,2,7], [7,19,16],
      [3,17,20], [20,8,3], [20,22,21], [4,8,20], [20,21,4], [18,7,1], [7,18,19],
      [10,5,4], [4,21,10], [23,24,11], [12,11,24], [27,28,26], [25,26,28], [15,14,28],
      [28,27,15], [29,28,14], [29,23,28], [23,29,24], [26,25,20], [22,20,25], [9,12,13],
      [18,13,19], [12,19,13], [15,27,26], [20,17,26], [15,26,17], [19,12,24], [14,16,19],
      [24,29,14], [14,19,24], [11,10,25], [23,11,28], [22,25,21], [21,25,10], [28,11,25]
    ],
  };
}
