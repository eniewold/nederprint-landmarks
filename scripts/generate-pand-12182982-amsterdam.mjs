// Pand 12182982 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182982",
  origin: [121992.34,485862.54],
  groundHeight: 44.743,
  groundSamplePoints: [[-0.757,3.17],[1.69,3.746],[-3.205,2.593],[-0.998,4.192]],
  groundNapM: 1.753,
  parts: [
  {
    vertices: [
      [5.34,-0.717,-0.55],
      [-4.419,-3.059,-0.55],
      [-5.344,0.691,-0.55],
      [4.435,3.041,-0.55],
      [-4.419,-3.059,3.282],
      [5.34,-0.717,3.23],
      [4.435,3.041,3.211],
      [-5.344,0.691,3.264],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.447,3.008],[-5.343,0.703]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.54,0.59]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.419,-3.047],[5.34,-0.705]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.56,0.589]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182982-amsterdam",
  name: "Pand 12182982 (Amsterdam)",
  description: "Pand 12182982 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
