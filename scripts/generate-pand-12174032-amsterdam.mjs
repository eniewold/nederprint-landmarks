// Pand 12174032 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174032",
  origin: [120621.74,487535.59],
  groundHeight: 43.742,
  groundSamplePoints: [[-1.16,3.114],[-1.944,2.823],[-0.376,3.405],[-1.525,4.099]],
  groundNapM: 0.752,
  parts: [
  {
    vertices: [
      [-2.256,1.275,-0.55],
      [0.879,2.438,-0.55],
      [2.252,-1.267,-0.55],
      [-0.883,-2.431,-0.55],
      [0.879,2.438,3.127],
      [-2.256,1.275,3.126],
      [2.252,-1.267,3.032],
      [-0.883,-2.431,3.03],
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
    line: [[0.877,2.43],[-2.258,1.267]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.44,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.884,-2.438],[2.251,-1.275]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.36,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174032-amsterdam",
  name: "Pand 12174032 (Amsterdam)",
  description: "Pand 12174032 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
