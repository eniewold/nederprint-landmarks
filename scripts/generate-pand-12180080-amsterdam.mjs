// Pand 12180080 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180080",
  origin: [121293.7,486083.52],
  groundHeight: 43.607,
  groundSamplePoints: [[0.505,2.234],[1.529,2.004],[-0.519,2.465],[0.735,3.258]],
  groundNapM: 0.617,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121288,486079,121299,486088&WIDTH=22&HEIGHT=18&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.255,0.455,2.698],
      [-1.84,1.38,2.698],
      [-2.25,-0.445,2.698],
      [-2.25,-0.445,-0.55],
      [-1.84,1.38,-0.55],
      [2.255,0.455,-0.55],
      [1.845,-1.37,2.698],
      [1.845,-1.37,-0.55],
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
    line: [[2.257,0.456],[-1.84,1.378]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.02,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.251,-0.447],[1.846,-1.369]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.02,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180080-amsterdam",
  name: "Pand 12180080 (Amsterdam)",
  description: "Pand 12180080 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
