// Pand 12174206 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174206",
  origin: [120327.07,487059.98],
  groundHeight: 43.58,
  groundSamplePoints: [[-1.474,3.695],[-4.293,2.514],[1.345,4.877],[-1.88,4.664]],
  groundNapM: 0.59,
  parts: [
  {
    vertices: [
      [6.712,-0.028,-0.55],
      [-4.805,-4.857,-0.55],
      [-6.554,-0.022,-0.55],
      [-6.326,0.074,-0.55],
      [-6.361,0.171,-0.55],
      [4.688,4.802,-0.55],
      [6.712,-0.028,3.179],
      [4.688,4.802,3.124],
      [-6.361,0.171,3.137],
      [-6.326,0.074,3.138],
      [-6.554,-0.022,3.139],
      [-4.805,-4.857,3.193],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [5,7,0],
      [6,0,7],
      [4,8,7],
      [7,5,4],
      [8,4,3],
      [3,9,8],
      [2,10,9],
      [9,3,2],
      [10,2,1],
      [1,11,10],
      [6,1,0],
      [1,6,11],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.686,4.813],[-6.591,0.087]],
    margin: 0.44,
    bays: 5,
    entrance: 0,
    storeys: [[0.53,2.45,0.586]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[6.711,-0.017],[4.686,4.813]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.46,0.569]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174206-amsterdam",
  name: "Pand 12174206 (Amsterdam)",
  description: "Pand 12174206 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
