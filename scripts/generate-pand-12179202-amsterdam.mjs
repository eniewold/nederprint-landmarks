// Pand 12179202 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179202",
  origin: [121361.86,486070.03],
  groundHeight: 44.082,
  groundSamplePoints: [[0.527,2.349],[1.537,2.124],[-0.484,2.574],[0.755,3.374]],
  groundNapM: 1.092,
  parts: [
  {
    vertices: [
      [1.793,-1.474,-0.55],
      [-2.249,-0.575,-0.55],
      [-1.788,1.495,-0.55],
      [2.254,0.594,-0.55],
      [-2.249,-0.575,2.796],
      [1.793,-1.474,2.814],
      [2.254,0.594,2.824],
      [-1.788,1.495,2.806],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.254,0.581],[-1.788,1.482]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.13,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.249,-0.588],[1.793,-1.488]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.12,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179202-amsterdam",
  name: "Pand 12179202 (Amsterdam)",
  description: "Pand 12179202 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
