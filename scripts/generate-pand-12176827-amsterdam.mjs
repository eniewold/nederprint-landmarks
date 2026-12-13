// Pand 12176827 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176827",
  origin: [121032.53,487524.87],
  groundHeight: 44.477,
  groundSamplePoints: [[-0.804,-1.88],[-1.319,-1.66],[-0.288,-2.1],[-1.216,-2.846]],
  groundNapM: 1.487,
  parts: [
  {
    vertices: [
      [0.759,-1.071,-0.55],
      [-1.304,-0.189,-0.55],
      [-0.743,1.122,-0.55],
      [-0.306,0.908,-0.55],
      [1.317,0.184,-0.55],
      [-1.304,-0.189,6.27],
      [0.759,-1.071,6.146],
      [-0.743,1.122,6.196],
      [-0.306,0.908,6.171],
      [1.317,0.184,6.075],
    ],
    faces: [
      [3,1,2],
      [3,4,0],
      [1,3,0],
      [6,1,0],
      [1,6,5],
      [7,2,1],
      [1,5,7],
      [2,7,8],
      [8,3,2],
      [4,9,0],
      [6,0,9],
      [3,8,9],
      [9,4,3],
      [5,6,8],
      [8,7,5],
      [9,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.305,-0.198],[0.758,-1.079]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.18,0.72],[4.26,5.49,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176827-amsterdam",
  name: "Pand 12176827 (Amsterdam)",
  description: "Pand 12176827 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
