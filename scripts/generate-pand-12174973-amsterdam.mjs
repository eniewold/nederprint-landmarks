// Pand 12174973 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174973",
  origin: [120669.74,487693.72],
  groundHeight: 43.288,
  groundSamplePoints: [[0.995,-2.642],[0.57,-2.803],[1.421,-2.481],[1.367,-3.624]],
  groundNapM: 0.298,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120665,487689,120675,487699&WIDTH=20&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [0.325,1.69,11.502],
      [-1.375,1.045,11.502],
      [-0.335,-1.7,11.502],
      [-0.335,-1.7,-0.55],
      [-1.375,1.045,-0.55],
      [0.325,1.69,-0.55],
      [1.37,-1.055,11.502],
      [1.37,-1.055,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.375,1.045],[-0.335,-1.7]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.18,0.72],[5.26,7.59,0.58],[8.49,10.82,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174973-amsterdam",
  name: "Pand 12174973 (Amsterdam)",
  description: "Pand 12174973 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
