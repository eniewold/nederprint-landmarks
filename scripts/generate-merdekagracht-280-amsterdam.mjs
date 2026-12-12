// Merdekagracht 280 in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012570582",
  origin: [129771.01,484923.31],
  groundHeight: 45.087,
  groundSamplePoints: [[6.045,3.188],[4.09,6.702],[8.0,-0.326],[6.962,3.698]],
  groundNapM: 2.097,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=129759,484910,129783,484936&WIDTH=48&HEIGHT=52&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "Dakvlakken op basis van de hoogtezones van het AHN6-oppervlaktemodel binnen het huidige BAG-pand. De hoogten zijn per zone benaderd. Kleine installaties en losse meetpieken zijn weggelaten.",
  heightCheck: {"delta":[0.09,0.13,0.19],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":575,"roofZones":[[13.63,175.4]]},
  courts: 0,
  parts: [
  {
    vertices: [
      [2.702,6.085,13.63],
      [0.955,9.559,13.63],
      [-8.55,4.703,13.63],
      [-8.55,4.703,-0.55],
      [0.955,9.559,-0.55],
      [2.702,6.085,-0.55],
      [4.661,2.687,13.63],
      [4.661,2.687,-0.55],
      [2.879,6.174,13.63],
      [2.879,6.174,-0.55],
      [-1.401,-9.442,13.63],
      [6.598,-0.689,13.63],
      [6.598,-0.689,-0.55],
      [-1.401,-9.442,-0.55],
      [4.847,2.773,13.63],
      [4.847,2.773,-0.55],
      [8.775,-4.496,13.63],
      [8.775,-4.496,-0.55],
      [6.782,-0.6,13.63],
      [6.782,-0.6,-0.55],
    ],
    faces: [
      [0,1,2],
      [1,3,2],
      [3,13,2],
      [2,13,10],
      [13,17,10],
      [10,17,16],
      [17,19,16],
      [16,19,18],
      [19,12,18],
      [18,12,11],
      [12,15,11],
      [11,15,14],
      [15,7,14],
      [14,7,6],
      [7,9,6],
      [6,9,8],
      [9,5,8],
      [8,5,0],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [3,4,5],
      [3,5,7],
      [7,5,9],
      [3,7,13],
      [7,12,13],
      [12,17,13],
      [17,12,19],
      [12,7,15],
      [8,0,6],
      [6,0,2],
      [10,6,2],
      [10,11,6],
      [14,6,11],
      [10,16,11],
      [18,11,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.775,-4.496],[0.955,9.559]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.21,0.72],[4.41,6.58,0.65],[7.59,9.77,0.65],[10.78,12.95,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.59,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "merdekagracht-280-amsterdam",
  name: "Merdekagracht 280",
  description: "De gevel aan de waterzijde is circa 16,08 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_10-33-35_00157/equirectangular/panorama_4000.jpg"],
});
