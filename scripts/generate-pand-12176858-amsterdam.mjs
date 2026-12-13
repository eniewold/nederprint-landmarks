// Pand 12176858 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176858",
  origin: [120861.02,487193.99],
  groundHeight: 44.424,
  groundSamplePoints: [[-3.365,0.236],[-3.556,-2.656],[-3.173,3.128],[-4.412,0.305]],
  groundNapM: 1.434,
  parts: [
  {
    vertices: [
      [2.071,2.3,-0.55],
      [2.291,2.284,-0.55],
      [1.894,-3.737,-0.55],
      [1.673,-3.721,-0.55],
      [1.53,-5.882,-0.55],
      [-2.4,-5.622,-0.55],
      [-1.634,5.946,-0.55],
      [2.294,5.685,-0.55],
      [-2.4,-5.622,3.289],
      [1.53,-5.882,3.319],
      [1.673,-3.721,3.317],
      [2.291,2.284,3.315],
      [2.071,2.3,3.313],
      [2.294,5.685,3.31],
      [-1.634,5.946,3.281],
      [1.894,-3.737,3.319],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [0,6,7],
      [1,3,0],
      [0,5,6],
      [5,0,3],
      [8,5,4],
      [4,9,8],
      [3,10,4],
      [9,4,10],
      [0,12,1],
      [11,1,12],
      [7,13,0],
      [12,0,13],
      [14,6,5],
      [5,8,14],
      [6,14,7],
      [13,7,14],
      [10,3,2],
      [2,15,10],
      [1,11,2],
      [15,2,11],
      [8,9,10],
      [13,14,12],
      [15,11,10],
      [14,8,12],
      [12,10,11],
      [10,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.635,5.931],[-2.4,-5.637]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.61,0.561]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.893,-3.751],[2.294,5.671]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.63,0.56]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.4,-5.637],[1.53,-5.897]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.62,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176858-amsterdam",
  name: "Pand 12176858 (Amsterdam)",
  description: "Pand 12176858 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
