// Pand 12170128 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170128",
  origin: [120485.58,486935.31],
  groundHeight: 43.681,
  groundSamplePoints: [[1.192,-2.25],[2.31,-1.657],[0.074,-2.843],[1.684,-3.177]],
  groundNapM: 0.691,
  parts: [
  {
    vertices: [
      [1.682,2.218,-0.55],
      [2.796,0.116,-0.55],
      [-1.676,-2.254,-0.55],
      [-2.791,-0.112,-0.55],
      [2.796,0.116,3.072],
      [1.682,2.218,3.018],
      [-1.676,-2.254,3.059],
      [-2.791,-0.112,3.005],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.677,-2.243],[2.796,0.129]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.38,0.551]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.681,2.229],[-2.792,-0.1]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.34,0.548]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170128-amsterdam",
  name: "Pand 12170128 (Amsterdam)",
  description: "Pand 12170128 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
