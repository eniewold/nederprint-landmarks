// Pand 12180177 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180177",
  origin: [121326.1,486196.31],
  groundHeight: 44.281,
  groundSamplePoints: [[1.046,1.868],[1.281,2.891],[0.461,2.002],[0.696,3.025]],
  groundNapM: 1.291,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121321,486192,121331,486201&WIDTH=20&HEIGHT=18&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.33,0.42,3.22],
      [-1.01,0.955,3.22],
      [1.015,-0.945,3.22],
      [1.015,-0.945,-0.55],
      [-1.01,0.955,-0.55],
      [1.33,0.42,-0.55],
      [-1.325,-0.41,3.22],
      [-1.325,-0.41,-0.55],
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
    line: [[-1.325,-0.41],[1.015,-0.945]],
    margin: 0.39,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.54,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180177-amsterdam",
  name: "Pand 12180177 (Amsterdam)",
  description: "Pand 12180177 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
