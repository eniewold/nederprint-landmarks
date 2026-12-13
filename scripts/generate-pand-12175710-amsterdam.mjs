// Pand 12175710 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175710",
  origin: [121108.31,488627.65],
  groundHeight: 44.385,
  groundSamplePoints: [[3.19,-0.285],[3.235,0.231],[3.144,-0.8],[4.236,-0.377]],
  groundNapM: 1.395,
  parts: [
  {
    vertices: [
      [-1.753,1.18,-0.55],
      [1.933,0.855,-0.55],
      [1.751,-1.206,-0.55],
      [-1.934,-0.882,-0.55],
      [1.933,0.855,2.697],
      [-1.753,1.18,2.528],
      [1.751,-1.206,2.707],
      [-1.934,-0.882,2.539],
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
    line: [[1.754,-1.197],[1.936,0.865]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.01,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175710-amsterdam",
  name: "Pand 12175710 (Amsterdam)",
  description: "Pand 12175710 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
