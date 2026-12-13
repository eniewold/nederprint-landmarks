// Pand 12182021 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182021",
  origin: [122165.68,486216.82],
  groundHeight: 43.704,
  groundSamplePoints: [[2.748,0.815],[2.935,0.186],[2.56,1.444],[3.754,1.115]],
  groundNapM: 0.714,
  parts: [
  {
    vertices: [
      [1.827,-0.826,-0.55],
      [-1.034,-1.686,-0.55],
      [-1.852,0.836,-0.55],
      [1.077,1.689,-0.55],
      [-1.034,-1.686,2.263],
      [1.827,-0.826,2.337],
      [1.077,1.689,2.565],
      [-1.852,0.836,2.492],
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
    line: [[1.079,1.687],[-1.85,0.833]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.81,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182021-amsterdam",
  name: "Pand 12182021 (Amsterdam)",
  description: "Pand 12182021 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
