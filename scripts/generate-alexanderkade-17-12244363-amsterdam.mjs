// Alexanderkade 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244363",
  origin: [123269.64,486336.04],
  groundHeight: 44.07,
  groundSamplePoints: [[-2.801,-2.786],[-2.289,-3.3],[-3.312,-2.272],[-3.545,-3.527]],
  groundNapM: 1.08,
  parts: [
  {
    vertices: [
      [0.815,2.862,-0.55],
      [2.861,0.806,-0.55],
      [-0.825,-2.862,-0.55],
      [-2.87,-0.806,-0.55],
      [2.861,0.806,2.797],
      [0.815,2.862,2.766],
      [-0.825,-2.862,2.58],
      [-2.87,-0.806,2.549],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.867,-0.806],[-0.821,-2.861]],
    margin: 0.43,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.9,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-17-12244363-amsterdam",
  name: "Alexanderkade 17 (Amsterdam)",
  description: "Alexanderkade 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
