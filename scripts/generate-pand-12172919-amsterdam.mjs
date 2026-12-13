// Pand 12172919 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172919",
  origin: [120841.97,487708.45],
  groundHeight: 43.136,
  groundSamplePoints: [[2.335,-1.329],[3.076,-0.027],[1.595,-2.631],[3.248,-1.848]],
  groundNapM: 0.146,
  parts: [
  {
    vertices: [
      [0.322,3.27,-0.55],
      [2.645,1.948,-0.55],
      [-0.318,-3.259,-0.55],
      [-2.649,-1.954,-0.55],
      [0.554,-1.726,-0.55],
      [-2.191,-2.209,-0.55],
      [-2.649,-1.954,8.15],
      [-2.191,-2.209,8.356],
      [-2.191,-2.209,8.988],
      [-2.027,-1.906,8.98],
      [2.645,1.948,12.491],
      [0.322,3.27,8.222],
      [0.554,-1.726,12.44],
      [0.554,-1.726,11.552],
      [-0.318,-3.259,8.364],
      [-1.022,-1.689,10.212],
    ],
    faces: [
      [0,1,4],
      [4,2,5],
      [4,3,0],
      [3,4,5],
      [6,3,5],
      [7,8,6],
      [6,5,7],
      [7,9,8],
      [0,11,1],
      [10,1,11],
      [1,10,13],
      [13,4,1],
      [12,13,10],
      [6,0,3],
      [0,6,11],
      [4,13,14],
      [14,2,4],
      [13,12,15],
      [7,5,2],
      [2,14,7],
      [15,12,10],
      [9,11,6],
      [6,8,9],
      [11,15,10],
      [15,11,9],
      [15,14,13],
      [14,15,9],
      [14,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.319,-3.265],[2.643,1.942]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.75,0.632],[4.83,6.83,0.58],[7.73,9.73,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172919-amsterdam",
  name: "Pand 12172919 (Amsterdam)",
  description: "Pand 12172919 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
