// Pand 12168296 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168296",
  origin: [120494.15,487849.66],
  groundHeight: 43.619,
  groundSamplePoints: [[2.734,0.837],[3.025,-0.117],[2.443,1.79],[3.738,1.143]],
  groundNapM: 0.629,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120489,487844,120500,487856&WIDTH=22&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-0.87,-2.35,11.571],
      [2.025,-1.465,11.571],
      [-2.03,1.465,11.571],
      [-2.03,1.465,-0.55],
      [2.025,-1.465,-0.55],
      [-0.87,-2.35,-0.55],
      [0.86,2.35,11.571],
      [0.86,2.35,-0.55],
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
    line: [[2.024,-1.464],[0.861,2.35]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.2,0.72],[5.28,7.64,0.58],[8.54,10.89,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.032,1.464],[-0.869,-2.35]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.2,0.72],[5.28,7.64,0.58],[8.54,10.89,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12168296-amsterdam",
  name: "Pand 12168296 (Amsterdam)",
  description: "Pand 12168296 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
