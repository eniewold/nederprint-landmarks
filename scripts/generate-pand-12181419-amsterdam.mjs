// Pand 12181419 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181419",
  origin: [122588.14,486800.4],
  groundHeight: 43.907,
  groundSamplePoints: [[-4.311,-4.307],[-3.378,-4.839],[-5.243,-3.774],[-4.433,-4.012]],
  groundNapM: 0.917,
  parts: [
  {
    vertices: [
      [-0.67,6.39,-0.55],
      [5.614,2.799,-0.55],
      [0.446,-6.248,-0.55],
      [-1.851,-4.318,-0.55],
      [-1.775,-4.187,-0.55],
      [-5.505,-2.055,-0.55],
      [5.523,2.639,-0.55],
      [-1.225,5.419,-0.55],
      [-0.67,6.39,8.575],
      [-1.225,5.419,2.583],
      [-1.225,5.419,8.603],
      [5.523,2.639,2.459],
      [5.523,2.639,10.409],
      [5.614,2.799,10.405],
      [-5.505,-2.055,2.619],
      [-1.851,-4.318,2.548],
      [0.446,-6.248,2.501],
      [-1.775,-4.187,2.547],
    ],
    faces: [
      [4,2,3],
      [4,5,7],
      [6,0,1],
      [2,4,6],
      [0,6,7],
      [7,6,4],
      [9,0,7],
      [9,10,8],
      [0,9,8],
      [10,9,11],
      [11,12,10],
      [0,8,1],
      [13,1,8],
      [1,13,11],
      [11,6,1],
      [12,11,13],
      [9,7,5],
      [5,14,9],
      [16,3,2],
      [3,16,15],
      [17,5,4],
      [5,17,14],
      [17,4,3],
      [3,15,17],
      [6,11,2],
      [16,2,11],
      [8,10,12],
      [12,13,8],
      [17,15,16],
      [9,14,17],
      [16,11,17],
      [9,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.506,-2.069],[-1.776,-4.2]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.88,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181419-amsterdam",
  name: "Pand 12181419 (Amsterdam)",
  description: "Pand 12181419 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
