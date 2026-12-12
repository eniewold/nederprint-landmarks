// Ben van Meerendonkstraat 72 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012062124",
  origin: [129147.4,484863.62],
  groundHeight: 45.228,
  groundSamplePoints: [[-4.197,-4.787],[-3.24,-5.626],[-5.154,-3.947],[-4.889,-5.576]],
  groundNapM: 2.238,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.393,-5.451,-0.55],
      [-5.22,-2.092,-0.55],
      [1.534,5.611,-0.55],
      [1.753,5.421,-0.55],
      [1.592,5.237,-0.55],
      [4.979,2.264,-0.55],
      [5.139,2.444,-0.55],
      [5.363,2.25,-0.55],
      [-5.22,-2.092,9.241],
      [-1.393,-5.451,9.195],
      [5.139,2.444,9.217],
      [4.979,2.264,9.217],
      [5.363,2.25,9.214],
      [1.592,5.237,9.257],
      [1.753,5.421,9.257],
      [1.534,5.611,9.26],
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
      [7,12,9],
      [9,0,7],
      [4,13,11],
      [11,5,4],
      [3,14,13],
      [13,4,3],
      [2,15,14],
      [14,3,2],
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
    line: [[-5.22,-2.093],[-1.393,-5.451]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.84,0.72],[4.03,5.77,0.65],[6.78,8.53,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.17,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-72-amsterdam",
  name: "Ben van Meerendonkstraat 72",
  description: "De gevel aan de waterzijde is circa 5,09 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_14-30-30_00133/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
