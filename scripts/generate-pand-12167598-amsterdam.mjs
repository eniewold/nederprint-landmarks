// Pand 12167598 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167598",
  origin: [121049.11,486229.6],
  groundHeight: 43.589,
  groundSamplePoints: [[0.536,2.43],[1.802,2.148],[-0.731,2.711],[0.764,3.455]],
  groundNapM: 0.599,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121043,486224,121055,486235&WIDTH=24&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.285,-1.665,10.094],
      [2.775,0.55,10.094],
      [-2.29,1.675,10.094],
      [-2.29,1.675,-0.55],
      [2.775,0.55,-0.55],
      [2.285,-1.665,-0.55],
      [-2.785,-0.54,10.094],
      [-2.785,-0.54,-0.55],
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
    line: [[2.776,0.549],[-2.29,1.675]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.62,0.564],[4.7,6.61,0.564],[7.51,9.41,0.564]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12167598-amsterdam",
  name: "Pand 12167598 (Amsterdam)",
  description: "Pand 12167598 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: [],
});
