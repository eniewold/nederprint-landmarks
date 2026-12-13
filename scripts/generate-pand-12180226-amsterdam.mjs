// Pand 12180226 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180226",
  origin: [121509.76,485740.12],
  groundHeight: 43.836,
  groundSamplePoints: [[-2.816,0.283],[-2.756,0.883],[-2.877,-0.318],[-3.861,0.388]],
  groundNapM: 0.846,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121505,485735,121515,485745&WIDTH=20&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.59,1.05,16.911],
      [-1.35,1.35,16.911],
      [-1.595,-1.055,16.911],
      [-1.595,-1.055,-0.55],
      [-1.35,1.35,-0.55],
      [1.59,1.05,-0.55],
      [1.35,-1.35,16.911],
      [1.35,-1.35,-0.55],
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
    line: [[-1.35,1.35],[-1.595,-1.055]],
    margin: 0.39,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.71,0.72],[4.79,6.97,0.58],[7.87,10.06,0.58],[10.96,13.15,0.58],[14.05,16.23,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180226-amsterdam",
  name: "Pand 12180226 (Amsterdam)",
  description: "Pand 12180226 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
