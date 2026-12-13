// Pand 12181483 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181483",
  origin: [122632.95,486778.24],
  groundHeight: 44.024,
  groundSamplePoints: [[-2.306,1.302],[-1.386,2.93],[-3.227,-0.326],[-3.22,1.819]],
  groundNapM: 1.034,
  parts: [
  {
    vertices: [
      [0.708,3.892,-0.55],
      [2.97,2.612,-0.55],
      [-0.713,-3.899,-0.55],
      [-2.976,-2.62,-0.55],
      [2.97,2.612,3.562],
      [0.708,3.892,3.04],
      [-0.713,-3.899,2.984],
      [-2.976,-2.62,2.462],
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
    line: [[0.71,3.893],[-2.973,-2.618]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,1.98,0.573]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181483-amsterdam",
  name: "Pand 12181483 (Amsterdam)",
  description: "Pand 12181483 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
