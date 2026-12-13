// Pand 12173603 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173603",
  origin: [120722.61,487228.39],
  groundHeight: 43.671,
  groundSamplePoints: [[4.061,-0.255],[3.975,-1.654],[4.148,1.143],[5.109,-0.32]],
  groundNapM: 0.681,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120716,487222,120729,487235&WIDTH=26&HEIGHT=26&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [0.0,-0.006,1.65],
      [2.541,-2.97,5.823],
      [2.715,-0.171,1.65],
      [2.715,-0.171,-0.55],
      [2.541,-2.97,-0.55],
      [0.0,-0.006,-0.55],
      [0.174,2.793,2.238],
      [0.174,2.793,-0.55],
      [-0.171,-2.802,4.956],
      [-0.171,-2.802,-0.55],
      [-2.88,-2.634,3.214],
      [-2.88,-2.634,-0.55],
      [0.012,2.802,2.238],
      [-2.709,0.162,4.504],
      [-2.709,0.162,-0.55],
      [0.012,2.802,-0.55],
      [2.886,2.625,1.65],
      [2.886,2.625,-0.55],
      [-2.535,2.961,3.554],
      [-2.535,2.961,-0.55],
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
      [12,13,0],
      [5,14,15],
      [10,0,13],
      [14,5,11],
      [16,6,2],
      [3,7,17],
      [12,0,6],
      [7,5,15],
      [12,18,13],
      [14,19,15],
      [4,3,1],
      [1,3,2],
      [9,4,8],
      [8,4,1],
      [11,9,10],
      [10,9,8],
      [14,11,13],
      [13,11,10],
      [3,17,2],
      [2,17,16],
      [17,7,16],
      [16,7,6],
      [7,15,6],
      [6,15,12],
      [15,19,12],
      [12,19,18],
      [19,14,18],
      [18,14,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.535,2.961],[-2.88,-2.634]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.77,0.602]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173603-amsterdam",
  name: "Pand 12173603 (Amsterdam)",
  description: "Pand 12173603 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
