// Pand 12176361 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176361",
  origin: [120893.52,487519.37],
  groundHeight: 44.013,
  groundSamplePoints: [[-2.153,1.23],[-1.047,3.166],[-3.259,-0.706],[-3.065,1.75]],
  groundNapM: 1.023,
  parts: [
  {
    vertices: [
      [-1.233,-4.422,-0.55],
      [-3.192,-3.304,-0.55],
      [1.232,4.441,-0.55],
      [3.192,3.319,-0.55],
      [-3.192,-3.304,3.632],
      [-1.233,-4.422,3.592],
      [3.192,3.319,3.565],
      [1.232,4.441,3.605],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.231,4.432],[-3.192,-3.312]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.93,0.532]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.233,-4.431],[3.191,3.312]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.9,0.532]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176361-amsterdam",
  name: "Pand 12176361 (Amsterdam)",
  description: "Pand 12176361 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
