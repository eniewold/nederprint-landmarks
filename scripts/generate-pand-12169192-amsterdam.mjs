// Pand 12169192 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169192",
  origin: [120848.97,487008.16],
  groundHeight: 43.697,
  groundSamplePoints: [[3.338,-0.211],[3.422,1.088],[3.253,-1.51],[4.386,-0.279]],
  groundNapM: 0.707,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120843,487002,120855,487014&WIDTH=24&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [0.171,2.604,11.776],
      [-1.815,2.73,12.159],
      [0.0,0.006,12.037],
      [0.0,0.006,-0.55],
      [-1.815,2.73,-0.55],
      [0.171,2.604,-0.55],
      [-1.983,0.135,12.116],
      [-1.983,0.135,-0.55],
      [-1.737,-2.493,10.599],
      [-1.737,-2.493,-0.55],
      [1.989,-0.126,10.567],
      [1.989,-0.126,-0.55],
      [2.16,2.475,11.346],
      [2.16,2.475,-0.55],
      [-0.168,-2.592,9.275],
      [-0.168,-2.592,-0.55],
      [-2.154,-2.466,10.599],
      [-2.154,-2.466,-0.55],
      [1.821,-2.721,9.864],
      [1.821,-2.721,-0.55],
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
      [6,16,8],
      [9,17,7],
      [14,2,8],
      [9,3,15],
      [18,10,14],
      [15,11,19],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [11,13,10],
      [10,13,12],
      [13,5,12],
      [12,5,0],
      [7,17,6],
      [6,17,16],
      [17,9,16],
      [16,9,8],
      [9,15,8],
      [8,15,14],
      [15,19,14],
      [14,19,18],
      [19,11,18],
      [18,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.822,-2.722],[2.159,2.474]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.61,0.566],[4.69,6.59,0.566],[7.49,9.39,0.566]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12169192-amsterdam",
  name: "Pand 12169192 (Amsterdam)",
  description: "Pand 12169192 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
