// Pand 12173012 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173012",
  origin: [120760.46,488344.98],
  groundHeight: 43.538,
  groundSamplePoints: [[-0.39,2.604],[0.998,2.925],[-1.778,2.282],[-0.627,3.627]],
  groundNapM: 0.548,
  parts: [
  {
    vertices: [
      [-2.86,0.656,-0.55],
      [2.692,1.944,-0.55],
      [3.166,-0.103,-0.55],
      [0.598,-0.698,-0.55],
      [0.763,-1.409,-0.55],
      [-2.221,-2.1,-0.55],
      [2.692,1.944,2.37],
      [-2.86,0.656,2.344],
      [-2.221,-2.1,2.623],
      [0.763,-1.409,2.637],
      [0.598,-0.698,2.565],
      [3.166,-0.103,2.577],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,1],
      [6,1,7],
      [8,5,4],
      [4,9,8],
      [3,10,4],
      [9,4,10],
      [10,3,2],
      [2,11,10],
      [1,6,2],
      [11,2,6],
      [7,0,5],
      [5,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.691,1.932],[-2.861,0.645]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.72,0.61]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173012-amsterdam",
  name: "Pand 12173012 (Amsterdam)",
  description: "Pand 12173012 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
