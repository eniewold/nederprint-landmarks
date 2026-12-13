// Pand 12170676 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170676",
  origin: [122747.35,486201.25],
  groundHeight: 43.349,
  groundSamplePoints: [[0.96,-3.124],[2.503,-2.642],[-0.583,-3.606],[1.273,-4.126]],
  groundNapM: 0.359,
  parts: [
  {
    vertices: [
      [2.49,2.814,-0.55],
      [3.641,-0.872,-0.55],
      [-2.531,-2.8,-0.55],
      [-3.645,0.846,-0.55],
      [-2.531,-2.8,2.617],
      [3.641,-0.872,2.557],
      [-3.645,0.846,3.054],
      [2.49,2.814,2.999],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,2,1],
      [2,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,7],
      [7,0,3],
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
    line: [[-2.528,-2.799],[3.643,-0.872]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.95,0.663]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.492,2.815],[-3.642,0.847]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.3,0.662]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170676-amsterdam",
  name: "Pand 12170676 (Amsterdam)",
  description: "Pand 12170676 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
