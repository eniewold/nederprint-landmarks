// Stationsplein 1 · Spoorgebouw oost · hoogten in m NAP, posities in lokale meters.
// Dakmaten mede uit © 3DBAG by tudelft3d and 3DGI, CC BY 4.0.
import { rect, hull, ring3 } from "./efteling-kit.mjs";
import { stationseiland } from "./stationseiland.mjs";

const { basis, massa, gevel, schrijf } = stationseiland(0.96);

// De IJ-zijde van de westelijke kop sluit aan op het busplatform.
const omtrek = [[-30.17, -5.39], [30.18, -5.39], [30.18, 5.39],
  [-24.78, 5.39], [-30.17, 4.79]];
const plint = rect(-29.56, -4.72, 29.56, 4.68);
const casco = hull([...ring3(plint, basis), ...ring3(plint, 6.32),
  ...ring3(omtrek, 7.62), ...ring3(omtrek, 11.30)]);
for (const kant of [-1, 1]) {
  // Twee tegengestelde hellingen met de hoogste rand bij de buitenmuur.
  const a = kant * 0.197;
  const n = Math.hypot(a, 1);
  massa.push(casco.trimByPlane([0, a / n, -1 / n], -10.03 / n));
}
for (const kant of [-1, 1]) {
  const gevelwand = gevel([-kant * 30.18, -kant * 5.39], [kant * 30.18, -kant * 5.39]);
  for (const x of [7.4, 11.7, 16, 20.3, 24.6, 32.2, 36.5, 40.8, 45.1, 49.4, 53.7]) {
    gevelwand.venster(x, 1.47, 8.13, 10.37, 0.28);
  }
  const kop = gevel([kant * 29.56, -kant * 4.68], [kant * 29.56, kant * 4.68]);
  kop.venster(3.1, 2.41, 3.86, 6.16, 0.28);
}

await schrijf("stationsplein-1-amsterdam", {
  name: "Stationsplein 1 · Spoorgebouw oost",
  origin: [122059.77, 487940.27],
  xAxis: [0.79225198, -0.61019407],
  groundHeight: 43.96,
  groundSamplePoints: [[0.02, 6.77], [-31.54, 4.41], [19.34, 6.77], [-31.55, 3.75]],
  replacesBuildings: ["NL.IMBAG.Pand.0363100012249652"],
  description: "Spoorgebouw bij de oostelijke bushelling. De bovenverdieping steekt buiten de terugliggende voet en de twee dakvlakken lopen af naar een middengoot. De oorsprong ligt bij het zwaartepunt van de BAG-contour. De lokale X-as wijst langs de goot naar de Oostertoegang.",
  sources: [
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01499/equirectangular/panorama_2000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_00170/equirectangular/panorama_2000.jpg",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012249652",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
  attribution: "Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, CC BY 4.0.",
}, "Spoorgebouw");
