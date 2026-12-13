// Pand 12180043 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180043",
  origin: [121470.83,486163.28],
  groundHeight: 43.982,
  groundSamplePoints: [[-0.727,-3.17],[-1.921,-2.896],[0.467,-3.443],[-0.962,-4.193]],
  groundNapM: 0.992,
  parts: [
  {
    vertices: [
      [1.962,-2.388,-0.55],
      [-2.814,-1.295,-0.55],
      [-1.966,2.405,-0.55],
      [2.808,1.31,-0.55],
      [-2.814,-1.295,4.384],
      [1.962,-2.388,4.392],
      [2.808,1.31,3.081],
      [-1.966,2.405,3.073],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.813,-1.307],[1.962,-2.401]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.62,0.532]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.966,2.392],[-2.813,-1.307]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.7,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180043-amsterdam",
  name: "Pand 12180043 (Amsterdam)",
  description: "Pand 12180043 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
