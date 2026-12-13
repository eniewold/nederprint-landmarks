// Pand 12175803 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175803",
  origin: [121156.03,486117.77],
  groundHeight: 44.226,
  groundSamplePoints: [[0.668,2.934],[-0.482,3.197],[1.819,2.671],[0.902,3.958]],
  groundNapM: 1.236,
  parts: [
  {
    vertices: [
      [-1.933,2.157,-0.55],
      [2.669,1.105,-0.55],
      [1.923,-2.139,-0.55],
      [-2.676,-1.084,-0.55],
      [2.669,1.105,2.93],
      [-1.933,2.157,2.959],
      [1.923,-2.139,3.014],
      [-2.676,-1.084,3.043],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.668,1.092],[-1.933,2.144]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.27,0.51]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.923,-2.153],[2.668,1.092]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.27,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175803-amsterdam",
  name: "Pand 12175803 (Amsterdam)",
  description: "Pand 12175803 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
