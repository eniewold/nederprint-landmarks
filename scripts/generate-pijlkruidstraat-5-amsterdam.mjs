// Pijlkruidstraat 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012118064",
  origin: [128052.07,485377.35],
  groundHeight: 43.879,
  groundSamplePoints: [[5.531,5.845],[6.435,5.05],[4.626,6.639],[6.224,6.633]],
  groundNapM: 0.889,
  parts: [
  {
    vertices: [
      [6.009,2.737,-0.55],
      [-2.303,-6.727,-0.55],
      [-6.532,-3.007,-0.55],
      [-5.476,-1.805,-0.55],
      [-5.317,-1.945,-0.55],
      [1.919,6.286,-0.55],
      [2.369,5.891,-0.55],
      [2.832,6.417,-0.55],
      [6.339,3.334,-0.55],
      [5.886,2.825,-0.55],
      [-2.303,-6.727,6.099],
      [6.009,2.737,5.976],
      [-5.317,-1.945,5.971],
      [-5.476,-1.805,5.967],
      [1.919,6.286,5.865],
      [-6.532,-3.007,5.982],
      [2.832,6.417,5.87],
      [2.369,5.891,5.877],
      [5.886,2.825,5.973],
      [6.339,3.334,5.967],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,6],
      [9,7,8],
      [1,9,0],
      [7,9,6],
      [1,4,9],
      [6,9,4],
      [0,11,1],
      [10,1,11],
      [3,13,4],
      [12,4,13],
      [14,5,4],
      [4,12,14],
      [15,2,1],
      [1,10,15],
      [16,7,6],
      [6,17,16],
      [5,14,6],
      [17,6,14],
      [13,3,2],
      [2,15,13],
      [9,18,0],
      [11,0,18],
      [8,19,9],
      [18,9,19],
      [7,16,8],
      [19,8,16],
      [10,11,18],
      [13,15,12],
      [17,14,12],
      [19,16,18],
      [10,12,15],
      [17,18,16],
      [12,10,18],
      [12,18,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.448,3.241],[2.831,6.42]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.65,0.72],[3.84,5.22,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.86,
    sill: false,
    ledge: 3.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "pijlkruidstraat-5-amsterdam",
  name: "Pijlkruidstraat 5",
  description: "De gevel aan de waterzijde is circa 4,82 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00859/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
