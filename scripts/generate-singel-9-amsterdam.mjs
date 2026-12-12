// Singel 9, Amsterdam. Lokale X-as langs de straatgevel.
import { buildRokin } from "./rokin-b-gevels.mjs";

await buildRokin({
  slug: "singel-9-amsterdam",
  name: "Singel 9",
  label: "pakhuis met laadpoort",
  description: "Vier geledingen met gekoppelde vensters. De hogere reeks laaddeuren staat rechts van het midden en is verbreed met smalle zijlichten. Ook de bakstenen gevel aan de Jeroenensteeg heeft een eigen poort en verticale raamstroken.",
  bag: "0363100012179411",
  origin: [121405.298, 487932.782],
  axis: [-0.556063302, -0.831139943],
  nap: 0.825,
  groundHeight: 43.815,
  samples: [[5.753, -1.35], [2.877, -1.35], [8.629, -1.349], [5.753, -2.4]],
  simplifyM: 0.001,
  reference: "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01175/equirectangular/panorama_4000.jpg",
}, measuredShell(), ({ window, band }) => {
  const tiers = [[0.92, 2.44], [3.42, 5.79], [6.53, 8.74], [9.16, 11.48], [12.22, 14.21]];
  for (const x of [1.54, 4.01, 9.89]) {
    for (const [lo, hi] of tiers) {
      for (const dx of [-0.44, 0.44]) window(x + dx, 0.63, lo, hi);
      band(x - 0.91, x + 0.91, hi - 0.31, hi + 0.19, 0.19);
    }
  }
  window(6.91, 2.39, 0.14, 3.02, 0, 0.75);
  for (const [lo, hi] of tiers.slice(1)) {
    window(6.91, 1.13, lo, hi + 0.12);
    for (const dx of [-0.94, 0.94]) window(6.91 + dx, 0.49, lo + 0.14, hi);
    band(5.55, 8.26, lo - 0.47, lo, 0.37);
  }
  band(0.15, 11.33, 14.21, 14.88, 0.37);
  const back = (s, z, d) => [14.26 - 0.808 * s - 0.59 * d, 3.99 + 0.59 * s - 0.808 * d, z];
  window(4.04, 1.82, 0.17, 3.1, 0, 0.59, back);
  for (const [lo, hi] of tiers.slice(1)) {
    for (const s of [4.04, 7.64, 8.64]) window(s, s === 4.04 ? 1.18 : 0.72, lo, hi, 0.12, 0.48, back);
  }
});

// Gevel- en dakvlakken uit 3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0.
// https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012179411
// Per vlak getrianguleerd in het eigen vlak en op lokale RD-assen gezet.
// De onderzijde is afgevlakt op 0,50 m onder het plaatselijke straatpeil.
function measuredShell() {
  return {
    vertices: [
      [14.2673,3.9903,-0.5], [11.5103,0.0042,-0.5], [0.0029,-0.0799,-0.5],
      [0.0044,0.0042,-0.5], [6.3747,9.7538,-0.5], [11.5103,0.0042,14.708],
      [14.2673,3.9903,14.708], [6.3747,9.7538,14.858], [0.0029,-0.0799,14.852],
      [0.0044,0.0042,14.853]
    ],
    triangles: [
      [3,1,2], [1,3,4], [1,4,0], [5,1,0], [0,6,5], [6,0,4], [4,7,6],
      [5,2,1], [2,5,8], [2,8,3], [9,3,8], [3,9,4], [7,4,9], [5,6,7],
      [9,8,5], [5,7,9]
    ],
  };
}
