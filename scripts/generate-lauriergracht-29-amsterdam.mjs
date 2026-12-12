// Lauriergracht 29 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173914",
  origin: [120565.45,487180.81],
  groundHeight: 43.372,
  groundSamplePoints: [[-2.416,5.631],[-1.257,6.132],[-3.576,5.129],[-2.833,6.595]],
  groundNapM: 0.382,
  parts: [
  {
    vertices: [
      [4.162,-3.514,-0.55],
      [-0.367,-5.41,-0.55],
      [-4.2,3.375,-0.55],
      [0.439,5.38,-0.55],
      [-0.237,5.088,-0.55],
      [2.127,-4.366,-0.55],
      [0.346,-5.111,-0.55],
      [-3.615,3.629,-0.55],
      [-3.392,3.726,-0.55],
      [-3.615,3.629,13.473],
      [-4.2,3.375,11.878],
      [4.162,-3.514,13.972],
      [0.439,5.38,13.623],
      [-0.367,-5.41,11.622],
      [-3.615,3.629,14.268],
      [0.346,-5.111,13.552],
      [0.346,-5.111,14.184],
      [2.127,-4.366,16.222],
      [-3.392,3.726,14.523],
      [-0.237,5.088,14.353],
      [-0.237,5.088,14.375],
      [-1.083,2.584,16.231],
    ],
    faces: [
      [4,3,0],
      [1,7,6],
      [7,1,2],
      [4,5,8],
      [5,4,0],
      [8,6,7],
      [6,8,5],
      [2,10,7],
      [9,7,10],
      [3,12,0],
      [11,0,12],
      [13,2,1],
      [2,13,10],
      [16,9,15],
      [9,16,14],
      [11,5,0],
      [5,11,17],
      [9,14,18],
      [8,7,9],
      [9,18,8],
      [8,18,19],
      [19,4,8],
      [15,6,5],
      [15,17,16],
      [17,15,5],
      [13,1,6],
      [6,15,13],
      [19,20,12],
      [3,4,12],
      [19,12,4],
      [20,19,21],
      [10,15,9],
      [15,10,13],
      [11,12,21],
      [21,17,11],
      [20,21,12],
      [21,19,18],
      [16,17,21],
      [18,14,21],
      [16,21,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.439,5.394],[-4.201,3.389]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.39,3.73,0.72],[4.68,6.92,0.58],[7.82,10.05,0.58],[10.95,13.19,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.11,
    sill: true,
    ledge: 4.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "lauriergracht-29-amsterdam",
  name: "Lauriergracht 29",
  description: "De gevel aan de waterzijde is circa 5,05 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01645/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
