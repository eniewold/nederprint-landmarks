// Pand 12167791 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167791",
  origin: [120948.53,488479.24],
  groundHeight: 45.621,
  groundSamplePoints: [[-1.706,-1.827],[-2.519,-1.071],[-0.893,-2.582],[-2.421,-2.596]],
  groundNapM: 2.631,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120943,488473,120954,488485&WIDTH=22&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.405,-0.665,16.301],
      [-0.845,2.355,16.301],
      [0.84,-2.35,16.301],
      [0.84,-2.35,-0.55],
      [-0.845,2.355,-0.55],
      [2.405,-0.665,-0.55],
      [-2.415,0.675,16.301],
      [-2.415,0.675,-0.55],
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
    line: [[-2.414,0.673],[0.839,-2.348]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.55,0.72],[4.63,6.71,0.58],[7.61,9.68,0.58],[10.58,12.65,0.58],[13.55,15.62,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12167791-amsterdam",
  name: "Pand 12167791 (Amsterdam)",
  description: "Pand 12167791 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
