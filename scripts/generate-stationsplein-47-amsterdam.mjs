// Stationsplein 47 · Westvleugel · hoogten in m NAP, posities in lokale meters.
// Dakmaten mede uit © 3DBAG by tudelft3d and 3DGI, CC BY 4.0.
import { prism, circle, box } from "./efteling-kit.mjs";
import { stationseiland } from "./stationseiland.mjs";

const { basis, massa, gevel, schrijf } = stationseiland(1.9);

massa.push(box(-26.58, -4.21, basis, 25.87, 4.21, 8.53));
massa.push(box(25.77, -1.75, basis, 26.71, 3.67, 8.46));
const plein = gevel([-26.58, -4.21], [25.87, -4.21]);
plein.lijst(8.51, 0.2);
for (let i = 0; i < 17; i++) {
  const x = (i + 0.5) * plein.breedte / 17;
  const stap = Math.max(0, i - 12);
  plein.venster(x, 2.56, 2.19, 4.81 - stap * 0.53, 0.36);
  if (i >= 7) plein.venster(x, 2.72, 4.96 - stap * 0.55, 5.97, 0.24);
  if (i >= 7 && i < 12) plein.venster(x, 2.72, 7.03, 8.11, 0.29);
}
gevel([25.87, 4.21], [-26.58, 4.21]).rij(16, 6.11, 7.94, 0.62);
gevel([26.71, -1.75], [26.71, 3.67]).rij(3, 3.07, 6.28);
massa.push(box(-4.33, -2.86, 8.32, 5.28, 0.12, 8.97));
massa.push(box(8.16, -2.08, 8.22, 10.9, -0.36, 9.02));
for (const x of [-18.13, -13.49]) massa.push(prism(circle([x, -1.48], 0.51, 12), 8.25, 9.25));

await schrijf("stationsplein-47-amsterdam", {
  name: "Stationsplein 47 · Westvleugel",
  origin: [121670.99, 488051.37],
  xAxis: [0.8559893, -0.51699354],
  groundHeight: 44.9,
  groundSamplePoints: [[-17.18, -5.56], [-27.98, -4.03], [-27.98, -3.72], [26.2, 5.03]],
  replacesBuildings: ["NL.IMBAG.Pand.0363100012170977"],
  description: "De lage, langgerekte stationsvleugel tussen het hotel en het hoofdgebouw. De vensterband boven de plint loopt in treden af naar het oosten. De oorsprong ligt bij het zwaartepunt van de BAG-contour. De lokale X-as wijst langs het Stationsplein naar de stationsentree.",
  sources: [
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02305/equirectangular/panorama_2000.jpg",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012170977",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
  attribution: "Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, CC BY 4.0.",
}, "Westvleugel");
