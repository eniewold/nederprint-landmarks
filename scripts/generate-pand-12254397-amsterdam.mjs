// Pand 12254397 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254397",
  origin: [121436.51,486053.5],
  groundHeight: 43.984,
  groundSamplePoints: [[0.533,2.291],[-0.198,2.459],[1.264,2.122],[0.769,3.314]],
  groundNapM: 0.994,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121431,486049,121442,486058&WIDTH=22&HEIGHT=18&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-1.23,1.31,7.304],
      [-1.68,-0.635,7.304],
      [1.24,-1.31,7.304],
      [1.24,-1.31,-0.55],
      [-1.68,-0.635,-0.55],
      [-1.23,1.31,-0.55],
      [1.69,0.64,7.304],
      [1.69,0.64,-0.55],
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
    line: [[1.69,0.64],[-1.23,1.31]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.36,0.72],[4.55,6.62,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254397-amsterdam",
  name: "Pand 12254397 (Amsterdam)",
  description: "Pand 12254397 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
