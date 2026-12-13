// Pand 12174131 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174131",
  origin: [120733.03,487423.89],
  groundHeight: 44.105,
  groundSamplePoints: [[2.689,-0.169],[2.765,1.114],[2.612,-1.452],[3.737,-0.231]],
  groundNapM: 1.115,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120728,487418,120738,487430&WIDTH=20&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.495,2.48,19.792],
      [-1.19,2.65,19.792],
      [-1.495,-2.48,19.792],
      [-1.495,-2.48,-0.55],
      [-1.19,2.65,-0.55],
      [1.495,2.48,-0.55],
      [1.19,-2.655,19.792],
      [1.19,-2.655,-0.55],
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
    line: [[1.188,-2.655],[1.494,2.478]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.62,0.559],[4.7,6.86,0.559],[7.76,9.92,0.559],[10.82,12.99,0.559],[13.89,16.05,0.559],[16.95,19.11,0.559]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174131-amsterdam",
  name: "Pand 12174131 (Amsterdam)",
  description: "Pand 12174131 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
