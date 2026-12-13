// Pand 12167583 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167583",
  origin: [121135.74,488650.05],
  groundHeight: 44.319,
  groundSamplePoints: [[-0.26,-3.188],[0.404,-3.242],[-0.923,-3.134],[-0.344,-4.235]],
  groundNapM: 1.329,
  parts: [
  {
    vertices: [
      [-1.183,1.944,-0.55],
      [1.492,1.727,-0.55],
      [1.173,-1.959,-0.55],
      [-1.481,-1.745,-0.55],
      [-1.279,0.749,-0.55],
      [1.392,0.575,-0.55],
      [-1.183,1.944,2.31],
      [-1.279,0.749,2.878],
      [1.492,1.727,2.184],
      [1.392,0.575,2.732],
      [-1.481,-1.745,2.346],
      [1.173,-1.959,2.192],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [0,6,8],
      [8,1,0],
      [1,8,5],
      [9,5,8],
      [10,4,3],
      [4,10,7],
      [11,3,2],
      [3,11,10],
      [5,9,11],
      [11,2,5],
      [6,7,9],
      [9,8,6],
      [7,10,11],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.495,1.737],[-1.179,1.953]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.78,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.179,1.953],[-1.477,-1.735]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.83,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12167583-amsterdam",
  name: "Pand 12167583 (Amsterdam)",
  description: "Pand 12167583 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
