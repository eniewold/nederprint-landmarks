// Zoutsteeg 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179189",
  origin: [121390.58,487485.92],
  groundHeight: 44.691,
  groundSamplePoints: [[-1.163,-3.966],[-2.408,-3.768],[0.083,-4.164],[-1.327,-5.003]],
  groundNapM: 1.701,
  parts: [
  {
    vertices: [
      [-1.456,3.136,-0.55],
      [3.45,2.113,-0.55],
      [1.54,-3.044,-0.55],
      [-0.149,-2.747,-0.55],
      [-0.162,-2.824,-0.55],
      [-3.441,-2.252,-0.55],
      [-3.43,-2.193,-0.55],
      [2.067,-1.62,-0.55],
      [-2.825,-0.557,-0.55],
      [-3.43,-2.193,7.074],
      [-3.441,-2.252,6.925],
      [-0.162,-2.824,6.791],
      [-0.149,-2.747,6.992],
      [3.45,2.113,11.256],
      [-1.456,3.136,11.363],
      [2.067,-1.62,10.71],
      [2.067,-1.62,11.32],
      [0.94,-1.188,11.343],
      [1.54,-3.044,6.922],
      [-2.825,-0.557,11.427],
    ],
    faces: [
      [0,1,7],
      [7,2,3],
      [6,4,5],
      [3,8,7],
      [8,0,7],
      [4,6,3],
      [8,3,6],
      [10,6,5],
      [6,10,9],
      [11,5,4],
      [5,11,10],
      [3,12,11],
      [11,4,3],
      [0,14,13],
      [13,1,0],
      [15,16,17],
      [1,13,15],
      [15,7,1],
      [16,15,13],
      [18,3,2],
      [3,18,12],
      [14,0,8],
      [8,19,14],
      [9,8,6],
      [8,9,19],
      [7,15,18],
      [18,2,7],
      [16,13,17],
      [14,19,17],
      [14,17,13],
      [12,15,17],
      [12,19,9],
      [9,10,11],
      [15,12,18],
      [9,11,12],
      [19,12,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.441,-2.237],[1.54,-3.029]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.43,0.548],[5.51,7.63,0.548]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.27,
    sill: true,
    ledge: 4.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "zoutsteeg-12-amsterdam",
  name: "Zoutsteeg 12 (Amsterdam)",
  description: "Zoutsteeg 12 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005575?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
