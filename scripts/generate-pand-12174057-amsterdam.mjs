// Pand 12174057 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174057",
  origin: [120482.53,487787.11],
  groundHeight: 44.374,
  groundSamplePoints: [[1.01,-2.873],[2.054,-2.501],[-0.034,-3.245],[1.363,-3.862]],
  groundNapM: 1.384,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120476,487781,120489,487793&WIDTH=26&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.535,2.325,18.517],
      [-2.625,0.87,18.517],
      [2.645,-0.855,18.517],
      [2.645,-0.855,-0.55],
      [-2.625,0.87,-0.55],
      [1.535,2.325,-0.55],
      [-1.53,-2.345,18.517],
      [-1.53,-2.345,-0.55],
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
    line: [[-1.531,-2.346],[2.644,-0.857]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.1,0.72],[5.18,7.67,0.58],[8.57,11.06,0.58],[11.96,14.45,0.58],[15.35,17.84,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.534,2.326],[-2.626,0.87]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.1,0.72],[5.18,7.67,0.58],[8.57,11.06,0.58],[11.96,14.45,0.58],[15.35,17.84,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.645,-0.855],[1.535,2.325]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.1,0.72],[5.18,7.67,0.58],[8.57,11.06,0.58],[11.96,14.45,0.58],[15.35,17.84,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174057-amsterdam",
  name: "Pand 12174057 (Amsterdam)",
  description: "Pand 12174057 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
