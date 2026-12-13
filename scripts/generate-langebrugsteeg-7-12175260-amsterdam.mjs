// Langebrugsteeg 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175260",
  origin: [121342.07,486943.82],
  groundHeight: 44.193,
  groundSamplePoints: [[0.252,-3.331],[-0.716,-3.588],[1.219,-3.073],[0.522,-4.345]],
  groundNapM: 1.203,
  parts: [
  {
    vertices: [
      [2.175,1.85,-0.55],
      [1.838,-1.522,-0.55],
      [-2.034,-2.552,-0.55],
      [-1.554,2.222,-0.55],
      [-0.054,2.071,-0.55],
      [1.616,-1.581,-0.55],
      [-1.841,-0.638,-0.55],
      [-0.054,2.071,11.014],
      [-1.554,2.222,8.76],
      [1.616,-1.581,9.424],
      [1.838,-1.522,9.216],
      [-2.034,-2.552,9.226],
      [-1.841,-0.638,11.029],
      [-1.841,-0.638,8.542],
      [2.175,1.85,8.922],
      [-0.14,-0.25,11.059],
      [-0.131,-0.247,11.059],
      [-0.131,-0.247,11.071],
      [-0.033,-0.311,10.979],
    ],
    faces: [
      [5,0,1],
      [5,2,6],
      [6,3,4],
      [0,5,4],
      [5,6,4],
      [3,8,4],
      [7,4,8],
      [10,5,1],
      [5,10,9],
      [11,2,5],
      [5,9,11],
      [13,6,2],
      [13,11,12],
      [11,13,2],
      [13,3,6],
      [3,13,8],
      [0,14,1],
      [10,1,14],
      [4,7,14],
      [14,0,4],
      [12,15,13],
      [16,17,15],
      [17,16,18],
      [7,15,17],
      [15,7,8],
      [15,8,13],
      [14,7,18],
      [9,10,18],
      [17,18,7],
      [14,18,10],
      [11,9,18],
      [15,12,18],
      [18,16,15],
      [11,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.031,-2.541],[1.84,-1.511]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.5,0.72],[4.58,6.4,0.58],[7.3,9.12,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.76,
    sill: true,
    ledge: 4.02,
  },
];

await canalBuilding(survey, facades, {
  slug: "langebrugsteeg-7-12175260-amsterdam",
  name: "Langebrugsteeg 7 (Amsterdam)",
  description: "Langebrugsteeg 7 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track05_Sphere_00013/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004125?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
