// Pand 12181748 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181748",
  origin: [122988.49,486354.0],
  groundHeight: 43.54,
  groundSamplePoints: [[1.269,2.181],[1.782,1.883],[0.756,2.48],[1.797,3.089]],
  groundNapM: 0.55,
  parts: [
  {
    vertices: [
      [0.429,-1.621,-0.55],
      [-1.622,-0.428,-0.55],
      [-0.437,1.61,-0.55],
      [1.614,0.417,-0.55],
      [-1.622,-0.428,2.79],
      [0.429,-1.621,2.774],
      [1.614,0.417,2.67],
      [-0.437,1.61,2.686],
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
    line: [[1.616,0.418],[-0.435,1.611]],
    margin: 0.39,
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
  slug: "pand-12181748-amsterdam",
  name: "Pand 12181748 (Amsterdam)",
  description: "Pand 12181748 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
