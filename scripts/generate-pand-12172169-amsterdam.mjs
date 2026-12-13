// Pand 12172169 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172169",
  origin: [120846.93,486984.34],
  groundHeight: 44.127,
  groundSamplePoints: [[0.15,2.244],[-0.598,2.293],[0.899,2.196],[0.218,3.292]],
  groundNapM: 1.137,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120842,486980,120852,486989&WIDTH=20&HEIGHT=18&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-1.435,0.995,19.3],
      [-1.55,-0.805,19.3],
      [1.56,0.8,19.3],
      [1.56,0.8,-0.55],
      [-1.55,-0.805,-0.55],
      [-1.435,0.995,-0.55],
      [1.445,-0.995,19.3],
      [1.445,-0.995,-0.55],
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
    line: [[1.56,0.8],[-1.435,0.995]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.52,0.72],[4.6,6.68,0.58],[7.58,9.67,0.58],[10.57,12.65,0.58],[13.55,15.64,0.58],[16.54,18.62,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172169-amsterdam",
  name: "Pand 12172169 (Amsterdam)",
  description: "Pand 12172169 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
