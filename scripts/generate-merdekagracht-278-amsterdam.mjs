// Merdekagracht 278 in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100091732",
  origin: [129762.95,484932.22],
  groundHeight: 45.002,
  groundSamplePoints: [[8.272,4.274],[9.143,2.754],[7.401,5.795],[9.183,4.796]],
  groundNapM: 2.012,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=129751,484922,129775,484942&WIDTH=48&HEIGHT=40&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "Dakvlakken op basis van de hoogtezones van het AHN6-oppervlaktemodel binnen het huidige BAG-pand. De hoogten zijn per zone benaderd. Kleine installaties en losse meetpieken zijn weggelaten.",
  heightCheck: {"delta":[0.05,0.37,2.01],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":345,"roofZones":[[4.0,14.0],[7.18,12.5],[14.19,85.1]]},
  courts: 0,
  parts: [
  {
    vertices: [
      [-5.541,-6.71,4.0021],
      [-3.7568,-5.8079,4.0021],
      [-8.699,-0.463,4.0021],
      [-8.699,-0.463,-0.55],
      [-3.7568,-5.8079,-0.55],
      [-5.541,-6.71,-0.55],
      [-6.9152,0.4389,4.0021],
      [-6.9152,0.4389,-0.55],
      [-2.1639,-5.0026,7.1794],
      [-6.9152,0.4389,7.1794],
      [-3.7568,-5.8079,7.1794],
      [-2.1639,-5.0026,-0.55],
      [5.359,6.645,14.1922],
      [-5.3223,1.2443,14.1922],
      [-2.1639,-5.0026,14.1922],
      [-5.3223,1.2443,-0.55],
      [5.359,6.645,-0.55],
      [-5.3223,1.2443,7.1794],
      [8.842,0.562,14.1922],
      [8.842,0.562,-0.55],
    ],
    faces: [
      [0,1,2],
      [6,2,1],
      [6,3,2],
      [3,5,2],
      [2,5,0],
      [5,4,0],
      [0,4,1],
      [4,11,1],
      [1,11,10],
      [10,11,8],
      [11,19,8],
      [8,19,14],
      [14,19,18],
      [19,16,18],
      [18,16,12],
      [16,15,12],
      [12,15,17],
      [15,7,17],
      [17,7,6],
      [7,3,6],
      [4,3,7],
      [3,4,5],
      [4,7,11],
      [15,11,7],
      [11,15,16],
      [11,16,19],
      [17,6,9],
      [6,1,9],
      [9,1,10],
      [8,9,10],
      [9,8,17],
      [17,8,13],
      [13,8,14],
      [12,13,14],
      [12,17,13],
      [18,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.842,0.562],[5.359,6.645]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.67,0.72],[3.86,5.51,0.65],[6.52,8.18,0.65],[9.19,10.85,0.65],[11.86,13.51,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.15,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "merdekagracht-278-amsterdam",
  name: "Merdekagracht 278",
  description: "De gevel aan de waterzijde is circa 7,01 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_10-33-35_00160/equirectangular/panorama_4000.jpg"],
});
