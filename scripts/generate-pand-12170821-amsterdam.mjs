// Pand 12170821 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170821",
  origin: [122652.33,487748.99],
  groundHeight: 43.971,
  groundSamplePoints: [[-2.476,0.916],[-2.926,-0.292],[-2.026,2.124],[-3.46,1.282]],
  groundNapM: 0.981,
  parts: [
  {
    vertices: [
      [0.341,-2.841,-0.55],
      [-2.109,-1.961,-0.55],
      [-0.31,2.87,-0.55],
      [2.101,1.998,-0.55],
      [-0.479,2.414,-0.55],
      [1.079,-0.812,-0.55],
      [1.079,-0.812,2.32],
      [2.101,1.998,2.195],
      [-0.31,2.87,2.075],
      [-0.479,2.414,2.095],
      [-2.109,-1.961,2.829],
      [0.341,-2.841,2.246],
      [1.079,-0.812,3.524],
      [-0.479,2.414,5.586],
    ],
    faces: [
      [4,2,3],
      [1,5,0],
      [5,1,4],
      [5,4,3],
      [3,7,5],
      [6,5,7],
      [2,8,3],
      [7,3,8],
      [8,2,4],
      [4,9,8],
      [11,1,0],
      [1,11,10],
      [6,12,11],
      [0,5,11],
      [6,11,5],
      [9,4,1],
      [9,10,13],
      [10,9,1],
      [9,13,12],
      [12,6,9],
      [10,11,12],
      [12,13,10],
      [7,8,9],
      [9,6,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.311,2.86],[-2.111,-1.971]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.59,0.56]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170821-amsterdam",
  name: "Pand 12170821 (Amsterdam)",
  description: "Pand 12170821 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
