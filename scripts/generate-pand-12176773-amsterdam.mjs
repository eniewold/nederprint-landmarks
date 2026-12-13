// Pand 12176773 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176773",
  origin: [120731.07,488373.94],
  groundHeight: 43.647,
  groundSamplePoints: [[0.583,-2.224],[0.098,-2.351],[1.067,-2.098],[0.848,-3.24]],
  groundNapM: 0.657,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120726,488369,120736,488379&WIDTH=20&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-1.21,0.665,21.597],
      [-0.725,-1.17,21.597],
      [0.73,1.175,21.597],
      [0.73,1.175,-0.55],
      [-0.725,-1.17,-0.55],
      [-1.21,0.665,-0.55],
      [1.21,-0.665,21.597],
      [1.21,-0.665,-0.55],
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
    line: [[0.73,1.175],[-1.21,0.665]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.94,0.72],[4.13,6.08,0.65],[7.09,9.05,0.65],[10.06,12.02,0.65],[13.03,14.98,0.65],[15.99,17.95,0.65],[18.96,20.92,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176773-amsterdam",
  name: "Pand 12176773 (Amsterdam)",
  description: "Pand 12176773 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: [],
});
