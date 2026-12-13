// Pand 12174980 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174980",
  origin: [120662.6,487691.01],
  groundHeight: 43.186,
  groundSamplePoints: [[2.11,0.799],[1.849,1.487],[2.37,0.112],[3.091,1.172]],
  groundNapM: 0.196,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120658,487686,120667,487696&WIDTH=18&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-1.375,1.05,4.417],
      [-0.33,-1.7,4.417],
      [0.325,1.695,4.417],
      [0.325,1.695,-0.55],
      [-0.33,-1.7,-0.55],
      [-1.375,1.05,-0.55],
      [1.37,-1.055,4.417],
      [1.37,-1.055,-0.55],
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
    line: [[1.37,-1.055],[0.325,1.695]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.74,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174980-amsterdam",
  name: "Pand 12174980 (Amsterdam)",
  description: "Pand 12174980 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
