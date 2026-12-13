// Pand 12178901 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178901",
  origin: [121686.39,486938.08],
  groundHeight: 43.771,
  groundSamplePoints: [[-2.953,1.539],[-2.367,2.705],[-3.539,0.372],[-3.891,2.01]],
  groundNapM: 0.781,
  parts: [
  {
    vertices: [
      [0.513,-3.264,-0.55],
      [-2.917,-1.4,-0.55],
      [-0.575,3.266,-0.55],
      [2.959,1.367,-0.55],
      [-2.917,-1.4,2.922],
      [0.513,-3.264,2.886],
      [2.959,1.367,2.88],
      [-0.575,3.266,2.917],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.575,3.266],[-2.918,-1.4]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.24,0.567]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.918,-1.4],[0.512,-3.263]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.21,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178901-amsterdam",
  name: "Pand 12178901 (Amsterdam)",
  description: "Pand 12178901 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
