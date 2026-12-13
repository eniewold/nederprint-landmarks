// Pand 12175857 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175857",
  origin: [121104.72,487884.06],
  groundHeight: 44.413,
  groundSamplePoints: [[2.49,-1.422],[3.382,0.136],[1.599,-2.98],[3.402,-1.943]],
  groundNapM: 1.423,
  parts: [
  {
    vertices: [
      [0.435,3.85,-0.55],
      [3.102,2.349,-0.55],
      [-0.463,-3.882,-0.55],
      [-3.085,-2.389,-0.55],
      [3.102,2.349,2.809],
      [0.435,3.85,2.423],
      [-0.463,-3.882,2.93],
      [-3.085,-2.389,2.549],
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
    line: [[-0.464,-3.867],[3.101,2.364]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.12,0.552]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175857-amsterdam",
  name: "Pand 12175857 (Amsterdam)",
  description: "Pand 12175857 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
