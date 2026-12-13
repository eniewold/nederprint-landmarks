// Pand 12179258 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179258",
  origin: [121413.36,486177.06],
  groundHeight: 44.124,
  groundSamplePoints: [[-3.361,0.771],[-3.461,0.332],[-3.26,1.209],[-4.384,1.005]],
  groundNapM: 1.134,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121408,486172,121419,486182&WIDTH=22&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.235,0.41,2.58],
      [-1.845,1.345,2.58],
      [-2.245,-0.41,2.58],
      [-2.245,-0.41,-0.55],
      [-1.845,1.345,-0.55],
      [2.235,0.41,-0.55],
      [1.835,-1.345,2.58],
      [1.835,-1.345,-0.55],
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
    line: [[2.237,0.411],[-1.844,1.346]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.9,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179258-amsterdam",
  name: "Pand 12179258 (Amsterdam)",
  description: "Pand 12179258 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
