// Pand 12178166 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178166",
  origin: [121800.84,486434.54],
  groundHeight: 43.856,
  groundSamplePoints: [[1.008,-3.333],[-0.087,-3.661],[2.102,-3.004],[1.309,-4.338]],
  groundNapM: 0.866,
  parts: [
  {
    vertices: [
      [2.81,-1.395,-0.55],
      [-1.569,-2.708,-0.55],
      [-2.796,1.383,-0.55],
      [1.551,2.698,-0.55],
      [-1.569,-2.708,2.93],
      [2.81,-1.395,2.972],
      [1.551,2.698,3.041],
      [-2.796,1.383,3.0],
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
    line: [[-1.569,-2.696],[2.809,-1.383]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.27,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178166-amsterdam",
  name: "Pand 12178166 (Amsterdam)",
  description: "Pand 12178166 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
