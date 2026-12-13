// Pand 12182029 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182029",
  origin: [122183.5,486169.53],
  groundHeight: 44.032,
  groundSamplePoints: [[-0.789,2.697],[-1.249,2.561],[-0.33,2.833],[-1.087,3.704]],
  groundNapM: 1.042,
  parts: [
  {
    vertices: [
      [-1.327,1.133,-0.55],
      [0.51,1.678,-0.55],
      [1.321,-1.121,-0.55],
      [-0.516,-1.683,-0.55],
      [0.51,1.678,2.422],
      [-1.327,1.133,2.408],
      [1.321,-1.121,2.402],
      [-0.516,-1.683,2.387],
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
    line: [[1.324,-1.123],[0.513,1.675]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.73,0.72]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182029-amsterdam",
  name: "Pand 12182029 (Amsterdam)",
  description: "Pand 12182029 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
