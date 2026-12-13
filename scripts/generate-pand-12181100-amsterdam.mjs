// Pand 12181100 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181100",
  origin: [122525.21,486166.83],
  groundHeight: 43.578,
  groundSamplePoints: [[-2.314,-1.331],[-2.456,-0.895],[-2.172,-1.768],[-3.312,-1.656]],
  groundNapM: 0.588,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122520,486162,122530,486172&WIDTH=20&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-0.345,1.865,2.499],
      [-1.315,-0.04,2.499],
      [1.44,-1.075,2.499],
      [1.44,-1.075,-0.55],
      [-1.315,-0.04,-0.55],
      [-0.345,1.865,-0.55],
      [-0.745,-1.785,2.499],
      [-0.745,-1.785,-0.55],
      [0.405,2.105,2.499],
      [0.405,2.105,-0.55],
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
    line: [[-0.345,1.865],[-1.315,-0.04]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.82,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181100-amsterdam",
  name: "Pand 12181100 (Amsterdam)",
  description: "Pand 12181100 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: [],
});
