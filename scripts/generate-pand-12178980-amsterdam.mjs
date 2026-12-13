// Pand 12178980 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178980",
  origin: [121737.27,486415.32],
  groundHeight: 43.927,
  groundSamplePoints: [[0.936,-3.158],[2.142,-2.818],[-0.27,-3.498],[1.221,-4.169]],
  groundNapM: 0.937,
  parts: [
  {
    vertices: [
      [2.984,-1.19,-0.55],
      [-1.841,-2.55,-0.55],
      [-2.988,1.151,-0.55],
      [1.818,2.547,-0.55],
      [-1.841,-2.55,2.653],
      [2.984,-1.19,2.71],
      [1.818,2.547,2.723],
      [-2.988,1.151,2.666],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-1.842,-2.539],[2.982,-1.179]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.99,0.545]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178980-amsterdam",
  name: "Pand 12178980 (Amsterdam)",
  description: "Pand 12178980 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
