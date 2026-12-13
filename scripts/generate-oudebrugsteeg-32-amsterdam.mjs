// Oudebrugsteeg 32 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180166",
  origin: [121541.89,487686.18],
  groundHeight: 45.01,
  groundSamplePoints: [[-2.207,-3.396],[-2.909,-2.963],[-1.505,-3.83],[-2.759,-4.29]],
  groundNapM: 2.02,
  parts: [
  {
    vertices: [
      [0.092,3.088,-0.55],
      [2.912,1.368,-0.55],
      [-0.093,-3.13,-0.55],
      [-2.901,-1.395,-0.55],
      [-1.536,0.648,-0.55],
      [1.263,-1.101,-0.55],
      [0.092,3.088,12.011],
      [-1.536,0.648,17.069],
      [-0.093,-3.13,12.636],
      [1.263,-1.101,16.893],
      [2.912,1.368,11.773],
      [-2.901,-1.395,12.784],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [5,9,8],
      [8,2,5],
      [0,6,10],
      [10,1,0],
      [1,10,5],
      [9,5,10],
      [11,4,3],
      [4,11,7],
      [8,3,2],
      [3,8,11],
      [6,7,9],
      [9,10,6],
      [7,8,9],
      [8,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.901,-1.381],[-0.094,-3.115]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.71,0.72],[4.79,6.91,0.58],[7.81,9.92,0.58],[10.82,12.94,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.58,
    sill: true,
    ledge: 4.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudebrugsteeg-32-amsterdam",
  name: "Oudebrugsteeg 32 (Amsterdam)",
  description: "Oudebrugsteeg 32 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004769?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
