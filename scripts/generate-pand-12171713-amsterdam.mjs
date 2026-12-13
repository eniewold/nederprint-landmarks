// Pand 12171713 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171713",
  origin: [121893.58,487248.23],
  groundHeight: 44.766,
  groundSamplePoints: [[1.717,-2.642],[0.283,-3.608],[3.151,-1.676],[2.304,-3.513]],
  groundNapM: 1.776,
  parts: [
  {
    vertices: [
      [0.793,3.156,-0.55],
      [3.831,0.41,-0.55],
      [-1.905,-3.456,-0.55],
      [-3.152,-1.56,-0.55],
      [-1.849,-0.663,-0.55],
      [-2.794,0.738,-0.55],
      [1.491,-1.167,-0.55],
      [-2.004,-0.434,-0.55],
      [-3.152,-1.56,4.06],
      [-1.905,-3.456,4.101],
      [-1.849,-0.663,4.074],
      [-2.794,0.738,0.684],
      [-2.004,-0.434,0.722],
      [0.793,3.156,0.722],
      [1.491,-1.167,4.138],
      [1.491,-1.167,0.814],
      [-1.611,-0.034,0.724],
      [-1.611,-0.034,4.071],
      [-2.004,-0.434,4.068],
      [3.831,0.41,0.839],
    ],
    faces: [
      [0,1,6],
      [4,2,3],
      [0,7,5],
      [7,0,6],
      [2,4,6],
      [7,6,4],
      [8,3,2],
      [2,9,8],
      [3,8,4],
      [10,4,8],
      [11,5,7],
      [7,12,11],
      [5,11,0],
      [13,0,11],
      [16,17,15],
      [14,15,17],
      [12,7,4],
      [12,10,18],
      [10,12,4],
      [18,16,12],
      [16,18,17],
      [15,6,1],
      [1,19,15],
      [0,13,1],
      [19,1,13],
      [15,2,6],
      [15,14,9],
      [2,15,9],
      [16,15,13],
      [11,12,16],
      [19,13,15],
      [11,16,13],
      [10,8,9],
      [17,18,10],
      [9,14,10],
      [17,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.152,-1.559],[-1.905,-3.455]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.4,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12171713-amsterdam",
  name: "Pand 12171713 (Amsterdam)",
  description: "Pand 12171713 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
