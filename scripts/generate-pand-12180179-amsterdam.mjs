// Pand 12180179 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180179",
  origin: [121342.97,486190.34],
  groundHeight: 43.925,
  groundSamplePoints: [[-0.68,-2.959],[-1.913,-2.676],[0.553,-3.241],[-0.915,-3.982]],
  groundNapM: 0.935,
  parts: [
  {
    vertices: [
      [2.086,-2.196,-0.55],
      [-2.845,-1.066,-0.55],
      [-2.091,2.229,-0.55],
      [2.841,1.098,-0.55],
      [-2.845,-1.066,3.393],
      [2.086,-2.196,3.442],
      [2.841,1.098,3.401],
      [-2.091,2.229,3.352],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[-2.844,-1.078],[2.087,-2.208]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.72,0.55]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.842,1.086],[-2.09,2.216]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.69,0.55]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180179-amsterdam",
  name: "Pand 12180179 (Amsterdam)",
  description: "Pand 12180179 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
