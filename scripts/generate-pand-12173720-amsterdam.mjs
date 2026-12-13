// Pand 12173720 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173720",
  origin: [120683.2,488094.72],
  groundHeight: 43.532,
  groundSamplePoints: [[-2.485,-0.606],[-2.638,0.026],[-2.331,-1.238],[-3.505,-0.854]],
  groundNapM: 0.542,
  parts: [
  {
    vertices: [
      [-1.48,0.987,-0.55],
      [0.872,1.561,-0.55],
      [1.485,-0.966,-0.55],
      [-0.866,-1.54,-0.55],
      [0.872,1.561,6.284],
      [-1.48,0.987,6.16],
      [1.485,-0.966,6.217],
      [-0.866,-1.54,6.093],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[-1.48,0.976],[-0.866,-1.551]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.16,0.72],[4.24,5.46,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173720-amsterdam",
  name: "Pand 12173720 (Amsterdam)",
  description: "Pand 12173720 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
