// Pand 12181997 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181997",
  origin: [122156.76,486026.74],
  groundHeight: 43.66,
  groundSamplePoints: [[0.781,-2.402],[0.028,-2.64],[1.533,-2.163],[1.098,-3.403]],
  groundNapM: 0.67,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122151,486022,122162,486032&WIDTH=22&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.09,1.59,16.461],
      [-1.845,0.66,16.461],
      [-1.13,-1.59,16.461],
      [-1.13,-1.59,-0.55],
      [-1.845,0.66,-0.55],
      [1.09,1.59,-0.55],
      [1.875,-0.64,16.461],
      [1.875,-0.64,-0.55],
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
    line: [[-1.13,-1.59],[1.875,-0.64]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.59,0.72],[4.67,6.78,0.58],[7.68,9.78,0.58],[10.68,12.78,0.58],[13.68,15.78,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.09,1.59],[-1.845,0.66]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.59,0.72],[4.67,6.78,0.58],[7.68,9.78,0.58],[10.68,12.78,0.58],[13.68,15.78,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181997-amsterdam",
  name: "Pand 12181997 (Amsterdam)",
  description: "Pand 12181997 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
