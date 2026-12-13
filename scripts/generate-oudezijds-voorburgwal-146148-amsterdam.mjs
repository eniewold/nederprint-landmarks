// Oudezijds Voorburgwal 146–148 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179007",
  origin: [121591.64,487387.09],
  groundHeight: 44.089,
  groundSamplePoints: [[-2.693,-5.374],[-1.232,-6.107],[-4.155,-4.642],[-3.164,-6.313]],
  groundNapM: 1.099,
  parts: [
  {
    vertices: [
      [0.835,-5.634,-0.55],
      [-5.011,-2.703,-0.55],
      [-0.844,5.608,-0.55],
      [4.174,3.133,-0.55],
      [5.015,2.702,-0.55],
      [-5.011,-2.703,9.136],
      [0.835,-5.634,9.087],
      [4.174,3.133,9.152],
      [-0.844,5.608,9.194],
      [5.015,2.702,9.145],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [6,1,0],
      [1,6,5],
      [2,8,7],
      [7,3,2],
      [5,2,1],
      [2,5,8],
      [3,7,9],
      [9,4,3],
      [4,9,6],
      [6,0,4],
      [8,5,7],
      [9,7,6],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.011,-2.702],[0.835,-5.633]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.81,0.668],[4.0,5.7,0.65],[6.71,8.42,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.06,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-146148-amsterdam",
  name: "Oudezijds Voorburgwal 146–148 (Amsterdam)",
  description: "Oudezijds Voorburgwal 146–148 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004696?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
