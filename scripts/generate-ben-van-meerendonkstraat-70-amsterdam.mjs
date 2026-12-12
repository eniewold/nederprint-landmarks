// Ben van Meerendonkstraat 70 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012084497",
  origin: [129143.57,484866.98],
  groundHeight: 45.288,
  groundSamplePoints: [[-4.194,-4.788],[-5.151,-3.948],[-3.237,-5.628],[-4.887,-5.577]],
  groundNapM: 2.298,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.39,-5.452,-0.55],
      [-5.217,-2.093,-0.55],
      [1.524,5.617,-0.55],
      [1.745,5.427,-0.55],
      [1.585,5.247,-0.55],
      [4.986,2.262,-0.55],
      [5.144,2.439,-0.55],
      [5.364,2.251,-0.55],
      [-5.217,-2.093,9.233],
      [-1.39,-5.452,9.147],
      [5.144,2.439,9.092],
      [4.986,2.262,9.093],
      [5.364,2.251,9.087],
      [1.585,5.247,9.17],
      [1.745,5.427,9.168],
      [1.524,5.617,9.173],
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
    line: [[-5.217,-2.094],[-1.39,-5.453]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.83,0.72],[4.02,5.75,0.65],[6.76,8.48,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.12,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-70-amsterdam",
  name: "Ben van Meerendonkstraat 70",
  description: "De gevel aan de waterzijde is circa 5,09 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_14-30-30_00134/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
