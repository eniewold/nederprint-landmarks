// Pand 12179256 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179256",
  origin: [121413.86,486173.65],
  groundHeight: 43.919,
  groundSamplePoints: [[-0.813,-3.561],[-1.986,-3.293],[0.361,-3.83],[-1.047,-4.584]],
  groundNapM: 0.929,
  parts: [
  {
    vertices: [
      [-1.826,2.803,-0.55],
      [2.866,1.729,-0.55],
      [1.834,-2.769,-0.55],
      [-2.858,-1.696,-0.55],
      [2.866,1.729,2.833],
      [-1.826,2.803,2.758],
      [1.834,-2.769,4.685],
      [-2.858,-1.696,4.611],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.858,-1.708],[1.835,-2.782]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.85,0.522]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.866,1.716],[-1.825,2.791]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.31,0.522]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179256-amsterdam",
  name: "Pand 12179256 (Amsterdam)",
  description: "Pand 12179256 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
