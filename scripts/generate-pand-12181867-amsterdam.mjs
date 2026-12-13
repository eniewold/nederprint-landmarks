// Pand 12181867 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181867",
  origin: [122226.24,486712.48],
  groundHeight: 43.973,
  groundSamplePoints: [[1.262,2.188],[0.281,2.752],[2.242,1.624],[1.785,3.098]],
  groundNapM: 0.983,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122220,486707,122232,486718&WIDTH=24&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-1.37,2.145,19.121],
      [-2.55,0.1,19.121],
      [1.37,-2.155,19.121],
      [1.37,-2.155,-0.55],
      [-2.55,0.1,-0.55],
      [-1.37,2.145,-0.55],
      [2.55,-0.11,19.121],
      [2.55,-0.11,-0.55],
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
    line: [[2.549,-0.11],[-1.372,2.146]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.48,0.72],[4.56,6.62,0.58],[7.52,9.57,0.58],[10.47,12.53,0.58],[13.43,15.48,0.58],[16.38,18.44,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181867-amsterdam",
  name: "Pand 12181867 (Amsterdam)",
  description: "Pand 12181867 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
