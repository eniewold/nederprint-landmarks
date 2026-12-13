// Pand 12182054 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182054",
  origin: [122126.54,487090.7],
  groundHeight: 44.974,
  groundSamplePoints: [[-1.949,-1.311],[-1.613,-1.808],[-2.284,-0.814],[-2.819,-1.899]],
  groundNapM: 1.984,
  parts: [
  {
    vertices: [
      [1.503,-0.447,-0.55],
      [-0.158,-1.563,-0.55],
      [-1.501,0.424,-0.55],
      [0.165,1.544,-0.55],
      [-0.158,-1.563,2.505],
      [1.503,-0.447,2.778],
      [0.165,1.544,2.754],
      [-1.501,0.424,2.48],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.501,0.438],[-0.159,-1.55]],
    margin: 0.39,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.88,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182054-amsterdam",
  name: "Pand 12182054 (Amsterdam)",
  description: "Pand 12182054 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
