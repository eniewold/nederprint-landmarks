// Marnixkade 27 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173446",
  origin: [120541.31,488399.04],
  groundHeight: 43.301,
  groundSamplePoints: [[-7.436,2.928],[-7.966,1.581],[-6.906,4.275],[-8.413,3.312]],
  groundNapM: 0.311,
  parts: [
  {
    vertices: [
      [-5.12,5.129,-0.55],
      [7.246,0.272,-0.55],
      [5.131,-5.117,-0.55],
      [-7.241,-0.26,-0.55],
      [6.222,0.675,-0.55],
      [4.472,-4.859,-0.55],
      [1.723,-3.78,-0.55],
      [-3.602,-1.688,-0.55],
      [-1.502,3.708,-0.55],
      [3.866,1.6,-0.55],
      [-1.502,3.708,17.636],
      [-5.12,5.129,13.562],
      [-7.241,-0.26,13.539],
      [-3.602,-1.688,17.635],
      [5.131,-5.117,12.171],
      [7.246,0.272,12.207],
      [1.723,-3.78,17.636],
      [6.222,0.675,14.057],
      [4.472,-4.859,13.894],
      [4.472,-4.859,13.359],
      [6.222,0.675,14.43],
      [3.866,1.6,17.636],
    ],
    faces: [
      [4,6,9],
      [8,3,0],
      [5,4,1],
      [5,1,2],
      [3,8,7],
      [6,4,5],
      [8,6,7],
      [6,8,9],
      [0,11,8],
      [10,8,11],
      [12,3,7],
      [7,13,12],
      [1,15,14],
      [14,2,1],
      [12,0,3],
      [0,12,11],
      [13,7,6],
      [6,16,13],
      [4,17,15],
      [15,1,4],
      [17,20,18],
      [18,19,17],
      [19,6,5],
      [19,18,16],
      [6,19,16],
      [14,5,2],
      [5,14,19],
      [8,10,21],
      [21,9,8],
      [9,21,17],
      [17,4,9],
      [20,17,21],
      [13,10,12],
      [11,12,10],
      [15,17,19],
      [19,14,15],
      [18,20,16],
      [21,16,20],
      [10,13,16],
      [16,21,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.12,5.128],[-7.24,-0.261]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.86,0.72],[4.94,7.17,0.58],[8.07,10.29,0.58],[11.19,13.42,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.06,
    sill: true,
    ledge: 4.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-27-amsterdam",
  name: "Marnixkade 27",
  description: "De gevel aan de waterzijde is circa 5,79 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02200/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
