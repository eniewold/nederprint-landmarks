// Pand 12174717 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174717",
  origin: [120381.08,487232.79],
  groundHeight: 43.674,
  groundSamplePoints: [[-1.488,3.792],[-2.3,3.474],[-0.675,4.11],[-1.871,4.77]],
  groundNapM: 0.684,
  parts: [
  {
    vertices: [
      [2.637,-1.903,-0.55],
      [-0.624,-3.178,-0.55],
      [-2.62,1.887,-0.55],
      [0.63,3.158,-0.55],
      [-0.624,-3.178,4.809],
      [2.637,-1.903,4.775],
      [0.63,3.158,4.82],
      [-2.62,1.887,4.854],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.629,3.171],[-2.621,1.899]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.15,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174717-amsterdam",
  name: "Pand 12174717 (Amsterdam)",
  description: "Pand 12174717 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
