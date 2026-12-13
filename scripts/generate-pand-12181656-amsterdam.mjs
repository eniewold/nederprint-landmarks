// Pand 12181656 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181656",
  origin: [122981.22,486347.43],
  groundHeight: 43.757,
  groundSamplePoints: [[1.321,2.265],[2.454,1.605],[0.187,2.924],[1.849,3.172]],
  groundNapM: 0.767,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122975,486342,122988,486353&WIDTH=26&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-1.625,2.415,15.993],
      [-2.905,0.21,15.993],
      [1.625,-2.425,15.993],
      [1.625,-2.425,-0.55],
      [-2.905,0.21,-0.55],
      [-1.625,2.415,-0.55],
      [2.91,-0.22,15.993],
      [2.91,-0.22,-0.55],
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
    line: [[2.909,-0.221],[-1.625,2.417]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.48,0.569],[4.56,6.57,0.569],[7.47,9.48,0.569],[10.38,12.4,0.569],[13.3,15.31,0.569]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181656-amsterdam",
  name: "Pand 12181656 (Amsterdam)",
  description: "Pand 12181656 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
