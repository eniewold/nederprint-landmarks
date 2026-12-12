// Ibis Amsterdam Centre · Stationsplein 49 · hoogten in m NAP, posities in lokale meters.
// Dakmaten mede uit © 3DBAG by tudelft3d and 3DGI, CC BY 4.0.
import { prism, box, hull } from "./efteling-kit.mjs";
import { stationseiland } from "./stationseiland.mjs";

const { basis, massa, gevel, schrijf } = stationseiland(1.21);

// Oud hotel, glazen plint en smalle zijdelen. De voorste kamers
// wisselen per travee van richting in het vlak van de glasgevel.
massa.push(box(-29.39, -19.61, basis, 28.68, -9.43, 25.33));
massa.push(box(-29.39, -12.56, basis, 28.68, -5.68, 9.48));
massa.push(box(-29.39, -10.82, basis, -22.74, -5.68, 25.33));
massa.push(box(16.99, -10.82, basis, 28.68, -5.68, 25.33));
massa.push(box(12.21, -20.34, basis, 15.33, -18.56, 25.33));
const glas = gevel([-29.39, -19.61], [28.68, -19.61]);
glas.rij(16, 1.63, 5.03, 0.84, 0.47);
glas.lijst(5.58, 0.79, 0.27, 0.012, 58.065);
const golf = [[-29.39, -19.54]];
for (let i = 0; i < 15; i++) {
  const x = -29.39 + 3.87 * i;
  const start = [x, i % 2 ? -20.17 : -19.41];
  const eind = [x + 3.87, i % 2 ? -19.41 : -20.17];
  golf.push(eind);
  const glasbouwstenen = gevel(start, eind);
  for (let j = 0; j < 7; j++) {
    const z = 6.54 + 2.67 * j;
    glasbouwstenen.venster(1.94, 1.74, z, z + 1.54, 0.56);
  }
}
golf.push([28.66, -18.69], [-29.39, -18.69]);
massa.push(prism(golf, 5.36, 25.33));
for (const x of [-28.33, 17.12]) massa.push(box(x, -14.18, 24.36, x + 5.51, -8.13, 29.62));
massa.push(box(-22.78, -18.44, 24.68, 22.39, -11.1, 28.13));
massa.push(box(-28, -18.03, 24.81, -24.24, -14.12, 27.94));

// De twee smalle dwarsverbindingen laten het midden vrij.
massa.push(box(-24.57, -6.27, basis, -22.37, 6.02, 16.52));
massa.push(box(23.37, -6.29, basis, 25.39, 6.02, 19.31));
for (let j = 0; j < 7; j++) {
  const z = 6.64 + 2.67 * j;
  gevel([28.68, -19.32], [28.68, -5.68]).rij(4, z, z + 1.68);
  gevel([-29.39, -5.68], [-29.39, -19.34]).rij(4, z, z + 1.68);
  if (j < 5) gevel([16.89, -9.43], [-22.69, -9.43]).rij(12, z + 4.42, z + 6.03);
}

// Nieuwbouw boven het spoor. De spooropening loopt parallel aan X.
const kop = [[28.42, 5.69], [29.04, 6.19], [29.65, 12.67],
  [28.99, 19.21], [28.47, 19.76]];
const contour = [...kop, ...kop.map(([x, y]) => [-x, 25.45 - y])];
const brug = prism(contour, basis, 30.78);
const tunnel = hull([-32, 32].flatMap(x => [
  [x, 7.24, basis - 1], [x, 18.21, basis - 1],
  [x, 7.24, 7.62], [x, 18.21, 7.62], [x, 12.73, 13.87],
]));
massa.push(brug.subtract(tunnel));
massa.push(box(18.99, 5.86, 29.28, 23.31, 12.48, 32.33));
for (let j = 0; j < 6; j++) {
  const z = 14.51 + 2.62 * j;
  gevel([28.42, 19.76], [-28.42, 19.76]).rij(17, z, z + 1.74, 0.58);
  gevel([-28.42, 5.69], [28.42, 5.69]).rij(17, z, z + 1.74, 0.58);
  for (const kant of [-1, 1]) {
    const x = kant * 29.59;
    gevel([x, 12.72 - kant * 5.61], [x, 12.72 + kant * 5.61]).rij(3, z, z + 1.61, 0.64, 0.75);
  }
}

await schrijf("ibis-stationsplein-amsterdam", {
  name: "Ibis Amsterdam Centre · Stationsplein 49",
  origin: [121632.01, 488094.42],
  xAxis: [0.8559893, -0.51699354],
  groundHeight: 44.21,
  groundSamplePoints: [[-21.69, -21.13], [-8.48, -21.13], [12.74, -22.31], [13.76, -22.31]],
  replacesBuildings: ["NL.IMBAG.Pand.0363100012178504"],
  description: "Twee hotelvleugels naast de Wagons-Litstoren. De gevel aan het plein golft boven de glazen plint. Twee verbindingen steken de open tussenruimte over naar de vleugel boven het spoor. De oorsprong ligt bij het zwaartepunt van de BAG-contour. De lokale X-as wijst langs het spoor naar de stationsentree.",
  sources: [
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02295/equirectangular/panorama_2000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02305/equirectangular/panorama_2000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02289/equirectangular/panorama_2000.jpg",
    "https://www.architectuur.org/bouwwerk/663/Ibis_hotel_en_Wagon_Lits_kantoor.html",
    "https://www.breeam.nl/projecten/ibis-amsterdam-centre-10848",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012178504",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
  attribution: "Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, CC BY 4.0.",
}, "Hotelvleugels");
