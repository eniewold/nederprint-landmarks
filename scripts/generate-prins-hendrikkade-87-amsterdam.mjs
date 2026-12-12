// Prins Hendrikkade 87, Amsterdam. Lokale X-as langs de straatgevel.
import { buildRokin } from "./rokin-b-gevels.mjs";

await buildRokin({
  slug: "prins-hendrikkade-87-amsterdam",
  name: "Prins Hendrikkade 87",
  label: "kleine halsgevel",
  description: "Twee smalle vensterassen boven een hoge winkelpui. De korte ingezwenkte hals heeft een centraal zoldervenster.",
  bag: "0363100012170903",
  origin: [121949.11, 487766.239],
  axis: [-0.967872138, -0.251442883],
  nap: 2.5,
  groundHeight: 45.559,
  samples: [[0.41, -1.35], [1.15, -1.36], [1.9, -1.37]],
  simplifyM: 0.001,
  reference: "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03753/equirectangular/panorama_2000.jpg",
}, measuredShell(), ({ facade, gable, window, band }) => {
  facade(0, 3.83, 9.74, 4.35, [[4.92, 7.12], [7.74, 9.36]], 2, { cornice: 0.16 });
  gable(1.9, 3.64, 9.62, 11.4, { flat: 0.45 });
  band(1.08, 2.74, 9.42, 12.18, 0.11);
  window(1.91, 1.09, 10.01, 11.32);
  band(0.97, 2.88, 11.56, 12.29, 0.22);
});

// Gevel- en dakvlakken uit 3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0.
// https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012170903
// Per vlak getrianguleerd in het eigen vlak en op lokale RD-assen gezet.
// De onderzijde is afgevlakt op 0,50 m onder het plaatselijke straatpeil.
function measuredShell() {
  return {
    vertices: [
      [0.0002,-0.0024,-2.5], [3.7518,-0.0378,-2.5], [3.8259,-0.0033,-2.5],
      [1.4055,7.4393,-2.5], [-2.0681,6.2661,-2.5], [3.7518,-0.0378,-0.5],
      [0.0002,-0.0024,-0.5], [-2.0681,6.2661,-0.5], [1.4055,7.4393,-0.5],
      [3.8259,-0.0033,-0.5], [0.0002,-0.0024,11.971], [3.7518,-0.0378,11.971],
      [3.8259,-0.0033,11.971], [1.4055,7.4393,11.971], [-2.0681,6.2661,11.971],
      [1.6442,6.7037,-0.5], [1.7224,-0.0189,-0.5], [-1.3802,4.1811,-0.5],
      [1.7224,-0.0189,12.636], [3.7518,-0.0378,9.486], [0.0002,-0.0024,10.298],
      [3.8259,-0.0033,9.357], [1.6442,6.7037,9.688], [0.0562,5.3794,12.269],
      [0.0562,5.3794,12.763], [0.262,5.5512,12.365], [1.6442,6.7037,13.006],
      [-1.3802,4.1811,11.603], [-1.3802,4.1811,10.275], [-0.3329,5.0549,12.089],
      [1.4055,7.4393,13.047], [-2.0681,6.2661,11.717]
    ],
    triangles: [
      [16,9,5], [17,16,6], [15,17,7], [7,8,15], [9,16,15], [16,17,15], [16,5,19],
      [19,18,16], [20,16,18], [16,20,6], [21,15,22], [15,21,9], [23,24,25], [22,26,25],
      [27,28,29], [24,23,29], [5,9,21], [21,19,5], [31,8,7], [8,31,30], [22,8,30],
      [8,22,15], [30,26,22], [28,17,6], [6,20,28], [28,7,17], [28,27,31], [7,28,31],
      [25,24,18], [21,22,25], [25,19,21], [18,19,25], [28,20,18], [18,24,29], [29,28,18],
      [25,26,30], [31,29,23], [29,31,27], [30,31,25], [23,25,31]
    ],
  };
}
