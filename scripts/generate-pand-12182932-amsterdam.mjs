// Pand 12182932 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182932",
  origin: [122315.29,486430.75],
  groundHeight: 44.061,
  groundSamplePoints: [[-0.656,2.259],[-1.857,1.911],[0.544,2.607],[-0.949,3.268]],
  groundNapM: 1.071,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122309,486426,122321,486436&WIDTH=24&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.12,1.66,6.252],
      [-2.68,0.265,6.252],
      [2.68,-0.26,6.252],
      [2.68,-0.26,-0.55],
      [-2.68,0.265,-0.55],
      [2.12,1.66,-0.55],
      [-2.125,-1.655,6.252],
      [-2.125,-1.655,-0.55],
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
    line: [[2.121,1.659],[-2.681,0.266]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.83,0.544],[4.02,5.57,0.544]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.123,-1.654],[2.679,-0.261]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.83,0.544],[4.02,5.57,0.544]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182932-amsterdam",
  name: "Pand 12182932 (Amsterdam)",
  description: "Pand 12182932 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
