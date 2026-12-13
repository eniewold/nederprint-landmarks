// Pand 12182645 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182645",
  origin: [122344.2,486868.43],
  groundHeight: 44.209,
  groundSamplePoints: [[-2.77,-2.109],[-3.225,-1.411],[-2.316,-2.807],[-3.65,-2.682]],
  groundNapM: 1.219,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122338,486862,122350,486874&WIDTH=24&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.47,0.63,5.289],
      [1.265,2.505,5.289],
      [-2.55,0.025,5.289],
      [-2.55,0.025,-0.55],
      [1.265,2.505,-0.55],
      [2.47,0.63,-0.55],
      [-0.73,-2.77,5.289],
      [-0.73,-2.77,-0.55],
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
    line: [[-2.55,0.025],[-0.73,-2.77]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.35,0.72],[3.51,4.61,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.264,2.507],[-2.548,0.024]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.35,0.72],[3.51,4.61,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182645-amsterdam",
  name: "Pand 12182645 (Amsterdam)",
  description: "Pand 12182645 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
