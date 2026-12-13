// Pand 12246213 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246213",
  origin: [122274.57,487008.57],
  groundHeight: 44.974,
  groundSamplePoints: [[2.355,1.548],[2.647,1.106],[2.064,1.991],[3.233,2.125]],
  groundNapM: 1.984,
  parts: [
  {
    vertices: [
      [-0.654,-1.714,-0.55],
      [-1.819,0.056,-0.55],
      [0.645,1.678,-0.55],
      [1.811,-0.092,-0.55],
      [-1.819,0.056,2.771],
      [-0.654,-1.714,2.77],
      [1.811,-0.092,2.778],
      [0.645,1.678,2.78],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [5,0,3],
      [3,6,5],
      [1,4,2],
      [7,2,4],
      [2,7,6],
      [6,3,2],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.81,-0.079],[0.645,1.692]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.1,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12246213-amsterdam",
  name: "Pand 12246213 (Amsterdam)",
  description: "Pand 12246213 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
