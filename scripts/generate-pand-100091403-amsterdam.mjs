// Pand 100091403 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100091403",
  origin: [121757.79,487893.16],
  groundHeight: 44.673,
  groundSamplePoints: [[2.204,-1.969],[1.168,-3.131],[3.24,-0.806],[2.988,-2.667]],
  groundNapM: 1.683,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121751,487886,121765,487900&WIDTH=28&HEIGHT=28&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [0.935,3.145,2.421],
      [0.68,3.1,2.421],
      [1.245,3.045,2.421],
      [1.245,3.045,-0.55],
      [0.68,3.1,-0.55],
      [0.935,3.145,-0.55],
      [0.35,2.86,2.421],
      [0.35,2.86,-0.55],
      [3.27,1.255,2.421],
      [3.27,1.255,-0.55],
      [-2.84,-0.715,2.421],
      [-0.875,-3.395,2.421],
      [-0.875,-3.395,-0.55],
      [-2.84,-0.715,-0.55],
      [-3.02,-1.135,2.421],
      [-2.825,-1.66,2.421],
      [-2.825,-1.66,-0.55],
      [-3.02,-1.135,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [8,2,6],
      [7,3,9],
      [10,11,6],
      [7,12,13],
      [8,6,11],
      [12,7,9],
      [10,14,15],
      [16,17,13],
      [11,10,15],
      [16,13,12],
      [3,5,2],
      [2,5,0],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [9,3,8],
      [8,3,2],
      [7,13,6],
      [6,13,10],
      [12,9,11],
      [11,9,8],
      [13,17,10],
      [10,17,14],
      [17,16,14],
      [14,16,15],
      [16,12,15],
      [15,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.876,-3.395],[3.268,1.254]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.74,0.648]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.679,3.098],[-3.019,-1.133]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.74,0.603]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-100091403-amsterdam",
  name: "Pand 100091403 (Amsterdam)",
  description: "Pand 100091403 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
