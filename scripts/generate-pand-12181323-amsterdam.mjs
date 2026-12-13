// Pand 12181323 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181323",
  origin: [122630.39,486570.13],
  groundHeight: 43.519,
  groundSamplePoints: [[1.887,-1.088],[2.43,-0.143],[1.343,-2.032],[2.796,-1.611]],
  groundNapM: 0.529,
  parts: [
  {
    vertices: [
      [0.374,2.294,-0.55],
      [1.801,1.474,-0.55],
      [-0.374,-2.305,-0.55],
      [-1.797,-1.484,-0.55],
      [1.801,1.474,2.701],
      [0.374,2.294,2.681],
      [-0.374,-2.305,2.492],
      [-1.797,-1.484,2.472],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[-0.371,-2.303],[1.804,1.475]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.85,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.377,2.295],[-1.795,-1.483]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.84,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181323-amsterdam",
  name: "Pand 12181323 (Amsterdam)",
  description: "Pand 12181323 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
