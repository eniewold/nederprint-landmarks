// Bloemgracht 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173045",
  origin: [120620.22,487560.83],
  groundHeight: 43.194,
  groundSamplePoints: [[-3.373,9.372],[-4.482,9.041],[-2.264,9.703],[-3.673,10.378]],
  groundNapM: 0.204,
  parts: [
  {
    vertices: [
      [5.169,-7.258,-0.55],
      [0.837,-8.865,-0.55],
      [-5.204,7.426,-0.55],
      [-0.768,8.747,-0.55],
      [-2.07,-1.028,-0.55],
      [-2.729,8.164,-0.55],
      [2.279,0.535,-0.55],
      [-0.768,8.747,12.1],
      [-2.729,8.164,15.207],
      [-5.204,7.426,11.38],
      [-2.07,-1.028,11.265],
      [-2.07,-1.028,11.806],
      [0.837,-8.865,11.845],
      [5.169,-7.258,11.805],
      [0.37,-0.151,15.115],
      [0.37,-0.151,11.783],
      [2.279,0.535,11.765],
      [2.279,0.535,12.031],
      [-1.729,-0.905,11.802],
    ],
    faces: [
      [4,2,5],
      [5,3,6],
      [6,0,1],
      [6,4,5],
      [4,6,1],
      [5,8,7],
      [7,3,5],
      [10,2,4],
      [2,10,9],
      [2,9,5],
      [8,5,9],
      [10,4,1],
      [10,12,11],
      [12,10,1],
      [13,1,0],
      [1,13,12],
      [17,15,16],
      [15,17,14],
      [6,16,0],
      [13,0,16],
      [3,7,16],
      [16,6,3],
      [17,16,7],
      [11,18,10],
      [15,14,18],
      [9,14,8],
      [18,9,10],
      [14,9,18],
      [8,14,17],
      [17,7,8],
      [13,16,15],
      [11,12,18],
      [15,18,12],
      [13,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.769,8.74],[-5.206,7.417]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.6,3.52,0.72],[4.24,6.17,0.58],[7.07,8.99,0.58],[9.89,11.81,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.73,
    sill: true,
    ledge: 3.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-17-amsterdam",
  name: "Bloemgracht 17",
  description: "De gevel aan de waterzijde is circa 4,63 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00703/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
