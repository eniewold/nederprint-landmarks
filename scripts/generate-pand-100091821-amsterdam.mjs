// Pand 100091821 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100091821",
  origin: [122421.05,486239.68],
  groundHeight: 44.148,
  groundSamplePoints: [[-0.671,2.236],[-0.048,2.423],[-1.295,2.048],[-0.974,3.241]],
  groundNapM: 1.158,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122416,486235,122426,486244&WIDTH=20&HEIGHT=18&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-1.53,0.57,15.764],
      [-0.96,-1.315,15.764],
      [0.965,1.32,15.764],
      [0.965,1.32,-0.55],
      [-0.96,-1.315,-0.55],
      [-1.53,0.57,-0.55],
      [1.535,-0.565,15.764],
      [1.535,-0.565,-0.55],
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
    line: [[0.965,1.32],[-1.53,0.57]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.98,0.72],[4.17,6.14,0.65],[7.15,9.12,0.65],[10.13,12.1,0.65],[13.11,15.08,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-100091821-amsterdam",
  name: "Pand 100091821 (Amsterdam)",
  description: "Pand 100091821 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
