// Pand 12178435 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178435",
  origin: [121723.61,486033.94],
  groundHeight: 43.318,
  groundSamplePoints: [[0.85,-2.62],[-0.476,-3.056],[2.176,-2.183],[1.178,-3.617]],
  groundNapM: 0.328,
  parts: [
  {
    vertices: [
      [2.27,2.197,-0.55],
      [3.081,-0.463,-0.55],
      [-2.224,-2.208,-0.55],
      [-3.101,0.487,-0.55],
      [-2.224,-2.208,3.819],
      [3.081,-0.463,4.063],
      [-3.101,0.487,5.768],
      [2.27,2.197,5.978],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,2,1],
      [1,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,0],
      [7,0,6],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.224,-2.209],[3.081,-0.465]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.55,0.6]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178435-amsterdam",
  name: "Pand 12178435 (Amsterdam)",
  description: "Pand 12178435 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
