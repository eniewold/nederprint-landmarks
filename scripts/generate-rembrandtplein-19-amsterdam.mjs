// Rembrandtplein 19, Amsterdam. Maten in meters, voorgevel langs de lokale X-as.
// node scripts/generate-rembrandtplein-19-amsterdam.mjs
import { writeLandmark } from "./efteling-kit.mjs";
import { building } from "./amsterdam-gevels.mjs";

const footprint = [
  [-10.3777, 11.5442],
  [-9.0159, -5.252],
  [-9.274, -14.6606],
  [-10.1256, -15.5772],
  [-5.7886, -15.314],
  [-5.7772, -14.056],
  [-2.6295, -14.4966],
  [-2.7315, -15.2024],
  [-2.9918, -15.1971],
  [-3.0346, -19.629],
  [5.1939, -19.8499],
  [10.838, 17.6565],
  [7.3631, 18.0457],
  [1.9709, 18.0851],
  [1.7716, 17.016],
  [-0.9064, 17.4364],
  [-1.5823, 12.9183],
  [-7.6169, 12.9894],
  [-7.4987, 11.7969],
];
const { body, wing, block, wall, finish } = building(footprint, 3.8);

// De lage pleinpui, de werkverdiepingen en de hoekopbouw hebben
// verschillende rooilijnen. De smalle westelijke strook blijft laag.
body(4.72);
wing(-9.57, -15.08, 11, 18.3, 16.58);
wing(-9.42, -14.87, 10.36, 13.07, 19.71);
wing(-8.04, -11.8, 10.36, 13.02, 22.53);
wing(1.05, -15.24, 6.52, -10.65, 22.7);
wing(-6.77, -6.58, 4.2, 12.05, 25.32);
block(2.04, 4.52, 2.1, 2.41, 24.38, 26.86);
for (let k = 0; k < 4; k++) block(-4.38, -3.22 + 3.48 * k, 3.54, 1.21, 25.2, 25.84);
const baseFront = wall(-3.03, -19.63, 5.19, -19.85);
baseFront.row(3, [[0.13, 3.42]], { door: 1, pier: 0.99 });
baseFront.course(4.5, 0.9);
const left = wall(-10.13, -15.58, -5.79, -15.31);
left.bay(2.29, 2.8, 0.12, 3.26);
left.course(4.29, 0.81);
wall(-5.78, -14.06, -2.63, -14.5).bay(1.59, 2.01, 0.31, 3.34);
const front = wall(-9.19, -14.87, 5.82, -14.87);
front.row(
  3,
  [
    [5.32, 7.23],
    [8.49, 10.54],
    [11.68, 13.75],
    [14.93, 16.93],
  ],
  { pier: 1.04 },
);
for (const h of [5.28, 8.35, 11.56, 14.78, 18.16]) front.course(h, 0.52, 0.56, 14.61);
const corner = wall(1.08, -15.24, 5.81, -15.24);
corner.bay(2.34, 3.42, 19.28, 21.68, 0, 0.61);
corner.course(22.58, 0.44);
const flank = wall(5.19, -19.85, 10.84, 17.66);
flank.row(9, [[0.58, 3.27]], { door: 3, r: flank.w - 1.36 });
flank.row(
  7,
  [
    [5.37, 7.29],
    [8.44, 10.64],
    [11.84, 13.75],
    [14.83, 16.28],
  ],
  { l: 5.52, r: 32.7, pier: 1.18 },
);
for (const h of [4.57, 8.24, 11.47, 14.71]) flank.course(h, 0.42, 5.58, 32.57);
flank.row(
  6,
  [
    [17.66, 19.47],
    [20.41, 21.91],
  ],
  { l: 8.25, r: 32.46 },
);
const rear = wall(9.92, 17.76, 2.02, 18.09);
rear.row(
  3,
  [
    [0.94, 3.64],
    [5.49, 7.69],
    [9.16, 11.38],
    [12.52, 14.94],
  ],
  { sill: 0.27 },
);
wall(-1.6, 12.92, -7.62, 12.99).row(2, [
  [1.25, 4.2],
  [5.35, 8.46],
  [9.82, 12.63],
  [13.93, 16.38],
  [17.71, 19.47],
]);
wall(4.2, 12.05, -6.77, 12.05).row(3, [[23.22, 24.81]]);
wall(-8.03, -11.8, 1.01, -11.8).row(3, [[20.14, 21.88]]);

const solid = finish(0);
await writeLandmark({
  slug: "rembrandtplein-19-amsterdam",
  title: "Rembrandtplein 19",
  base: -0.55,
  nodes: [["building:Rembrandtplein 19", solid]],
  catalog: {
    name: "Rembrandtplein 19 (Amsterdam)",
    origin: [121613.44, 486632.14],
    xAxis: [1, 0],
    groundHeight: 44.022,
    groundSamplePoints: [
      [9.416, -0.675],
      [10.203, 8.774],
      [8.63, -10.125],
      [10.463, -0.762],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0363100012171126"],
    description:
      "De voorbouw krijgt een lage luifel met daarachter drie brede venstervakken en een extra verdieping op de hoek. Langs de zijstraat lopen de ramen door tot aan de versmalling. Lokale oorsprong op maaiveld met RD-assen.",
    realWorld: { groundNapM: 1.032, highestPointM: Number(solid.boundingBox().max[2].toFixed(2)) },
    sources: [
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01644/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2018/05/14/TMX7316010203-000716/pano_0001_000251/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2016/08/15/TMX7316060226-000019/pano_0000_005257/equirectangular/panorama_4000.jpg",
      "https://docs.3dbag.nl/en/copyright/",
      "https://creativecommons.org/licenses/by/4.0/",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012171126",
    ],
    attribution:
      "Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI (CC BY 4.0). Eigen reconstructie met BAG, PDOK, AHN en panoramafoto’s van de gemeente Amsterdam.",
  },
});
