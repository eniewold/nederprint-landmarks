// Moestuinlaan 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012114187",
  origin: [121915.51,491308.2],
  groundHeight: 44.395,
  groundSamplePoints: [[-8.704,2.38],[-9.029,1.202],[-8.379,3.558],[-7.692,2.101]],
  groundNapM: 1.405,
  parts: [
  {
    vertices: [
      [6.933,0.649,-0.55],
      [5.606,-4.082,-0.55],
      [-7.041,-0.599,-0.55],
      [-6.939,-0.232,-0.55],
      [-6.737,-0.288,-0.55],
      [-6.067,2.138,-0.55],
      [-6.269,2.194,-0.55],
      [-5.739,4.114,-0.55],
      [5.606,-4.082,9.027],
      [6.933,0.649,9.189],
      [-6.269,2.194,9.189],
      [-6.067,2.138,9.188],
      [-5.739,4.114,9.255],
      [-6.737,-0.288,9.105],
      [-6.939,-0.232,9.106],
      [-7.041,-0.599,9.093],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [5,1,4],
      [5,7,0],
      [1,5,0],
      [0,9,8],
      [8,1,0],
      [11,6,5],
      [6,11,10],
      [10,7,6],
      [7,10,12],
      [7,12,9],
      [9,0,7],
      [13,5,4],
      [5,13,11],
      [3,14,13],
      [13,4,3],
      [15,3,2],
      [3,15,14],
      [8,2,1],
      [2,8,15],
      [13,14,15],
      [12,10,11],
      [8,9,11],
      [13,15,8],
      [12,11,9],
      [11,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.74,4.098],[-7.041,-0.615]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.81,0.72],[4.0,5.72,0.65],[6.73,8.44,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.08,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "moestuinlaan-11-amsterdam",
  name: "Moestuinlaan 11",
  description: "De gevel aan de waterzijde is circa 4,89 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_02114/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
