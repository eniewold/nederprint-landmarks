// Pand 12170199 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170199",
  origin: [120524.09,487037.62],
  groundHeight: 43.704,
  groundSamplePoints: [[1.228,-2.287],[2.523,-1.592],[-0.067,-2.982],[1.725,-3.212]],
  groundNapM: 0.714,
  parts: [
  {
    vertices: [
      [-2.0,-2.5,-0.55],
      [-3.179,-0.291,-0.55],
      [2.009,2.475,-0.55],
      [3.181,0.28,-0.55],
      [-3.179,-0.291,2.983],
      [-2.0,-2.5,3.33],
      [3.181,0.28,3.268],
      [2.009,2.475,2.923],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [6,0,3],
      [0,6,5],
      [1,4,7],
      [7,2,1],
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
    line: [[-2.0,-2.487],[3.18,0.292]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.56,0.624]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170199-amsterdam",
  name: "Pand 12170199 (Amsterdam)",
  description: "Pand 12170199 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
