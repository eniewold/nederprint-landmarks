// Pand 100092260 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100092260",
  origin: [120822.1,488245.97],
  groundHeight: 43.455,
  groundSamplePoints: [[-2.841,-0.578],[-2.741,-1.029],[-2.94,-0.127],[-3.866,-0.805]],
  groundNapM: 0.465,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120817,488241,120827,488251&WIDTH=20&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-1.325,-1.19,3.684],
      [1.76,-0.42,3.684],
      [-0.245,0.74,3.684],
      [-0.245,0.74,-0.55],
      [1.76,-0.42,-0.55],
      [-1.325,-1.19,-0.55],
      [1.385,1.135,3.684],
      [1.385,1.135,-0.55],
      [-1.72,0.615,3.684],
      [-1.72,0.615,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [2,8,0],
      [5,9,3],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [6,3,2],
      [3,9,2],
      [2,9,8],
      [9,5,8],
      [8,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.325,-1.19],[1.76,-0.42]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.0,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-100092260-amsterdam",
  name: "Pand 100092260 (Amsterdam)",
  description: "Pand 100092260 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
