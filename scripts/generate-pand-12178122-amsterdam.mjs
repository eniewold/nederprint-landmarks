// Pand 12178122 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178122",
  origin: [121790.19,486270.4],
  groundHeight: 43.941,
  groundSamplePoints: [[-1.058,3.515],[-2.258,3.153],[0.142,3.877],[-1.362,4.52]],
  groundNapM: 0.951,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121784,486264,121797,486277&WIDTH=26&HEIGHT=26&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-0.024,0.018,5.916],
      [1.731,2.946,7.632],
      [-0.708,2.211,8.188],
      [-0.708,2.211,-0.55],
      [1.731,2.946,-0.55],
      [-0.024,0.018,-0.55],
      [-3.069,1.5,11.779],
      [-3.069,1.5,-0.55],
      [2.418,0.78,6.733],
      [2.418,0.78,-0.55],
      [3.108,-1.395,4.843],
      [3.108,-1.395,-0.55],
      [0.666,-2.199,5.115],
      [0.666,-2.199,-0.55],
      [3.12,-1.434,4.843],
      [3.12,-1.434,-0.55],
      [-2.427,-0.732,11.855],
      [-2.427,-0.732,-0.55],
      [-1.785,-2.964,5.087],
      [-1.785,-2.964,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [8,1,0],
      [5,4,9],
      [10,8,0],
      [5,9,11],
      [12,10,0],
      [5,11,13],
      [12,14,10],
      [11,15,13],
      [16,12,0],
      [5,13,17],
      [16,0,6],
      [7,5,17],
      [18,12,16],
      [17,13,19],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [9,4,8],
      [8,4,1],
      [11,9,10],
      [10,9,8],
      [13,15,12],
      [12,15,14],
      [15,11,14],
      [14,11,10],
      [7,17,6],
      [6,17,16],
      [17,19,16],
      [16,19,18],
      [19,13,18],
      [18,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.732,2.947],[-3.068,1.498]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.08,0.545],[5.16,6.93,0.545]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178122-amsterdam",
  name: "Pand 12178122 (Amsterdam)",
  description: "Pand 12178122 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
