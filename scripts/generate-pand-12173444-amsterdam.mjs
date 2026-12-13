// Pand 12173444 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173444",
  origin: [120552.12,487975.11],
  groundHeight: 43.475,
  groundSamplePoints: [[-0.333,2.95],[-0.626,3.958],[-0.647,2.859],[-0.94,3.867]],
  groundNapM: 0.485,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120548,487970,120557,487980&WIDTH=18&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [0.36,1.745,4.55],
      [-0.9,1.38,4.55],
      [0.895,-1.38,4.55],
      [0.895,-1.38,-0.55],
      [-0.9,1.38,-0.55],
      [0.36,1.745,-0.55],
      [-0.36,-1.745,4.55],
      [-0.36,-1.745,-0.55],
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
    line: [[-0.9,1.38],[-0.36,-1.745]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.87,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173444-amsterdam",
  name: "Pand 12173444 (Amsterdam)",
  description: "Pand 12173444 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
