// Pand 12182216 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182216",
  origin: [122143.07,486313.57],
  groundHeight: 44.378,
  groundSamplePoints: [[-0.714,2.4],[0.62,2.801],[-2.049,2.0],[-1.016,3.406]],
  groundNapM: 1.388,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122137,486308,122150,486319&WIDTH=26&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.345,1.91,15.385],
      [-2.995,0.305,15.385],
      [-2.315,-1.9,15.385],
      [-2.315,-1.9,-0.55],
      [-2.995,0.305,-0.55],
      [2.345,1.91,-0.55],
      [3.01,-0.3,15.385],
      [3.01,-0.3,-0.55],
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
    line: [[2.343,1.909],[-2.995,0.306]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.32,0.599],[4.4,6.3,0.58],[7.2,9.1,0.58],[10.0,11.9,0.58],[12.8,14.71,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182216-amsterdam",
  name: "Pand 12182216 (Amsterdam)",
  description: "Pand 12182216 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
