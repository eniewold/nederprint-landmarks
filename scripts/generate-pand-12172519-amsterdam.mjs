// Pand 12172519 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172519",
  origin: [120692.06,488289.2],
  groundHeight: 43.452,
  groundSamplePoints: [[0.691,-2.743],[1.176,-2.62],[0.206,-2.866],[0.949,-3.761]],
  groundNapM: 0.462,
  parts: [
  {
    vertices: [
      [1.329,-1.177,-0.55],
      [-0.61,-1.669,-0.55],
      [-1.334,1.189,-0.55],
      [0.605,1.682,-0.55],
      [-0.61,-1.669,2.372],
      [1.329,-1.177,2.391],
      [0.605,1.682,2.534],
      [-1.334,1.189,2.515],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.61,-1.68],[1.329,-1.189]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.72,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172519-amsterdam",
  name: "Pand 12172519 (Amsterdam)",
  description: "Pand 12172519 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
