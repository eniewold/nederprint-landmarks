// Rozengracht 163–165 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174279",
  origin: [120333.74,487282.5],
  groundHeight: 43.51,
  groundSamplePoints: [[-1.488,3.89],[-3.813,2.969],[0.837,4.812],[-1.875,4.867]],
  groundNapM: 0.52,
  parts: [
  {
    vertices: [
      [-5.639,0.78,-0.55],
      [3.661,4.465,-0.55],
      [5.459,-0.338,-0.55],
      [-3.874,-3.932,-0.55],
      [-4.794,-1.475,-0.55],
      [4.49,2.251,-0.55],
      [-5.639,0.78,7.321],
      [-4.794,-1.475,11.126],
      [3.661,4.465,7.359],
      [4.49,2.251,11.098],
      [-3.874,-3.932,7.124],
      [5.459,-0.338,6.884],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [0,6,1],
      [8,1,6],
      [1,8,5],
      [9,5,8],
      [10,4,3],
      [4,10,7],
      [11,3,2],
      [3,11,10],
      [5,9,11],
      [11,2,5],
      [6,7,8],
      [9,8,7],
      [10,9,7],
      [9,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.659,4.478],[-5.64,0.793]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.49,0.588],[3.68,5.07,0.588],[6.08,7.47,0.588]],
    depth: 0.41,
    arch: 0,
    crown: 8.11,
    sill: false,
    ledge: 3.01,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-163165-amsterdam",
  name: "Rozengracht 163–165 (Amsterdam)",
  description: "Rozengracht 163–165 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
