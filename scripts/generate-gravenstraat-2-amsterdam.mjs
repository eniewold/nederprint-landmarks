// Gravenstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168119",
  origin: [121352.12,487496.6],
  groundHeight: 45.09,
  groundSamplePoints: [[-0.402,-3.954],[-1.881,-3.796],[1.077,-4.112],[-0.513,-4.998]],
  groundNapM: 2.1,
  parts: [
  {
    vertices: [
      [2.702,-2.941,-0.55],
      [-3.215,-2.309,-0.55],
      [-2.708,2.893,-0.55],
      [3.214,2.316,-0.55],
      [2.914,-0.756,-0.55],
      [-2.977,0.133,-0.55],
      [-2.977,0.133,13.483],
      [-2.977,0.133,11.477],
      [2.914,-0.756,11.152],
      [2.914,-0.756,13.341],
      [3.214,2.316,14.02],
      [-2.708,2.893,14.092],
      [-3.215,-2.309,11.839],
      [2.702,-2.941,11.476],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [9,7,8],
      [7,9,6],
      [3,10,8],
      [8,4,3],
      [9,8,10],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,10],
      [10,3,2],
      [7,5,1],
      [1,12,7],
      [13,1,0],
      [1,13,12],
      [4,8,0],
      [13,0,8],
      [6,9,10],
      [10,11,6],
      [7,12,8],
      [13,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.217,-2.296],[2.7,-2.928]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.68,0.629],[3.87,5.52,0.629],[6.53,8.17,0.629],[9.18,10.83,0.629]],
    depth: 0.41,
    arch: 0,
    crown: 11.47,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "gravenstraat-2-amsterdam",
  name: "Gravenstraat 2 (Amsterdam)",
  description: "Gravenstraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003742?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
