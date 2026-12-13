// Pand 12180904 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180904",
  origin: [122122.47,486311.6],
  groundHeight: 44.032,
  groundSamplePoints: [[0.96,-3.064],[-0.031,-3.374],[1.95,-2.753],[1.274,-4.065]],
  groundNapM: 1.042,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122116,486306,122129,486318&WIDTH=26&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.42,2.4,3.654],
      [-2.54,1.16,3.654],
      [-1.425,-2.395,3.654],
      [-1.425,-2.395,-0.55],
      [-2.54,1.16,-0.55],
      [1.42,2.4,-0.55],
      [2.535,-1.155,3.654],
      [2.535,-1.155,-0.55],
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
    line: [[-1.425,-2.397],[2.536,-1.154]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.97,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.536,-1.154],[1.419,2.401]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.97,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.419,2.401],[-2.541,1.158]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.97,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.541,1.158],[-1.425,-2.397]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.97,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180904-amsterdam",
  name: "Pand 12180904 (Amsterdam)",
  description: "Pand 12180904 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
