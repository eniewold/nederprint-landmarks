// Pand 12174137 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174137",
  origin: [120732.99,487412.54],
  groundHeight: 44.239,
  groundSamplePoints: [[3.324,-0.198],[3.403,1.124],[3.244,-1.521],[4.372,-0.261]],
  groundNapM: 1.249,
  source: "BAG en AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [0.156,2.646,4.2],
      [-1.821,2.766,4.2],
      [-1.98,0.12,2.765],
      [-1.98,0.12,-0.55],
      [-1.821,2.766,-0.55],
      [0.156,2.646,-0.55],
      [-0.003,0.0,1.909],
      [-0.003,0.0,-0.55],
      [-1.5,-2.565,1.65],
      [-1.5,-2.565,-0.55],
      [1.974,-0.12,1.65],
      [1.974,-0.12,-0.55],
      [2.136,2.526,4.2],
      [2.136,2.526,-0.55],
      [1.815,-2.76,1.65],
      [1.815,-2.76,-0.55],
      [-2.139,-2.526,1.65],
      [-2.139,-2.526,-0.55],
      [-0.162,-2.643,1.65],
      [-0.162,-2.643,-0.55],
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
      [12,0,10],
      [11,5,13],
      [14,10,6],
      [7,11,15],
      [2,16,8],
      [9,17,3],
      [18,6,8],
      [9,7,19],
      [14,6,18],
      [19,7,15],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [11,13,10],
      [10,13,12],
      [13,5,12],
      [12,5,0],
      [15,11,14],
      [14,11,10],
      [3,17,2],
      [2,17,16],
      [17,9,16],
      [16,9,8],
      [9,19,8],
      [8,19,18],
      [19,15,18],
      [18,15,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.821,2.766],[-2.139,-2.526]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.56,0.575]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174137-amsterdam",
  name: "Pand 12174137 (Amsterdam)",
  description: "Pand 12174137 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
