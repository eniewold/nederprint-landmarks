// Pand 12246214 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246214",
  origin: [122275.73,487006.79],
  groundHeight: 45.027,
  groundSamplePoints: [[2.36,1.557],[2.652,1.115],[2.069,2.0],[3.238,2.135]],
  groundNapM: 2.037,
  parts: [
  {
    vertices: [
      [1.816,-0.084,-0.55],
      [-0.649,-1.706,-0.55],
      [-1.814,0.066,-0.55],
      [0.651,1.688,-0.55],
      [1.816,-0.084,2.746],
      [0.651,1.688,2.747],
      [-1.814,0.066,2.723],
      [-0.649,-1.706,2.722],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,4],
      [4,0,3],
      [2,6,3],
      [5,3,6],
      [7,2,1],
      [2,7,6],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.815,-0.07],[0.65,1.701]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.06,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12246214-amsterdam",
  name: "Pand 12246214 (Amsterdam)",
  description: "Pand 12246214 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
