// Pand 12176856 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176856",
  origin: [120856.81,487175.24],
  groundHeight: 44.332,
  groundSamplePoints: [[2.287,-0.136],[2.138,-2.382],[2.435,2.11],[3.334,-0.205]],
  groundNapM: 1.342,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120852,487167,120862,487183&WIDTH=20&HEIGHT=32&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-0.55,2.04,7.989],
      [-0.83,-2.205,7.989],
      [0.645,-4.54,7.989],
      [0.645,-4.54,-0.55],
      [-0.83,-2.205,-0.55],
      [-0.55,2.04,-0.55],
      [-0.98,-4.43,7.989],
      [-0.98,-4.43,-0.55],
      [-1.02,2.075,7.989],
      [-1.3,-2.175,7.989],
      [-1.3,-2.175,-0.55],
      [-1.02,2.075,-0.55],
      [1.235,4.445,7.989],
      [1.235,4.445,-0.55],
      [-0.385,4.55,7.989],
      [-0.385,4.55,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [0,8,9],
      [10,11,5],
      [1,0,9],
      [10,5,4],
      [2,12,0],
      [5,13,3],
      [14,0,12],
      [13,5,15],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [6,3,2],
      [5,11,0],
      [0,11,8],
      [11,10,8],
      [8,10,9],
      [10,4,9],
      [9,4,1],
      [3,13,2],
      [2,13,12],
      [13,15,12],
      [12,15,14],
      [15,5,14],
      [14,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.643,-4.539],[1.236,4.445]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,4.27,0.537],[5.35,7.31,0.537]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176856-amsterdam",
  name: "Pand 12176856 (Amsterdam)",
  description: "Pand 12176856 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
