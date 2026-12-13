// Pand 100093731 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100093731",
  origin: [122940.48,487371.64],
  groundHeight: 43.507,
  groundSamplePoints: [[2.154,-2.095],[1.578,-2.693],[2.73,-1.497],[2.91,-2.824]],
  groundNapM: 0.517,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122935,487366,122946,487377&WIDTH=22&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-2.335,-0.045,3.487],
      [0.03,-2.355,3.487],
      [2.335,0.035,3.487],
      [2.335,0.035,-0.55],
      [0.03,-2.355,-0.55],
      [-2.335,-0.045,-0.55],
      [-0.04,2.355,3.487],
      [-0.04,2.355,-0.55],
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
    line: [[0.03,-2.355],[2.335,0.035]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.81,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.335,0.035],[-0.04,2.355]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.81,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.04,2.355],[-2.335,-0.045]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.81,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.335,-0.045],[0.03,-2.355]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.81,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-100093731-amsterdam",
  name: "Pand 100093731 (Amsterdam)",
  description: "Pand 100093731 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
