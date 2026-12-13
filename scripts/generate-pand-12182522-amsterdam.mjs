// Pand 12182522 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182522",
  origin: [122039.25,487020.63],
  groundHeight: 44.739,
  groundSamplePoints: [[1.13,-1.73],[2.369,-0.885],[-0.109,-2.574],[1.722,-2.597]],
  groundNapM: 1.749,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122033,487015,122046,487026&WIDTH=26&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.85,1.075,11.444],
      [2.005,2.315,11.444],
      [-2.88,-1.17,11.444],
      [-2.88,-1.17,-0.55],
      [2.005,2.315,-0.55],
      [2.85,1.075,-0.55],
      [-2.11,-2.305,11.444],
      [-2.11,-2.305,-0.55],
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
    line: [[-2.108,-2.303],[2.848,1.075]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.16,0.633],[5.24,7.55,0.58],[8.45,10.76,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182522-amsterdam",
  name: "Pand 12182522 (Amsterdam)",
  description: "Pand 12182522 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
