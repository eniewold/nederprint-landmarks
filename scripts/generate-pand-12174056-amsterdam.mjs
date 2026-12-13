// Pand 12174056 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174056",
  origin: [120478.12,487785.55],
  groundHeight: 44.306,
  groundSamplePoints: [[1.013,-2.885],[2.173,-2.471],[-0.147,-3.298],[1.365,-3.874]],
  groundNapM: 1.316,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120472,487780,120484,487791&WIDTH=24&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.785,2.43,7.953],
      [-2.89,0.795,7.953],
      [2.88,-0.785,7.953],
      [2.88,-0.785,-0.55],
      [-2.89,0.795,-0.55],
      [1.785,2.43,-0.55],
      [-1.76,-2.44,7.953],
      [-1.76,-2.44,-0.55],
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
    line: [[-1.76,-2.44],[2.879,-0.786]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.68,0.535],[4.87,7.27,0.535]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.784,2.43],[-2.888,0.796]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.68,0.538],[4.87,7.27,0.538]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174056-amsterdam",
  name: "Pand 12174056 (Amsterdam)",
  description: "Pand 12174056 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
