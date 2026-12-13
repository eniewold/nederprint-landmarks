// Pand 12181268 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181268",
  origin: [122461.27,486303.92],
  groundHeight: 44.023,
  groundSamplePoints: [[0.595,-2.014],[1.432,-1.765],[-0.243,-2.263],[0.894,-3.02]],
  groundNapM: 1.033,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122456,486299,122467,486309&WIDTH=22&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.46,1.215,3.655],
      [-1.89,0.22,3.655],
      [1.885,-0.22,3.655],
      [1.885,-0.22,-0.55],
      [-1.89,0.22,-0.55],
      [1.46,1.215,-0.55],
      [-1.465,-1.22,3.655],
      [-1.465,-1.22,-0.55],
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
    line: [[-1.465,-1.22],[1.885,-0.22]],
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
    line: [[1.46,1.215],[-1.89,0.22]],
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
  slug: "pand-12181268-amsterdam",
  name: "Pand 12181268 (Amsterdam)",
  description: "Pand 12181268 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
