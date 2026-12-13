// Pand 12175370 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175370",
  origin: [121320.51,488008.31],
  groundHeight: 43.392,
  groundSamplePoints: [[3.879,-1.617],[3.33,-2.614],[4.428,-0.621],[4.799,-2.124]],
  groundNapM: 0.402,
  parts: [
  {
    vertices: [
      [-3.783,-1.028,-0.55],
      [-1.592,2.959,-0.55],
      [3.797,1.021,-0.55],
      [2.785,-0.814,-0.55],
      [2.559,-0.861,-0.55],
      [2.675,-1.014,-0.55],
      [1.6,-2.965,-0.55],
      [-1.592,2.959,13.042],
      [-3.783,-1.028,13.011],
      [2.785,-0.814,13.066],
      [3.797,1.021,13.08],
      [2.559,-0.861,13.064],
      [1.6,-2.965,13.049],
      [2.675,-1.014,13.064],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,6],
      [1,4,0],
      [4,6,0],
      [8,1,0],
      [1,8,7],
      [2,10,9],
      [9,3,2],
      [11,4,3],
      [3,9,11],
      [1,7,2],
      [10,2,7],
      [8,0,6],
      [6,12,8],
      [11,13,4],
      [5,4,13],
      [5,13,12],
      [12,6,5],
      [7,8,11],
      [9,10,11],
      [12,13,11],
      [7,11,10],
      [12,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.599,-2.959],[3.795,1.027]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.53,0.72],[4.61,6.6,0.58],[7.5,9.49,0.58],[10.39,12.37,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175370-amsterdam",
  name: "Pand 12175370 (Amsterdam)",
  description: "Pand 12175370 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_1256_Track19_Sphere_00058/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
