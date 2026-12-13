// Pand 12182055 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182055",
  origin: [122127.88,487088.71],
  groundHeight: 45.0,
  groundSamplePoints: [[1.992,1.26],[2.308,0.791],[1.675,1.729],[2.862,1.847]],
  groundNapM: 2.01,
  parts: [
  {
    vertices: [
      [1.506,-0.446,-0.55],
      [-0.155,-1.563,-0.55],
      [-1.498,0.427,-0.55],
      [0.163,1.543,-0.55],
      [-0.155,-1.563,2.424],
      [1.506,-0.446,2.724],
      [0.163,1.543,2.761],
      [-1.498,0.427,2.46],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.506,-0.433],[0.24,1.442]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.02,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182055-amsterdam",
  name: "Pand 12182055 (Amsterdam)",
  description: "Pand 12182055 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
