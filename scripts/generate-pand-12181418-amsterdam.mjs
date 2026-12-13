// Pand 12181418 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181418",
  origin: [122594.29,486796.79],
  groundHeight: 43.988,
  groundSamplePoints: [[4.327,-2.477],[3.226,-4.404],[5.428,-0.55],[5.239,-2.998]],
  groundNapM: 0.998,
  parts: [
  {
    vertices: [
      [-0.961,5.653,-0.55],
      [5.355,2.045,-0.55],
      [0.951,-5.664,-0.55],
      [-5.366,-2.056,-0.55],
      [5.355,2.045,2.308],
      [-0.961,5.653,2.444],
      [0.951,-5.664,2.275],
      [-5.366,-2.056,2.411],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.959,5.655],[-5.363,-2.054]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,1.73,0.53]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181418-amsterdam",
  name: "Pand 12181418 (Amsterdam)",
  description: "Pand 12181418 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
