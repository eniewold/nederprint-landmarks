// Ben van Meerendonkstraat 68 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012144958",
  origin: [129139.73,484870.37],
  groundHeight: 45.287,
  groundSamplePoints: [[-4.187,-4.811],[-3.228,-5.655],[-5.146,-3.968],[-4.88,-5.6]],
  groundNapM: 2.297,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.377,-5.483,-0.55],
      [-5.213,-2.111,-0.55],
      [1.472,5.639,-0.55],
      [1.75,5.397,-0.55],
      [1.595,5.22,-0.55],
      [4.987,2.242,-0.55],
      [5.143,2.418,-0.55],
      [5.364,2.227,-0.55],
      [-5.213,-2.111,9.231],
      [-1.377,-5.483,9.181],
      [5.143,2.418,9.122],
      [4.987,2.242,9.123],
      [5.364,2.227,9.119],
      [1.595,5.22,9.167],
      [1.75,5.397,9.166],
      [1.472,5.639,9.17],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [5,1,4],
      [5,7,0],
      [1,5,0],
      [9,1,0],
      [1,9,8],
      [10,6,5],
      [5,11,10],
      [6,10,12],
      [12,7,6],
      [7,12,0],
      [9,0,12],
      [4,13,11],
      [11,5,4],
      [3,14,4],
      [13,4,14],
      [2,15,14],
      [14,3,2],
      [15,2,1],
      [1,8,15],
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
    line: [[-5.214,-2.111],[-1.377,-5.484]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.84,0.72],[4.03,5.76,0.65],[6.77,8.51,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.15,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-68-amsterdam",
  name: "Ben van Meerendonkstraat 68",
  description: "De gevel aan de waterzijde is circa 5,11 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_14-30-30_00135/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
