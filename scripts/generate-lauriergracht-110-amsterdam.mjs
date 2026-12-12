// Lauriergracht 110 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174820",
  origin: [120430.76,487163.94],
  groundHeight: 43.982,
  groundSamplePoints: [[2.132,-5.262],[3.58,-4.646],[0.685,-5.878],[2.543,-6.228]],
  groundNapM: 0.992,
  parts: [
  {
    vertices: [
      [-0.923,-5.107,-0.55],
      [-1.047,-4.823,-0.55],
      [-1.422,-4.932,-0.55],
      [-4.487,2.774,-0.55],
      [1.296,5.236,-0.55],
      [4.499,-2.802,-0.55],
      [-1.846,3.899,-0.55],
      [1.359,-4.136,-0.55],
      [4.499,-2.802,7.642],
      [1.296,5.236,7.634],
      [-1.846,3.899,10.046],
      [-1.422,-4.932,5.993],
      [-1.047,-4.823,6.542],
      [-4.487,2.774,6.002],
      [1.359,-4.136,10.052],
      [-0.923,-5.107,6.556],
    ],
    faces: [
      [1,2,3],
      [5,6,4],
      [6,5,7],
      [7,0,1],
      [6,1,3],
      [6,7,1],
      [4,9,5],
      [8,5,9],
      [6,10,9],
      [9,4,6],
      [11,2,1],
      [1,12,11],
      [11,3,2],
      [3,11,13],
      [8,7,5],
      [7,8,14],
      [3,13,6],
      [10,6,13],
      [15,0,7],
      [7,14,15],
      [12,1,0],
      [0,15,12],
      [8,9,10],
      [10,14,8],
      [12,15,14],
      [14,10,13],
      [13,11,12],
      [12,14,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.291,-5.251],[4.499,-2.788]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.47,0.72],[4.66,6.86,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.5,
    sill: false,
    ledge: 3.99,
    top: {"center":3.15,"width":5.21,"peak":10.0,"eave":7.35,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "lauriergracht-110-amsterdam",
  name: "Lauriergracht 110",
  description: "De gevel aan de waterzijde is circa 6,29 m breed met tuitgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01710/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
