// Pand 12173606 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173606",
  origin: [120714.09,487158.71],
  groundHeight: 44.285,
  groundSamplePoints: [[0.14,2.339],[-0.608,2.385],[0.889,2.293],[0.205,3.387]],
  groundNapM: 1.295,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120709,487154,120719,487163&WIDTH=20&HEIGHT=18&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.555,0.9,17.692],
      [-1.44,1.085,17.692],
      [-1.565,-0.9,17.692],
      [-1.565,-0.9,-0.55],
      [-1.44,1.085,-0.55],
      [1.555,0.9,-0.55],
      [1.43,-1.095,17.692],
      [1.43,-1.095,-0.55],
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
    line: [[1.555,0.9],[-1.44,1.085]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.91,0.72],[4.99,7.32,0.58],[8.22,10.55,0.58],[11.45,13.78,0.58],[14.68,17.01,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173606-amsterdam",
  name: "Pand 12173606 (Amsterdam)",
  description: "Pand 12173606 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: [],
});
