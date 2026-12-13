// Pand 12174649 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174649",
  origin: [120323.48,487445.83],
  groundHeight: 43.152,
  groundSamplePoints: [[-0.918,2.419],[0.471,2.946],[-2.307,1.891],[-1.291,3.4]],
  groundNapM: 0.162,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120317,487440,120330,487452&WIDTH=26&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.34,2.21,6.795],
      [-3.215,0.1,6.795],
      [3.2,-0.15,6.795],
      [3.2,-0.15,-0.55],
      [-3.215,0.1,-0.55],
      [2.34,2.21,-0.55],
      [-2.385,-2.19,6.795],
      [-2.385,-2.19,-0.55],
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
    line: [[2.339,2.211],[-3.217,0.102]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.57,0.629],[4.65,6.12,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174649-amsterdam",
  name: "Pand 12174649 (Amsterdam)",
  description: "Pand 12174649 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
