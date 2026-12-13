// Pand 12173535 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173535",
  origin: [120322.52,486765.71],
  groundHeight: 43.693,
  groundSamplePoints: [[-2.872,-1.192],[-0.303,-7.366],[-5.441,4.982],[-3.841,-1.595]],
  groundNapM: 0.703,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120312,486749,120333,486782&WIDTH=42&HEIGHT=66&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-3.515,13.03,3.05],
      [-6.765,11.675,3.05],
      [6.76,-11.67,3.05],
      [6.76,-11.67,-0.55],
      [-6.765,11.675,-0.55],
      [-3.515,13.03,-0.55],
      [3.51,-13.02,3.05],
      [3.51,-13.02,-0.55],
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
    line: [[-6.763,11.675],[3.512,-13.022]],
    margin: 0.44,
    bays: 12,
    entrance: 0,
    storeys: [[0.53,2.37,0.564]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[6.762,-11.67],[-3.516,13.032]],
    margin: 0.44,
    bays: 12,
    entrance: -1,
    storeys: [[0.53,2.37,0.564]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173535-amsterdam",
  name: "Pand 12173535 (Amsterdam)",
  description: "Pand 12173535 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 12 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
