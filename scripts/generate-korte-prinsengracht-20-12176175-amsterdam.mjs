// Korte Prinsengracht 20 · pand 176175 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176175",
  origin: [121086.69,488321.27],
  groundHeight: 45.304,
  groundSamplePoints: [[2.847,-1.787],[1.827,-3.604],[3.867,0.031],[3.763,-2.301]],
  groundNapM: 2.314,
  parts: [
  {
    vertices: [
      [-0.978,-4.215,-0.55],
      [-1.201,-4.019,-0.55],
      [-4.012,-1.269,-0.55],
      [1.467,4.638,-0.55],
      [3.709,2.521,-0.55],
      [-0.148,-4.353,-0.55],
      [-0.701,-3.841,-0.55],
      [-2.219,-3.023,-0.55],
      [2.588,3.58,-0.55],
      [3.709,2.521,8.14],
      [2.588,3.58,10.13],
      [-4.012,-1.269,6.322],
      [-2.219,-3.023,10.192],
      [1.467,4.638,7.747],
      [-1.201,-4.019,8.359],
      [-0.978,-4.215,7.976],
      [-0.701,-3.841,7.967],
      [-0.148,-4.353,6.994],
    ],
    faces: [
      [6,1,7],
      [8,2,3],
      [7,8,4],
      [4,5,6],
      [1,6,0],
      [2,8,7],
      [4,6,7],
      [8,10,9],
      [9,4,8],
      [11,2,7],
      [7,12,11],
      [11,3,2],
      [3,11,13],
      [15,1,0],
      [1,15,14],
      [6,16,0],
      [15,0,16],
      [3,13,8],
      [10,8,13],
      [14,7,1],
      [7,14,12],
      [17,6,5],
      [6,17,16],
      [4,9,17],
      [17,5,4],
      [10,13,11],
      [11,12,10],
      [14,15,16],
      [10,12,9],
      [17,9,16],
      [14,16,12],
      [16,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.37,-4.761],[3.71,2.509]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.32,0.72],[5.4,7.4,0.58]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-prinsengracht-20-12176175-amsterdam",
  name: "Korte Prinsengracht 20 · pand 176175",
  description: "De gevel aan de waterzijde is circa 8,34 m breed. Het model heeft 4 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00518/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
