// Lauriergracht 23 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173932",
  origin: [120578.19,487185.57],
  groundHeight: 43.344,
  groundSamplePoints: [[-2.629,5.992],[-1.653,6.417],[-3.048,6.954],[-4.024,6.529]],
  groundNapM: 0.354,
  parts: [
  {
    vertices: [
      [-0.138,5.59,-0.55],
      [3.926,-4.117,-0.55],
      [0.418,-5.742,-0.55],
      [-4.04,3.89,-0.55],
      [-2.122,4.726,-0.55],
      [2.292,-4.875,-0.55],
      [2.292,-4.875,16.268],
      [3.926,-4.117,13.349],
      [0.418,-5.742,12.847],
      [-4.04,3.89,12.765],
      [-2.122,4.726,16.229],
      [-0.138,5.59,12.721],
    ],
    faces: [
      [4,0,1],
      [4,5,2],
      [2,3,4],
      [5,4,1],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [9,3,2],
      [2,8,9],
      [3,9,4],
      [10,4,9],
      [0,11,1],
      [7,1,11],
      [4,10,11],
      [11,0,4],
      [6,9,8],
      [9,6,10],
      [6,7,10],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.138,5.604],[-4.041,3.904]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.99,0.72],[4.83,6.95,0.58],[7.88,10.0,0.58],[10.77,12.89,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.59,
    sill: true,
    ledge: 4.23,
    top: {"center":2.13,"width":3.18,"peak":16.21,"eave":13.44,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "lauriergracht-23-amsterdam",
  name: "Lauriergracht 23",
  description: "De gevel aan de waterzijde is circa 4,26 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01648/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
