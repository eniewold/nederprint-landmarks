// Pand 12182484 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182484",
  origin: [121925.62,485990.02],
  groundHeight: 43.45,
  groundSamplePoints: [[0.844,-2.788],[-0.375,-3.156],[2.064,-2.419],[1.148,-3.793]],
  groundNapM: 0.46,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121919,485984,121932,485996&WIDTH=26&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.99,2.23,5.363],
      [-2.895,0.78,5.363],
      [-1.985,-2.235,5.363],
      [-1.985,-2.235,-0.55],
      [-2.895,0.78,-0.55],
      [1.99,2.23,-0.55],
      [2.89,-0.76,5.363],
      [2.89,-0.76,-0.55],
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
    line: [[-1.985,-2.233],[2.892,-0.758]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.68,0.554]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.89,-0.76],[1.99,2.23]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.68,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.989,2.23],[-2.896,0.78]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.68,0.554]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.895,0.78],[-1.985,-2.235]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.68,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182484-amsterdam",
  name: "Pand 12182484 (Amsterdam)",
  description: "Pand 12182484 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
