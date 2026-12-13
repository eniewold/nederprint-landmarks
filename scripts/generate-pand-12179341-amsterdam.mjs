// Pand 12179341 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179341",
  origin: [121422.06,486381.07],
  groundHeight: 44.0,
  groundSamplePoints: [[2.163,-0.506],[2.325,0.206],[2.0,-1.217],[3.186,-0.74]],
  groundNapM: 1.01,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121417,486376,121427,486386&WIDTH=20&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.17,1.22,8.745],
      [-0.525,1.62,8.745],
      [-1.185,-1.225,8.745],
      [-1.185,-1.225,-0.55],
      [-0.525,1.62,-0.55],
      [1.17,1.22,-0.55],
      [0.52,-1.625,8.745],
      [0.52,-1.625,-0.55],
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
    line: [[0.52,-1.625],[1.17,1.22]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.65,0.72],[5.73,8.06,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179341-amsterdam",
  name: "Pand 12179341 (Amsterdam)",
  description: "Pand 12179341 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
