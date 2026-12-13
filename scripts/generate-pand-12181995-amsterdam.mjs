// Pand 12181995 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181995",
  origin: [122166.03,486006.54],
  groundHeight: 43.515,
  groundSamplePoints: [[-0.75,2.402],[0.87,2.923],[-2.37,1.88],[-1.072,3.401]],
  groundNapM: 0.525,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122159,486001,122173,486012&WIDTH=28&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.905,2.16,14.733],
      [-3.575,0.075,14.733],
      [3.585,-0.02,14.733],
      [3.585,-0.02,-0.55],
      [-3.575,0.075,-0.55],
      [2.905,2.16,-0.55],
      [-2.855,-2.18,14.733],
      [-2.855,-2.18,-0.55],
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
    line: [[2.903,2.159],[-3.576,0.074]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,4.06,0.524],[5.14,7.51,0.524],[8.41,10.78,0.524],[11.68,14.05,0.524]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.853,-2.182],[3.585,-0.02]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,4.06,0.523],[5.14,7.51,0.523],[8.41,10.78,0.523],[11.68,14.05,0.523]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181995-amsterdam",
  name: "Pand 12181995 (Amsterdam)",
  description: "Pand 12181995 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
