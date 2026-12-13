// Pand 12254439 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254439",
  origin: [121926.81,486849.66],
  groundHeight: 43.962,
  groundSamplePoints: [[-1.535,-2.266],[-0.31,-3.097],[-2.759,-1.436],[-2.124,-3.135]],
  groundNapM: 0.972,
  parts: [
  {
    vertices: [
      [-3.225,0.499,-0.55],
      [-1.672,2.79,-0.55],
      [3.225,-0.532,-0.55],
      [1.673,-2.822,-0.55],
      [-1.672,2.79,3.194],
      [-3.225,0.499,3.136],
      [3.225,-0.532,3.177],
      [1.673,-2.822,3.119],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.226,0.512],[1.672,-2.81]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.45,0.627]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254439-amsterdam",
  name: "Pand 12254439 (Amsterdam)",
  description: "Pand 12254439 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03718/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
