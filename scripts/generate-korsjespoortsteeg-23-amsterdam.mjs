// Korsjespoortsteeg 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179666",
  origin: [121207.4,487841.7],
  groundHeight: 43.633,
  groundSamplePoints: [[2.668,3.387],[3.335,2.913],[2.0,3.86],[3.275,4.243]],
  groundNapM: 0.643,
  parts: [
  {
    vertices: [
      [-3.225,-1.334,-0.55],
      [0.235,2.834,-0.55],
      [0.241,2.145,-0.55],
      [1.013,2.891,-0.55],
      [3.223,1.324,-0.55],
      [-0.509,-3.247,-0.55],
      [1.964,2.216,-0.55],
      [-1.761,-2.366,-0.55],
      [0.241,2.145,10.009],
      [0.235,2.834,9.3],
      [1.013,2.891,10.168],
      [-0.509,-3.247,9.314],
      [3.223,1.324,9.053],
      [-1.761,-2.366,12.229],
      [-3.225,-1.334,9.432],
      [1.964,2.216,11.991],
    ],
    faces: [
      [0,1,2],
      [2,3,6],
      [2,4,5],
      [7,0,2],
      [4,2,6],
      [5,7,2],
      [1,9,2],
      [8,2,9],
      [2,8,3],
      [10,3,8],
      [4,12,5],
      [11,5,12],
      [11,7,5],
      [7,11,13],
      [14,0,7],
      [7,13,14],
      [3,10,6],
      [15,6,10],
      [6,15,12],
      [12,4,6],
      [9,1,0],
      [0,14,9],
      [8,15,10],
      [8,9,14],
      [15,14,13],
      [15,8,14],
      [11,12,13],
      [15,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.221,1.339],[0.552,3.232]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.64,0.72],[4.72,6.65,0.58],[7.55,9.48,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.12,
    sill: true,
    ledge: 4.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "korsjespoortsteeg-23-amsterdam",
  name: "Korsjespoortsteeg 23 (Amsterdam)",
  description: "Korsjespoortsteeg 23 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004041?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
