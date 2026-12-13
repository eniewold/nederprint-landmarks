// Pand 12175858 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175858",
  origin: [121108.24,487890.26],
  groundHeight: 43.697,
  groundSamplePoints: [[2.512,-1.44],[3.391,0.094],[1.632,-2.974],[3.422,-1.962]],
  groundNapM: 0.707,
  parts: [
  {
    vertices: [
      [0.398,3.825,-0.55],
      [3.102,2.285,-0.55],
      [-0.417,-3.851,-0.55],
      [-3.085,-2.35,-0.55],
      [3.102,2.285,3.427],
      [0.398,3.825,3.427],
      [-0.417,-3.851,3.443],
      [-3.085,-2.35,3.443],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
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
    line: [[-0.419,-3.836],[3.1,2.3]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.75,0.545]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175858-amsterdam",
  name: "Pand 12175858 (Amsterdam)",
  description: "Pand 12175858 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
