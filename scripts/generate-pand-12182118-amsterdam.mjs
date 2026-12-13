// Pand 12182118 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182118",
  origin: [122094.56,487283.12],
  groundHeight: 44.876,
  groundSamplePoints: [[1.743,-1.523],[2.113,-1.102],[1.373,-1.944],[2.532,-2.216]],
  groundNapM: 1.886,
  parts: [
  {
    vertices: [
      [-0.011,-1.488,-0.55],
      [-1.461,-0.215,-0.55],
      [0.018,1.469,-0.55],
      [1.468,0.196,-0.55],
      [-1.461,-0.215,2.468],
      [-0.011,-1.488,2.257],
      [1.468,0.196,2.292],
      [0.018,1.469,2.504],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[0.018,1.484],[-1.461,-0.2]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.77,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182118-amsterdam",
  name: "Pand 12182118 (Amsterdam)",
  description: "Pand 12182118 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
