// Pand 12182222 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182222",
  origin: [121809.23,486437.08],
  groundHeight: 44.109,
  groundSamplePoints: [[-1.048,3.343],[-2.204,2.988],[0.11,3.699],[-1.356,4.347]],
  groundNapM: 1.119,
  parts: [
  {
    vertices: [
      [-1.674,-2.762,-0.55],
      [-2.963,1.33,-0.55],
      [1.664,2.752,-0.55],
      [2.951,-1.375,-0.55],
      [-1.674,-2.762,2.869],
      [2.951,-1.375,2.902],
      [1.664,2.752,2.961],
      [-2.963,1.33,2.927],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,0,3],
      [3,5,4],
      [2,6,5],
      [5,3,2],
      [1,7,2],
      [6,2,7],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.663,2.764],[-2.965,1.342]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.25,0.525]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.676,-2.751],[2.949,-1.364]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.2,0.524]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.949,-1.364],[1.663,2.764]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.23,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182222-amsterdam",
  name: "Pand 12182222 (Amsterdam)",
  description: "Pand 12182222 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
