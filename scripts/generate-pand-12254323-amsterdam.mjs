// Pand 12254323 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254323",
  origin: [121332.82,486191.76],
  groundHeight: 44.351,
  groundSamplePoints: [[0.763,2.334],[1.965,1.927],[-0.44,2.741],[1.1,3.329]],
  groundNapM: 1.361,
  parts: [
  {
    vertices: [
      [-2.075,1.882,-0.55],
      [2.735,0.253,-0.55],
      [2.222,-1.988,-0.55],
      [1.101,-1.732,-0.55],
      [1.252,-1.072,-0.55],
      [-1.61,-0.443,-0.55],
      [-1.696,-1.092,-0.55],
      [-2.702,-0.857,-0.55],
      [-1.61,-0.443,2.662],
      [1.252,-1.072,2.536],
      [-2.702,-0.857,2.642],
      [-1.696,-1.092,2.596],
      [2.735,0.253,2.644],
      [-2.075,1.882,2.916],
      [1.101,-1.732,2.47],
      [2.222,-1.988,2.419],
    ],
    faces: [
      [4,2,3],
      [5,6,7],
      [2,4,1],
      [5,7,0],
      [0,1,4],
      [4,5,0],
      [9,5,4],
      [5,9,8],
      [11,7,6],
      [7,11,10],
      [5,8,11],
      [11,6,5],
      [0,13,12],
      [12,1,0],
      [10,0,7],
      [0,10,13],
      [14,4,3],
      [4,14,9],
      [15,3,2],
      [3,15,14],
      [1,12,15],
      [15,2,1],
      [9,14,15],
      [10,11,8],
      [9,15,12],
      [13,10,8],
      [9,12,13],
      [13,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.735,0.241],[-2.075,1.87]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.99,0.552]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254323-amsterdam",
  name: "Pand 12254323 (Amsterdam)",
  description: "Pand 12254323 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
