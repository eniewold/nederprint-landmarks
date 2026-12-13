// Pand 12174697 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174697",
  origin: [120655.25,487681.33],
  groundHeight: 43.783,
  groundSamplePoints: [[-0.305,2.295],[-0.677,3.276],[-0.773,2.117],[-1.145,3.099]],
  groundNapM: 0.793,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120651,487677,120660,487686&WIDTH=18&HEIGHT=18&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [0.64,1.21,3.0],
      [-1.23,0.5,3.0],
      [1.225,-0.495,3.0],
      [1.225,-0.495,-0.55],
      [-1.23,0.5,-0.55],
      [0.64,1.21,-0.55],
      [-0.645,-1.205,3.0],
      [-0.645,-1.205,-0.55],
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
    line: [[-0.645,-1.205],[1.225,-0.495]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.32,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174697-amsterdam",
  name: "Pand 12174697 (Amsterdam)",
  description: "Pand 12174697 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
