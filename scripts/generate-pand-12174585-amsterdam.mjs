// Pand 12174585 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174585",
  origin: [120701.67,486586.47],
  groundHeight: 43.899,
  groundSamplePoints: [[-1.357,1.573],[-0.654,2.219],[-2.059,0.928],[-2.067,2.346]],
  groundNapM: 0.909,
  parts: [
  {
    vertices: [
      [-0.953,-1.95,-0.55],
      [-1.848,-0.727,-0.55],
      [0.963,1.857,-0.55],
      [1.913,0.837,-0.55],
      [-1.848,-0.727,2.462],
      [-0.953,-1.95,2.577],
      [1.913,0.837,2.503],
      [0.963,1.857,2.399],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [6,0,3],
      [0,6,5],
      [1,4,7],
      [7,2,1],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.962,1.871],[-1.848,-0.712]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.77,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174585-amsterdam",
  name: "Pand 12174585 (Amsterdam)",
  description: "Pand 12174585 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
