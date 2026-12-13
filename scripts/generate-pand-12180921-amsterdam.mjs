// Pand 12180921 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180921",
  origin: [122117.41,486398.62],
  groundHeight: 43.722,
  groundSamplePoints: [[-0.811,2.636],[-2.174,2.216],[0.552,3.056],[-1.12,3.639]],
  groundNapM: 0.732,
  parts: [
  {
    vertices: [
      [3.143,-0.499,-0.55],
      [-2.309,-2.178,-0.55],
      [-3.14,0.521,-0.55],
      [2.312,2.199,-0.55],
      [-2.309,-2.178,3.062],
      [3.143,-0.499,3.063],
      [2.312,2.199,3.037],
      [-3.14,0.521,3.036],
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
    line: [[2.312,2.185],[-3.14,0.506]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.36,0.61]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.309,-2.192],[3.143,-0.513]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.38,0.61]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180921-amsterdam",
  name: "Pand 12180921 (Amsterdam)",
  description: "Pand 12180921 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
