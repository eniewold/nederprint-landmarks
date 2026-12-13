// Pand 12181376 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181376",
  origin: [122421.04,487802.07],
  groundHeight: 48.163,
  groundSamplePoints: [[-0.73,-3.571],[-3.851,-2.9],[2.391,-4.241],[-0.951,-4.598]],
  groundNapM: 5.173,
  parts: [
  {
    vertices: [
      [5.795,-3.597,-0.55],
      [5.247,-3.48,-0.55],
      [5.344,-3.116,-0.55],
      [-6.003,-0.828,-0.55],
      [-5.337,3.426,-0.55],
      [6.725,0.702,-0.55],
      [6.725,0.702,4.503],
      [-5.337,3.426,4.53],
      [5.344,-3.116,4.622],
      [5.247,-3.48,4.633],
      [-6.003,-0.828,4.656],
      [5.795,-3.597,4.632],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [5,0,2],
      [2,4,5],
      [4,7,6],
      [6,5,4],
      [8,2,1],
      [1,9,8],
      [8,3,2],
      [3,8,10],
      [5,6,0],
      [11,0,6],
      [7,4,3],
      [3,10,7],
      [11,1,0],
      [1,11,9],
      [7,10,8],
      [9,11,8],
      [6,7,8],
      [6,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.747,0.807],[-5.654,3.675]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,3.84,0.524]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[5.795,-3.592],[6.747,0.807]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.85,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181376-amsterdam",
  name: "Pand 12181376 (Amsterdam)",
  description: "Pand 12181376 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
