// Singel 67, Amsterdam. Lokale X-as langs de straatgevel.
import { buildRokin } from "./rokin-b-gevels.mjs";
import { reviseShell } from "./damrak-b-dakvlakken.mjs";
import { box, hull, rect, union } from "./efteling-kit.mjs";

await buildRokin({
  slug: "singel-67-amsterdam",
  name: "Singel 67",
  label: "halsgevel met portaal",
  description: "Twee vensterlagen boven drie hoge puivakken met rechts de toegang. Een geprofileerd portaal met eigen lijst en een hoge rechte hals met ronde kuif onderscheiden het huis van de buurpanden. De korte kap boven het voorhuis is op basis van de luchtfoto en het AHN tot circa 5,3 m achter de gevel doorgezet. De achterbouw heeft een plat dak.",
  bag: "0363100012175186",
  origin: [121280.83, 487748.19],
  axis: [-0.596785568, -0.802400764],
  nap: 0.748,
  groundHeight: 43.738,
  samples: [[2.492, -1.35], [3.738, -1.35], [1.246, -1.35], [2.493, -2.4]],
  simplifyM: 0.001,
  reference: "https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track07_Sphere_00009/equirectangular/panorama_4000.jpg",
}, reviseShell(measuredShell(), correct), ({ gable, window, band, row, seam }) => {
  for (const [lo, hi] of [[1.52, 3.77], [4.51, 6.73], [7.28, 8.87]]) {
    row(0.22, 4.77, 3, lo, hi, { fill: 0.66 });
  }
  window(4.01, 1.1, 0.94, 3.04);
  window(1.08, 1.11, 0.21, 1.04);
  seam(3.27, -0.95, -0.5, 4.73, 0.16, 1.04);
  for (let j = 0; j < 3; j++) seam(2.12 + j * 0.39, -0.87, -0.5, 2.55 + j * 0.39, 0.18, 0.28 * (j + 1));
  band(3.22, 4.81, 0.36, 4.03, 0.29);
  band(3.12, 4.88, 3.39, 4.18, 0.43);
  band(0.19, 4.8, 7.31, 9.44, 0.13);
  band(1.48, 3.49, 8.08, 12.13, 0.12);
  for (const x of [0.89, 4.1]) band(x - 0.57, x + 0.57, 8.2, 9.7, 0.23);
  window(2.49, 0.97, 9.86, 11.12);
  band(1.28, 3.69, 11.46, 12.31, 0.32);
  gable(2.49, 1.94, 12.05, 12.78, { round: true, depth: 0.51 });
});

function correct(shell) {
  // AHN en luchtfoto tonen een rechte nok boven het voorhuis en vlak achterdak.
  const body = shell.subtract(box(-1, -1, 8.88, 7, 10, 15));
  const roof = hull([-0.35, 5.34].flatMap(y => {
    const x = 2.46 + 0.096 * y;
    return [
      [x - 2.49, y, 7.62], [x + 2.49, y, 7.62],
      [x - 2.49, y, 8.52], [x + 2.49, y, 8.52],
      [x - 0.14, y, 11.72], [x + 0.14, y, 11.72],
    ];
  })).intersect(shell.slice(0).extrude(14));
  return union([body, roof]);
}

// Gevel- en dakvlakken uit 3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0.
// https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175186
// Per vlak getrianguleerd in het eigen vlak en op lokale RD-assen gezet.
// De onderzijde is afgevlakt op 0,50 m onder het plaatselijke straatpeil.
function measuredShell() {
  return {
    vertices: [
      [4.9959,0.0106,-0.5], [0.0853,-0.0225,-0.5], [0.0108,0.0106,-0.5],
      [0.6421,8.8973,-0.5], [5.8294,8.7561,-0.5], [4.2605,0.0057,-0.5],
      [2.2,-0.0088,-0.5], [0.2766,3.7501,-0.5], [2.886,2.8256,11.359],
      [2.886,2.8256,11.813], [2.6295,1.7663,11.587], [2.2,-0.0088,11.209],
      [2.2,-0.0088,11.969], [4.2605,0.0057,8.838], [0.0853,-0.0225,8.142],
      [4.9959,0.0106,8.835], [5.8294,8.7561,8.839], [0.6421,8.8973,8.858],
      [0.2766,3.7501,7.895], [0.0108,0.0106,8.029], [0.2766,3.7501,8.855],
      [3.572,5.3735,10.706], [3.572,5.3735,8.844], [2.2221,4.7085,8.849],
      [2.2221,4.7085,10.587], [2.2221,4.7085,12.657], [4.6826,4.2154,8.84],
      [2.7671,3.1647,11.592], [0.9686,4.0915,8.853]
    ],
    triangles: [
      [7,6,1], [1,2,7], [7,3,4], [7,0,5], [6,7,5], [0,7,4], [8,9,10],
      [12,10,11], [13,6,5], [11,13,12], [6,13,11], [14,1,6], [6,11,14], [15,0,4],
      [4,16,15], [3,17,16], [16,4,3], [2,19,18], [18,7,2], [18,20,17], [3,7,18],
      [18,17,3], [24,25,21], [22,23,24], [24,21,22], [22,21,26], [24,27,25], [9,8,27],
      [1,14,19], [19,2,1], [20,18,28], [23,28,24], [15,5,0], [5,15,13], [10,9,27],
      [14,11,10], [18,19,28], [27,24,14], [10,27,14], [14,28,19], [28,14,24], [28,23,17],
      [17,20,28], [13,15,26], [22,17,23], [16,26,15], [17,22,16], [26,16,22], [8,26,21],
      [21,25,27], [13,10,12], [10,13,26], [21,27,8], [26,8,10]
    ],
  };
}
