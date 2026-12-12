// Rederijkantoor West-Friesland · De Ruijterkade 35 · hoogten in m NAP, posities in lokale meters.
// Dakmaten mede uit © 3DBAG by tudelft3d and 3DGI, CC BY 4.0.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { circle, box, hull, ring3 } = await import("./efteling-kit.mjs");
const { stationseiland } = await import("./stationseiland.mjs");

const { basis, massa, gevel, schrijf } = stationseiland(0.81);

// Zuidvleugel en verspringende zijgevel aan de kade.
massa.push(box(-7.87, -1.29, basis, 2.34, 3.19, 3.96));
massa.push(box(-5.11, -3.51, basis, 5.25, 1.67, 3.96));

const kop = [5.66, 0.24];
const r = 2.51;
massa.push(box(1.34, -2.27, basis, 5.53, 2.75, 4.81));
const ronding = circle(kop, 2.53, 48, 0.031);
massa.push(hull([...ring3(ronding, basis), ...ring3(ronding, 4.81)]));
massa.push(hull([
  ...ring3(circle(kop, r - 0.18, 40, 0.018), 4.02),
  ...ring3(circle(kop, r + 0.23, 40, 0.018), 4.57),
  ...ring3(circle(kop, r + 0.23, 40, 0.018), 4.81),
]));

// Halfrond glasfront, zes vakken van elk twee ruiten.
const xy = (a) => [kop[0] + r * Math.cos(a), kop[1] + r * Math.sin(a)];
for (let k = -3; k < 3; k++) {
  const vak = gevel(xy(k * Math.PI / 6), xy((k + 1) * Math.PI / 6));
  vak.venster(vak.breedte / 2, 1.04, 1.65, 4.06, 0.23);
}
gevel([5.66, 2.75], [2.4, 2.75]).rij(2, 1.66, 4.07, 0.74, 0.28);
const loket = gevel([-7.87, 3.19], [-7.87, -1.29]);
loket.venster(1.97, 2.97, 1.68, 3.41, 0.32);
loket.lijst(3.92, 0.39);
const kade = gevel([-5.11, -3.51], [5.25, -3.51]);
kade.venster(0.94, 1.08, 0.92, 3.42);
kade.venster(4.31, 4.11, 1.77, 3.49);
kade.venster(8.42, 2.52, 1.8, 3.49);
kade.lijst(3.94, 0.18);
gevel([2.34, 3.19], [-7.87, 3.19]).rij(4, 1.72, 3.46, 0.72);

await schrijf("rederijkantoor-west-friesland-amsterdam", {
  name: "Rederijkantoor West-Friesland · De Ruijterkade 35",
  origin: [121829.33, 488187.65],
  xAxis: [0.51508397, 0.85713973],
  groundHeight: 43.81,
  groundSamplePoints: [[-9.23, 2.4], [3.39, -4.88], [-3.25, -4.87], [-6.03, 4.56], [-9.22, 0.95]],
  replacesBuildings: ["NL.IMBAG.Pand.0363100012177894"],
  description: "Het kleine rederijkantoor aan de IJboulevard heeft een lage rechthoekige vleugel en een hogere, halfronde glazen kop. De oorsprong ligt bij het zwaartepunt van de BAG-contour. De lokale X-as wijst langs de kade-uitbouw naar de ronde kop aan het IJ.",
  sources: [
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_09-10-34_02680/equirectangular/panorama_2000.jpg",
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/518410",
    "https://amsterdamopdekaart.nl/1850-1940/De_Ruijterkade/35",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012177894",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
  attribution: "Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, CC BY 4.0.",
}, "Rederijkantoor");
