// Pand 12246854 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246854",
  origin: [120829.66,486766.97],
  groundHeight: 44.617,
  groundSamplePoints: [[3.687,-0.255],[3.591,-1.652],[3.782,1.143],[4.734,-0.326]],
  groundNapM: 1.627,
  parts: [
  {
    vertices: [
      [2.15,-2.973,-0.55],
      [-2.54,-2.637,-0.55],
      [-2.158,2.936,-0.55],
      [2.532,2.617,-0.55],
      [2.233,-1.751,-0.55],
      [-2.456,-1.425,-0.55],
      [-2.456,-1.425,3.069],
      [-2.456,-1.425,2.483],
      [2.233,-1.751,2.423],
      [2.233,-1.751,3.102],
      [-2.54,-2.637,2.293],
      [-2.158,2.936,3.073],
      [2.532,2.617,3.106],
      [2.15,-2.973,2.231],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [9,7,8],
      [7,9,6],
      [10,5,1],
      [5,10,7],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,3],
      [12,3,11],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [13,1,0],
      [1,13,10],
      [4,8,13],
      [13,0,4],
      [11,6,12],
      [9,12,6],
      [7,10,8],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.149,-2.957],[2.531,2.632]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.73,0.602]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.158,2.952],[-2.54,-2.622]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.78,0.601]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12246854-amsterdam",
  name: "Pand 12246854 (Amsterdam)",
  description: "Pand 12246854 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
