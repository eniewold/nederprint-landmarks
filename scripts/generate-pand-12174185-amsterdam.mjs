// Pand 12174185 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174185",
  origin: [120438.66,487482.19],
  groundHeight: 43.515,
  groundSamplePoints: [[2.231,0.525],[2.642,-0.596],[1.82,1.645],[3.217,0.886]],
  groundNapM: 0.525,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120433,487476,120444,487488&WIDTH=22&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [0.155,-1.065,7.379],
      [0.71,-2.575,7.379],
      [1.785,-2.18,7.379],
      [1.785,-2.18,-0.55],
      [0.71,-2.575,-0.55],
      [0.155,-1.065,-0.55],
      [0.14,2.3,7.379],
      [0.14,2.3,-0.55],
      [-1.775,1.6,7.379],
      [-1.775,1.6,-0.55],
      [-0.685,-1.37,7.379],
      [-0.685,-1.37,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [6,8,0],
      [5,9,7],
      [10,0,8],
      [9,5,11],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,9,6],
      [6,9,8],
      [9,11,8],
      [8,11,10],
      [11,5,10],
      [10,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.786,-2.182],[0.141,2.301]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.94,0.517],[5.02,6.7,0.517]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174185-amsterdam",
  name: "Pand 12174185 (Amsterdam)",
  description: "Pand 12174185 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
