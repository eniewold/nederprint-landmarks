// Pand 12182063 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182063",
  origin: [122139.52,487091.46],
  groundHeight: 45.046,
  groundSamplePoints: [[-1.322,1.94],[-0.764,2.319],[-1.88,1.56],[-1.912,2.808]],
  groundNapM: 2.056,
  parts: [
  {
    vertices: [
      [-1.678,0.051,-0.55],
      [0.555,1.569,-0.55],
      [1.68,-0.084,-0.55],
      [-0.553,-1.604,-0.55],
      [0.555,1.569,3.31],
      [-1.678,0.051,3.552],
      [1.68,-0.084,2.851],
      [-0.553,-1.604,3.093],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[0.554,1.583],[-1.679,0.064]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.64,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182063-amsterdam",
  name: "Pand 12182063 (Amsterdam)",
  description: "Pand 12182063 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
