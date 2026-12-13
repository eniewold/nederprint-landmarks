// Pand 12177451 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177451",
  origin: [120977.04,486597.48],
  groundHeight: 44.067,
  groundSamplePoints: [[1.849,-1.736],[1.379,-2.237],[2.319,-1.235],[2.615,-2.455]],
  groundNapM: 1.077,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120972,486592,120982,486603&WIDTH=20&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [0.08,1.81,5.736],
      [-1.8,-0.195,5.736],
      [1.805,0.19,5.736],
      [1.805,0.19,-0.55],
      [-1.8,-0.195,-0.55],
      [0.08,1.81,-0.55],
      [-0.075,-1.815,5.736],
      [-0.075,-1.815,-0.55],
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
    line: [[-0.075,-1.815],[1.805,0.19]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.91,0.72],[3.96,5.06,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177451-amsterdam",
  name: "Pand 12177451 (Amsterdam)",
  description: "Pand 12177451 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
