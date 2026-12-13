// Rembrandthuis, Amsterdam. Maten in meters, voorgevel langs de lokale X-as.
// node scripts/generate-jodenbreestraat-4-amsterdam.mjs
import { hull, writeLandmark } from "./efteling-kit.mjs";
import { building, slab } from "./amsterdam-gevels.mjs";

const footprint = [
  [4.4971, 8.8395],
  [-0.6401, 8.7189],
  [-0.5627, 2.2376],
  [-2.5201, 2.6486],
  [-2.5144, 2.3276],
  [-4.7742, 2.4336],
  [-4.4284, -8.7538],
  [4.9104, -8.6793],
];
const { body, block, roof, wall, add, finish } = building(footprint, 144);

// De smalle achtervleugel heeft een lagere langskap.
body(10.49);
roof(-5.3, -9.2, 5.4, -2.04, 13.21, 16.76, [-2.2, -5.51], [2.5, -5.51]);
roof(-0.6, -4.25, 4.88, 9.05, 11.31, 14.81, [2.23, -4.25], [2.23, 9.05]);
const house = wall(-4.43, -8.75, 4.91, -8.68);
house.row(
  4,
  [
    [6.98, 9.02, 0.37],
    [10.18, 12.31, 0.38],
  ],
  { pier: 0.99, sill: 0.22 },
);
for (const s of [1.24, 3.5, 8.15]) {
  house.bay(s, 1.33, 1.96, 5.81, 0.24);
  house.bay(s, 1.12, 0.26, 1.31, 0, 0.35);
  house.course(3.86, 0.24, s - 0.77, s + 0.77);
}
house.bay(5.83, 1.83, 0.12, 4.23, 0.87, 0.91);
house.bay(5.83, 1.39, 4.63, 5.87, 0.24);
house.band(4.44, 7.19, 1.55, 4.53, 0.39);
for (const h of [1.73, 6.47, 9.87, 12.95]) house.course(h, 0.35);
house.pediment(4.7, 8.22, 13.26, 15.62, 3.14);
for (const x of [-2.32, 2.32]) {
  block(x, -5.57, 1.16, 1.21, 14.26, 19.28);
  add(
    hull([
      ...slab(x, -5.57, 1.03, 1.07, 18.52),
      ...slab(x, -5.57, 1.48, 1.5, 19.01),
      ...slab(x, -5.57, 1.48, 1.5, 19.44),
    ]),
  );
}
const garden = wall(4.5, 8.84, -0.64, 8.72);
garden.row(
  2,
  [
    [1.23, 3.86],
    [5.09, 7.32],
    [8.46, 10.51, 0.35],
  ],
  { sill: 0.22 },
);
garden.course(11.25);
garden.bay(2.61, 1.09, 11.92, 13.35, 0.41);
wall(-0.62, 8.68, -0.58, 2.41).row(
  2,
  [
    [1.42, 4.03],
    [5.46, 7.44],
    [8.56, 10.68],
  ],
  { sill: 0.24 },
);
wall(-2.51, 2.32, -4.75, 2.42).row(1, [
  [1.5, 4.14],
  [5.58, 7.79],
  [8.95, 10.14],
]);

const solid = finish(0);
await writeLandmark({
  slug: "jodenbreestraat-4-amsterdam",
  title: "Rembrandthuis",
  base: -0.55,
  nodes: [["building:Rembrandthuis", solid]],
  catalog: {
    name: "Rembrandthuis (Amsterdam)",
    origin: [121901.21, 486937.17],
    xAxis: [1, 0],
    groundHeight: 45.537,
    groundSamplePoints: [
      [5.699, 8.247],
      [7.586, 6.871],
      [3.812, 9.623],
      [6.318, 9.095],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0363100012182907"],
    description:
      "De begane grond heeft een eigen voordeur met bovenlicht en kelderramen. Daarboven staan vier vensterassen, een omlijst fronton en twee schoorstenen. De achtervleugel heeft een eigen nok. Lokale oorsprong op maaiveld met RD-assen.",
    realWorld: { groundNapM: 2.547, highestPointM: Number(solid.boundingBox().max[2].toFixed(2)) },
    sources: [
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03574/equirectangular/panorama_4000.jpg",
      "https://docs.3dbag.nl/en/copyright/",
      "https://creativecommons.org/licenses/by/4.0/",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012182907",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00403/equirectangular/panorama_4000.jpg",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/2029",
    ],
    attribution:
      "Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI (CC BY 4.0). Eigen reconstructie met BAG, PDOK, AHN en panoramafoto’s van de gemeente Amsterdam.",
  },
});
