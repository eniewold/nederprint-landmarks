// Pand 12173593 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173593",
  origin: [120714.66,487177.63],
  groundHeight: 43.895,
  groundSamplePoints: [[-3.445,0.215],[-3.359,1.601],[-3.531,-1.172],[-4.493,0.28]],
  groundNapM: 0.905,
  parts: [
  {
    vertices: [
      [-1.923,2.918,-0.55],
      [2.263,2.659,-0.55],
      [1.92,-2.886,-0.55],
      [-2.268,-2.627,-0.55],
      [-0.183,2.811,-0.55],
      [-0.481,-2.738,-0.55],
      [2.263,2.659,3.191],
      [-0.183,2.811,4.289],
      [-2.268,-2.627,3.087],
      [-0.481,-2.738,4.23],
      [1.92,-2.886,3.152],
      [-1.923,2.918,3.176],
    ],
    faces: [
      [5,1,2],
      [4,5,3],
      [3,0,4],
      [1,5,4],
      [4,7,6],
      [6,1,4],
      [8,3,5],
      [5,9,8],
      [1,6,10],
      [10,2,1],
      [8,0,3],
      [0,8,11],
      [10,5,2],
      [5,10,9],
      [0,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [8,9,7],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.925,2.904],[-2.27,-2.642]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.76,0.598]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.27,-2.642],[1.919,-2.901]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.75,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173593-amsterdam",
  name: "Pand 12173593 (Amsterdam)",
  description: "Pand 12173593 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
