// Pand 12173143 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173143",
  origin: [120639.65,487898.15],
  groundHeight: 43.767,
  groundSamplePoints: [[-1.245,3.653],[0.015,4.083],[-2.506,3.223],[-1.585,4.647]],
  groundNapM: 0.777,
  parts: [
  {
    vertices: [
      [-3.331,1.527,-0.55],
      [1.713,3.248,-0.55],
      [3.33,-1.494,-0.55],
      [-1.712,-3.215,-0.55],
      [1.713,3.248,2.598],
      [-3.331,1.527,2.451],
      [3.33,-1.494,2.642],
      [-1.712,-3.215,2.495],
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
    line: [[1.712,3.236],[-3.331,1.515]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.8,0.577]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.713,-3.228],[3.33,-1.507]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.84,0.577]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173143-amsterdam",
  name: "Pand 12173143 (Amsterdam)",
  description: "Pand 12173143 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
