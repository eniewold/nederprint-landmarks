// Pand 12182053 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182053",
  origin: [122125.12,487092.82],
  groundHeight: 44.954,
  groundSamplePoints: [[-1.955,-1.318],[-2.333,-0.759],[-1.578,-1.878],[-2.826,-1.906]],
  groundNapM: 1.964,
  parts: [
  {
    vertices: [
      [1.585,-0.576,-0.55],
      [-0.081,-1.696,-0.55],
      [-1.592,0.543,-0.55],
      [0.078,1.664,-0.55],
      [-0.081,-1.696,2.509],
      [1.585,-0.576,2.724],
      [0.078,1.664,2.762],
      [-1.592,0.543,2.546],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-1.592,0.556],[-0.081,-1.682]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.9,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182053-amsterdam",
  name: "Pand 12182053 (Amsterdam)",
  description: "Pand 12182053 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
