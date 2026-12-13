// Pand 12182138 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182138",
  origin: [122133.42,486075.44],
  groundHeight: 43.816,
  groundSamplePoints: [[0.903,-3.062],[1.458,-2.898],[0.348,-3.226],[1.201,-4.069]],
  groundNapM: 0.826,
  parts: [
  {
    vertices: [
      [-1.595,1.454,-0.55],
      [0.541,2.128,-0.55],
      [1.625,-1.436,-0.55],
      [-0.593,-2.092,-0.55],
      [0.541,2.128,3.294],
      [-1.595,1.454,3.132],
      [1.625,-1.436,3.543],
      [-0.593,-2.092,3.372],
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
    line: [[-0.59,-2.096],[1.629,-1.439]],
    margin: 0.39,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.73,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.592,1.451],[-0.59,-2.096]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.55,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182138-amsterdam",
  name: "Pand 12182138 (Amsterdam)",
  description: "Pand 12182138 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
