// Pand 12175936 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175936",
  origin: [121142.16,488636.18],
  groundHeight: 44.3,
  groundSamplePoints: [[-3.19,0.262],[-3.106,1.294],[-3.274,-0.77],[-4.236,0.347]],
  groundNapM: 1.31,
  parts: [
  {
    vertices: [
      [-1.68,2.206,-0.55],
      [2.008,1.907,-0.55],
      [1.673,-2.222,-0.55],
      [-2.015,-1.921,-0.55],
      [2.008,1.907,2.698],
      [-1.68,2.206,2.474],
      [1.673,-2.222,2.745],
      [-2.015,-1.921,2.521],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.676,2.216],[-2.012,-1.912]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.84,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.676,-2.212],[2.012,1.916]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.01,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.012,1.916],[-1.676,2.216]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.85,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175936-amsterdam",
  name: "Pand 12175936 (Amsterdam)",
  description: "Pand 12175936 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
