// Singel 51, Amsterdam. Lokale X-as langs de straatgevel.
import { buildRokin } from "./rokin-b-gevels.mjs";
import { reviseShell } from "./damrak-b-dakvlakken.mjs";
import { box, rect } from "./efteling-kit.mjs";

await buildRokin({
  slug: "singel-51-amsterdam",
  name: "Singel 51",
  label: "tweeassige donkere gevel",
  description: "Vier raamlagen met een afnemende hoogte en twee gelijkwaardige assen. Een lage souterrainpui met zijdeur en een sterk uitstekende klassieke kroonlijst. De zoldergevel is aangevuld naar de opname van maart 2023. De lage achterbouw is volgens het AHN op circa 4,4 m gehouden. Het hoge smalle dakfragment van het buurhuis aan de achtergrens is weggelaten.",
  bag: "0363100012175281",
  origin: [121299.429, 487776.699],
  axis: [-0.550294723, -0.834970489],
  nap: 1.032,
  groundHeight: 44.022,
  samples: [[2.125, -2.4], [3.188, -2.4], [1.062, -2.401], [2.126, -1.35]],
  simplifyM: 0.001,
  reference: "https://t1.data.amsterdam.nl/panorama/2023/03/06/TMX7316010203-002988/pano_0022_000390/equirectangular/panorama_4000.jpg",
}, reviseShell(measuredShell(), correct), ({ window, band, row }) => {
  window(1.16, 1.16, 0.14, 1.74, 0.12);
  window(3.01, 1.09, 0.51, 1.66, 0.09);
  for (const [lo, hi] of [[2.44, 4.91], [5.76, 8.18], [8.91, 11.06], [11.92, 13.66]]) {
    row(0.24, 4.08, 2, lo, hi, { fill: 0.69, arch: 0.1 });
  }
  band(0.24, 4.08, 1.53, 2.21, 0.22);
  band(0.21, 4.09, 11.62, 14.59, 0.05);
  band(0.25, 4.05, 13.56, 14.72, 0.39);
  band(0.25, 4.06, 14.05, 15.12, 0.61);
});

function correct(shell) {
  return shell.subtract(box(3.55, 11.82, 4.42, 9.56, 14.46, 13));
}

// Gevel- en dakvlakken uit 3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0.
// https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175281
// Per vlak getrianguleerd in het eigen vlak en op lokale RD-assen gezet.
// De onderzijde is afgevlakt op 0,50 m onder het plaatselijke straatpeil.
function measuredShell() {
  return {
    vertices: [
      [4.2624,0.0091,-0.5], [0.0114,0.0099,-0.5], [4.5038,13.7244,-0.5],
      [8.9622,13.2326,-0.5], [6.2903,13.5269,-0.5], [8.812,13.2498,-0.5],
      [7.1831,8.2288,-0.5], [3.151,9.5967,-0.5], [2.0946,0.0092,-0.5],
      [7.1831,8.2288,4.427], [8.9622,13.2326,4.254], [4.2624,0.0091,13.086],
      [7.1831,8.2288,12.924], [0.0114,0.0099,13.122], [2.0946,0.0092,16.266],
      [3.151,9.5967,13.19], [3.151,9.5967,2.226], [6.7317,8.6176,4.422],
      [6.7317,8.6176,13.782], [5.0463,8.8925,4.435], [5.0463,8.8925,16.392],
      [6.041,12.7949,10.999], [6.041,12.7949,4.305], [7.295,12.8584,4.287],
      [7.295,12.8584,9.134], [6.2903,13.5269,1.349], [4.5038,13.7244,1.175],
      [8.812,13.2498,4.256], [4.1473,9.039,14.965], [4.1473,9.039,2.615],
      [7.282,12.9145,4.285], [7.282,12.9145,9.135], [6.2903,13.5269,10.367],
      [6.041,12.7949,2.075], [8.812,13.2498,6.771], [4.7212,8.9441,2.778],
      [4.7212,8.9441,4.437], [4.7212,8.9441,15.878]
    ],
    triangles: [
      [8,1,7], [7,2,4], [6,5,3], [7,0,8], [6,7,4], [5,6,4], [0,7,6],
      [10,6,3], [6,10,9], [9,0,6], [9,12,11], [0,9,11], [13,1,8], [8,14,13],
      [1,13,16], [16,7,1], [15,16,13], [11,8,0], [8,11,14], [12,9,17], [17,18,12],
      [19,20,18], [18,17,19], [24,22,23], [22,24,21], [2,26,4], [25,4,26], [7,16,26],
      [26,2,7], [5,27,10], [10,3,5], [15,29,16], [29,15,28], [31,23,30], [23,31,24],
      [22,21,32], [25,33,22], [22,32,25], [25,32,34], [5,4,25], [25,34,27], [27,5,25],
      [34,30,27], [30,34,31], [35,36,22], [22,33,35], [36,37,19], [20,19,37], [29,28,36],
      [36,35,29], [37,36,28], [23,22,17], [27,30,23], [9,10,17], [36,19,22], [27,23,10],
      [19,17,22], [23,17,10], [31,34,32], [31,21,24], [21,31,32], [26,16,33], [33,25,26],
      [29,35,33], [29,33,16], [20,14,11], [11,12,18], [18,20,11], [15,13,14], [14,20,37],
      [28,15,14], [14,37,28]
    ],
  };
}
