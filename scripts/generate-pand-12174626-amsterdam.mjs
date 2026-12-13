// Pand 12174626 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174626",
  origin: [120356.37,487652.16],
  groundHeight: 43.558,
  groundSamplePoints: [[2.933,1.002],[2.681,1.708],[3.185,0.295],[3.922,1.354]],
  groundNapM: 0.568,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120351,487647,120362,487658&WIDTH=22&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.155,1.96,12.486],
      [-2.165,0.86,12.486],
      [-1.16,-1.965,12.486],
      [-1.16,-1.965,-0.55],
      [-2.165,0.86,-0.55],
      [1.155,1.96,-0.55],
      [2.165,-0.865,12.486],
      [2.165,-0.865,-0.55],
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
    line: [[2.165,-0.865],[1.155,1.96]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.35,0.72],[4.43,6.29,0.58],[7.19,9.05,0.58],[9.95,11.81,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.155,1.96],[-2.165,0.86]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.35,0.72],[4.43,6.29,0.58],[7.19,9.05,0.58],[9.95,11.81,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.16,-1.965],[2.165,-0.865]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.35,0.72],[4.43,6.29,0.58],[7.19,9.05,0.58],[9.95,11.81,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174626-amsterdam",
  name: "Pand 12174626 (Amsterdam)",
  description: "Pand 12174626 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: [],
});
