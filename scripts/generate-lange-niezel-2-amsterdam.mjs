// Lange Niezel 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178357",
  origin: [121696.23,487584.56],
  groundHeight: 44.882,
  groundSamplePoints: [[2.53,4.208],[3.503,3.635],[1.558,4.78],[3.063,5.112]],
  groundNapM: 1.892,
  parts: [
  {
    vertices: [
      [3.791,1.903,-0.55],
      [0.31,-4.215,-0.55],
      [-3.905,-1.666,-0.55],
      [-0.099,4.193,-0.55],
      [3.632,1.983,-0.55],
      [1.418,-2.267,-0.55],
      [-2.128,1.07,-0.55],
      [3.632,1.983,12.851],
      [-0.099,4.193,12.916],
      [3.791,1.903,12.848],
      [-2.128,1.07,10.633],
      [-2.128,1.07,13.08],
      [1.489,-0.707,10.652],
      [1.489,-0.707,13.007],
      [-3.905,-1.666,10.672],
      [0.31,-4.215,10.701],
      [1.603,-0.822,10.653],
      [1.603,-0.822,13.006],
      [1.279,-2.269,10.673],
      [1.279,-2.269,13.061],
      [1.418,-2.267,10.673],
      [1.418,-2.267,13.056],
    ],
    faces: [
      [5,1,2],
      [4,6,3],
      [4,0,5],
      [6,5,2],
      [6,4,5],
      [3,8,7],
      [7,4,3],
      [4,7,9],
      [9,0,4],
      [10,3,6],
      [10,11,8],
      [3,10,8],
      [13,10,12],
      [10,13,11],
      [14,2,1],
      [1,15,14],
      [17,12,16],
      [12,17,13],
      [10,6,2],
      [2,14,10],
      [17,16,18],
      [18,19,17],
      [21,18,20],
      [18,21,19],
      [0,9,20],
      [20,5,0],
      [21,20,9],
      [5,20,1],
      [15,1,20],
      [17,19,21],
      [8,11,13],
      [21,9,17],
      [8,13,7],
      [7,17,9],
      [17,7,13],
      [12,10,18],
      [16,12,18],
      [15,20,18],
      [14,18,10],
      [15,18,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.791,1.899],[-0.1,4.189]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.48,0.72],[4.56,6.51,0.58],[7.41,9.36,0.58],[10.26,12.21,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.85,
    sill: true,
    ledge: 4.0,
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-niezel-2-amsterdam",
  name: "Lange Niezel 2 (Amsterdam)",
  description: "Lange Niezel 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track09_Sphere_00018/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004171?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
