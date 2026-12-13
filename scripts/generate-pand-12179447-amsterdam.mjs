// Pand 12179447 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179447",
  origin: [121414.18,485808.07],
  groundHeight: 44.378,
  groundSamplePoints: [[2.543,-0.256],[2.467,-1.017],[2.62,0.506],[3.588,-0.361]],
  groundNapM: 1.388,
  parts: [
  {
    vertices: [
      [-0.46,1.587,-0.55],
      [1.354,1.405,-0.55],
      [1.048,-1.642,-0.55],
      [-0.833,-1.453,-0.55],
      [-0.833,-1.453,2.574],
      [1.048,-1.642,2.542],
      [1.354,1.405,2.531],
      [-0.46,1.587,2.561],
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
    line: [[1.047,-1.644],[1.353,1.402]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.86,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179447-amsterdam",
  name: "Pand 12179447 (Amsterdam)",
  description: "Pand 12179447 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
