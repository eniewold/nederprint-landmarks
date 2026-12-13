// Pand 12181971 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181971",
  origin: [122064.52,486356.68],
  groundHeight: 43.7,
  groundSamplePoints: [[-0.863,2.883],[0.48,3.29],[-2.207,2.476],[-1.168,3.888]],
  groundNapM: 0.71,
  parts: [
  {
    vertices: [
      [-3.16,0.778,-0.55],
      [2.215,2.405,-0.55],
      [3.145,-0.789,-0.55],
      [-2.195,-2.407,-0.55],
      [2.215,2.405,3.104],
      [-3.16,0.778,3.061],
      [3.145,-0.789,3.219],
      [-2.195,-2.407,3.177],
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
    line: [[2.215,2.405],[-3.159,0.777]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.41,0.603]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181971-amsterdam",
  name: "Pand 12181971 (Amsterdam)",
  description: "Pand 12181971 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
