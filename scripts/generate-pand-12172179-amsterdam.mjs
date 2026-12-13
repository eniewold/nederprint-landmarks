// Pand 12172179 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172179",
  origin: [120845.98,486966.37],
  groundHeight: 44.345,
  groundSamplePoints: [[-3.054,0.203],[-2.992,1.16],[-3.116,-0.754],[-4.102,0.271]],
  groundNapM: 1.355,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120841,486961,120851,486972&WIDTH=20&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-1.585,2.03,4.964],
      [-1.83,-1.8,4.964],
      [1.835,1.81,4.964],
      [1.835,1.81,-0.55],
      [-1.83,-1.8,-0.55],
      [-1.585,2.03,-0.55],
      [1.59,-2.02,4.964],
      [1.59,-2.02,-0.55],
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
    line: [[-1.583,2.03],[-1.831,-1.799]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.28,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.589,-2.021],[1.837,1.808]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.28,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.83,-1.8],[1.59,-2.02]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.28,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.835,1.81],[-1.585,2.03]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.28,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172179-amsterdam",
  name: "Pand 12172179 (Amsterdam)",
  description: "Pand 12172179 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
