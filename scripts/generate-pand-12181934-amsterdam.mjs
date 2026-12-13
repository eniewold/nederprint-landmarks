// Pand 12181934 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181934",
  origin: [122233.26,487355.92],
  groundHeight: 44.539,
  groundSamplePoints: [[-1.897,-2.095],[-2.701,-1.366],[-1.093,-2.824],[-2.602,-2.873]],
  groundNapM: 1.549,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122227,487350,122239,487362&WIDTH=24&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-0.61,2.555,4.849],
      [-2.6,0.365,4.849],
      [2.6,-0.36,4.849],
      [2.6,-0.36,-0.55],
      [-2.6,0.365,-0.55],
      [-0.61,2.555,-0.55],
      [0.62,-2.555,4.849],
      [0.62,-2.555,-0.55],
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
    line: [[-2.598,0.363],[0.618,-2.553]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.17,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181934-amsterdam",
  name: "Pand 12181934 (Amsterdam)",
  description: "Pand 12181934 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
