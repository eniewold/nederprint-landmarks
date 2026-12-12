// Prins Hendrikkade 37 · Rondvaartsteiger · hoogten in m NAP, posities in lokale meters.
// Dakmaten mede uit © 3DBAG by tudelft3d and 3DGI, CC BY 4.0.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { rect, hull, ring3 } = await import("./efteling-kit.mjs");
const { stationseiland } = await import("./stationseiland.mjs");

const { basis, massa, gevel, schrijf } = stationseiland(-0.06);

// De nok ligt iets ten zuiden van de hartlijn.

massa.push(hull([
  ...ring3(rect(-11.715, -2.94, 11.715, 2.94), basis),
  ...ring3(rect(-11.715, -2.94, 11.715, 2.94), 3.22),
  [-11.715, -0.10, 4.28], [11.715, -0.10, 4.28],
]));
const kade = gevel([-11.715, -2.94], [11.715, -2.94]);
for (const x of [1.32, 3.69, 6.05, 8.44, 10.83, 13.2]) {
  kade.venster(x, 1.19, 1.96, 2.61, 0.19);
}
kade.venster(15.78, 1.16, 0.66, 2.71, 0.24);
kade.venster(18.64, 3.26, 1.36, 2.7, 0.29);
kade.lijst(3.24, 0.27);
const water = gevel([11.715, 2.94], [-11.715, 2.94]);
water.rij(9, 1.34, 2.74, 0.75, 0.29);
water.lijst(3.24, 0.27);
for (const kant of [-1, 1]) {
  const kop = gevel([kant * 11.715, -kant * 2.94], [kant * 11.715, kant * 2.94]);
  kop.venster(2.06, 2.48, 1.34, 2.75, 0.24);
  kop.venster(4.54, 1.13, 0.58, 2.74, 0.28);
}

await schrijf("prins-hendrikkade-37-amsterdam", {
  name: "Prins Hendrikkade 37 · Rondvaartsteiger",
  origin: [121815.74, 487788.14],
  xAxis: [0.99014853, 0.140021],
  groundHeight: 42.94,
  groundSamplePoints: [[13.08, 1.87], [-10.27, 4.29], [9.91, 4.29], [7.1, -4.3]],
  replacesBuildings: ["NL.IMBAG.Pand.0363100012252703"],
  description: "Laag steigerhuis van de rondvaart bij het Stationsplein met een flauw zadeldak, een reeks kleine vensters en brede loketten aan de waterkant. De oorsprong ligt bij het zwaartepunt van de BAG-contour. De lokale X-as wijst langs de nok naar het oosten.",
  sources: [
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02757/equirectangular/panorama_2000.jpg",
    "https://www.stromma.com/en-nl/amsterdam/customer-service/ticket-shops-departure-points/central-station/",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012252703",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
  attribution: "Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, CC BY 4.0.",
}, "Steigerhuis");
