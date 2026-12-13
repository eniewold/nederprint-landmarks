// Pand 12172639 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172639",
  origin: [120806.63,488983.8],
  groundHeight: 44.836,
  groundSamplePoints: [[-0.749,-2.29],[-1.906,-1.93],[0.407,-2.65],[-1.061,-3.292]],
  groundNapM: 1.846,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120800,488979,120813,488989&WIDTH=26&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.75,0.21,2.431],
      [-2.01,1.745,2.431],
      [1.965,-1.72,2.431],
      [1.965,-1.72,-0.55],
      [-2.01,1.745,-0.55],
      [2.75,0.21,-0.55],
      [-2.66,-0.28,2.431],
      [-2.66,-0.28,-0.55],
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
    line: [[-2.661,-0.281],[1.965,-1.721]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.75,0.526]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.752,0.21],[-2.009,1.743]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.75,0.544]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172639-amsterdam",
  name: "Pand 12172639 (Amsterdam)",
  description: "Pand 12172639 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
