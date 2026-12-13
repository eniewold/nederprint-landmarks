// Pand 12181935 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181935",
  origin: [122236.58,487352.92],
  groundHeight: 44.788,
  groundSamplePoints: [[-1.903,-2.1],[-1.05,-2.874],[-2.756,-1.327],[-2.608,-2.878]],
  groundNapM: 1.798,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122230,487347,122243,487359&WIDTH=26&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.69,-0.45,10.176],
      [-0.72,2.64,10.176],
      [-2.7,0.445,10.176],
      [-2.7,0.445,-0.55],
      [-0.72,2.64,-0.55],
      [2.69,-0.45,-0.55],
      [0.71,-2.645,10.176],
      [0.71,-2.645,-0.55],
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
    line: [[-2.702,0.447],[0.71,-2.647]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.65,0.72],[4.73,6.66,0.58],[7.56,9.5,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181935-amsterdam",
  name: "Pand 12181935 (Amsterdam)",
  description: "Pand 12181935 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
