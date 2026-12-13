// Pand 12181696 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181696",
  origin: [122445.82,486014.24],
  groundHeight: 42.805,
  groundSamplePoints: [[-1.123,3.368],[0.287,3.836],[-2.533,2.899],[-1.453,4.364]],
  groundNapM: -0.185,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122439,486008,122453,486021&WIDTH=28&HEIGHT=26&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.817,0.936,12.016],
      [-0.003,0.0,15.681],
      [0.693,-2.091,15.906],
      [0.693,-2.091,-0.55],
      [-0.003,0.0,-0.55],
      [2.817,0.936,-0.55],
      [-2.823,-0.939,15.04],
      [-2.823,-0.939,-0.55],
      [-3.516,1.149,12.16],
      [-3.516,1.149,-0.55],
      [-2.13,-3.03,17.126],
      [-2.13,-3.03,-0.55],
      [-0.696,2.085,11.323],
      [-0.696,2.085,-0.55],
      [3.51,-1.155,13.378],
      [3.51,-1.155,-0.55],
      [2.124,3.024,12.1],
      [2.124,3.024,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [8,6,1],
      [4,7,9],
      [10,2,6],
      [7,3,11],
      [0,12,1],
      [4,13,5],
      [8,1,12],
      [13,4,9],
      [14,0,2],
      [3,5,15],
      [0,16,12],
      [13,17,5],
      [9,7,8],
      [8,7,6],
      [7,11,6],
      [6,11,10],
      [11,3,10],
      [10,3,2],
      [13,9,12],
      [12,9,8],
      [3,15,2],
      [2,15,14],
      [15,5,14],
      [14,5,0],
      [5,17,0],
      [0,17,16],
      [17,13,16],
      [16,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.123,3.023],[-3.517,1.15]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.33,0.629],[5.41,7.89,0.58],[8.79,11.27,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181696-amsterdam",
  name: "Pand 12181696 (Amsterdam)",
  description: "Pand 12181696 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
