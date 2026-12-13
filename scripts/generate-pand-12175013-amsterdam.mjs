// Pand 12175013 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175013",
  origin: [121179.42,486223.7],
  groundHeight: 43.731,
  groundSamplePoints: [[-3.359,0.744],[-2.933,2.658],[-3.785,-1.171],[-4.384,0.972]],
  groundNapM: 0.741,
  parts: [
  {
    vertices: [
      [1.182,-4.273,-0.55],
      [-2.892,-3.367,-0.55],
      [-1.189,4.292,-0.55],
      [2.884,3.387,-0.55],
      [-0.637,-3.869,-0.55],
      [1.136,3.776,-0.55],
      [1.136,3.776,3.9],
      [-1.189,4.292,2.497],
      [2.884,3.387,2.975],
      [-2.892,-3.367,2.474],
      [-0.637,-3.869,3.835],
      [1.182,-4.273,2.873],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [2,7,5],
      [6,5,7],
      [5,6,8],
      [8,3,5],
      [9,2,1],
      [2,9,7],
      [9,1,4],
      [4,10,9],
      [3,8,11],
      [11,0,3],
      [11,4,0],
      [4,11,10],
      [7,9,10],
      [10,6,7],
      [11,8,6],
      [6,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.189,4.28],[-2.893,-3.379]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.11,0.595]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.893,-3.379],[1.181,-4.286]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.33,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.884,3.375],[-1.189,4.28]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.35,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175013-amsterdam",
  name: "Pand 12175013 (Amsterdam)",
  description: "Pand 12175013 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
