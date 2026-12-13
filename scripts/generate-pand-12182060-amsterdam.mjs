// Pand 12182060 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182060",
  origin: [122134.13,487083.64],
  groundHeight: 45.035,
  groundSamplePoints: [[-1.312,1.95],[-1.868,1.575],[-0.757,2.325],[-1.9,2.82]],
  groundNapM: 2.045,
  parts: [
  {
    vertices: [
      [-1.668,0.068,-0.55],
      [0.554,1.568,-0.55],
      [1.674,-0.09,-0.55],
      [-0.564,-1.601,-0.55],
      [0.554,1.568,2.779],
      [-1.668,0.068,2.837],
      [1.674,-0.09,2.514],
      [-0.564,-1.601,2.572],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.554,1.581],[-1.668,0.081]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.08,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182060-amsterdam",
  name: "Pand 12182060 (Amsterdam)",
  description: "Pand 12182060 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
