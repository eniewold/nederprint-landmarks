// Pand 12174046 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174046",
  origin: [120490.02,487790.2],
  groundHeight: 44.016,
  groundSamplePoints: [[2.226,0.761],[1.984,1.471],[2.467,0.052],[3.22,1.1]],
  groundNapM: 1.026,
  parts: [
  {
    vertices: [
      [1.435,-1.104,-0.55],
      [1.229,-1.174,-0.55],
      [-1.077,0.067,-0.55],
      [-1.426,1.09,-0.55],
      [0.469,1.735,-0.55],
      [0.469,1.735,2.395],
      [1.435,-1.104,2.445],
      [-1.426,1.09,2.355],
      [-1.077,0.067,2.374],
      [1.229,-1.174,2.441],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [1,4,0],
      [4,5,0],
      [6,0,5],
      [3,7,4],
      [5,4,7],
      [7,3,2],
      [2,8,7],
      [8,2,1],
      [1,9,8],
      [9,1,0],
      [0,6,9],
      [7,8,5],
      [6,5,9],
      [8,9,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.431,-1.093],[0.465,1.746]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.72,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174046-amsterdam",
  name: "Pand 12174046 (Amsterdam)",
  description: "Pand 12174046 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
