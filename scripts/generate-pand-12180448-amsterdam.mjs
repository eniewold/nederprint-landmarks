// Pand 12180448 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180448",
  origin: [122361.2,486076.65],
  groundHeight: 44.323,
  groundSamplePoints: [[-2.319,-0.748],[-2.756,0.597],[-1.881,-2.093],[-3.317,-1.072]],
  groundNapM: 1.333,
  parts: [
  {
    vertices: [
      [1.906,-2.356,-0.55],
      [-0.163,-3.016,-0.55],
      [-1.913,2.363,-0.55],
      [0.156,3.024,-0.55],
      [0.801,1.043,-0.55],
      [-1.221,0.235,-0.55],
      [0.801,1.043,3.571],
      [0.801,1.043,1.361],
      [-1.221,0.235,2.067],
      [-1.221,0.235,3.624],
      [1.906,-2.356,3.574],
      [-0.163,-3.016,3.627],
      [-1.913,2.363,2.161],
      [0.156,3.024,2.063],
    ],
    faces: [
      [5,4,0],
      [0,1,5],
      [4,2,3],
      [2,4,5],
      [8,9,6],
      [6,7,8],
      [7,6,10],
      [0,4,7],
      [7,10,0],
      [8,5,1],
      [8,11,9],
      [11,8,1],
      [8,2,5],
      [2,8,12],
      [2,12,13],
      [13,3,2],
      [3,13,7],
      [7,4,3],
      [10,1,0],
      [1,10,11],
      [12,8,7],
      [7,13,12],
      [6,9,10],
      [11,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.91,2.36],[-0.16,-3.02]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.94,0.606]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.91,-2.36],[0.16,3.02]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.91,0.606]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180448-amsterdam",
  name: "Pand 12180448 (Amsterdam)",
  description: "Pand 12180448 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
