// Pand 12234246 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012234246",
  origin: [122643.71,487815.39],
  groundHeight: 44.37,
  groundSamplePoints: [[0.354,-2.599],[1.179,-2.493],[-0.47,-2.706],[0.489,-3.641]],
  groundNapM: 1.38,
  parts: [
  {
    vertices: [
      [1.474,0.725,9.294],
      [1.473,1.524,9.294],
      [-1.719,1.064,9.294],
      [-1.465,-1.463,9.294],
      [1.833,-1.038,9.294],
      [1.608,-0.218,9.294],
      [1.608,-0.218,-0.55],
      [1.474,0.725,-0.55],
      [1.473,1.524,-0.55],
      [-1.719,1.064,-0.55],
      [-1.465,-1.463,-0.55],
      [1.833,-1.038,-0.55],
    ],
    faces: [
      [3,4,5],
      [1,2,0],
      [3,5,2],
      [0,2,5],
      [0,5,6],
      [6,7,0],
      [1,0,7],
      [7,8,1],
      [2,1,8],
      [8,9,2],
      [9,10,3],
      [3,2,9],
      [10,11,4],
      [4,3,10],
      [5,4,11],
      [11,6,5],
      [6,11,10],
      [7,9,8],
      [9,6,10],
      [6,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.467,-1.473],[1.831,-1.048]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.87,0.72],[4.06,5.83,0.65],[6.84,8.61,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.472,1.515],[-1.721,1.054]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.87,0.72],[4.06,5.83,0.65],[6.84,8.61,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12234246-amsterdam",
  name: "Pand 12234246 (Amsterdam)",
  description: "Pand 12234246 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
