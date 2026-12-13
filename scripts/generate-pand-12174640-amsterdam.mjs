// Pand 12174640 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174640",
  origin: [120317.85,487443.73],
  groundHeight: 43.193,
  groundSamplePoints: [[-0.907,2.386],[-2.327,1.847],[0.514,2.925],[-1.279,3.368]],
  groundNapM: 0.203,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120311,487438,120325,487449&WIDTH=28&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.415,2.2,6.144],
      [-3.27,0.045,6.144],
      [3.245,-0.09,6.144],
      [3.245,-0.09,-0.55],
      [-3.27,0.045,-0.55],
      [2.415,2.2,-0.55],
      [-2.465,-2.17,6.144],
      [-2.465,-2.17,-0.55],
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
    line: [[2.413,2.202],[-3.269,0.046]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.16,0.638],[4.24,5.46,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174640-amsterdam",
  name: "Pand 12174640 (Amsterdam)",
  description: "Pand 12174640 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
