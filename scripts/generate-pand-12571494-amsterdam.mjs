// Pand 12571494 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571494",
  origin: [121769.96,486610.26],
  groundHeight: 43.59,
  groundSamplePoints: [[-5.143,1.379],[-4.787,2.426],[-5.499,0.332],[-6.137,1.717]],
  groundNapM: 0.6,
  parts: [
  {
    vertices: [
      [3.378,-3.026,-0.55],
      [-4.576,-1.16,-0.55],
      [-3.151,3.026,-0.55],
      [4.419,1.174,-0.55],
      [1.844,-2.667,-0.55],
      [2.569,1.627,-0.55],
      [3.78,-1.402,-0.55],
      [3.78,-1.402,11.797],
      [3.78,-1.402,10.553],
      [4.419,1.174,11.797],
      [-4.576,-1.16,8.371],
      [1.844,-2.667,8.332],
      [2.121,-1.026,10.55],
      [2.121,-1.026,8.425],
      [1.844,-2.667,10.467],
      [-3.151,3.026,8.615],
      [3.378,-3.026,10.469],
      [2.121,-1.026,11.805],
      [2.569,1.627,8.576],
      [2.569,1.627,11.806],
    ],
    faces: [
      [4,1,2],
      [6,5,3],
      [6,0,4],
      [5,4,2],
      [5,6,4],
      [3,9,8],
      [8,6,3],
      [7,8,9],
      [11,1,4],
      [1,11,10],
      [14,13,11],
      [13,14,12],
      [10,2,1],
      [2,10,15],
      [11,4,0],
      [11,16,14],
      [16,11,0],
      [7,12,8],
      [12,7,17],
      [6,8,16],
      [16,0,6],
      [18,19,9],
      [3,5,18],
      [18,9,3],
      [12,18,13],
      [12,17,19],
      [18,12,19],
      [2,15,18],
      [18,5,2],
      [12,14,8],
      [16,8,14],
      [7,9,17],
      [19,17,9],
      [10,11,13],
      [18,15,13],
      [10,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.153,3.038],[-4.577,-1.149]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.49,0.72],[5.57,7.74,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12571494-amsterdam",
  name: "Pand 12571494 (Amsterdam)",
  description: "Pand 12571494 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
