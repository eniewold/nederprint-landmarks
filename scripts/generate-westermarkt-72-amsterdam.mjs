// Westermarkt 72 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174226",
  origin: [120717.63,487508.57],
  groundHeight: 44.605,
  groundSamplePoints: [[-0.124,-2.172],[-1.606,-2.089],[1.359,-2.254],[-0.182,-3.22]],
  groundNapM: 1.615,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120711,487504,120724,487513&WIDTH=26&HEIGHT=18&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-3.015,-0.66,21.925],
      [2.915,-0.99,21.925],
      [-2.92,0.99,21.925],
      [-2.92,0.99,-0.55],
      [2.915,-0.99,-0.55],
      [-3.015,-0.66,-0.55],
      [3.01,0.66,21.925],
      [3.01,0.66,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [3,5,2],
      [2,5,0],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [6,3,2],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.014,-0.659],[2.917,-0.989]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.98,0.628],[4.17,6.18,0.628],[7.19,9.19,0.628],[10.2,12.2,0.628],[13.21,15.22,0.628],[16.23,18.23,0.628],[19.24,21.25,0.628]],
    depth: 0.41,
    arch: 0,
    crown: 21.89,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "westermarkt-72-amsterdam",
  name: "Westermarkt 72 (Amsterdam)",
  description: "Westermarkt 72 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01012/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004853?volgnummer=2"],
});
