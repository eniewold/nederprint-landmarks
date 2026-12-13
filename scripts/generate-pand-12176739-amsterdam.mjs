// Pand 12176739 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176739",
  origin: [120855.19,487122.68],
  groundHeight: 45.13,
  groundSamplePoints: [[2.258,-0.153],[2.158,-1.655],[2.357,1.349],[3.305,-0.222]],
  groundNapM: 2.14,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120851,487116,120860,487129&WIDTH=18&HEIGHT=26&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.11,2.94,15.305],
      [-0.71,3.06,15.305],
      [0.71,-3.065,15.305],
      [0.71,-3.065,-0.55],
      [-0.71,3.06,-0.55],
      [1.11,2.94,-0.55],
      [-1.105,-2.945,15.305],
      [-1.105,-2.945,-0.55],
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
    line: [[0.712,-3.067],[1.109,2.939]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.2,0.634],[5.28,7.8,0.58],[8.7,11.21,0.58],[12.11,14.62,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176739-amsterdam",
  name: "Pand 12176739 (Amsterdam)",
  description: "Pand 12176739 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
