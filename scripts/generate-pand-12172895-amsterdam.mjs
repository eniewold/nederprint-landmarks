// Pand 12172895 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172895",
  origin: [120572.02,487768.61],
  groundHeight: 43.394,
  groundSamplePoints: [[0.95,-3.078],[0.056,-3.353],[1.843,-2.803],[1.258,-4.081]],
  groundNapM: 0.404,
  parts: [
  {
    vertices: [
      [1.278,2.217,-0.55],
      [2.344,-1.249,-0.55],
      [-1.23,-2.348,-0.55],
      [-2.328,1.219,-0.55],
      [1.066,2.263,-0.55],
      [1.09,2.153,-0.55],
      [-1.23,-2.348,3.738],
      [2.344,-1.249,3.682],
      [1.066,2.263,3.645],
      [-2.328,1.219,3.698],
      [1.09,2.153,3.647],
      [1.278,2.217,3.644],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,2],
      [7,2,1],
      [2,7,6],
      [3,9,8],
      [8,4,3],
      [9,3,2],
      [2,6,9],
      [4,8,5],
      [10,5,8],
      [5,10,11],
      [11,0,5],
      [0,11,1],
      [7,1,11],
      [9,6,10],
      [10,8,9],
      [7,11,10],
      [7,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.234,-2.337],[2.34,-1.238]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.01,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.243,2.329],[-2.331,1.23]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.98,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.34,-1.238],[1.243,2.329]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.98,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172895-amsterdam",
  name: "Pand 12172895 (Amsterdam)",
  description: "Pand 12172895 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
