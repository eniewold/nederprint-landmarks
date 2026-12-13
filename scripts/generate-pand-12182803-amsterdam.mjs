// Pand 12182803 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182803",
  origin: [121877.32,486298.14],
  groundHeight: 43.776,
  groundSamplePoints: [[-0.741,2.431],[-2.017,2.046],[0.535,2.817],[-1.045,3.436]],
  groundNapM: 0.786,
  parts: [
  {
    vertices: [
      [-2.572,0.032,-0.55],
      [-2.657,0.443,-0.55],
      [2.201,1.91,-0.55],
      [2.892,-0.376,-0.55],
      [-2.187,-1.911,-0.55],
      [-2.78,-0.023,-0.55],
      [-2.187,-1.911,3.615],
      [2.892,-0.376,3.631],
      [-2.657,0.443,3.639],
      [-2.572,0.032,3.635],
      [2.201,1.91,3.655],
      [-2.78,-0.023,3.634],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [6,4,3],
      [3,7,6],
      [9,1,0],
      [1,9,8],
      [1,8,2],
      [10,2,8],
      [2,10,7],
      [7,3,2],
      [6,5,4],
      [5,6,11],
      [5,11,0],
      [9,0,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.201,1.91],[-2.902,0.368]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.96,0.578]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.187,-1.912],[2.892,-0.377]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.94,0.575]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182803-amsterdam",
  name: "Pand 12182803 (Amsterdam)",
  description: "Pand 12182803 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
