// Sint Barberenstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179541",
  origin: [121385.98,487041.81],
  groundHeight: 43.88,
  groundSamplePoints: [[-0.251,-3.89],[0.623,-3.941],[-1.125,-3.839],[-0.312,-4.938]],
  groundNapM: 0.89,
  parts: [
  {
    vertices: [
      [1.573,-2.654,-0.55],
      [-1.925,-2.451,-0.55],
      [-1.584,2.645,-0.55],
      [1.909,2.412,-0.55],
      [1.213,2.459,-0.55],
      [0.859,-2.613,-0.55],
      [1.573,-2.654,6.754],
      [1.909,2.412,6.84],
      [0.859,-2.613,8.75],
      [-1.584,2.645,8.887],
      [-1.925,-2.451,8.845],
      [1.213,2.459,8.792],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [3,7,6],
      [6,0,3],
      [6,5,0],
      [5,6,8],
      [10,2,1],
      [2,10,9],
      [8,1,5],
      [1,8,10],
      [2,9,11],
      [11,4,2],
      [4,11,7],
      [7,3,4],
      [10,8,9],
      [11,9,8],
      [8,6,7],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.921,-2.44],[1.576,-2.644]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.69,0.72],[3.88,5.47,0.65],[6.48,8.07,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.71,
    sill: false,
    ledge: 3.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-barberenstraat-1-amsterdam",
  name: "Sint Barberenstraat 1 (Amsterdam)",
  description: "Sint Barberenstraat 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005010?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
