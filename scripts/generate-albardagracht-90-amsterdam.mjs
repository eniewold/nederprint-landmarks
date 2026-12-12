// Albardagracht 90 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240133",
  origin: [115236.6,488241.86],
  groundHeight: 42.733,
  groundSamplePoints: [[0.127,-6.003],[1.469,-5.975],[-1.215,-6.03],[0.149,-7.052]],
  groundNapM: -0.257,
  parts: [
  {
    vertices: [
      [2.786,-4.593,-0.55],
      [-2.58,-4.703,-0.55],
      [-2.779,4.6,-0.55],
      [2.587,4.714,-0.55],
      [2.716,-1.3,-0.55],
      [-2.637,-2.083,-0.55],
      [2.587,4.714,9.066],
      [-2.779,4.6,9.057],
      [-2.637,-2.083,6.093],
      [-2.58,-4.703,6.193],
      [-2.637,-2.083,9.036],
      [2.786,-4.593,6.184],
      [-1.731,-1.3,9.04],
      [-1.731,-1.3,6.062],
      [2.716,-1.3,6.058],
      [2.716,-1.3,9.047],
    ],
    faces: [
      [5,4,0],
      [0,1,5],
      [4,2,3],
      [2,4,5],
      [2,7,3],
      [6,3,7],
      [8,5,1],
      [1,9,8],
      [8,2,5],
      [8,10,7],
      [2,8,7],
      [11,1,0],
      [1,11,9],
      [12,13,14],
      [14,15,12],
      [4,14,0],
      [11,0,14],
      [3,6,14],
      [14,4,3],
      [15,14,6],
      [12,8,13],
      [8,12,10],
      [6,7,12],
      [12,15,6],
      [10,12,7],
      [11,14,13],
      [8,9,13],
      [11,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.584,-4.708],[2.783,-4.598]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.5,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.14,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "albardagracht-90-amsterdam",
  name: "Albardagracht 90",
  description: "De gevel aan de waterzijde is circa 5,37 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_06-04-09_02159/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
