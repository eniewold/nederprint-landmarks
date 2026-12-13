// Tuinstraat 207 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174629",
  origin: [120434.91,487724.71],
  groundHeight: 43.714,
  groundSamplePoints: [[-1.336,3.845],[-2.244,3.532],[-0.428,4.157],[-1.678,4.837]],
  groundNapM: 0.724,
  parts: [
  {
    vertices: [
      [2.708,-1.939,-0.55],
      [-0.92,-3.202,-0.55],
      [-2.709,1.932,-0.55],
      [0.923,3.182,-0.55],
      [1.68,1.01,-0.55],
      [2.322,-0.834,-0.55],
      [-1.317,-2.063,-0.55],
      [-1.959,-0.222,-0.55],
      [1.68,1.01,8.032],
      [0.923,3.182,5.347],
      [-1.959,-0.222,8.056],
      [-1.317,-2.063,5.8],
      [-2.709,1.932,5.393],
      [-0.92,-3.202,5.729],
      [2.708,-1.939,5.704],
      [2.322,-0.834,5.773],
    ],
    faces: [
      [5,0,1],
      [3,7,2],
      [7,3,4],
      [6,5,1],
      [7,4,6],
      [5,6,4],
      [3,9,4],
      [8,4,9],
      [11,7,6],
      [7,11,10],
      [12,2,7],
      [7,10,12],
      [13,6,1],
      [6,13,11],
      [2,12,9],
      [9,3,2],
      [14,1,0],
      [1,14,13],
      [4,8,15],
      [15,5,4],
      [5,15,14],
      [14,0,5],
      [10,8,9],
      [9,12,10],
      [11,8,10],
      [8,11,15],
      [11,13,15],
      [14,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.919,3.193],[-2.713,1.943]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.05,0.72],[4.13,5.28,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 5.92,
    sill: true,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-207-amsterdam",
  name: "Tuinstraat 207 (Amsterdam)",
  description: "Tuinstraat 207 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
