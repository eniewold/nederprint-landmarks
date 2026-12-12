// Muiderlaan 401 in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252775",
  origin: [129525.62,484780.87],
  groundHeight: 45.464,
  groundSamplePoints: [[-8.336,-4.225],[-7.32,-6.238],[-9.353,-2.212],[-9.274,-4.698]],
  groundNapM: 2.474,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=129513,484770,129538,484792&WIDTH=50&HEIGHT=44&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "Dakvlakken op basis van de hoogtezones van het AHN6-oppervlaktemodel binnen het huidige BAG-pand. De hoogten zijn per zone benaderd. Kleine installaties en losse meetpieken zijn weggelaten.",
  heightCheck: {"delta":[0.07,0.16,0.37],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":462,"roofZones":[[4.28,31.4],[16.54,34.5],[19.42,78.8]]},
  courts: 0,
  parts: [
  {
    vertices: [
      [9.169,-0.442,4.2837],
      [5.077,7.671,4.2837],
      [1.9974,6.1012,4.2837],
      [1.9974,6.1012,-0.55],
      [5.077,7.671,-0.55],
      [9.169,-0.442,-0.55],
      [6.0849,-1.9984,4.2837],
      [6.0849,-1.9984,-0.55],
      [-1.3959,4.3713,16.5402],
      [6.0849,-1.9984,16.5402],
      [1.9974,6.1012,16.5402],
      [-1.3959,4.3713,-0.55],
      [2.6846,-3.7144,16.5402],
      [2.6846,-3.7144,-0.55],
      [-9.165,0.41,19.4166],
      [2.6846,-3.7144,19.4166],
      [-1.3959,4.3713,19.4166],
      [-9.165,0.41,-0.55],
      [-5.098,-7.642,19.4166],
      [-5.098,-7.642,-0.55],
    ],
    faces: [
      [0,1,2],
      [1,3,2],
      [3,11,2],
      [2,11,10],
      [10,11,8],
      [11,17,8],
      [8,17,16],
      [16,17,14],
      [17,19,14],
      [14,19,18],
      [19,13,18],
      [18,13,12],
      [13,7,12],
      [12,7,6],
      [7,5,6],
      [6,5,0],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [3,4,5],
      [3,5,7],
      [3,7,11],
      [11,7,13],
      [11,13,17],
      [17,13,19],
      [6,0,2],
      [6,2,9],
      [9,2,10],
      [8,9,10],
      [12,9,8],
      [12,6,9],
      [12,8,15],
      [15,8,16],
      [14,15,16],
      [18,15,14],
      [18,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-9.165,0.41],[-5.098,-7.642]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.08,0.72],[4.27,6.35,0.65],[7.36,9.45,0.65],[10.46,12.55,0.65],[13.56,15.64,0.65],[16.65,18.74,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 19.38,
    sill: false,
    ledge: 3.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "muiderlaan-401-amsterdam",
  name: "Muiderlaan 401",
  description: "De gevel aan de waterzijde is circa 9,02 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_07-52-16_00135/equirectangular/panorama_4000.jpg"],
});
