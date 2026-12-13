// Pand 12172161 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172161",
  origin: [120786.41,486584.71],
  groundHeight: 43.608,
  groundSamplePoints: [[2.783,2.769],[4.123,1.493],[1.443,4.044],[3.507,3.53]],
  groundNapM: 0.618,
  parts: [
  {
    vertices: [
      [-0.411,3.516,-0.55],
      [4.219,-1.105,-0.55],
      [1.185,-4.293,-0.55],
      [-1.499,-1.64,-0.55],
      [-1.937,-2.104,-0.55],
      [-4.594,0.369,-0.55],
      [-0.828,4.327,-0.55],
      [-0.162,3.694,-0.55],
      [4.219,-1.105,2.818],
      [-0.411,3.516,2.89],
      [-4.594,0.369,3.072],
      [-1.937,-2.104,3.028],
      [-1.499,-1.64,3.007],
      [1.185,-4.293,2.964],
      [-0.828,4.327,2.89],
      [-0.162,3.694,2.879],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [6,7,0],
      [1,3,0],
      [0,5,6],
      [5,0,3],
      [0,9,8],
      [8,1,0],
      [11,5,4],
      [5,11,10],
      [3,12,4],
      [11,4,12],
      [13,3,2],
      [3,13,12],
      [1,8,2],
      [13,2,8],
      [14,6,5],
      [5,10,14],
      [15,0,7],
      [0,15,9],
      [6,14,15],
      [15,7,6],
      [13,8,12],
      [10,11,12],
      [9,15,14],
      [9,12,8],
      [14,10,9],
      [12,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.533,-0.76],[-0.828,4.342]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.15,0.568]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.828,4.342],[-4.595,0.384]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.24,0.59]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.185,-4.278],[4.533,-0.76]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.16,0.527]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172161-amsterdam",
  name: "Pand 12172161 (Amsterdam)",
  description: "Pand 12172161 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
