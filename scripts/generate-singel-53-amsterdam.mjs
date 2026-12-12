// Singel 53, Amsterdam. Lokale X-as langs de straatgevel.
import { buildRokin } from "./rokin-b-gevels.mjs";
import { reviseShell } from "./damrak-b-dakvlakken.mjs";
import { box, hull, rect, ring3, union } from "./efteling-kit.mjs";

await buildRokin({
  slug: "singel-53-amsterdam",
  name: "Singel 53",
  label: "kleine klokgevel",
  description: "De lage gevel met brede zolderopening en twee onderramen heeft een klokvormige beëindiging. Een eerdere opname uit maart 2021 toont de nu afgeschermde deur en lage kelderopening. De stoep ligt links. De rechter dakhelft is over de volle lengte aan de gemeten voorste nok en goot gekoppeld om een opstaande strook langs de erfgrens weg te nemen.",
  bag: "0363100012175280",
  origin: [121297.09, 487773.15],
  axis: [-0.532660613, -0.846328938],
  nap: 0.996,
  groundHeight: 43.986,
  samples: [[1.738, -2.4], [0.869, -2.4], [2.606, -2.4], [1.737, -1.35]],
  simplifyM: 0.001,
  reference: "https://t1.data.amsterdam.nl/panorama/2021/03/17/TMX7316010203-002045/pano_0001_001343/equirectangular/panorama_4000.jpg",
}, reviseShell(measuredShell(), correct), ({ window, band, row, seam }) => {
  window(0.93, 0.87, 0.99, 3.79, 0, 0.4);
  window(2.46, 1.32, 1.56, 3.68);
  window(2.47, 1.31, 0.16, 0.95);
  for (let j = 0; j < 3; j++) seam(0.27, -1.17 + j * 0.31, -0.5, 1.49, 0.13, 0.33 * (j + 1));
  band(0.19, 3.36, 3.47, 4.14, 0.33);
  row(0.26, 3.34, 2, 4.51, 6.72, { fill: 0.7, arch: 0.12 });
  window(1.74, 1.79, 7.39, 8.88, 0, 0.4);
  band(1.11, 2.37, 9.34, 10.94, 0.26);
});

function correct(shell) {
  const ring = (r, z) => ring3(rect(1.74 - r, 0.045, 1.74 + r, 0.56), z);
  const shoulders = hull([...ring(1.42, 7.11), ...ring(1.42, 8.98), ...ring(0.87, 9.74)]);
  // De nok loopt mee met de schuine pandas. Houd de lage achterbouw vrij.
  const ridge = (x, y, z) => [x + 0.354 * y, y, z];
  const roof = hull([-0.5, 10.12].flatMap(y => [
    ridge(1.59, y, 10.37), ridge(1.79, y, 10.37),
    ridge(-0.49, y, 7.72), ridge(3.92, y, 7.72),
    ridge(-0.49, y, 7.16), ridge(3.92, y, 7.16),
  ])).intersect(shell.slice(7.5).extrude(15));
  const body = shell.subtract(box(-1, -1, 7.55, 10, 16, 13));
  return union([body, roof, shoulders, hull([...ring(0.9, 9.54), ...ring(0.54, 10.86)])]);
}

// Gevel- en dakvlakken uit 3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0.
// https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175280
// Per vlak getrianguleerd in het eigen vlak en op lokale RD-assen gezet.
// De onderzijde is afgevlakt op 0,50 m onder het plaatselijke straatpeil.
function measuredShell() {
  return {
    vertices: [
      [3.4872,0.0088,-0.5], [0.0122,0.0088,-0.5], [5.7261,15.0805,-0.5],
      [8.6748,14.5389,-0.5], [6.874,9.4945,-0.5], [4.7743,3.6146,-0.5],
      [1.749,0.009,-0.5], [3.8606,10.1596,-0.5], [3.4872,0.0088,7.936],
      [4.7743,3.6146,7.791], [5.0883,9.6716,10.143], [5.0883,9.6716,6.446],
      [3.8606,10.1596,6.367], [3.8606,10.1596,8.308], [0.0122,0.0088,8.11],
      [1.749,0.009,10.378], [5.7261,15.0805,6.216], [6.874,9.4945,6.536],
      [8.6748,14.5389,6.375], [4.7743,3.6146,10.493], [6.874,9.4945,10.638],
      [5.1803,7.1241,8.49], [5.1803,7.1241,8.839], [5.1348,6.7233,8.719],
      [6.1153,9.5641,8.708], [6.1153,9.5641,8.65], [5.9831,9.2186,8.677],
      [6.1153,9.5641,6.498]
    ],
    triangles: [
      [5,0,6], [5,1,7], [4,2,3], [7,4,5], [1,5,6], [2,4,7], [9,0,5],
      [0,9,8], [13,11,12], [11,13,10], [14,1,6], [6,15,14], [8,6,0], [6,8,15],
      [7,12,16], [16,2,7], [1,14,12], [12,7,1], [13,12,14], [18,4,3], [4,18,17],
      [2,16,3], [18,3,16], [17,5,4], [9,20,19], [5,17,9], [20,9,17], [21,22,23],
      [19,23,9], [25,26,24], [22,21,26], [25,24,20], [17,27,25], [25,20,17], [11,10,25],
      [25,27,11], [15,10,13], [13,14,15], [23,19,20], [26,21,23], [20,24,26], [26,23,20],
      [23,10,15], [15,8,9], [10,23,22], [10,26,25], [23,15,9], [10,22,26], [16,12,11],
      [17,18,16], [11,27,16], [17,16,27]
    ],
  };
}
