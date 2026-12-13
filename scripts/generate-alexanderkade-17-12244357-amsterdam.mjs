// Alexanderkade 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244357",
  origin: [123257.74,486323.74],
  groundHeight: 43.99,
  groundSamplePoints: [[0.439,3.93],[1.159,3.849],[-0.282,4.01],[0.555,4.973]],
  groundNapM: 1.0,
  parts: [
  {
    vertices: [
      [1.149,-2.741,-0.55],
      [-1.732,-2.418,-0.55],
      [-1.156,2.748,-0.55],
      [1.727,2.427,-0.55],
      [-1.732,-2.418,2.563],
      [1.149,-2.741,2.561],
      [1.727,2.427,2.408],
      [-1.156,2.748,2.41],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[1.73,2.427],[-1.152,2.749]],
    margin: 0.43,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.74,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-17-12244357-amsterdam",
  name: "Alexanderkade 17 (Amsterdam)",
  description: "Alexanderkade 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
