// Pand 12174689 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174689",
  origin: [120712.6,487137.95],
  groundHeight: 43.688,
  groundSamplePoints: [[3.048,-0.189],[3.145,1.375],[2.951,-1.753],[4.096,-0.254]],
  groundNapM: 0.698,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120707,487131,120718,487145&WIDTH=22&HEIGHT=28&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-0.201,-3.129,1.773],
      [1.506,-3.234,2.475],
      [-0.006,0.0,10.821],
      [-0.006,0.0,-0.55],
      [1.506,-3.234,-0.55],
      [-0.201,-3.129,-0.55],
      [1.701,-0.105,11.673],
      [1.701,-0.105,-0.55],
      [0.189,3.129,13.998],
      [0.189,3.129,-0.55],
      [-1.71,0.105,11.479],
      [-1.71,0.105,-0.55],
      [-1.905,-3.024,1.65],
      [-1.905,-3.024,-0.55],
      [-1.515,3.234,13.78],
      [-1.515,3.234,-0.55],
      [1.896,3.024,13.84],
      [1.896,3.024,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [8,2,6],
      [7,3,9],
      [10,0,2],
      [3,5,11],
      [12,0,10],
      [11,5,13],
      [14,10,2],
      [3,11,15],
      [16,8,6],
      [7,9,17],
      [14,2,8],
      [9,3,15],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [11,13,10],
      [10,13,12],
      [13,5,12],
      [12,5,0],
      [15,11,14],
      [14,11,10],
      [7,17,6],
      [6,17,16],
      [17,9,16],
      [16,9,8],
      [9,15,8],
      [8,15,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.507,-3.234],[1.894,3.023]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.49,0.651],[3.68,4.88,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.517,3.234],[-1.903,-3.024]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.27,0.651],[3.34,4.44,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174689-amsterdam",
  name: "Pand 12174689 (Amsterdam)",
  description: "Pand 12174689 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
