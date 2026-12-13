// Pand 12179257 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179257",
  origin: [121426.93,486173.72],
  groundHeight: 43.859,
  groundSamplePoints: [[0.454,1.98],[1.256,1.797],[-0.348,2.164],[0.688,3.004]],
  groundNapM: 0.869,
  parts: [
  {
    vertices: [
      [-1.452,1.044,-0.55],
      [1.756,0.31,-0.55],
      [1.453,-1.014,-0.55],
      [-1.754,-0.279,-0.55],
      [1.756,0.31,1.356],
      [-1.452,1.044,2.188],
      [1.453,-1.014,2.635],
      [-1.754,-0.279,2.861],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.754,-0.291],[1.454,-1.026]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.79,0.72]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179257-amsterdam",
  name: "Pand 12179257 (Amsterdam)",
  description: "Pand 12179257 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
