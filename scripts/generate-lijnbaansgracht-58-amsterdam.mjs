// Lijnbaansgracht 58 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172978",
  origin: [120464.04,487930.77],
  groundHeight: 43.356,
  groundSamplePoints: [[-4.31,2.005],[-5.898,-1.975],[-2.723,5.985],[-5.286,2.394]],
  groundNapM: 0.366,
  parts: [
  {
    vertices: [
      [5.443,-3.974,-0.55],
      [-5.182,-6.873,-0.55],
      [-6.232,-6.455,-0.55],
      [0.117,9.465,-0.55],
      [1.976,8.724,-0.55],
      [2.435,6.892,-0.55],
      [2.973,5.069,-0.55],
      [5.443,-3.974,10.091],
      [2.973,5.069,9.908],
      [2.435,6.892,9.87],
      [1.976,8.724,9.834],
      [0.117,9.465,9.754],
      [-6.232,-6.455,9.652],
      [-5.182,-6.873,9.697],
    ],
    faces: [
      [3,6,2],
      [5,3,4],
      [1,6,0],
      [6,3,5],
      [2,6,1],
      [6,8,0],
      [7,0,8],
      [4,10,5],
      [9,5,10],
      [5,9,6],
      [8,6,9],
      [3,11,4],
      [10,4,11],
      [12,3,2],
      [3,12,11],
      [12,2,1],
      [1,13,12],
      [13,1,0],
      [0,7,13],
      [11,12,8],
      [9,10,11],
      [7,8,13],
      [13,8,12],
      [9,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.118,9.465],[-6.231,-6.455]],
    margin: 0.44,
    bays: 8,
    entrance: 0,
    storeys: [[0.53,3.45,0.537],[4.53,6.32,0.537],[7.22,9.01,0.537]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.65,
    sill: false,
    ledge: 3.97,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-58-amsterdam",
  name: "Lijnbaansgracht 58 (Amsterdam)",
  description: "Lijnbaansgracht 58 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 8 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004179?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
