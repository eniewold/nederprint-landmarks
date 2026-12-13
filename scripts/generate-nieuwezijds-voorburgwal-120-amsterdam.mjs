// Candida, Amsterdam. Maten in meters, voorgevel langs de lokale X-as.
// node scripts/generate-nieuwezijds-voorburgwal-120-amsterdam.mjs
import { writeLandmark } from "./efteling-kit.mjs";
import { building } from "./amsterdam-gevels.mjs";

const footprint = [
  [9.6469, -10.0897],
  [8.473, 10.1731],
  [-9.877, 9.8401],
  [-8.3377, -10.1042],
];
const { body, wing, block, wall, finish } = building(footprint, 52);

// Verschillende dakhoogten aan de Nieuwezijds Voorburgwal en de Spuistraat.
body(24.68);
wing(-10, -11, 10, 7.19, 28.42);
wing(-10, -10.51, 10, 2.38, 32.96);
wing(-9.8, -10.65, -4.41, 7.13, 35.63);
wing(-8.04, -4.81, -4.57, 3.83, 38.38);
block(-5.96, -0.38, 2.13, 3.41, 37.93, 40.31);
block(-5.88, -0.28, 1.34, 1.71, 39.58, 41.28);
block(1.45, -1.37, 7.76, 3.14, 32.51, 34.41);
for (let k = 0; k < 4; k++) block(-1.54 + k * 2.08, -1.34, 1.08, 2.74, 34.05, 35.12);

const front = wall(-8.34, -10.1, 9.65, -10.09);
const back = wall(8.47, 10.17, -9.88, 9.84);
// Acht verdiepingen met doorlopende borstweringen en smalle stijlen.
// De bovenste verdiepingen aan de achterkant springen terug.
function ribbon(f, n, left, right, start, end) {
  for (let k = start; k < end; k++) {
    const z = 3.62 + 3.45 * k;
    f.row(n, [[z, z + 2.35]], { l: left, r: right, pier: 0.96 });
    f.course(z, 0.38, left + 0.12, right - 0.12);
  }
}
front.row(5, [[0.46, 2.87]], { door: 2 });
front.course(3.43, 0.67);
ribbon(front, 6, 3.92, front.w, 0, 6);
ribbon(wall(-4.4, -10.1, 9.51, -10.09), 6, 0, 13.89, 6, 7);
ribbon(wall(-4.4, -10.1, 9.45, -10.09), 6, 0, 13.85, 7, 8);
front.course(32.8, 0.47, 3.87, 17.82);
front.band(0.23, 3.91, 1.61, 35.77, 0.57);
for (let k = 0; k < 10; k++) {
  front.bay(1.94, 2.09, 3.48 + 3.16 * k, 5.67 + 3.16 * k, 0, 0.37);
  front.course(3.48 + 3.16 * k, 0.77, 0.24, 3.64);
}
front.course(35.93, 0.77, 0.18, 3.87);
back.row(5, [[0.49, 2.85]], { door: 1 });
ribbon(back, 6, 0, 14.31, 0, 6);
ribbon(wall(8.61, 7.19, -4.37, 7.19), 5, 0, 12.85, 6, 7);
ribbon(wall(8.83, 2.38, -4.42, 2.38), 5, 0, 13.11, 7, 8);
back.course(3.38, 0.69);
back.course(24.36, 0.51);
const stair = wall(-4.41, 7.13, -9.33, 7.13);
for (let k = 0; k < 3; k++) stair.bay(2.42, 2.42, 25.14 + k * 3.23, 27.28 + k * 3.23, 0.57);
for (let k = 0; k < 6; k++) {
  const z = 3.58 + 3.45 * k;
  back.bay(16.37, 2.45, z, z + 2.31, 0.41);
  back.course(z, 0.76, 14.59, 18.05);
}
const flank = wall(9.65, -10.09, 8.47, 10.17);
flank.row(4, [[25.49, 27.67]], { l: 1.02, r: 16.51 });
flank.row(3, [[29.71, 31.83]], { l: 1.42, r: 12.03 });

const solid = finish(0);
await writeLandmark({
  slug: "nieuwezijds-voorburgwal-120-amsterdam",
  title: "Candida",
  base: -0.55,
  nodes: [["building:Candida", solid]],
  catalog: {
    name: "Candida (Amsterdam)",
    origin: [121257.68, 487605.98],
    xAxis: [1, 0],
    groundHeight: 43.467,
    groundSamplePoints: [
      [-9.396, 6.419],
      [-12.155, 2.753],
      [-6.637, 10.086],
      [-10.235, 7.051],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0363100012168537"],
    description:
      "De twee straatgevels hebben verschillende hoogtes. De hoek met het trappenhuis loopt langs de glasstroken omhoog tot boven de terugliggende dakvolumes. Lokale oorsprong op maaiveld met RD-assen.",
    realWorld: { groundNapM: 0.477, highestPointM: Number(solid.boundingBox().max[2].toFixed(2)) },
    sources: [
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00645/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00264/equirectangular/panorama_4000.jpg",
      "https://docs.3dbag.nl/en/copyright/",
      "https://creativecommons.org/licenses/by/4.0/",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012168537",
      "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6863",
    ],
    attribution:
      "Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI (CC BY 4.0). Eigen reconstructie met BAG, PDOK, AHN en panoramafoto’s van de gemeente Amsterdam.",
  },
});
