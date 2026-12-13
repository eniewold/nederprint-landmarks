// Pand 12167585 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167585",
  origin: [121125.84,488650.86],
  groundHeight: 44.331,
  groundSamplePoints: [[-0.272,-3.186],[0.765,-3.272],[-1.308,-3.101],[-0.358,-4.233]],
  groundNapM: 1.341,
  parts: [
  {
    vertices: [
      [-1.639,1.763,-0.55],
      [-1.602,1.981,-0.55],
      [2.228,1.664,-0.55],
      [1.909,-2.021,-0.55],
      [-2.235,-1.68,-0.55],
      [-1.95,1.79,-0.55],
      [2.007,-0.899,-0.55],
      [-2.136,-0.46,-0.55],
      [-2.235,-1.68,2.039],
      [1.909,-2.021,2.061],
      [-2.136,-0.46,2.747],
      [2.007,-0.899,2.714],
      [2.228,1.664,2.457],
      [-1.602,1.981,2.497],
      [-1.639,1.763,2.519],
      [-1.95,1.79,2.522],
    ],
    faces: [
      [6,3,4],
      [0,7,5],
      [0,1,2],
      [7,6,4],
      [6,7,0],
      [6,0,2],
      [8,4,3],
      [3,9,8],
      [8,7,4],
      [7,8,10],
      [6,11,9],
      [9,3,6],
      [1,13,12],
      [12,2,1],
      [13,1,0],
      [0,14,13],
      [2,12,6],
      [11,6,12],
      [15,5,7],
      [7,10,15],
      [5,15,14],
      [14,0,5],
      [10,8,11],
      [9,11,8],
      [12,13,14],
      [10,11,14],
      [14,15,10],
      [12,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.928,2.018],[-2.233,-1.67]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.86,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.231,1.674],[-1.928,2.018]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.84,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12167585-amsterdam",
  name: "Pand 12167585 (Amsterdam)",
  description: "Pand 12167585 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
