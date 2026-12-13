// Pand 12175906 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175906",
  origin: [121147.04,486119.81],
  groundHeight: 44.17,
  groundSamplePoints: [[0.665,2.915],[1.706,2.677],[-0.377,3.153],[0.899,3.939]],
  groundNapM: 1.18,
  parts: [
  {
    vertices: [
      [-1.719,2.087,-0.55],
      [2.447,1.136,-0.55],
      [1.712,-2.067,-0.55],
      [-2.453,-1.11,-0.55],
      [2.447,1.136,4.597],
      [-1.719,2.087,4.543],
      [1.712,-2.067,4.628],
      [-2.453,-1.11,4.575],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.447,1.123],[-1.719,2.075]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.88,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175906-amsterdam",
  name: "Pand 12175906 (Amsterdam)",
  description: "Pand 12175906 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
