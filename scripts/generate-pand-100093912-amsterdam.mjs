// Pand 100093912 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100093912",
  origin: [120565.39,487505.11],
  groundHeight: 43.372,
  groundSamplePoints: [[-3.934,-1.448],[-4.288,-0.478],[-3.58,-2.418],[-4.92,-1.808]],
  groundNapM: 0.382,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120559,487499,120572,487512&WIDTH=26&HEIGHT=26&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-0.726,1.938,5.351],
      [-0.009,0.0,3.358],
      [1.935,2.925,3.85],
      [1.935,2.925,-0.55],
      [-0.009,0.0,-0.55],
      [-0.726,1.938,-0.55],
      [2.655,0.987,3.366],
      [2.655,0.987,-0.55],
      [0.708,-1.938,3.53],
      [0.708,-1.938,-0.55],
      [-3.375,0.954,5.15],
      [-3.375,0.954,-0.55],
      [3.375,-0.951,3.678],
      [3.375,-0.951,-0.55],
      [-2.667,-0.984,3.713],
      [-2.667,-0.984,-0.55],
      [-1.959,-2.925,3.352],
      [-1.959,-2.925,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [8,6,1],
      [4,7,9],
      [10,1,0],
      [5,4,11],
      [12,6,8],
      [9,7,13],
      [14,8,1],
      [4,9,15],
      [1,10,14],
      [15,11,4],
      [14,16,8],
      [9,17,15],
      [3,5,2],
      [2,5,0],
      [7,3,6],
      [6,3,2],
      [5,11,0],
      [0,11,10],
      [9,13,8],
      [8,13,12],
      [13,7,12],
      [12,7,6],
      [11,15,10],
      [10,15,14],
      [15,17,14],
      [14,17,16],
      [17,9,16],
      [16,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.373,0.954],[-1.958,-2.925]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.86,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-100093912-amsterdam",
  name: "Pand 100093912 (Amsterdam)",
  description: "Pand 100093912 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00863/equirectangular/panorama_4000.jpg","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
