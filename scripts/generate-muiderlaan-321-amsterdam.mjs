// Muiderlaan 321 in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571002",
  origin: [129439.24,484949.56],
  groundHeight: 45.406,
  groundSamplePoints: [[-7.425,-3.775],[-8.116,-2.442],[-6.734,-5.108],[-8.357,-4.258]],
  groundNapM: 2.416,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=129428,484940,129450,484959&WIDTH=44&HEIGHT=38&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "Dakvlakken op basis van de hoogtezones van het AHN6-oppervlaktemodel binnen het huidige BAG-pand. De hoogten zijn per zone benaderd. Kleine installaties en losse meetpieken zijn weggelaten.",
  heightCheck: {"delta":[0.02,0.05,0.22],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":246,"roofZones":[[4.41,19.8],[16.31,63.9]]},
  courts: 0,
  parts: [
  {
    vertices: [
      [7.585,0.473,4.4066],
      [4.872,5.821,4.4066],
      [4.6329,-1.0217,4.4066],
      [4.6329,-1.0217,-0.55],
      [4.872,5.821,-0.55],
      [7.585,0.473,-0.55],
      [1.923,4.3305,4.4066],
      [1.923,4.3305,-0.55],
      [-4.844,-5.82,16.3139],
      [4.6329,-1.0217,16.3139],
      [1.923,4.3305,16.3139],
      [-4.844,-5.82,-0.55],
      [-7.608,-0.487,16.3139],
      [-7.608,-0.487,-0.55],
    ],
    faces: [
      [0,1,2],
      [6,2,1],
      [2,6,9],
      [9,6,10],
      [6,13,10],
      [10,13,12],
      [13,11,12],
      [12,11,8],
      [11,3,8],
      [8,3,2],
      [3,5,2],
      [2,5,0],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,13,6],
      [7,11,13],
      [7,3,11],
      [4,3,7],
      [3,4,5],
      [8,2,9],
      [8,9,10],
      [12,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.608,-0.487],[-4.844,-5.82]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.37,0.72],[4.56,6.64,0.65],[7.65,9.73,0.65],[10.74,12.82,0.65],[13.83,15.91,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.27,
    sill: false,
    ledge: 3.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "muiderlaan-321-amsterdam",
  name: "Muiderlaan 321",
  description: "De gevel aan de waterzijde is circa 6,01 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_07-52-16_00020/equirectangular/panorama_4000.jpg"],
});
