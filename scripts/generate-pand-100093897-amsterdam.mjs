// Pand 100093897 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100093897",
  origin: [121370.69,486061.76],
  groundHeight: 43.95,
  groundSamplePoints: [[0.454,2.051],[1.43,1.834],[-0.522,2.269],[0.682,3.076]],
  groundNapM: 0.96,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121365,486057,121376,486066&WIDTH=22&HEIGHT=18&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-2.115,-0.295,3.059],
      [1.785,-1.165,3.059],
      [-1.79,1.17,3.059],
      [-1.79,1.17,-0.55],
      [1.785,-1.165,-0.55],
      [-2.115,-0.295,-0.55],
      [2.115,0.3,3.059],
      [2.115,0.3,-0.55],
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
    line: [[2.113,0.299],[-1.791,1.168]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.38,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-100093897-amsterdam",
  name: "Pand 100093897 (Amsterdam)",
  description: "Pand 100093897 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
