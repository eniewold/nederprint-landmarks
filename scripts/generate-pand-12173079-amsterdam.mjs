// Pand 12173079 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173079",
  origin: [120543.44,487985.54],
  groundHeight: 43.557,
  groundSamplePoints: [[-0.691,3.239],[0.149,3.436],[-1.531,3.041],[-0.931,4.261]],
  groundNapM: 0.567,
  parts: [
  {
    vertices: [
      [-2.064,1.532,-0.55],
      [1.298,2.321,-0.55],
      [2.0,-1.565,-0.55],
      [-1.234,-2.325,-0.55],
      [1.298,2.321,3.194],
      [-2.064,1.532,3.014],
      [2.0,-1.565,3.109],
      [-1.234,-2.325,2.936],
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
    line: [[1.298,2.319],[-2.063,1.53]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.37,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173079-amsterdam",
  name: "Pand 12173079 (Amsterdam)",
  description: "Pand 12173079 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
