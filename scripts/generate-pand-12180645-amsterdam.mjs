// Pand 12180645 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180645",
  origin: [123134.84,487416.44],
  groundHeight: 45.006,
  groundSamplePoints: [[-1.665,-1.548],[-0.938,-2.328],[-2.392,-0.769],[-2.433,-2.264]],
  groundNapM: 2.016,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=123129,487411,123140,487422&WIDTH=22&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-2.13,0.93,25.951],
      [0.775,-2.185,25.951],
      [-0.78,2.19,25.951],
      [-0.78,2.19,-0.55],
      [0.775,-2.185,-0.55],
      [-2.13,0.93,-0.55],
      [2.125,-0.93,25.951],
      [2.125,-0.93,-0.55],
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
    line: [[-2.132,0.932],[0.777,-2.187]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.57,0.72],[4.65,6.83,0.58],[7.73,9.9,0.58],[10.8,12.97,0.58],[13.87,16.05,0.58],[16.95,19.12,0.58],[20.02,22.2,0.58],[23.1,25.27,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.127,-0.928],[-0.781,2.191]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.57,0.72],[4.65,6.83,0.58],[7.73,9.9,0.58],[10.8,12.97,0.58],[13.87,16.05,0.58],[16.95,19.12,0.58],[20.02,22.2,0.58],[23.1,25.27,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180645-amsterdam",
  name: "Pand 12180645 (Amsterdam)",
  description: "Pand 12180645 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
