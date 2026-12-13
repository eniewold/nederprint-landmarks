// Pand 12183099 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183099",
  origin: [121977.49,487478.36],
  groundHeight: 44.047,
  groundSamplePoints: [[-2.498,-5.425],[-3.537,-4.926],[-1.459,-5.924],[-2.953,-6.371]],
  groundNapM: 1.057,
  parts: [
  {
    vertices: [
      [0.164,-5.202,-0.55],
      [-3.991,-3.207,-0.55],
      [-0.202,5.166,-0.55],
      [3.996,3.266,-0.55],
      [-3.991,-3.207,4.157],
      [0.164,-5.202,4.174],
      [3.996,3.266,4.138],
      [-0.202,5.166,4.121],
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
    line: [[-3.991,-3.21],[0.164,-5.206]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.48,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12183099-amsterdam",
  name: "Pand 12183099 (Amsterdam)",
  description: "Pand 12183099 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
