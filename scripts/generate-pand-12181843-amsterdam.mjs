// Pand 12181843 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181843",
  origin: [122168.63,486387.91],
  groundHeight: 44.753,
  groundSamplePoints: [[0.796,-2.624],[-0.562,-3.033],[2.154,-2.215],[1.099,-3.629]],
  groundNapM: 1.763,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122162,486382,122175,486394&WIDTH=26&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.3,2.15,16.276],
      [-3.115,0.51,16.276],
      [-2.31,-2.15,16.276],
      [-2.31,-2.15,-0.55],
      [-3.115,0.51,-0.55],
      [2.3,2.15,-0.55],
      [3.12,-0.515,16.276],
      [3.12,-0.515,-0.55],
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
    line: [[-2.309,-2.15],[3.122,-0.513]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.55,0.608],[4.63,6.7,0.58],[7.6,9.66,0.58],[10.56,12.63,0.58],[13.53,15.6,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.302,2.149],[-3.115,0.508]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.55,0.607],[4.63,6.7,0.58],[7.6,9.66,0.58],[10.56,12.63,0.58],[13.53,15.6,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181843-amsterdam",
  name: "Pand 12181843 (Amsterdam)",
  description: "Pand 12181843 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
