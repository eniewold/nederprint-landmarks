// Pand 100091402 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100091402",
  origin: [121731.98,487863.99],
  groundHeight: 43.57,
  groundSamplePoints: [[-3.434,-2.693],[-4.178,-3.433],[-2.891,-3.239],[-3.635,-3.979]],
  groundNapM: 0.58,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121725,487857,121739,487871&WIDTH=28&HEIGHT=28&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.225,3.04,3.4],
      [0.655,3.095,3.4],
      [0.355,2.89,3.4],
      [0.355,2.89,-0.55],
      [0.655,3.095,-0.55],
      [1.225,3.04,-0.55],
      [3.255,1.26,3.4],
      [3.255,1.26,-0.55],
      [-0.85,-3.38,3.4],
      [-0.85,-3.38,-0.55],
      [-3.02,-1.195,3.4],
      [-2.885,-1.595,3.4],
      [-2.865,-0.775,3.4],
      [-2.865,-0.775,-0.55],
      [-2.885,-1.595,-0.55],
      [-3.02,-1.195,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [8,6,2],
      [3,7,9],
      [10,11,12],
      [13,14,15],
      [8,12,11],
      [14,13,9],
      [2,12,8],
      [9,13,3],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [7,5,6],
      [6,5,0],
      [9,7,8],
      [8,7,6],
      [13,15,12],
      [12,15,10],
      [15,14,10],
      [10,14,11],
      [14,9,11],
      [11,9,8],
      [3,13,2],
      [2,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.848,-3.378],[3.256,1.262]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.72,0.646]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.655,3.096],[-3.02,-1.195]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.72,0.606]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-100091402-amsterdam",
  name: "Pand 100091402 (Amsterdam)",
  description: "Pand 100091402 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02891/equirectangular/panorama_4000.jpg","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
