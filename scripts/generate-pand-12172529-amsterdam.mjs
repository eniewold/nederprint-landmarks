// Pand 12172529 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172529",
  origin: [120671.49,488281.27],
  groundHeight: 43.26,
  groundSamplePoints: [[0.584,-2.292],[1.176,-2.142],[-0.008,-2.442],[0.842,-3.31]],
  groundNapM: 0.27,
  parts: [
  {
    vertices: [
      [1.438,-0.673,-0.55],
      [-0.932,-1.273,-0.55],
      [-1.432,0.701,-0.55],
      [0.938,1.302,-0.55],
      [-0.932,-1.273,2.536],
      [1.438,-0.673,2.509],
      [0.938,1.302,2.519],
      [-1.432,0.701,2.546],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-0.932,-1.283],[1.437,-0.683]],
    margin: 0.4,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.84,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172529-amsterdam",
  name: "Pand 12172529 (Amsterdam)",
  description: "Pand 12172529 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
