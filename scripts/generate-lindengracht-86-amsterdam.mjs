// Lindengracht 86 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177559",
  origin: [120863.58,488205.99],
  groundHeight: 43.487,
  groundSamplePoints: [[0.072,4.462],[-0.174,5.482],[-1.003,4.202],[-1.25,5.223]],
  groundNapM: 0.497,
  parts: [
  {
    vertices: [
      [-2.837,2.382,-0.55],
      [1.463,3.421,-0.55],
      [2.859,-2.362,-0.55],
      [-1.49,-3.385,-0.55],
      [1.463,3.421,2.965],
      [-2.837,2.382,3.117],
      [2.859,-2.362,2.983],
      [-1.49,-3.385,3.136],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.859,-2.362],[1.463,3.421]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.31,0.629]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-86-amsterdam",
  name: "Lindengracht 86 (Amsterdam)",
  description: "Lindengracht 86 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
