// Pand 12177136 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177136",
  origin: [120893.26,486165.24],
  groundHeight: 43.547,
  groundSamplePoints: [[-2.266,2.535],[-2.851,1.999],[-1.681,3.07],[-2.975,3.309]],
  groundNapM: 0.557,
  parts: [
  {
    vertices: [
      [0.179,-2.601,-0.55],
      [-1.405,-0.827,-0.55],
      [-2.526,0.462,-0.55],
      [-0.185,2.602,-0.55],
      [2.522,-0.508,-0.55],
      [-1.405,-0.827,4.149],
      [0.179,-2.601,4.183],
      [2.522,-0.508,4.099],
      [-2.526,0.462,4.125],
      [-0.185,2.602,4.04],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [1,4,0],
      [5,1,0],
      [0,6,5],
      [7,0,4],
      [0,7,6],
      [8,2,1],
      [1,5,8],
      [2,8,9],
      [9,3,2],
      [3,9,4],
      [7,4,9],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.185,2.609],[-2.525,0.468]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.39,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177136-amsterdam",
  name: "Pand 12177136 (Amsterdam)",
  description: "Pand 12177136 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
