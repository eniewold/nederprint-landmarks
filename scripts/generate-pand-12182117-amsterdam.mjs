// Pand 12182117 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182117",
  origin: [122093.08,487281.44],
  groundHeight: 44.878,
  groundSamplePoints: [[1.744,-1.526],[2.114,-1.106],[1.375,-1.947],[2.533,-2.219]],
  groundNapM: 1.888,
  parts: [
  {
    vertices: [
      [-1.37,-0.282,-0.55],
      [-1.149,0.028,-0.55],
      [-1.208,0.083,-0.55],
      [0.018,1.479,-0.55],
      [1.468,0.206,-0.55],
      [-0.01,-1.478,-0.55],
      [-0.01,-1.478,2.461],
      [1.468,0.206,2.378],
      [0.018,1.479,2.462],
      [-1.208,0.083,2.531],
      [-1.149,0.028,2.527],
      [-1.37,-0.282,2.54],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [4,7,5],
      [6,5,7],
      [8,3,2],
      [2,9,8],
      [10,2,1],
      [2,10,9],
      [6,0,5],
      [0,6,11],
      [3,8,7],
      [7,4,3],
      [10,1,0],
      [0,11,10],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.009,-1.477],[1.469,0.206]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.75,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182117-amsterdam",
  name: "Pand 12182117 (Amsterdam)",
  description: "Pand 12182117 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
