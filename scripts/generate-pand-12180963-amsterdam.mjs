// Pand 12180963 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180963",
  origin: [122741.22,486199.31],
  groundHeight: 43.365,
  groundSamplePoints: [[0.918,-3.111],[2.461,-2.629],[-0.625,-3.593],[1.231,-4.113]],
  groundNapM: 0.375,
  parts: [
  {
    vertices: [
      [-3.533,0.887,-0.55],
      [2.485,2.786,-0.55],
      [3.599,-0.86,-0.55],
      [-2.572,-2.787,-0.55],
      [2.485,2.786,3.04],
      [-3.533,0.887,3.115],
      [3.599,-0.86,2.573],
      [-2.572,-2.787,2.652],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.57,-2.786],[3.602,-0.859]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.97,0.663]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.488,2.787],[-3.531,0.888]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.34,0.654]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180963-amsterdam",
  name: "Pand 12180963 (Amsterdam)",
  description: "Pand 12180963 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
