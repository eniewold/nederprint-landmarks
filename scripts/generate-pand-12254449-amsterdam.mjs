// Pand 12254449 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254449",
  origin: [121907.01,486841.22],
  groundHeight: 43.978,
  groundSamplePoints: [[-1.525,-2.252],[-2.721,-1.445],[-0.328,-3.059],[-2.112,-3.122]],
  groundNapM: 0.988,
  parts: [
  {
    vertices: [
      [3.157,-0.497,-0.55],
      [1.624,-2.759,-0.55],
      [-3.162,0.469,-0.55],
      [-1.621,2.743,-0.55],
      [1.624,-2.759,3.107],
      [3.157,-0.497,3.178],
      [-1.621,2.743,3.179],
      [-3.162,0.469,3.107],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,5],
      [5,0,3],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.163,0.481],[1.623,-2.746]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.44,0.616]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254449-amsterdam",
  name: "Pand 12254449 (Amsterdam)",
  description: "Pand 12254449 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250130_0915_Track35_Sphere_00120/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
