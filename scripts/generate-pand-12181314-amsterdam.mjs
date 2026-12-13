// Pand 12181314 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181314",
  origin: [122578.48,486599.76],
  groundHeight: 43.726,
  groundSamplePoints: [[2.316,0.888],[2.457,0.328],[2.175,1.448],[3.334,1.144]],
  groundNapM: 0.736,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122573,486594,122583,486605&WIDTH=20&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-1.67,-0.66,27.671],
      [0.505,-1.915,27.671],
      [1.29,-0.56,27.671],
      [1.29,-0.56,-0.55],
      [0.505,-1.915,-0.55],
      [-1.67,-0.66,-0.55],
      [0.725,1.68,27.671],
      [0.725,1.68,-0.55],
      [-0.06,2.13,27.671],
      [-0.06,2.13,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [6,8,0],
      [5,9,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,9,6],
      [6,9,8],
      [9,5,8],
      [8,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.29,-0.56],[0.725,1.68]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.84,0.72],[4.92,7.3,0.58],[8.2,10.59,0.58],[11.49,13.87,0.58],[14.77,17.15,0.58],[18.05,20.43,0.58],[21.33,23.71,0.58],[24.61,26.99,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181314-amsterdam",
  name: "Pand 12181314 (Amsterdam)",
  description: "Pand 12181314 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
