// Pand 12180417 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180417",
  origin: [121358.4,485957.91],
  groundHeight: 43.519,
  groundSamplePoints: [[0.412,2.304],[1.704,2.073],[-0.88,2.534],[0.596,3.337]],
  groundNapM: 0.529,
  parts: [
  {
    vertices: [
      [2.758,0.527,-0.55],
      [2.408,-1.432,-0.55],
      [-2.759,-0.51,-0.55],
      [-2.41,1.449,-0.55],
      [2.408,-1.432,2.661],
      [2.758,0.527,2.589],
      [-2.41,1.449,2.637],
      [-2.759,-0.51,2.709],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.758,0.513],[-2.409,1.436]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.94,0.57]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180417-amsterdam",
  name: "Pand 12180417 (Amsterdam)",
  description: "Pand 12180417 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
