// Pand 12182237 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182237",
  origin: [121755.19,486409.41],
  groundHeight: 43.623,
  groundSamplePoints: [[0.896,-2.851],[-0.303,-3.222],[2.096,-2.481],[1.206,-3.855]],
  groundNapM: 0.633,
  parts: [
  {
    vertices: [
      [2.899,-0.833,-0.55],
      [-1.9,-2.314,-0.55],
      [-2.924,0.787,-0.55],
      [1.915,2.294,-0.55],
      [2.515,0.386,-0.55],
      [-2.331,-1.007,-0.55],
      [2.515,0.386,3.937],
      [1.915,2.294,2.87],
      [-2.924,0.787,2.919],
      [-2.331,-1.007,3.927],
      [-1.9,-2.314,3.018],
      [2.899,-0.833,3.093],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [3,7,4],
      [6,4,7],
      [8,2,5],
      [5,9,8],
      [2,8,7],
      [7,3,2],
      [10,5,1],
      [5,10,9],
      [10,1,0],
      [0,11,10],
      [4,6,11],
      [11,0,4],
      [9,6,7],
      [7,8,9],
      [9,10,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.901,-2.302],[2.897,-0.821]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.71,0.546]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.914,2.306],[-2.926,0.799]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.48,0.551]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.926,0.799],[-1.901,-2.302]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.65,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182237-amsterdam",
  name: "Pand 12182237 (Amsterdam)",
  description: "Pand 12182237 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
