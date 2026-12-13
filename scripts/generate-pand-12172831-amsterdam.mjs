// Pand 12172831 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172831",
  origin: [120761.51,488574.37],
  groundHeight: 45.052,
  groundSamplePoints: [[-2.395,2.231],[-3.213,1.329],[-1.577,3.134],[-3.173,2.937]],
  groundNapM: 2.062,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120755,488568,120768,488581&WIDTH=26&HEIGHT=26&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.644,1.794,1.65],
      [0.24,3.129,1.65],
      [-1.422,1.296,8.722],
      [-1.422,1.296,-0.55],
      [0.24,3.129,-0.55],
      [1.644,1.794,-0.55],
      [-0.021,-0.003,10.719],
      [-0.021,-0.003,-0.55],
      [-3.03,-0.48,10.772],
      [-3.03,-0.48,-0.55],
      [3.051,0.459,3.026],
      [3.051,0.459,-0.55],
      [-1.674,-1.788,12.064],
      [1.404,-1.32,11.994],
      [1.404,-1.32,-0.55],
      [-1.674,-1.788,-0.55],
      [-0.279,-3.135,12.721],
      [-0.279,-3.135,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [8,6,2],
      [3,7,9],
      [10,0,6],
      [7,5,11],
      [12,13,6],
      [7,14,15],
      [10,6,13],
      [14,7,11],
      [12,6,8],
      [9,7,15],
      [16,13,12],
      [15,14,17],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,9,2],
      [2,9,8],
      [11,5,10],
      [10,5,0],
      [14,11,13],
      [13,11,10],
      [9,15,8],
      [8,15,12],
      [15,17,12],
      [12,17,16],
      [17,14,16],
      [16,14,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.242,3.131],[-3.031,-0.481]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.79,0.529]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.048,0.46],[0.242,3.131]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.48,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172831-amsterdam",
  name: "Pand 12172831 (Amsterdam)",
  description: "Pand 12172831 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
