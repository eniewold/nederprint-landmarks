// Pand 12182523 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182523",
  origin: [122043.63,487024.16],
  groundHeight: 44.782,
  groundSamplePoints: [[1.424,-2.075],[2.521,-1.327],[0.326,-2.823],[2.015,-2.942]],
  groundNapM: 1.792,
  parts: [
  {
    vertices: [
      [1.527,2.45,-0.55],
      [2.859,0.537,-0.55],
      [-1.533,-2.454,-0.55],
      [-2.844,-0.529,-0.55],
      [2.859,0.537,10.005],
      [1.527,2.45,12.455],
      [-1.533,-2.454,10.047],
      [-2.844,-0.529,12.496],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [4,2,1],
      [2,4,6],
      [3,7,5],
      [5,0,3],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.532,-2.455],[2.859,0.537]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.3,0.576],[4.49,6.68,0.576],[7.69,9.89,0.576]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182523-amsterdam",
  name: "Pand 12182523 (Amsterdam)",
  description: "Pand 12182523 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
