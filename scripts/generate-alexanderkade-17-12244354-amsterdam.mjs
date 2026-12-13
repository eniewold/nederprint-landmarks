// Alexanderkade 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244354",
  origin: [123266.39,486322.78],
  groundHeight: 43.963,
  groundSamplePoints: [[0.435,3.924],[1.156,3.843],[-0.285,4.004],[0.552,4.967]],
  groundNapM: 0.973,
  parts: [
  {
    vertices: [
      [-1.159,2.743,-0.55],
      [1.724,2.421,-0.55],
      [1.146,-2.747,-0.55],
      [-1.737,-2.425,-0.55],
      [1.724,2.421,2.427],
      [-1.159,2.743,2.425],
      [1.146,-2.747,2.558],
      [-1.737,-2.425,2.556],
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
    line: [[1.727,2.421],[-1.156,2.743]],
    margin: 0.43,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.76,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-17-12244354-amsterdam",
  name: "Alexanderkade 17 (Amsterdam)",
  description: "Alexanderkade 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
