// Pand 12180542 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180542",
  origin: [123287.83,487032.69],
  groundHeight: 43.802,
  groundSamplePoints: [[1.769,-1.785],[2.767,-0.803],[0.772,-2.768],[2.506,-2.534]],
  groundNapM: 0.812,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=123282,487026,123294,487039&WIDTH=24&HEIGHT=26&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-2.81,-1.135,8.162],
      [-1.175,-2.79,8.162],
      [1.18,2.795,8.162],
      [1.18,2.795,-0.55],
      [-1.175,-2.79,-0.55],
      [-2.81,-1.135,-0.55],
      [2.815,1.14,8.162],
      [2.815,1.14,-0.55],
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
    line: [[-1.173,-2.788],[2.817,1.141]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.36,0.602],[5.44,7.48,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.178,2.796],[-2.812,-1.133]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.36,0.602],[5.44,7.48,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180542-amsterdam",
  name: "Pand 12180542 (Amsterdam)",
  description: "Pand 12180542 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250130_0915_Track10_Sphere_00069/equirectangular/panorama_4000.jpg","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
