// Pand 12179947 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179947",
  origin: [121509.42,486154.68],
  groundHeight: 44.129,
  groundSamplePoints: [[0.495,2.174],[1.518,1.939],[-0.528,2.408],[0.729,3.197]],
  groundNapM: 1.139,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121504,486150,121515,486160&WIDTH=22&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.24,0.39,19.059],
      [-1.855,1.325,19.059],
      [1.845,-1.325,19.059],
      [1.845,-1.325,-0.55],
      [-1.855,1.325,-0.55],
      [2.24,0.39,-0.55],
      [-2.245,-0.39,19.059],
      [-2.245,-0.39,-0.55],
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
    line: [[2.239,0.389],[-1.853,1.327]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.47,0.72],[4.55,6.59,0.58],[7.49,9.54,0.58],[10.44,12.49,0.58],[13.39,15.43,0.58],[16.33,18.38,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179947-amsterdam",
  name: "Pand 12179947 (Amsterdam)",
  description: "Pand 12179947 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
