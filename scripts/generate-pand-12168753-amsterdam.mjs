// Pand 12168753 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168753",
  origin: [120552.23,487647.26],
  groundHeight: 43.706,
  groundSamplePoints: [[-0.852,2.343],[-2.232,1.844],[0.529,2.842],[-1.208,3.331]],
  groundNapM: 0.716,
  parts: [
  {
    vertices: [
      [-3.15,0.064,-0.55],
      [2.371,2.06,-0.55],
      [3.144,-0.109,-0.55],
      [-2.374,-2.087,-0.55],
      [2.371,2.06,2.577],
      [-3.15,0.064,2.505],
      [3.144,-0.109,2.59],
      [-2.374,-2.087,2.519],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[2.368,2.071],[-3.154,0.076]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.84,0.623]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12168753-amsterdam",
  name: "Pand 12168753 (Amsterdam)",
  description: "Pand 12168753 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
