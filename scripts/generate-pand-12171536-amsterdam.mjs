// Pand 12171536 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171536",
  origin: [121949.83,486094.06],
  groundHeight: 43.388,
  groundSamplePoints: [[2.822,0.85],[2.537,1.795],[3.107,-0.094],[3.827,1.153]],
  groundNapM: 0.398,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121944,486088,121955,486100&WIDTH=22&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [0.96,2.35,13.173],
      [-2.095,1.425,13.173],
      [-0.96,-2.345,13.173],
      [-0.96,-2.345,-0.55],
      [-2.095,1.425,-0.55],
      [0.96,2.35,-0.55],
      [2.1,-1.43,13.173],
      [2.1,-1.43,-0.55],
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
    line: [[2.099,-1.428],[0.96,2.349]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.57,0.72],[4.65,6.66,0.58],[7.56,9.58,0.58],[10.48,12.49,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.96,2.35],[-2.095,1.425]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.57,0.72],[4.65,6.66,0.58],[7.56,9.58,0.58],[10.48,12.49,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.96,-2.345],[2.1,-1.43]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.57,0.72],[4.65,6.66,0.58],[7.56,9.58,0.58],[10.48,12.49,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12171536-amsterdam",
  name: "Pand 12171536 (Amsterdam)",
  description: "Pand 12171536 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
