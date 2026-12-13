// Pand 12174871 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174871",
  origin: [120712.6,487142.33],
  groundHeight: 43.86,
  groundSamplePoints: [[-3.322,0.204],[-3.284,0.821],[-3.36,-0.413],[-4.37,0.269]],
  groundNapM: 0.87,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120707,487137,120718,487147&WIDTH=22&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.045,1.11,15.187],
      [-1.9,1.355,15.187],
      [-2.05,-1.115,15.187],
      [-2.05,-1.115,-0.55],
      [-1.9,1.355,-0.55],
      [2.045,1.11,-0.55],
      [1.895,-1.355,15.187],
      [1.895,-1.355,-0.55],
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
    line: [[-1.9,1.355],[-2.05,-1.115]],
    margin: 0.4,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.17,0.72],[5.25,7.74,0.58],[8.64,11.12,0.58],[12.02,14.51,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174871-amsterdam",
  name: "Pand 12174871 (Amsterdam)",
  description: "Pand 12174871 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
