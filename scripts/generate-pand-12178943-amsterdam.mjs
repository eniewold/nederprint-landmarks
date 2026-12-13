// Pand 12178943 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178943",
  origin: [121615.12,486525.97],
  groundHeight: 44.114,
  groundSamplePoints: [[-0.797,2.599],[-2.619,2.041],[1.026,3.158],[-1.105,3.603]],
  groundNapM: 1.124,
  parts: [
  {
    vertices: [
      [3.246,2.416,-0.55],
      [4.0,-0.052,-0.55],
      [2.28,-0.578,-0.55],
      [2.367,-0.866,-0.55],
      [-1.486,-2.046,-0.55],
      [-1.572,-1.759,-0.55],
      [-3.294,-2.287,-0.55],
      [-4.044,0.181,-0.55],
      [4.0,-0.052,3.554],
      [3.246,2.416,3.537],
      [2.28,-0.578,3.554],
      [-3.294,-2.287,3.556],
      [-1.572,-1.759,3.555],
      [-4.044,0.181,3.539],
      [2.367,-0.866,3.556],
      [-1.486,-2.046,3.557],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,7],
      [7,0,2],
      [3,5,2],
      [5,7,2],
      [0,9,1],
      [8,1,9],
      [1,10,2],
      [10,1,8],
      [12,6,5],
      [6,12,11],
      [13,7,6],
      [6,11,13],
      [2,10,3],
      [14,3,10],
      [12,5,4],
      [4,15,12],
      [14,4,3],
      [4,14,15],
      [7,13,9],
      [9,0,7],
      [10,8,9],
      [15,14,12],
      [13,11,12],
      [10,9,13],
      [10,12,14],
      [10,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.244,2.426],[-4.046,0.191]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.86,0.582]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.487,-2.036],[2.366,-0.855]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.87,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178943-amsterdam",
  name: "Pand 12178943 (Amsterdam)",
  description: "Pand 12178943 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
