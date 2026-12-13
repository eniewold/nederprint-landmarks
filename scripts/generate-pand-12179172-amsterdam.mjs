// Pand 12179172 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179172",
  origin: [121428.76,486052.27],
  groundHeight: 44.054,
  groundSamplePoints: [[2.317,-0.537],[2.206,-1.017],[2.428,-0.057],[3.34,-0.773]],
  groundNapM: 1.064,
  parts: [
  {
    vertices: [
      [0.779,-1.18,-0.55],
      [-1.218,-0.72,-0.55],
      [-0.774,1.202,-0.55],
      [1.222,0.741,-0.55],
      [0.983,-0.3,-0.55],
      [-0.934,0.511,-0.55],
      [-0.934,0.511,1.105],
      [-0.934,0.511,0.896],
      [0.983,-0.3,0.696],
      [0.983,-0.3,2.186],
      [1.222,0.741,4.106],
      [-1.218,-0.72,0.593],
      [-0.774,1.202,2.538],
      [0.779,-1.18,0.479],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [6,7,8],
      [8,9,6],
      [3,10,9],
      [8,4,3],
      [3,9,8],
      [11,5,1],
      [5,11,7],
      [7,2,5],
      [2,6,12],
      [6,2,7],
      [2,12,3],
      [10,3,12],
      [13,1,0],
      [1,13,11],
      [4,8,13],
      [13,0,4],
      [9,12,6],
      [12,9,10],
      [7,11,8],
      [13,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.223,0.727],[-0.774,1.188]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.88,0.72]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179172-amsterdam",
  name: "Pand 12179172 (Amsterdam)",
  description: "Pand 12179172 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
