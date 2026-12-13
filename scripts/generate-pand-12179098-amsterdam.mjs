// Pand 12179098 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179098",
  origin: [121474.44,485802.75],
  groundHeight: 43.864,
  groundSamplePoints: [[-2.282,0.233],[-2.398,-0.921],[-2.166,1.386],[-3.327,0.338]],
  groundNapM: 0.874,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121470,485797,121479,485809&WIDTH=18&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.165,2.215,16.508],
      [-0.705,2.405,16.508],
      [-1.17,-2.21,16.508],
      [-1.17,-2.21,-0.55],
      [-0.705,2.405,-0.55],
      [1.165,2.215,-0.55],
      [0.7,-2.4,16.508],
      [0.7,-2.4,-0.55],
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
    line: [[-0.707,2.405],[-1.171,-2.21]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.61,0.72],[4.69,6.8,0.58],[7.7,9.81,0.58],[10.71,12.82,0.58],[13.72,15.83,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.701,-2.398],[1.165,2.217]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.61,0.72],[4.69,6.8,0.58],[7.7,9.81,0.58],[10.71,12.82,0.58],[13.72,15.83,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179098-amsterdam",
  name: "Pand 12179098 (Amsterdam)",
  description: "Pand 12179098 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
