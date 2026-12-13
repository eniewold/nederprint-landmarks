// Pand 12176854 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176854",
  origin: [120857.64,487208.33],
  groundHeight: 44.131,
  groundSamplePoints: [[-3.634,0.235],[-3.724,-1.128],[-3.544,1.599],[-4.682,0.305]],
  groundNapM: 1.141,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120852,487202,120864,487215&WIDTH=24&HEIGHT=26&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [0.003,-0.003,1.65],
      [2.109,-2.88,10.12],
      [2.289,-0.153,4.876],
      [2.289,-0.153,-0.55],
      [2.109,-2.88,-0.55],
      [0.003,-0.003,-0.55],
      [0.183,2.721,1.65],
      [0.183,2.721,-0.55],
      [-0.177,-2.73,12.873],
      [-0.177,-2.73,-0.55],
      [-2.286,0.147,1.65],
      [-2.286,0.147,-0.55],
      [-2.466,-2.58,14.985],
      [-2.466,-2.58,-0.55],
      [2.469,2.571,5.557],
      [2.469,2.571,-0.55],
      [-2.106,2.874,1.65],
      [-2.106,2.874,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [8,1,0],
      [5,4,9],
      [10,8,0],
      [5,9,11],
      [12,8,10],
      [11,9,13],
      [6,10,0],
      [5,11,7],
      [14,6,2],
      [3,7,15],
      [6,16,10],
      [11,17,7],
      [4,3,1],
      [1,3,2],
      [9,4,8],
      [8,4,1],
      [11,13,10],
      [10,13,12],
      [13,9,12],
      [12,9,8],
      [3,15,2],
      [2,15,14],
      [15,7,14],
      [14,7,6],
      [7,17,6],
      [6,17,16],
      [17,11,16],
      [16,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.11,-2.882],[2.47,2.57]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.32,0.59]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176854-amsterdam",
  name: "Pand 12176854 (Amsterdam)",
  description: "Pand 12176854 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
