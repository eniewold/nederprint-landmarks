// Nieuwe Prinsengracht 64 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180944",
  origin: [122391.04,486292.93],
  groundHeight: 43.931,
  groundSamplePoints: [[-3.258,10.582],[-4.355,10.248],[-2.161,10.917],[-3.564,11.587]],
  groundNapM: 0.941,
  parts: [
  {
    vertices: [
      [-5.061,8.624,-0.55],
      [-0.673,9.962,-0.55],
      [4.478,-6.947,-0.55],
      [4.612,-6.906,-0.55],
      [5.126,-8.594,-0.55],
      [0.646,-9.928,-0.55],
      [-2.803,9.313,-0.55],
      [-3.735,4.341,-0.55],
      [-4.551,6.976,-0.55],
      [0.646,-9.928,16.472],
      [5.126,-8.594,16.767],
      [-2.803,9.313,16.572],
      [-2.803,9.313,14.447],
      [-4.551,6.976,14.244],
      [-4.551,6.976,16.427],
      [-3.735,4.341,16.435],
      [-5.061,8.624,14.228],
      [4.612,-6.906,16.763],
      [4.478,-6.947,16.754],
      [-0.673,9.962,16.712],
    ],
    faces: [
      [7,1,2],
      [2,3,4],
      [2,5,7],
      [6,8,0],
      [1,7,6],
      [5,2,4],
      [6,7,8],
      [9,5,4],
      [4,10,9],
      [14,12,13],
      [12,14,11],
      [13,8,7],
      [13,15,14],
      [15,13,7],
      [16,0,8],
      [8,13,16],
      [3,17,4],
      [10,4,17],
      [2,18,3],
      [17,3,18],
      [12,11,19],
      [1,6,12],
      [12,19,1],
      [15,7,5],
      [5,9,15],
      [1,19,2],
      [18,2,19],
      [0,16,6],
      [12,6,16],
      [10,17,18],
      [15,9,18],
      [11,14,15],
      [18,19,15],
      [10,18,9],
      [11,15,19],
      [16,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.67,9.96],[-5.058,8.622]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.93,0.72],[5.01,7.29,0.58],[8.19,10.47,0.58],[11.37,13.64,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.28,
    sill: true,
    ledge: 4.45,
    top: {"center":2.29,"width":3.51,"peak":16.68,"eave":14.13,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-64-amsterdam",
  name: "Nieuwe Prinsengracht 64",
  description: "De gevel aan de waterzijde is circa 4,59 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02506/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
