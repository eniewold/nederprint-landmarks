// Prinsengracht 345 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173667",
  origin: [120697.09,487269.76],
  groundHeight: 43.883,
  groundSamplePoints: [[-3.884,1.676],[-4.932,1.74],[-3.972,0.246],[-5.02,0.311]],
  groundNapM: 0.893,
  parts: [
  {
    vertices: [
      [-2.446,3.036,-0.55],
      [2.798,2.713,-0.55],
      [2.446,-3.005,-0.55],
      [-2.799,-2.681,-0.55],
      [-0.074,2.89,-0.55],
      [-0.386,-2.831,-0.55],
      [-0.074,2.89,9.187],
      [-2.446,3.036,5.942],
      [2.798,2.713,5.415],
      [-2.799,-2.681,5.876],
      [-0.386,-2.831,9.177],
      [2.446,-3.005,5.46],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [4,5,3],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,2],
      [11,2,8],
      [9,0,3],
      [0,9,7],
      [11,5,2],
      [5,11,10],
      [6,9,10],
      [9,6,7],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.446,-3.005],[2.798,2.713]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.15,0.612],[4.23,5.44,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 6.08,
    sill: true,
    ledge: 3.67,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-345-amsterdam",
  name: "Prinsengracht 345 (Amsterdam)",
  description: "Prinsengracht 345 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004580?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
