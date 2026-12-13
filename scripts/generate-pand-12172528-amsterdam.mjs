// Pand 12172528 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172528",
  origin: [120670.76,488284.17],
  groundHeight: 43.449,
  groundSamplePoints: [[-2.494,-0.633],[-2.252,-1.587],[-2.736,0.321],[-3.512,-0.891]],
  groundNapM: 0.459,
  parts: [
  {
    vertices: [
      [1.668,-1.598,-0.55],
      [-0.702,-2.198,-0.55],
      [-1.668,1.617,-0.55],
      [0.7,2.217,-0.55],
      [-0.702,-2.198,2.349],
      [1.668,-1.598,2.334],
      [0.7,2.217,2.402],
      [-1.668,1.617,2.417],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[0.7,2.206],[-1.669,1.606]],
    margin: 0.4,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.72,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172528-amsterdam",
  name: "Pand 12172528 (Amsterdam)",
  description: "Pand 12172528 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
