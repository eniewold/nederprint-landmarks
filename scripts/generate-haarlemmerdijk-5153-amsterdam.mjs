// Haarlemmerdijk 51–53 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100093883",
  origin: [120992.57,488378.15],
  groundHeight: 45.332,
  groundSamplePoints: [[5.761,6.125],[4.032,7.707],[7.49,4.544],[6.47,6.9]],
  groundNapM: 2.342,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120981,488367,121004,488390&WIDTH=46&HEIGHT=46&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-0.095,-5.25,15.339],
      [1.39,8.29,15.339],
      [-5.1,-0.65,15.339],
      [-5.1,-0.65,-0.55],
      [1.39,8.29,-0.55],
      [-0.095,-5.25,-0.55],
      [-6.205,0.365,15.339],
      [-6.205,0.365,-0.55],
      [0.705,-5.98,15.339],
      [8.31,1.965,15.339],
      [8.31,1.965,-0.55],
      [0.705,-5.98,-0.55],
      [-7.87,-3.535,15.339],
      [-2.865,-8.14,15.339],
      [-2.865,-8.14,-0.55],
      [-7.87,-3.535,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [0,8,9],
      [10,11,5],
      [1,0,9],
      [10,5,4],
      [2,12,13],
      [14,15,3],
      [0,2,13],
      [14,3,5],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [6,3,2],
      [5,11,0],
      [0,11,8],
      [11,10,8],
      [8,10,9],
      [10,4,9],
      [9,4,1],
      [3,15,2],
      [2,15,12],
      [15,14,12],
      [12,14,13],
      [14,5,13],
      [13,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.308,1.966],[1.392,8.292]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.9,0.668],[4.09,5.97,0.65],[6.98,8.87,0.65],[9.88,11.76,0.65],[12.77,14.66,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 15.3,
    sill: false,
    ledge: 3.42,
  },
  {
    line: [[-7.869,-3.537],[-2.863,-8.139]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.9,0.682],[4.09,5.97,0.65],[6.98,8.87,0.65],[9.88,11.76,0.65],[12.77,14.66,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmerdijk-5153-amsterdam",
  name: "Haarlemmerdijk 51–53 (Amsterdam)",
  description: "Haarlemmerdijk 51–53 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00689/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003780?volgnummer=2","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
