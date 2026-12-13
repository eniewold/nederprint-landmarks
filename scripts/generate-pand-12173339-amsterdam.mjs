// Pand 12173339 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173339",
  origin: [120569.71,487603.24],
  groundHeight: 43.103,
  groundSamplePoints: [[1.295,-3.619],[0.432,-3.929],[2.159,-3.309],[1.65,-4.607]],
  groundNapM: 0.113,
  parts: [
  {
    vertices: [
      [2.265,-1.847,-0.55],
      [2.137,-1.348,-0.55],
      [-1.065,-2.473,-0.55],
      [-2.565,1.726,-0.55],
      [0.891,2.965,-0.55],
      [2.571,-1.737,-0.55],
      [1.593,0.997,-0.55],
      [-1.855,-0.264,-0.55],
      [-1.855,-0.264,9.458],
      [-1.065,-2.473,5.956],
      [-2.565,1.726,6.285],
      [2.265,-1.847,5.168],
      [2.571,-1.737,5.169],
      [0.891,2.965,6.362],
      [2.137,-1.348,5.934],
      [1.593,0.997,9.501],
    ],
    faces: [
      [1,5,0],
      [1,2,7],
      [6,3,4],
      [5,1,6],
      [3,6,7],
      [7,6,1],
      [9,7,2],
      [7,9,8],
      [10,3,7],
      [7,8,10],
      [11,0,5],
      [5,12,11],
      [3,10,4],
      [13,4,10],
      [11,1,0],
      [1,11,14],
      [14,2,1],
      [2,14,9],
      [6,15,12],
      [12,5,6],
      [4,13,6],
      [15,6,13],
      [15,8,9],
      [14,11,12],
      [15,9,14],
      [14,12,15],
      [10,8,13],
      [15,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.888,-2.968],[2.567,-1.728]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.05,0.72],[4.13,5.29,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173339-amsterdam",
  name: "Pand 12173339 (Amsterdam)",
  description: "Pand 12173339 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
