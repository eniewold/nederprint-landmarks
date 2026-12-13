// Pand 12186300 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012186300",
  origin: [121072.33,486012.74],
  groundHeight: 44.024,
  groundSamplePoints: [[-0.538,-2.647],[-0.071,-2.737],[-1.005,-2.558],[-0.735,-3.679]],
  groundNapM: 1.034,
  parts: [
  {
    vertices: [
      [-0.653,1.493,-0.55],
      [1.213,1.137,-0.55],
      [0.649,-1.504,-0.55],
      [-1.218,-1.147,-0.55],
      [1.213,1.137,2.561],
      [-0.653,1.493,2.535],
      [0.649,-1.504,2.538],
      [-1.218,-1.147,2.512],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.653,1.498],[-1.218,-1.143]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.85,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12186300-amsterdam",
  name: "Pand 12186300 (Amsterdam)",
  description: "Pand 12186300 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
