// Pand 12176360 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176360",
  origin: [120912.73,487544.82],
  groundHeight: 44.113,
  groundSamplePoints: [[-1.341,-2.345],[-0.07,-3.071],[-2.612,-1.619],[-1.861,-3.257]],
  groundNapM: 1.123,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120906,487539,120919,487551&WIDTH=26&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-1.875,2.615,12.262],
      [-3.215,0.28,12.262],
      [1.87,-2.625,12.262],
      [1.87,-2.625,-0.55],
      [-3.215,0.28,-0.55],
      [-1.875,2.615,-0.55],
      [3.205,-0.285,12.262],
      [3.205,-0.285,-0.55],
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
    line: [[-3.213,0.279],[1.871,-2.625]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.28,0.622],[4.36,6.17,0.58],[7.07,8.88,0.58],[9.78,11.58,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.206,-0.287],[-1.877,2.617]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.28,0.622],[4.36,6.17,0.58],[7.07,8.88,0.58],[9.78,11.58,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176360-amsterdam",
  name: "Pand 12176360 (Amsterdam)",
  description: "Pand 12176360 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
