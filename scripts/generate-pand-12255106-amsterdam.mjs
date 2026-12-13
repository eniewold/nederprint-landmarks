// Pand 12255106 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012255106",
  origin: [121715.69,486030.9],
  groundHeight: 43.571,
  groundSamplePoints: [[0.856,-2.72],[2.048,-2.344],[-0.336,-3.095],[1.172,-3.721]],
  groundNapM: 0.581,
  parts: [
  {
    vertices: [
      [-2.834,0.679,-0.55],
      [1.934,2.183,-0.55],
      [2.834,-0.678,-0.55],
      [-1.933,-2.183,-0.55],
      [1.934,2.183,3.385],
      [-2.834,0.679,3.324],
      [2.834,-0.678,2.555],
      [-1.933,-2.183,2.494],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[-1.934,-2.184],[2.834,-0.68]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.97,0.544]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.934,2.182],[-2.834,0.678]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.59,0.544]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12255106-amsterdam",
  name: "Pand 12255106 (Amsterdam)",
  description: "Pand 12255106 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
