// Pand 12175534 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175534",
  origin: [121116.8,488642.18],
  groundHeight: 44.376,
  groundSamplePoints: [[-3.19,0.285],[-3.23,-0.169],[-3.15,0.74],[-4.236,0.377]],
  groundNapM: 1.386,
  parts: [
  {
    vertices: [
      [-1.212,1.017,-0.55],
      [1.916,0.739,-0.55],
      [1.756,-1.08,-0.55],
      [-1.476,-0.792,-0.55],
      [-1.476,-0.792,2.679],
      [1.756,-1.08,2.601],
      [1.916,0.739,2.578],
      [-1.212,1.017,2.654],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,3,2],
      [3,5,4],
      [0,7,6],
      [6,1,0],
      [1,6,2],
      [5,2,6],
      [7,0,3],
      [3,4,7],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.925,-0.742],[1.76,-1.07]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.94,0.72]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175534-amsterdam",
  name: "Pand 12175534 (Amsterdam)",
  description: "Pand 12175534 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
