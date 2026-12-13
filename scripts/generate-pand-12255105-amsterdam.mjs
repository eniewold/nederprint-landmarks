// Pand 12255105 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012255105",
  origin: [121719.59,486032.13],
  groundHeight: 43.542,
  groundSamplePoints: [[0.861,-2.718],[1.621,-2.478],[0.1,-2.958],[1.177,-3.72]],
  groundNapM: 0.552,
  parts: [
  {
    vertices: [
      [1.976,-0.949,-0.55],
      [-1.066,-1.908,-0.55],
      [-1.966,0.953,-0.55],
      [1.047,1.903,-0.55],
      [-1.066,-1.908,2.584],
      [1.976,-0.949,2.626],
      [1.047,1.903,3.435],
      [-1.966,0.953,3.393],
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
    line: [[-1.066,-1.91],[1.976,-0.951]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.06,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.047,1.902],[-1.966,0.952]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.66,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12255105-amsterdam",
  name: "Pand 12255105 (Amsterdam)",
  description: "Pand 12255105 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
