// Pand 12176156 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176156",
  origin: [121111.62,486295.78],
  groundHeight: 43.76,
  groundSamplePoints: [[0.576,2.538],[-0.633,2.813],[1.785,2.262],[0.81,3.561]],
  groundNapM: 0.77,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121105,486291,121118,486301&WIDTH=26&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.695,0.67,6.702],
      [-2.14,1.775,6.702],
      [2.135,-1.765,6.702],
      [2.135,-1.765,-0.55],
      [-2.14,1.775,-0.55],
      [2.695,0.67,-0.55],
      [-2.705,-0.665,6.702],
      [-2.705,-0.665,-0.55],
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
    line: [[2.694,0.67],[-2.142,1.773]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.51,0.539],[4.59,6.02,0.539]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.703,-0.663],[2.133,-1.765]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.51,0.539],[4.59,6.02,0.539]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176156-amsterdam",
  name: "Pand 12176156 (Amsterdam)",
  description: "Pand 12176156 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
