// Pand 12181697 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181697",
  origin: [122446.14,486009.24],
  groundHeight: 43.193,
  groundSamplePoints: [[0.856,-2.58],[1.802,-2.267],[-0.089,-2.894],[1.187,-3.577]],
  groundNapM: 0.203,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122440,486004,122452,486015&WIDTH=24&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.46,1.92,13.145],
      [-2.32,0.665,13.145],
      [-1.46,-1.925,13.145],
      [-1.46,-1.925,-0.55],
      [-2.32,0.665,-0.55],
      [1.46,1.92,-0.55],
      [2.32,-0.67,13.145],
      [2.32,-0.67,-0.55],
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
    line: [[-1.459,-1.926],[2.322,-0.672]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.56,0.72],[4.64,6.65,0.58],[7.55,9.56,0.58],[10.46,12.46,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181697-amsterdam",
  name: "Pand 12181697 (Amsterdam)",
  description: "Pand 12181697 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241204_1003_Track15_Sphere_00125/equirectangular/panorama_4000.jpg","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
