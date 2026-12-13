// Pand 12180124 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180124",
  origin: [121512.03,486141.99],
  groundHeight: 43.77,
  groundSamplePoints: [[-2.295,0.527],[-2.535,-0.524],[-2.054,1.578],[-3.318,0.761]],
  groundNapM: 0.78,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121507,486136,121517,486148&WIDTH=20&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-0.5,2.325,3.18],
      [-1.46,-1.875,3.18],
      [1.455,1.88,3.18],
      [1.455,1.88,-0.55],
      [-1.46,-1.875,-0.55],
      [-0.5,2.325,-0.55],
      [0.495,-2.325,3.18],
      [0.495,-2.325,-0.55],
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
    line: [[-0.498,2.327],[-1.46,-1.876]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.5,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.495,-2.324],[1.457,1.879]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.5,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180124-amsterdam",
  name: "Pand 12180124 (Amsterdam)",
  description: "Pand 12180124 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
