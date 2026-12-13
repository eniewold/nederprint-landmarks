// Pand 12173013 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173013",
  origin: [120757.93,488290.71],
  groundHeight: 43.599,
  groundSamplePoints: [[-0.534,2.289],[1.389,2.737],[-2.458,1.842],[-0.772,3.312]],
  groundNapM: 0.609,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120750,488285,120766,488296&WIDTH=32&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [3.62,1.87,5.273],
      [-4.075,0.08,5.273],
      [4.07,-0.08,5.273],
      [4.07,-0.08,-0.55],
      [-4.075,0.08,-0.55],
      [3.62,1.87,-0.55],
      [-3.62,-1.87,5.273],
      [-3.62,-1.87,-0.55],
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
    line: [[3.619,1.87],[-4.075,0.079]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.34,0.598],[3.49,4.59,0.598]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.622,-1.869],[4.072,-0.078]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.34,0.598],[3.49,4.59,0.598]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173013-amsterdam",
  name: "Pand 12173013 (Amsterdam)",
  description: "Pand 12173013 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
