// Pand 12174138 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174138",
  origin: [120732.56,487418.28],
  groundHeight: 44.417,
  groundSamplePoints: [[1.757,-0.106],[1.725,-0.645],[1.789,0.433],[1.227,0.196]],
  groundNapM: 1.427,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120728,487412,120738,487425&WIDTH=20&HEIGHT=26&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-1.39,-2.975,19.842],
      [1.295,-3.135,19.842],
      [0.345,-1.105,19.842],
      [0.345,-1.105,-0.55],
      [1.295,-3.135,-0.55],
      [-1.39,-2.975,-0.55],
      [1.415,-1.17,19.842],
      [1.415,-1.17,-0.55],
      [0.475,1.055,19.842],
      [1.54,0.99,19.842],
      [1.66,2.955,19.842],
      [1.66,2.955,-0.55],
      [1.54,0.99,-0.55],
      [0.475,1.055,-0.55],
      [-1.025,3.13,19.842],
      [-1.025,3.13,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [8,9,10],
      [11,12,13],
      [14,8,10],
      [11,13,15],
      [8,0,2],
      [3,5,13],
      [0,8,14],
      [15,13,5],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [6,3,2],
      [13,12,8],
      [8,12,9],
      [12,11,9],
      [9,11,10],
      [11,15,10],
      [10,15,14],
      [3,13,2],
      [2,13,8],
      [15,5,14],
      [14,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.345,-1.105],[0.475,1.055]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.63,0.72],[4.71,6.88,0.58],[7.78,9.95,0.58],[10.85,13.02,0.58],[13.92,16.09,0.58],[16.99,19.16,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174138-amsterdam",
  name: "Pand 12174138 (Amsterdam)",
  description: "Pand 12174138 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
