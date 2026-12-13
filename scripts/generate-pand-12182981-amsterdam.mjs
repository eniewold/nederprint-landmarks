// Pand 12182981 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182981",
  origin: [121984.62,485859.92],
  groundHeight: 45.09,
  groundSamplePoints: [[-0.594,2.456],[-2.101,2.095],[0.914,2.818],[-0.839,3.477]],
  groundNapM: 2.1,
  parts: [
  {
    vertices: [
      [3.301,-0.439,-0.55],
      [-2.744,-1.888,-0.55],
      [-3.294,0.409,-0.55],
      [2.736,1.855,-0.55],
      [1.757,-0.809,-0.55],
      [1.91,1.657,-0.55],
      [1.91,1.657,2.903],
      [-3.294,0.409,2.913],
      [2.736,1.855,3.557],
      [1.91,1.657,3.657],
      [-2.744,-1.888,2.907],
      [1.757,-0.809,2.898],
      [3.301,-0.439,3.533],
      [1.757,-0.809,3.719],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [2,7,6],
      [6,5,2],
      [6,9,8],
      [3,5,6],
      [6,8,3],
      [10,2,1],
      [2,10,7],
      [11,1,4],
      [1,11,10],
      [3,8,12],
      [12,0,3],
      [11,4,0],
      [11,12,13],
      [12,11,0],
      [9,6,11],
      [11,13,9],
      [7,10,11],
      [11,6,7],
      [12,8,9],
      [9,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.736,1.867],[-3.294,0.42]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.23,0.647]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.743,-1.877],[3.301,-0.427]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.23,0.648]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182981-amsterdam",
  name: "Pand 12182981 (Amsterdam)",
  description: "Pand 12182981 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
