// Pand 12167562 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167562",
  origin: [121151.44,486118.9],
  groundHeight: 44.119,
  groundSamplePoints: [[0.722,2.926],[-0.42,3.23],[1.863,2.622],[0.992,3.941]],
  groundNapM: 1.129,
  parts: [
  {
    vertices: [
      [-1.907,2.242,-0.55],
      [2.694,1.191,-0.55],
      [1.914,-2.213,-0.55],
      [-2.688,-1.157,-0.55],
      [-2.265,0.684,-0.55],
      [2.345,-0.333,-0.55],
      [-1.907,2.242,3.835],
      [-2.265,0.684,6.459],
      [-2.688,-1.157,3.533],
      [2.694,1.191,3.904],
      [1.914,-2.213,3.481],
      [2.345,-0.333,6.469],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [10,3,2],
      [3,10,8],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [6,7,11],
      [11,9,6],
      [10,11,7],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.694,1.177],[-1.908,2.229]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.06,0.511]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12167562-amsterdam",
  name: "Pand 12167562 (Amsterdam)",
  description: "Pand 12167562 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
