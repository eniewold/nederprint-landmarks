// Pand 12176850 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176850",
  origin: [120859.76,487231.49],
  groundHeight: 44.485,
  groundSamplePoints: [[-3.056,0.199],[-3.14,-1.071],[-2.972,1.47],[-4.104,0.268]],
  groundNapM: 1.495,
  parts: [
  {
    vertices: [
      [-1.54,2.666,-0.55],
      [1.873,2.439,-0.55],
      [1.537,-2.642,-0.55],
      [-1.876,-2.416,-0.55],
      [1.873,2.439,3.362],
      [-1.54,2.666,3.403],
      [1.537,-2.642,3.436],
      [-1.876,-2.416,3.477],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.541,2.651],[-1.877,-2.431]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.74,0.554]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.536,-2.656],[1.872,2.425]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.7,0.554]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176850-amsterdam",
  name: "Pand 12176850 (Amsterdam)",
  description: "Pand 12176850 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
