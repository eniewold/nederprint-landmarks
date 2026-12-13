// Pand 12173812 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173812",
  origin: [120580.22,486685.07],
  groundHeight: 43.28,
  groundSamplePoints: [[-4.177,-2.447],[-2.799,-5.249],[-5.555,0.356],[-5.119,-2.91]],
  groundNapM: 0.29,
  parts: [
  {
    vertices: [
      [4.322,0.289,-0.55],
      [2.881,-0.372,-0.55],
      [5.008,-5.064,-0.55],
      [-0.209,-7.459,-0.55],
      [-1.46,-4.704,-0.55],
      [-5.663,3.636,-0.55],
      [-5.273,3.834,-0.55],
      [-5.326,3.948,-0.55],
      [0.896,7.087,-0.55],
      [-1.46,-4.704,6.71],
      [-0.209,-7.459,6.71],
      [-5.663,3.636,6.716],
      [5.008,-5.064,6.583],
      [2.881,-0.372,6.582],
      [4.322,0.289,6.547],
      [0.896,7.087,6.552],
      [-5.326,3.948,6.707],
      [-5.273,3.834,6.707],
    ],
    faces: [
      [4,2,3],
      [4,5,6],
      [6,7,8],
      [8,0,1],
      [2,4,1],
      [1,6,8],
      [6,1,4],
      [9,4,3],
      [3,10,9],
      [9,5,4],
      [5,9,11],
      [12,3,2],
      [3,12,10],
      [14,1,0],
      [1,14,13],
      [8,15,14],
      [14,0,8],
      [7,16,15],
      [15,8,7],
      [1,13,2],
      [12,2,13],
      [16,7,6],
      [6,17,16],
      [5,11,17],
      [17,6,5],
      [15,16,17],
      [13,14,15],
      [10,12,9],
      [17,11,9],
      [13,15,17],
      [13,9,12],
      [13,17,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.721,3.754],[-0.21,-7.456]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.06,0.514],[4.25,6.03,0.514]],
    depth: 0.41,
    arch: 0,
    crown: 6.67,
    sill: false,
    ledge: 3.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173812-amsterdam",
  name: "Pand 12173812 (Amsterdam)",
  description: "Pand 12173812 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 6 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
