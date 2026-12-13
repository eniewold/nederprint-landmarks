// Pand 12174028 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174028",
  origin: [120612.72,487533.8],
  groundHeight: 43.266,
  groundSamplePoints: [[-1.06,2.865],[0.259,3.355],[-2.379,2.376],[-1.425,3.85]],
  groundNapM: 0.276,
  parts: [
  {
    vertices: [
      [-2.04,-2.571,-0.55],
      [-3.099,0.284,-0.55],
      [1.588,2.03,-0.55],
      [1.387,2.34,-0.55],
      [2.05,2.585,-0.55],
      [3.236,-0.613,-0.55],
      [2.764,0.66,-0.55],
      [-2.544,-1.214,-0.55],
      [-2.04,-2.571,3.727],
      [3.236,-0.613,3.85],
      [-2.544,-1.214,6.42],
      [2.764,0.66,6.379],
      [2.05,2.585,2.724],
      [1.387,2.34,2.749],
      [1.588,2.03,3.39],
      [-3.099,0.284,3.577],
    ],
    faces: [
      [6,5,0],
      [2,7,1],
      [2,3,4],
      [7,6,0],
      [6,7,2],
      [6,2,4],
      [8,0,5],
      [5,9,8],
      [8,7,0],
      [7,8,10],
      [6,11,9],
      [9,5,6],
      [3,13,12],
      [12,4,3],
      [13,3,2],
      [2,14,13],
      [15,1,7],
      [7,10,15],
      [4,12,6],
      [11,6,12],
      [1,15,14],
      [14,2,1],
      [8,11,10],
      [11,8,9],
      [12,13,14],
      [15,10,14],
      [11,12,14],
      [11,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.048,2.578],[-3.229,0.621]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.04,0.604]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174028-amsterdam",
  name: "Pand 12174028 (Amsterdam)",
  description: "Pand 12174028 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
