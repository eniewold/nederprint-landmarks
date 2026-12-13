// Pand 12170852 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170852",
  origin: [122250.12,486187.91],
  groundHeight: 45.269,
  groundSamplePoints: [[-0.741,2.384],[0.728,2.843],[-2.211,1.926],[-1.054,3.387]],
  groundNapM: 2.279,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122243,486182,122257,486193&WIDTH=28&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.6,2.01,4.078],
      [-3.28,0.18,4.078],
      [-2.595,-2.015,4.078],
      [-2.595,-2.015,-0.55],
      [-3.28,0.18,-0.55],
      [2.6,2.01,-0.55],
      [3.285,-0.18,4.078],
      [3.285,-0.18,-0.55],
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
    line: [[2.6,2.012],[-3.279,0.179]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.4,0.644]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.594,-2.016],[3.283,-0.181]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.4,0.644]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170852-amsterdam",
  name: "Pand 12170852 (Amsterdam)",
  description: "Pand 12170852 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
