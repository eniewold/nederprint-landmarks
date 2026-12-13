// Pand 12182184 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182184",
  origin: [122092.68,486299.41],
  groundHeight: 43.757,
  groundSamplePoints: [[0.828,-2.737],[2.896,-2.104],[-1.239,-3.37],[1.136,-3.741]],
  groundNapM: 0.767,
  parts: [
  {
    vertices: [
      [-4.562,0.17,-0.55],
      [3.66,2.726,-0.55],
      [4.565,-0.177,-0.55],
      [-3.706,-2.71,-0.55],
      [3.66,2.726,3.259],
      [-4.562,0.17,3.172],
      [4.565,-0.177,2.499],
      [-3.706,-2.71,2.421],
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
    line: [[-3.702,-2.712],[4.568,-0.18]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,1.89,0.516]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182184-amsterdam",
  name: "Pand 12182184 (Amsterdam)",
  description: "Pand 12182184 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
