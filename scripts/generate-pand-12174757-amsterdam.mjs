// Pand 12174757 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174757",
  origin: [120703.86,486720.98],
  groundHeight: 43.776,
  groundSamplePoints: [[-2.939,-0.644],[-2.664,-1.926],[-3.214,0.639],[-3.966,-0.864]],
  groundNapM: 0.786,
  parts: [
  {
    vertices: [
      [2.175,-2.225,-0.55],
      [-1.069,-2.94,-0.55],
      [-2.168,2.189,-0.55],
      [1.074,2.905,-0.55],
      [2.175,-2.225,3.048],
      [1.074,2.905,3.081],
      [-2.168,2.189,3.118],
      [-1.069,-2.94,3.085],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,4],
      [4,0,3],
      [2,6,5],
      [5,3,2],
      [7,2,1],
      [2,7,6],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.169,2.204],[-1.069,-2.925]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.41,0.569]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174757-amsterdam",
  name: "Pand 12174757 (Amsterdam)",
  description: "Pand 12174757 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
