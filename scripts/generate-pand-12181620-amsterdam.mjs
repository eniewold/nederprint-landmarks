// Pand 12181620 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181620",
  origin: [122526.81,487774.49],
  groundHeight: 43.598,
  groundSamplePoints: [[0.45,-3.693],[1.411,-3.576],[-0.512,-3.81],[0.323,-2.651]],
  groundNapM: 0.608,
  parts: [
  {
    vertices: [
      [2.082,-1.082,-0.55],
      [-1.764,-1.551,-0.55],
      [-2.082,1.061,-0.55],
      [1.765,1.53,-0.55],
      [-1.764,-1.551,6.312],
      [2.082,-1.082,6.333],
      [1.765,1.53,5.955],
      [-2.082,1.061,5.934],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.763,-1.545],[2.083,-1.077]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.25,0.72],[4.33,5.6,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.765,1.535],[-2.081,1.067]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.08,0.72],[4.16,5.33,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181620-amsterdam",
  name: "Pand 12181620 (Amsterdam)",
  description: "Pand 12181620 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
