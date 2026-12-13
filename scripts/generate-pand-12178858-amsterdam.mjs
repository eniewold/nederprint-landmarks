// Pand 12178858 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178858",
  origin: [121566.88,486502.37],
  groundHeight: 43.934,
  groundSamplePoints: [[2.406,0.55],[2.611,-0.17],[2.2,1.269],[3.415,0.838]],
  groundNapM: 0.944,
  parts: [
  {
    vertices: [
      [1.518,-1.254,-0.55],
      [-0.987,-1.442,-0.55],
      [-1.309,1.293,-0.55],
      [0.698,1.626,-0.55],
      [-0.987,-1.442,4.412],
      [1.518,-1.254,1.322],
      [0.698,1.626,2.47],
      [-1.309,1.293,4.522],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.518,-1.26],[0.697,1.619]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.95,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178858-amsterdam",
  name: "Pand 12178858 (Amsterdam)",
  description: "Pand 12178858 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
