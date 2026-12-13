// Pand 12174049 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174049",
  origin: [120500.77,487788.69],
  groundHeight: 44.034,
  groundSamplePoints: [[-0.917,2.696],[-1.391,2.535],[-0.444,2.858],[-1.256,3.69]],
  groundNapM: 1.044,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120496,487783,120506,487794&WIDTH=20&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [0.465,1.74,11.739],
      [-1.43,1.095,11.739],
      [1.43,-1.1,11.739],
      [1.43,-1.1,-0.55],
      [-1.43,1.095,-0.55],
      [0.465,1.74,-0.55],
      [-0.46,-1.745,11.739],
      [-0.46,-1.745,-0.55],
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
    line: [[0.465,1.74],[-1.43,1.095]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.26,0.72],[5.34,7.75,0.58],[8.65,11.06,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174049-amsterdam",
  name: "Pand 12174049 (Amsterdam)",
  description: "Pand 12174049 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
