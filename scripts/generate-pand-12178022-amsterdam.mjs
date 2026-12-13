// Pand 12178022 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178022",
  origin: [121804.83,487645.11],
  groundHeight: 44.118,
  groundSamplePoints: [[-5.356,2.799],[-4.93,3.518],[-5.782,2.079],[-6.259,3.334]],
  groundNapM: 1.128,
  parts: [
  {
    vertices: [
      [4.949,-0.122,-0.55],
      [2.719,-3.834,-0.55],
      [-5.046,0.675,-0.55],
      [-3.342,3.552,-0.55],
      [2.103,1.23,-0.55],
      [2.719,-3.834,3.57],
      [4.949,-0.122,3.523],
      [2.103,1.23,3.448],
      [-5.046,0.675,3.347],
      [-3.342,3.552,3.31],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [1,4,0],
      [0,6,1],
      [5,1,6],
      [4,7,0],
      [6,0,7],
      [8,2,1],
      [1,5,8],
      [9,3,2],
      [2,8,9],
      [3,9,4],
      [7,4,9],
      [5,6,7],
      [9,8,7],
      [5,7,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.342,3.549],[-5.047,0.672]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.65,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178022-amsterdam",
  name: "Pand 12178022 (Amsterdam)",
  description: "Pand 12178022 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
