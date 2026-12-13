// Pand 12180641 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180641",
  origin: [123092.6,487053.96],
  groundHeight: 43.897,
  groundSamplePoints: [[1.825,2.154],[2.328,1.654],[2.566,2.898],[3.068,2.398]],
  groundNapM: 0.907,
  parts: [
  {
    vertices: [
      [1.88,0.207,-0.55],
      [1.869,-0.584,-0.55],
      [0.606,-1.852,-0.55],
      [-0.188,-1.87,-0.55],
      [-2.199,0.13,-0.55],
      [-0.131,2.207,-0.55],
      [1.41,-1.045,-0.55],
      [-0.489,-1.571,-0.55],
      [1.88,0.207,13.288],
      [-0.131,2.207,13.71],
      [-0.489,-1.571,9.897],
      [-0.188,-1.87,9.862],
      [-2.199,0.13,13.714],
      [-0.489,-1.571,13.355],
      [1.869,-0.584,13.207],
      [0.606,-1.852,9.842],
      [1.34,-0.887,9.907],
      [1.34,-0.887,13.231],
      [1.41,-1.045,9.891],
      [1.41,-1.045,13.207],
    ],
    faces: [
      [6,0,1],
      [7,6,2],
      [2,3,7],
      [7,4,5],
      [7,0,6],
      [0,7,5],
      [5,9,8],
      [8,0,5],
      [11,7,3],
      [7,11,10],
      [10,4,7],
      [10,13,12],
      [4,10,12],
      [0,8,14],
      [14,1,0],
      [9,5,4],
      [4,12,9],
      [15,3,2],
      [3,15,11],
      [17,10,16],
      [10,17,13],
      [19,16,18],
      [16,19,17],
      [6,18,15],
      [15,2,6],
      [1,14,18],
      [18,6,1],
      [19,18,14],
      [10,11,15],
      [18,16,15],
      [10,15,16],
      [12,13,9],
      [8,9,17],
      [19,14,17],
      [17,9,13],
      [8,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.878,0.197],[-0.132,2.197]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.64,0.72],[4.72,6.79,0.58],[7.69,9.75,0.58],[10.65,12.72,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180641-amsterdam",
  name: "Pand 12180641 (Amsterdam)",
  description: "Pand 12180641 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
